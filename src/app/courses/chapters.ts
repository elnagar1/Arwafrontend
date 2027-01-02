export interface LocalizedText {
  ar: string;
  en: string;
}

/** Chapters 1 to 7 of the Ministry textbook, in order. */
export const CHAPTERS: LocalizedText[] = [
  { ar: 'تكنولوجيا المعلومات والمجتمع', en: 'Information Technology and Society' },
  { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
  { ar: 'تطبيقات الويب', en: 'Web Applications' },
  { ar: 'تصميم الويب والوسائط', en: 'Web Design and Media' },
  { ar: 'جمع البيانات وتنقيتها', en: 'Collecting and Cleaning Data' },
  { ar: 'التحليل والتواصل', en: 'Analysis and Communication' },
  { ar: 'التعلم الآلي والذكاء الاصطناعي', en: 'Machine Learning and AI' }
];
