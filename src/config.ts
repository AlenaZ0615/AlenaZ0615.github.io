export interface ModuleInfo {
  icon: string;
  name: string;
  slug: string;
  desc: string;
  tags: string[];
  color: string;
}

// ── 隐私友好分析（Umami / Plausible）。默认关闭，填好参数后把 enabled 改为 true 即生效。
// Umami: 去 https://umami.is 注册（或自托管），创建站点后拿到脚本地址与 website id。
// Plausible: 去 https://plausible.io 注册，拿到脚本地址与站点域名。
export const analytics = {
  umami: { enabled: false, src: "", id: "" },
  plausible: { enabled: false, src: "", domain: "" },
};

export const modules: ModuleInfo[] = [
  {
    icon: "🌱",
    name: "她·觉醒",
    slug: "awakening",
    desc: "女性主义入门第一课——澄清误解，厘清概念，迈出觉醒第一步。",
    tags: ["入门指南", "概念词典", "翻转世界", "中国女权史"],
    color: "#f97316",
  },
  {
    icon: "👥",
    name: "她·群像",
    slug: "portraits",
    desc: "从神话到现实，从先驱到普通人——她们的故事，就是女性的历史。",
    tags: ["神话传说", "历史人物", "近代先驱", "当代榜样", "人间微光"],
    color: "#ec4899",
  },
  {
    icon: "⚖️",
    name: "她·维权",
    slug: "rights",
    desc: "中国女性的权益工具箱——职场、婚姻、安全、生育，遇到问题不慌。",
    tags: ["职场权益", "婚姻家庭", "人身安全", "生育权益"],
    color: "#2563eb",
  },
  {
    icon: "📋",
    name: "她·记录",
    slug: "records",
    desc: "中国女性权益档案库——客观记录政策、事件与数据，不站队，只存档。",
    tags: ["政策法规", "社会事件", "数据统计"],
    color: "#dc2626",
  },
  {
    icon: "🌿",
    name: "她·成长",
    slug: "growth",
    desc: "自我赋能的一站：身体健康的科学自护（武装身体），心理健康的情绪安顿（安顿内心），书影阅听的眼界拓展（武装头脑）。在真实的生活里，成为更完整的自己。",
    tags: ["身体健康", "心理健康", "书影推荐", "工具箱"],
    color: "#10b981",
  },
  {
    icon: "🔭",
    name: "她·视野",
    slug: "perspectives",
    desc: "用女性视角看世界——深度评论文化与品牌，观察国际，拓展认知边界。",
    tags: ["深度评论", "红黑榜", "国际观察","语言权力"],
    color: "#8b5cf6",
  },
];