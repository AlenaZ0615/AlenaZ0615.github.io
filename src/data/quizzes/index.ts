import type { QuizMeta } from "./types";
import { ancientWomen } from "./ancient-women";
import { sheEconomy } from "./she-economy";
import { workplaceBias } from "./workplace-bias";
import { marriageView } from "./marriage-view";
import { genderAwareness } from "./gender-awareness";
import { soloPower } from "./solo-power";

/** 所有测试的注册表，新增测试只需在这里加一行 */
export const quizzes: QuizMeta[] = [
  ancientWomen,
  sheEconomy,
  workplaceBias,
  marriageView,
  genderAwareness,
  soloPower,
];

/** 根据 slug 获取单个测试 */
export function getQuizBySlug(slug: string): QuizMeta | undefined {
  return quizzes.find((q) => q.slug === slug);
}
