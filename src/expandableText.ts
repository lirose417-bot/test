export const TEXT_FONT_SIZE = 14;
export const MORE_FONT_SIZE = 12;
export const ICON_SIZE = 12;
export const LINE_HEIGHT = 18;
export const ELLIPSIS_MORE_GAP = 8;

export interface ExpandableTextDefaults {
  maxLines: number;
  text: string;
  moreText: string;
  iconSrc: string;
}

export const DEFAULTS: ExpandableTextDefaults = {
  maxLines: 3,
  text: '',
  moreText: '查看更多',
  iconSrc: ''
};

export function toPositiveInteger(value: unknown, fallback: number): number {
  const numberValue = Number.parseInt(String(value), 10);

  if (!Number.isFinite(numberValue) || numberValue < 1) {
    return fallback;
  }

  return numberValue;
}

export function trimTail(value: unknown): string {
  return String(value || '').replace(/[\s\u3000，。,.、；;：:！!？?]+$/g, '');
}

export function findBestFitText(text: string, fits: (candidate: string) => boolean): string {
  const source = String(text || '');
  let low = 0;
  let high = source.length;
  let best = '';

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const candidate = trimTail(source.slice(0, middle));

    if (fits(candidate)) {
      best = candidate;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return best;
}

export function createDefaultIcon(): string {
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">' +
      '<path d="M4.5 3 7.5 6 4.5 9" fill="none" stroke="#1677ff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>'
  );
}
