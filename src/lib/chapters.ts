export const chapters = [
  { id: 'opening', num: 'I', title: 'A little book before the year ends' },
  { id: 'hello', num: 'II', title: 'An unexpected hello' },
  { id: 'person', num: 'III', title: 'The kind of person you are' },
  { id: 'words', num: 'IV', title: 'A world built with words' },
  { id: 'journal', num: 'V', title: 'More than just words' },
  { id: 'wishes', num: 'VI', title: 'A little collection of wishes' },
  { id: 'letter', num: 'VII', title: 'A little note from Utsav' },
  { id: 'next', num: 'VIII', title: 'The next page' },
] as const

export type ChapterId = (typeof chapters)[number]['id']
