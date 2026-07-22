/**
 * A small, self-contained WebGL renderer that draws a procedural water-caustics
 * field across a full-screen quad. The whole pattern is generated in the
 * fragment shader (iterative domain-warped caustics) — no textures, videos or
 * sprites. The class is framework-agnostic; the Angular component owns its
 * lifecycle.
 *
 * All the "feel" of the animation is exposed through {@link CAUSTICS_CONFIG}
 * below — tweak those numbers to vary speed, density, contrast and colour.
 */

/**
 * Tunable parameters for the caustics look. These are the variables to move to
 * change the animation. (The overall on-screen visibility is separate: it is
 * the `--opacity-caustics` CSS token in `src/styles/_tokens.scss`.)
 */
export const CAUSTICS_CONFIG = {
  /** Drift speed. Higher = faster. ~0.10–0.15 gives the slow 35–45s feel. */
  speed: 0.20,
  /** Pattern density / zoom. Higher = smaller, tighter cells. Try 1.4–3.0. */
  scale: 1,
  /** Ripple layers folded together. Higher = more detail, more GPU. 2–8. */
  iterations: 4,
  /** Base vein thickness/brightness. Smaller = thinner, crisper veins. */
  intensity: 0.005,
  /** Contrast exponent applied to the field. Try 1.2–1.8. */
  contrast: 1.4,
  /** Vein sharpness. Higher = thinner, brighter lines. Try 5–10. */
  sharpness: 8.0,
  /** Colour in the dim areas (deep ocean blue), as linear RGB 0–1. */
  tintLow: [0.09, 0.32, 0.52] as const,
  /** Colour at the bright vein peaks (interface accent cyan), RGB 0–1. */
  tintHigh: [0.29, 0.91, 0.89] as const,
  /**
   * Pointer light. It multiplies the *veins* only — dim water stays dim, so the
   * cursor reads as light catching the ripples rather than a glowing blob.
   */
  mouseGlow: {
    /** Peak extra brightness at the cursor. 0 disables the effect. */
    strength: 2.2,
    /** Falloff radius, in units of viewport height. Try 0.15–0.45. */
    radius: 0.3,
    /** Per-frame easing of the light towards the cursor (0–1). */
    ease: 0.12,
  },
};

export type CausticsConfig = typeof CAUSTICS_CONFIG;

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// `precision highp float` matters: mobile GPUs default to mediump, which makes
// the caustic gradients render blocky (per the reference article). The pattern
// folds the sampling coordinates back on themselves each iteration to build
// organic, branching caustic veins. Every "magic number" is a uniform so the
// look is driven entirely by CAUSTICS_CONFIG.
function buildFragmentShader(config: CausticsConfig): string {
  return `
precision highp float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_speed;
uniform float u_scale;
uniform float u_intensity;
uniform float u_contrast;
uniform float u_sharpness;
uniform vec3 u_tintLow;
uniform vec3 u_tintHigh;
uniform vec2 u_mouse;          // aspect-corrected uv, same space as uv below
uniform float u_mouseStrength; // 0 when the pointer is away
uniform float u_mouseRadius;

#define TAU 6.28318530718
#define CAUSTIC_ITERATIONS ${Math.max(1, Math.round(config.iterations))}

void main() {
  // Aspect-corrected, tiled sampling space.
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  uv.x *= u_resolution.x / u_resolution.y;

  float time = u_time * u_speed + 23.0;

  vec2 p = mod(uv * TAU * u_scale, TAU) - 250.0;
  vec2 i = p;
  float c = 1.0;

  for (int n = 0; n < CAUSTIC_ITERATIONS; n++) {
    float t = time * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(
      p.x / (sin(i.x + t) / u_intensity),
      p.y / (cos(i.y + t) / u_intensity)
    ));
  }

  c /= float(CAUSTIC_ITERATIONS);
  c = 1.17 - pow(c, u_contrast);

  // Sharpen into thin, bright veins.
  float veins = pow(abs(c), u_sharpness);

  // Pointer light: a smooth radial falloff that *multiplies* the veins. Water
  // with no vein there (veins ≈ 0) stays black, so the cursor lights up the
  // ripples themselves instead of casting a halo over the background.
  float distanceToMouse = length(uv - u_mouse) / max(u_mouseRadius, 0.001);
  float glow = exp(-distanceToMouse * distanceToMouse);
  veins *= 1.0 + u_mouseStrength * glow;

  vec3 tint = mix(u_tintLow, u_tintHigh, clamp(veins, 0.0, 1.0));
  vec3 color = tint * veins;

  gl_FragColor = vec4(color, 1.0);
}
`;
}

export class CausticsRenderer {
  private readonly gl: WebGLRenderingContext;
  private readonly program: WebGLProgram;
  private readonly timeLocation: WebGLUniformLocation | null;
  private readonly resolutionLocation: WebGLUniformLocation | null;
  private readonly mouseLocation: WebGLUniformLocation | null;
  private readonly mouseStrengthLocation: WebGLUniformLocation | null;
  private readonly renderScale = 0.5;

  // Pointer light state. The rendered values chase the targets each frame so
  // the light trails the cursor instead of snapping to it.
  private mouseTarget: [number, number] = [-1, -1];
  private mouse: [number, number] = [-1, -1];
  private strengthTarget = 0;
  private strength = 0;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly config: CausticsConfig = CAUSTICS_CONFIG,
  ) {
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      throw new Error('WebGL is not supported.');
    }
    this.gl = gl;
    this.program = this.buildProgram();

    // Full-screen triangle strip quad.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const positionLocation = gl.getAttribLocation(this.program, 'a_position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    gl.useProgram(this.program);
    this.timeLocation = gl.getUniformLocation(this.program, 'u_time');
    this.resolutionLocation = gl.getUniformLocation(this.program, 'u_resolution');
    this.mouseLocation = gl.getUniformLocation(this.program, 'u_mouse');
    this.mouseStrengthLocation = gl.getUniformLocation(this.program, 'u_mouseStrength');
    this.setStaticUniforms();
  }

  /**
   * Point the light at a viewport position.
   *
   * `x`/`y` are CSS pixels relative to the canvas. They are converted into the
   * shader's aspect-corrected uv space, which is normalised by *height* on both
   * axes and has its origin at the bottom-left.
   */
  setPointer(x: number, y: number, cssWidth: number, cssHeight: number): void {
    if (cssHeight <= 0) {
      return;
    }
    this.mouseTarget = [x / cssHeight, 1 - y / cssHeight];
    this.strengthTarget = this.config.mouseGlow.strength;

    // Avoid an initial sweep across the screen the first time the pointer is
    // seen: start the light where the cursor already is.
    if (this.mouse[0] < 0) {
      this.mouse = [...this.mouseTarget];
    }
  }

  /** Fade the pointer light out (cursor left the window, or coarse pointer). */
  clearPointer(): void {
    this.strengthTarget = 0;
  }

  /** Resize the backing buffer to the CSS size, scaled down for efficiency. */
  resize(cssWidth: number, cssHeight: number, devicePixelRatio: number): void {
    const scale = Math.min(devicePixelRatio, 1.5) * this.renderScale;
    const width = Math.max(1, Math.floor(cssWidth * scale));
    const height = Math.max(1, Math.floor(cssHeight * scale));

    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
      this.gl.viewport(0, 0, width, height);
    }
  }

  /** Draw a single frame for the given elapsed time (seconds). */
  render(timeSeconds: number): void {
    const gl = this.gl;
    this.easePointer();

    gl.uniform1f(this.timeLocation, timeSeconds);
    gl.uniform2f(this.resolutionLocation, this.canvas.width, this.canvas.height);
    gl.uniform2f(this.mouseLocation, this.mouse[0], this.mouse[1]);
    gl.uniform1f(this.mouseStrengthLocation, this.strength);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /** Move the light a fraction of the way towards the cursor, once per frame. */
  private easePointer(): void {
    const { ease } = this.config.mouseGlow;
    this.mouse = [
      this.mouse[0] + (this.mouseTarget[0] - this.mouse[0]) * ease,
      this.mouse[1] + (this.mouseTarget[1] - this.mouse[1]) * ease,
    ];
    this.strength += (this.strengthTarget - this.strength) * ease;
  }

  dispose(): void {
    const loseContext = this.gl.getExtension('WEBGL_lose_context');
    loseContext?.loseContext();
  }

  /** Upload the constant look parameters once (they never change per frame). */
  private setStaticUniforms(): void {
    const gl = this.gl;
    const { config, program } = this;
    const set1 = (name: string, value: number) =>
      gl.uniform1f(gl.getUniformLocation(program, name), value);
    const set3 = (name: string, value: readonly [number, number, number]) =>
      gl.uniform3f(gl.getUniformLocation(program, name), value[0], value[1], value[2]);

    set1('u_speed', config.speed);
    set1('u_scale', config.scale);
    set1('u_intensity', config.intensity);
    set1('u_contrast', config.contrast);
    set1('u_sharpness', config.sharpness);
    set1('u_mouseRadius', config.mouseGlow.radius);
    set3('u_tintLow', config.tintLow);
    set3('u_tintHigh', config.tintHigh);
  }

  private buildProgram(): WebGLProgram {
    const gl = this.gl;
    const vertex = this.compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = this.compileShader(gl.FRAGMENT_SHADER, buildFragmentShader(this.config));

    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(program);
      throw new Error(`Failed to link caustics program: ${log}`);
    }

    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    return program;
  }

  private compileShader(type: number, source: string): WebGLShader {
    const gl = this.gl;
    const shader = gl.createShader(type);
    if (!shader) {
      throw new Error('Unable to create shader.');
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`Failed to compile shader: ${log}`);
    }
    return shader;
  }
}
