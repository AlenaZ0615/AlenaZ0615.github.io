/** 互动故事闯关 — 数据注册表 */
/** 仅包含 Ink 交互式故事 */

export interface InkEnding {
  /** Ink 故事中的节点名字，如 "ending_speaker" */
  path: string;
  /** 结局中文显示名，如 "宣讲者" */
  name: string;
}

export interface InkStoryEntry {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
  /** Ink 源文件路径 */
  inkSrc: string;
  /** 对应的博客文章链接（可选） */
  href?: string;
  /** 所有可能的结局路径 */
  endings: InkEnding[];
  /** 唯一结局数量（去重后的 name 数量），auto-calculated */
  uniqueEndingCount?: number;
}

export interface StoryCategory {
  id: string;
  name: string;
  emoji: string;
  subtitle: string;
  stories: InkStoryEntry[];
}

function calcUniqueCount(endings: InkEnding[]): number {
  return new Set(endings.map(e => e.name)).size;
}

export const storyCategories: StoryCategory[] = [
  {
    id: "body",
    name: "身体自主",
    emoji: "🦶",
    subtitle: "缠足的千年枷锁，一代代女性用双脚走出的抗争史。",
    stories: [
      {
        id: "no-foot-binding",
        title: "不缠足",
        subtitle: "阿英的一生——觉醒之路",
        emoji: "🏃‍♀️",
        color: "#ec4899",
        inkSrc: "/ink-stories/不缠足.ink",
        href: "/blog/awakening/中国女权史/不缠足/",
        endings: [
          { path: "ending_bigfoot", name: "大脚婆" },
          { path: "ending_companion", name: "同行者" },
          { path: "ending_companion_escape", name: "平静者" },
          { path: "ending_speaker", name: "宣讲者" },
          { path: "ending_speaker_escape", name: "宣讲者" },
          { path: "ending_awakening", name: "觉醒之母" },
          { path: "ending_door", name: "留门者" },
          { path: "ending_silent", name: "沉默者" },
        ],
      },
    ],
  },
  {
    id: "education",
    name: "教育之路",
    emoji: "📚",
    subtitle: "女孩走进教室的权利，是一代代人争来的。",
    stories: [
      {
        id: "education-right",
        title: "受教育权",
        subtitle: "每一个女孩推开校门的力量",
        emoji: "📖",
        color: "#f97316",
        inkSrc: "/ink-stories/受教育权.ink",
        href: "/blog/awakening/中国女权史/受教育权/",
        endings: [
          { path: "ending_teacher", name: "开蒙者" },
          { path: "ending_founder", name: "办学人" },
          { path: "ending_writer", name: "执笔者" },
          { path: "ending_mother_teacher", name: "母女书" },
          { path: "ending_mother_silent", name: "沉默者" },
          { path: "ending_late_bloom", name: "迟读者" },
        ],
      },
      {
        id: "edu-equality",
        title: "教育平权",
        subtitle: "读书的路，不能只走一半",
        emoji: "🎓",
        color: "#c0392b",
        inkSrc: "/ink-stories/教育平权.ink",
        href: "/blog/awakening/中国女权史/教育平权/",
        endings: [
          { path: "ending_pioneer", name: "开路人" },
          { path: "ending_student", name: "读书人" },
          { path: "ending_gate", name: "推门者" },
          { path: "ending_still_outside", name: "门外者" },
          { path: "ending_mother_letter", name: "母女书" },
          { path: "ending_mother_silent", name: "沉默者" },
        ],
      },
    ],
  },
  {
    id: "marriage",
    name: "婚姻自由",
    emoji: "💍",
    subtitle: "从「父母之命」到「我愿意」——这条路有多远。",
    stories: [
      {
        id: "marriage-freedom",
        title: "婚姻自由",
        subtitle: "她的婚姻，谁说了算？",
        emoji: "💕",
        color: "#db2777",
        inkSrc: "/ink-stories/婚姻自由.ink",
        endings: [
          { path: "ending_save_mother", name: "还她一个晚年" },
          { path: "ending_teacher_forever", name: "点亮火种" },
          { path: "ending_come_back_but_not_ready", name: "迷失在城门口" },
          { path: "ending_deserted", name: "沉默的一生" },
        ],
      },
    ],
  },
  {
    id: "body-rights",
    name: "身体与安全",
    emoji: "🛡️",
    subtitle: "对身体和家暴说“不”——这些权利，是一代代女性用伤痕换来的。",
    stories: [
      {
        id: "body-autonomy",
        title: "身体自主权",
        subtitle: "我的身体，谁做主？",
        emoji: "🤲",
        color: "#ec4899",
        inkSrc: "/ink-stories/身体自主权.ink",
        href: "/blog/awakening/中国女权史/身体自主权/",
        endings: [
          { path: "被缠住的她", name: "被缠住的她" },
          { path: "半步的人", name: "半步的人" },
          { path: "身体第一决定人", name: "身体第一决定人" },
        ],
      },
      {
        id: "anti-violence",
        title: "反家暴",
        subtitle: "2016，迈出那道门",
        emoji: "🚪",
        color: "#dc2626",
        inkSrc: "/ink-stories/反家暴.ink",
        href: "/blog/awakening/中国女权史/反家暴/",
        endings: [
          { path: "门内的沉默", name: "门内的沉默" },
          { path: "撤回的人", name: "撤回的人" },
          { path: "拿到保护令的人", name: "拿到保护令的人" },
        ],
      },
      {
        id: "dv-handbook",
        title: "家暴应对",
        subtitle: "你不是一个人在战斗",
        emoji: "🛡️",
        color: "#dc2626",
        inkSrc: "/ink-stories/家暴应对.ink",
        href: "/blog/rights/婚姻家庭/家暴完全应对手册/",
        endings: [
          { path: "ending_silent", name: "门内的沉默" },
          { path: "ending_withdraw", name: "撤回的人" },
          { path: "ending_order_holder", name: "持令而立的她" },
          { path: "ending_leave", name: "走出门的人" },
        ],
      },
    ],
  },
  {
    id: "public-rights",
    name: "劳动与公民权",
    emoji: "🗳️",
    subtitle: "从地契上的名字到投票圈、从工分到职场——她们在公共领域争来的位置。",
    stories: [
      {
        id: "property-inheritance",
        title: "财产继承权",
        subtitle: "娘的陪嫁，能不能写我的名",
        emoji: "🏠",
        color: "#2563eb",
        inkSrc: "/ink-stories/财产继承权.ink",
        href: "/blog/awakening/中国女权史/财产继承权/",
        endings: [
          { path: "沉默的继承者", name: "沉默的继承者" },
          { path: "纸上的名字", name: "纸上的名字" },
          { path: "名下有地的人", name: "名下有地的人" },
        ],
      },
      {
        id: "suffrage",
        title: "参政权",
        subtitle: "1953，第一次走向投票箱",
        emoji: "🗳️",
        color: "#7c3aed",
        inkSrc: "/ink-stories/参政权.ink",
        href: "/blog/awakening/中国女权史/参政权/",
        endings: [
          { path: "未开口的人", name: "未开口的人" },
          { path: "画了圈的人", name: "画了圈的人" },
          { path: "叩门者", name: "叩门者" },
          { path: "议事厅外的声音", name: "议事厅外的声音" },
        ],
      },
      {
        id: "right-to-exist",
        title: "存在权",
        subtitle: "她们的故事，该被写进课本吗",
        emoji: "📖",
        color: "#0891b2",
        inkSrc: "/ink-stories/存在权.ink",
        href: "/blog/awakening/中国女权史/存在权/",
        endings: [
          { path: "被淡化的她", name: "被淡化的她" },
          { path: "她在", name: "她在" },
          { path: "写进纸里的人", name: "写进纸里的人" },
        ],
      },
      {
        id: "labor-protection",
        title: "女工劳动保护",
        subtitle: "丝厂里的十三条",
        emoji: "🧵",
        color: "#059669",
        inkSrc: "/ink-stories/女工劳动保护.ink",
        href: "/blog/awakening/中国女权史/女工劳动保护/",
        endings: [
          { path: "被磨损的身体", name: "被磨损的身体" },
          { path: "撑起保护的人", name: "撑起保护的人" },
        ],
      },
      {
        id: "equal-pay",
        title: "同工同酬",
        subtitle: "工分簿上的七分与十分",
        emoji: "⚖️",
        color: "#d97706",
        inkSrc: "/ink-stories/同工同酬.ink",
        href: "/blog/awakening/中国女权史/同工同酬/",
        endings: [
          { path: "少一半的工分", name: "少一半的工分" },
          { path: "西沟村的工分", name: "西沟村的工分" },
          { path: "写进账本的人", name: "写进账本的人" },
          { path: "较真的人", name: "较真的人" },
        ],
      },
      {
        id: "workplace-anti-discrimination",
        title: "职场反歧视",
        subtitle: "面试被问婚育，怎么答",
        emoji: "💼",
        color: "#db2777",
        inkSrc: "/ink-stories/职场反歧视.ink",
        href: "/blog/awakening/中国女权史/职场反歧视/",
        endings: [
          { path: "被问退的人", name: "被问退的人" },
          { path: "母职惩罚", name: "母职惩罚" },
          { path: "把门推开的人", name: "把门推开的人" },
          { path: "较真的人", name: "较真的人" },
        ],
      },
      {
        id: "workplace-rights-handbook",
        title: "职场维权",
        subtitle: "你的劳动，不该因性别打折",
        emoji: "⚖️",
        color: "#db2777",
        inkSrc: "/ink-stories/职场维权.ink",
        href: "/blog/rights/职场权益/薪资谈判与同工同酬/",
        endings: [
          { path: "ending_silent", name: "沉默的价码" },
          { path: "ending_withdraw", name: "撤回的人" },
          { path: "ending_justice", name: "讨回公道的人" },
          { path: "ending_turn_away", name: "转身的人" },
        ],
      },
    ],
  },
];

// 计算每个故事的唯一结局数量
export function getUniqueEndingCount(story: InkStoryEntry): number {
  return calcUniqueCount(story.endings);
}

/** 获取所有故事的扁平列表 */
export function getAllStories(): InkStoryEntry[] {
  return storyCategories.flatMap(c => c.stories);
}

/** 根据 id 查找故事 */
export function getStoryById(id: string): InkStoryEntry | undefined {
  return getAllStories().find(s => s.id === id);
}
