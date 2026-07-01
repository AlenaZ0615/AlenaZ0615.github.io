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
    desc: "女性主义入门第一课，帮你建立认知，理解核心概念与议题，迈出觉醒第一步。",
    tags: ["入门指南","性转实验室","基础概念", "核心议题", "理论流派"],
    color: "#f97316",
  },
  {
    icon: "⚖️",
    name: "她·维权",
    slug: "rights",
    desc: "中国女性的权益工具箱——职场、婚姻、安全、生育，遇到问题时知道该怎么办。",
    tags: ["职场权益", "婚姻家庭", "人身安全", "生育权益", "维权指南"],
    color: "#2563eb",
  },
  {
    icon: "📋",
    name: "她·记录",
    slug: "records",
    desc: "中国女性权益档案库——客观记录政策变迁、社会事件与数据，不站队，只存档。",
    tags: ["政策法规", "社会事件", "数据统计", "时间线档案"],
    color: "#dc2626",
  },
  {
    icon: "🌿",
    name: "她·成长",
    slug: "growth",
    desc: "成为更好的自己——关照身心，阅读好书，观看好剧，在他人故事中获得力量。",
    tags: ["人物故事", "身心健康", "书单推荐", "影视推荐", "自我成长"],
    color: "#10b981",
  },
  {
    icon: "🔭",
    name: "她·视野",
    slug: "perspectives",
    desc: "用女性视角看世界——解读影视文化，评论社会热点，借鉴国际经验，拓展认知边界。",
    tags: ["影视评论", "红黑榜", "国际视野", "深度思考"],
    color: "#8b5cf6",
  },
];