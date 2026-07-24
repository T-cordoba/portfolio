export type CausticsCommand =
  | { readonly type: 'init'; readonly canvas: OffscreenCanvas; readonly frameInterval: number }
  | {
      readonly type: 'resize';
      readonly cssWidth: number;
      readonly cssHeight: number;
      readonly devicePixelRatio: number;
    }
  | {
      readonly type: 'pointer';
      readonly x: number;
      readonly y: number;
      readonly cssWidth: number;
      readonly cssHeight: number;
    }
  | { readonly type: 'pointerLeave' }
  | { readonly type: 'frameInterval'; readonly value: number }
  | { readonly type: 'play' }
  | { readonly type: 'pause' }
  | { readonly type: 'still' };
