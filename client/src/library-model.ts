export type Status = 'To read' | 'Reading' | 'Finished';
export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  status: Status;
  notes: string;
  addedAt: string;
  filePath?: string;
  fileName?: string;
  fileType?: string;
};
export type Form = Pick<Book, 'title' | 'author' | 'category' | 'status' | 'notes'>;
export const empty: Form = {
  title: '',
  author: '',
  category: '',
  status: 'To read',
  notes: '',
};
export const filters = ['All books', 'To read', 'Reading', 'Finished'] as const;
const palettes = [
  ['#b57353', '#edc4a5'],
  ['#426e72', '#b5dad7'],
  ['#6a5d80', '#d2c5de'],
  ['#a3774b', '#ead6a9'],
  ['#6d784d', '#d9d7a4'],
  ['#6b738e', '#c6d0df'],
];
export function palette(title: string) {
  return palettes[
    [...title].reduce((n, c) => n + c.charCodeAt(0), 0) % palettes.length
  ];
}
