export interface ColorGroup {
  title: string;
  tokens: string[];
}

export const COLOR_GROUPS: ColorGroup[] = [
  {
    title: 'Surfaces',
    tokens: ['bg', 'bg-elevated'],
  },
  {
    title: 'Text',
    tokens: ['ink', 'ink-soft', 'muted', 'muted-2'],
  },
  {
    title: 'Structure',
    tokens: ['border', 'shadow', 'line', 'line-strong'],
  },
  {
    title: 'Accents',
    tokens: ['accent', 'accent-ink', 'blue', 'pink'],
  },
  {
    title: 'Status',
    tokens: ['green', 'yellow', 'red'],
  },
  {
    title: 'Code',
    tokens: ['code-fn', 'code-str'],
  },
];
