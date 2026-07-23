export interface KeyDef {
  readonly id: string;
  readonly label: string;
  readonly w?: number; // key width in units (1 unit = one standard key pitch)
}

// ANSI 60% layout. Every row sums to 15 units, so the board stays rectangular.
export const KEY_ROWS: readonly (readonly KeyDef[])[] = [
  [
    { id: 'grave', label: '~' },
    { id: '1', label: '1' },
    { id: '2', label: '2' },
    { id: '3', label: '3' },
    { id: '4', label: '4' },
    { id: '5', label: '5' },
    { id: '6', label: '6' },
    { id: '7', label: '7' },
    { id: '8', label: '8' },
    { id: '9', label: '9' },
    { id: '0', label: '0' },
    { id: 'minus', label: '-' },
    { id: 'equal', label: '=' },
    { id: 'backspace', label: '⌫', w: 2 },
  ],
  [
    { id: 'tab', label: '⇥', w: 1.5 },
    { id: 'q', label: 'Q' },
    { id: 'w', label: 'W' },
    { id: 'e', label: 'E' },
    { id: 'r', label: 'R' },
    { id: 't', label: 'T' },
    { id: 'y', label: 'Y' },
    { id: 'u', label: 'U' },
    { id: 'i', label: 'I' },
    { id: 'o', label: 'O' },
    { id: 'p', label: 'P' },
    { id: 'bracketL', label: '[' },
    { id: 'bracketR', label: ']' },
    { id: 'backslash', label: '\\', w: 1.5 },
  ],
  [
    { id: 'caps', label: '⇪', w: 1.75 },
    { id: 'a', label: 'A' },
    { id: 's', label: 'S' },
    { id: 'd', label: 'D' },
    { id: 'f', label: 'F' },
    { id: 'g', label: 'G' },
    { id: 'h', label: 'H' },
    { id: 'j', label: 'J' },
    { id: 'k', label: 'K' },
    { id: 'l', label: 'L' },
    { id: 'semicolon', label: ';' },
    { id: 'quote', label: "'" },
    { id: 'enter', label: '⏎', w: 2.25 },
  ],
  [
    { id: 'lshift', label: '⇧', w: 2.25 },
    { id: 'z', label: 'Z' },
    { id: 'x', label: 'X' },
    { id: 'c', label: 'C' },
    { id: 'v', label: 'V' },
    { id: 'b', label: 'B' },
    { id: 'n', label: 'N' },
    { id: 'm', label: 'M' },
    { id: 'comma', label: ',' },
    { id: 'period', label: '.' },
    { id: 'slash', label: '/' },
    { id: 'rshift', label: '⇧', w: 2.75 },
  ],
  [
    { id: 'lctrl', label: 'CTRL', w: 1.25 },
    { id: 'win', label: '⌘', w: 1.25 },
    { id: 'lalt', label: 'ALT', w: 1.25 },
    { id: 'space', label: '', w: 6.25 },
    { id: 'ralt', label: 'ALT', w: 1.25 },
    { id: 'fn', label: 'FN', w: 1.25 },
    { id: 'menu', label: '☰', w: 1.25 },
    { id: 'rctrl', label: 'CTRL', w: 1.25 },
  ],
];

// Which physical key lights up for a given typed character (lower-cased first).
export const CHAR_TO_KEY: ReadonlyMap<string, string> = (() => {
  const map = new Map<string, string>();
  for (const c of 'abcdefghijklmnopqrstuvwxyz') map.set(c, c);
  for (const c of '0123456789') map.set(c, c);
  const pairs: readonly [string, string][] = [
    [' ', 'space'],
    ['\n', 'enter'],
    ['(', '9'],
    [')', '0'],
    ['{', 'bracketL'],
    ['[', 'bracketL'],
    ['}', 'bracketR'],
    [']', 'bracketR'],
    [';', 'semicolon'],
    [':', 'semicolon'],
    ["'", 'quote'],
    ['"', 'quote'],
    [',', 'comma'],
    ['<', 'comma'],
    ['.', 'period'],
    ['>', 'period'],
    ['/', 'slash'],
    ['?', 'slash'],
    ['=', 'equal'],
    ['+', 'equal'],
    ['-', 'minus'],
    ['_', 'minus'],
    ['`', 'grave'],
    ['~', 'grave'],
  ];
  for (const [char, id] of pairs) map.set(char, id);
  return map;
})();

export type TokenKind = 'keyword' | 'fn' | 'string' | 'tag' | 'attr' | 'num' | 'plain';

export interface CodeToken {
  readonly text: string;
  readonly kind: TokenKind;
}

// The markup typed onto the screen. Newlines are part of the text (rendered
// inside a <pre>); the token kinds drive the syntax colouring.
export const CODE_TOKENS: readonly CodeToken[] = [
  { text: '<h1>', kind: 'tag' },
  { text: "Hi, I'm Tomás", kind: 'plain' },
  { text: '</h1>', kind: 'tag' },
  { text: '\n', kind: 'plain' },
  { text: '<p>', kind: 'tag' },
  { text: 'Full Stack Developer', kind: 'plain' },
  { text: '</p>', kind: 'tag' },
];
