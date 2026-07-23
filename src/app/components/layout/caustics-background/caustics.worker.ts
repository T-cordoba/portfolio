/// <reference lib="webworker" />
import { CausticsRenderer } from './caustics-renderer';
import type { CausticsCommand } from './caustics-protocol';

let renderer: CausticsRenderer | undefined;
let timer: ReturnType<typeof setInterval> | undefined;
let frameInterval = 1000 / 30;

// Shader time accumulates across pauses, so returning to the tab resumes the
// drift instead of snapping the water back to its t=0 state.
let elapsed = 0;
let resumedAt = 0;

function currentTime(): number {
  return timer === undefined ? elapsed : elapsed + performance.now() - resumedAt;
}

function draw(): void {
  renderer?.render(currentTime() / 1000);
}

function pause(): void {
  if (timer === undefined) {
    return;
  }
  elapsed += performance.now() - resumedAt;
  clearInterval(timer);
  timer = undefined;
}

function play(): void {
  if (timer !== undefined || !renderer) {
    return;
  }
  resumedAt = performance.now();
  timer = setInterval(draw, frameInterval);
}

addEventListener('message', (event: MessageEvent<CausticsCommand>) => {
  const command = event.data;

  switch (command.type) {
    case 'init':
      frameInterval = command.frameInterval;
      try {
        renderer = new CausticsRenderer(command.canvas);
      } catch {
        renderer = undefined;
      }
      break;
    case 'resize':
      renderer?.resize(command.cssWidth, command.cssHeight, command.devicePixelRatio);
      break;
    case 'pointer':
      renderer?.setPointer(command.x, command.y, command.cssWidth, command.cssHeight);
      break;
    case 'pointerLeave':
      renderer?.clearPointer();
      break;
    case 'frameInterval':
      frameInterval = command.value;
      if (timer !== undefined) {
        pause();
        play();
      }
      break;
    case 'play':
      play();
      break;
    case 'pause':
      pause();
      break;
    case 'still':
      pause();
      draw();
      break;
  }
});
