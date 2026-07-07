import { Story } from "./node_modules/inkjs/dist/ink-full.js";
import fs from "fs";

const jsonStr = fs.readFileSync("public/ink-stories/foot-binding.json", "utf-8");
const json = JSON.parse(jsonStr);

// 试试传入字符串
try {
  const s1 = new Story(jsonStr);
  console.log("字符串构造：", s1.Continue().slice(0, 40));
  console.log("选项数：", s1.currentChoices?.length);
} catch (e) {
  console.log("字符串构造失败：", e.message);
}

// 试试传入对象
try {
  const s2 = new Story(json);
  console.log("\n对象构造：", s2.Continue().slice(0, 40));
  console.log("选项数：", s2.currentChoices?.length);
} catch (e) {
  console.log("对象构造失败：", e.message);
}
