/**
 * 网站全局导航排序配置
 * 
 * 每个模块（tag）可定义多级分组的排序规则。
 * - key 是模块的 tag 名称
 * - levels 是各层级的排序数组，从外到内
 * - 未配置的模块自动使用字母排序
 * 
 * 要启用多级侧边栏，只需：
 * 1. 在下面添加模块配置
 * 2. 在文章 frontmatter 中添加 group 字段（数组）
 */

export interface NavOrderConfig {
  /** 多级排序：levels[0] 是第1层，levels[1] 是第2层，以此类推 */
  levels: string[][];
}

export const navOrder: Record<string, NavOrderConfig> = {

  // ==================== 翻转世界 ====================
  "翻转世界": {
    levels: [
      // 第1层：人物
      [
        "世界观",
        "何知言",
        "王铮",
        "林昭妈妈",
        "林昭",
        "梁之栋",
        "匿名读者",
      ],
      // 第2层：年龄阶段
      [
        "童年期",
        "青春期",
        "青年期",
        "壮年期",
        "中年期",
        "老年期",
      ],
    ],
  },

};

/**
 * 每个模块的子栏目排序
 * key = 模块目录名（slug），value = 子栏目显示名数组
 */
export const moduleCategoryOrder: Record<string, string[]> = {
  "awakening":    ["入门指南", "概念词典", "翻转世界", "中国女权史"],
  "portraits":    ["神话传说", "历史人物", "近代先驱", "当代榜样", "普通女性"],
  "rights":       ["职场权益", "婚姻家庭", "人身安全", "生育权益"],
  "records":      ["政策法规", "社会事件", "数据统计"],
  "growth":       ["身体健康", "心理健康", "书影推荐", "工具箱"],
  "perspectives": ["深度评论", "红黑榜", "国际观察"],
};
