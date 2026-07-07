const { Story } = require("./node_modules/inkjs/dist/ink-full.js");
const fs = require("fs");

const jsonStr = fs.readFileSync("public/ink-stories/foot-binding.json", "utf-8");

// 测试字符串
try {
  const s = new Story(jsonStr);
  console.log("字符串 ✓");
  const txt = s.Continue();
  console.log("  text:", txt.slice(0, 40));
  console.log("  choices:", s.currentChoices?.length);
} catch(e) {   console.log("字符串 ✗", e.message); }

// 测试对象并逐步输出
try {
  const s = new Story(JSON.parse(jsonStr));
  console.log("\n逐步输出：");
  let i = 0;
  while (s.canContinue && i < 20) {
    const txt = s.Continue();
    i++;
    console.log(`  [${i}] "${txt.slice(0, 50)}" choices:${s.currentChoices?.length}`);
    if (s.currentChoices?.length > 0) break;
  }
  if (s.currentChoices?.length > 0) {
    console.log("  选项1:", s.currentChoices[0].text);
    s.ChooseChoiceIndex(0);
    console.log("  选后文本:", s.Continue().slice(0, 50));
    console.log("  后续选项:", s.currentChoices?.length);
  }
} catch(e) { console.log("对象 ✗", e.message); }
