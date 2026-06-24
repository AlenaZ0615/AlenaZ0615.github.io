// ====== 趣味测试共享类型 ======

/** 一个选项 */
export interface QuizOption {
  text: string;
  /** 每个选项对各 Result 的加分，长度必须等于 results 数组长度 */
  points: number[];
}

/** 一道题目 */
export interface QuizQuestion {
  q: string;
  options: QuizOption[];
}

/** 一个测试结果 */
export interface QuizResult {
  id: string;
  name: string;
  avatar: string;
  tagline: string;
  desc: string;
  traits: string[];
  color: string;
}

/** 一个测试的完整元数据 */
export interface QuizMeta {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  emoji: string;
  coverColor: string;
  questions: QuizQuestion[];
  results: QuizResult[];
}
