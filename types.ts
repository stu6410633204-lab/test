
export enum Page {
  Home = 'หน้าแรก',
  Content = 'เนื้อหา',
  Quiz = 'แบบทดสอบย่อย',
  Games = 'สื่อเกม',
  Resources = 'แหล่งเรียนรู้',
  Contact = 'ติดต่อ',
}

export interface QuizQuestion {
  functionText: string;
  options: string[];
  correctAnswer: string;
}

export interface GamePair {
  function: string;
  derivative: string;
}
