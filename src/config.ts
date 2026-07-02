export interface ModuleInfo {
  icon: string;
  name: string;
  slug: string;
  desc: string;
  tags: string[];
  color: string;
}

export const modules: ModuleInfo[] = [
  {
    icon: "🌱",
    name: "她·觉醒",
    slug: "awakening",
    desc: "女性主义入门第一课——澄清误解，厘清概念，迈出觉醒第一步。",
    tags: ["入门指南", "核心概念", "性转实验室", "中国女权史"],
    color: "#f97316",
  },
  {
    icon: "👥",
    name: "她·群像",
    slug: "portraits",
    desc: "从神话到现实，从先驱到普通人——她们的故事，就是女性的历史。",
    tags: ["神话传说", "历史人物", "近代先驱", "当代榜样", "普通女性"],
    color: "#ec4899",
  },
  {
    icon: "⚖️",
    name: "她·维权",
    slug: "rights",
    desc: "中国女性的权益工具箱——职场、婚姻、安全、生育，遇到问题不慌。",
    tags: ["法律常识", "职场权益", "婚姻家庭", "人身安全", "生育权益"],
    color: "#2563eb",
  },
  {
    icon: "📋",
    name: "她·记录",
    slug: "records",
    desc: "中国女性权益档案库——客观记录政策、事件与数据，不站队，只存档。",
    tags: ["政策法规", "社会事件", "数据统计", "时间线档案"],
    color: "#dc2626",
  },
  {
    icon: "🌿",
    name: "她·成长",
    slug: "growth",
    desc: "关照身心，阅读观影，在真实的生活提案中，成为更完整的自己。",
    tags: ["身心健康", "书影推荐", "生活提案"],
    color: "#10b981",
  },
  {
    icon: "🔭",
    name: "她·视野",
    slug: "perspectives",
    desc: "用女性视角看世界——深度评论文化与品牌，观察国际，拓展认知边界。",
    tags: ["深度评论", "红黑榜", "国际观察"],
    color: "#8b5cf6",
  },
];