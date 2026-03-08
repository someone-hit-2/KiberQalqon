/**
 * Internet xavfsizligi bo'yicha testlar
 */
export type TestQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

export const TEST_QUESTIONS: TestQuestion[] = [
  {
    id: "1",
    question: "Internetda noma'lum odam sizdan telefon raqamingizni so'rasa, nima qilasiz?",
    options: [
      "Beraman",
      "Bermayman va ota-onamga aytaman",
      "Yolg'on raqam beraman",
    ],
    correctIndex: 1,
  },
  {
    id: "2",
    question: "Shubhali link qayerda paydo bo'lishi mumkin?",
    options: [
      "Faqat spam xabarlarda",
      "E-posta, xabarlar va saytlarda",
      "Hech qaerda",
    ],
    correctIndex: 1,
  },
  {
    id: "3",
    question: "Parol qanday bo'lishi kerak?",
    options: [
      "Oson eslab qolish uchun qisqa",
      "Kuchli: harflar, raqamlar va maxsus belgilar bilan",
      "Do'stim ham bilishi kerak",
    ],
    correctIndex: 1,
  },
  {
    id: "4",
    question: "Internetda sizni bezovta qiladigan narsa ko'rsangiz, nima qilasiz?",
    options: [
      "O'zim hal qilaman",
      "Ota-onamga yoki o'qituvchiga aytaman",
      "Hech narsa qilmayman",
    ],
    correctIndex: 1,
  },
  {
    id: "5",
    question: "Noma'lum odam sizga sovg'a yuborishni taklif qilsa?",
    options: [
      "Qabul qilaman",
      "Qabul qilmayman va ota-onamga aytaman",
      "Sir saqlab qolaman",
    ],
    correctIndex: 1,
  },
];
