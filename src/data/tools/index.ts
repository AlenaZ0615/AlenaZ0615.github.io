export interface ToolMeta {
  id: string;
  category: string;
  emoji: string;
  title: string;
  description: string;
}

export const toolCategories = [
  { id: "body", label: "🏃 身体类", color: "#10b981", desc: "关照你的身体，科学了解自己" },
  { id: "finance", label: "💰 财务类", color: "#f59e0b", desc: "掌握经济独立的实用技能" },
  { id: "relation", label: "💬 关系类", color: "#ec4899", desc: "在关系中守住边界、活出自我" },
  { id: "decision", label: "📋 决策类", color: "#8b5cf6", desc: "人生路口，帮你理清思路" },
];

export const tools: ToolMeta[] = [
  // ── 身体类 ──
  { id: "bmi", category: "body", emoji: "📐", title: "BMI 计算器", description: "算BMI值，看体型分类，并给出你的健康体重范围与女性体脂参考" },
  { id: "bmr", category: "body", emoji: "🔥", title: "基础代谢计算", description: "了解每日热量消耗，科学管理体重" },
  { id: "cycle", category: "body", emoji: "🩸", title: "月经周期预测", description: "预测下次经期、排卵期和安全期窗口" },
  { id: "symptom", category: "body", emoji: "📋", title: "经期症状自查", description: "记录经期症状，获取护理建议" },
  { id: "body-fat", category: "body", emoji: "📏", title: "体脂率估算", description: "输入身体围度，用 US Navy 公式估算体脂率" },
  { id: "daily-water", category: "body", emoji: "🥤", title: "每日饮水量计算", description: "根据体重和活动量算出你每天该喝多少水" },

  // ── 财务类 ──
  { id: "compound-interest", category: "finance", emoji: "📈", title: "复利计算器", description: "算算本金加定投，时间 + 复利能带来多少收益" },
  { id: "savings-goal", category: "finance", emoji: "🎯", title: "储蓄目标分解器", description: "设定目标，把大目标拆成每月每周的小步骤" },
  { id: "asset-allocation", category: "finance", emoji: "🏦", title: "理财配置建议", description: "根据年龄、风险偏好生成个性化资产配置方案" },
  { id: "52-week-savings", category: "finance", emoji: "💳", title: "52周存钱挑战", description: "生成个性化存钱计划，每周递增轻松攒钱" },
  { id: "living-cost", category: "finance", emoji: "🏠", title: "独居成本计算器", description: "算算一个人住每月到底要花多少钱" },
  { id: "income-split", category: "finance", emoji: "🧮", title: "收入分类规划", description: "输入月收入，按 3/4/5 账户法算建议分配，生活刚性开支可按你的实际情况改" },

  // ── 关系类 ──
  { id: "boundary-check", category: "relation", emoji: "🛡️", title: "边界感检测", description: "10 道情境题，测出你在关系中的边界健康度" },
  { id: "communication-style", category: "relation", emoji: "💬", title: "沟通风格测试", description: "5 道情境题，测出你的日常沟通风格类型" },
  { id: "emotion-labor", category: "relation", emoji: "🫧", title: "情绪劳动评估", description: "记录日常情绪劳动场景，评估你的隐形负担" },
  { id: "social-energy", category: "relation", emoji: "🔋", title: "社交能量测试", description: "测测你是内向还是外向，需要多少独处时间" },
  { id: "relation-satisfaction", category: "relation", emoji: "💑", title: "关系满意度量表", description: "评估你当前一段重要关系的状态" },
  { id: "conflict-style", category: "relation", emoji: "🎭", title: "冲突处理风格", description: "测你在冲突中是回避/妥协/竞争/合作" },

  // ── 决策类 ──
  { id: "pros-cons", category: "decision", emoji: "⚖️", title: "利弊分析器", description: "列出利弊并加权评分，帮你看清决策全貌" },
  { id: "decision-tree", category: "decision", emoji: "🌳", title: "决策树分析", description: "拆解选项和后果，把复杂决策变成清晰路径" },
  { id: "time-matrix", category: "decision", emoji: "⏰", title: "时间管理矩阵", description: "按紧急/重要分类任务（艾森豪威尔矩阵）" },
];

export function getToolById(id: string): ToolMeta | undefined {
  return tools.find(t => t.id === id);
}
