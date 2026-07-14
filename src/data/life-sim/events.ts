/**
 * 水月国 · 人生模拟器 — 事件数据
 *
 * 使用说明：
 * 1. SIMPLE_EVENTS: 无选项事件（触发后自动执行，展示文案 + 属性变化）
 * 2. CHOICE_EVENTS: 选项事件（玩家选择不同分支，影响不同属性）
 *
 * 每个事件字段说明：
 * - id: 唯一标识
 * - title: 弹窗标题
 * - text: 事件文案（支持换行）
 * - stages: 在哪些人生阶段可触发 ["童年期","少年期","青春期","青年期","壮年期","中年期","老年期"]
 * - condition: 触发条件（playerState 为参数，返回 boolean），不填则无条件
 * - probability: 触发概率 0-1，不填则使用默认值
 * - effects: 属性变化（choice 事件的 effects 在每个选项里）
 *
 * 属性字段：health, strength, intelligence, charm, wealth, reputation, familyEstate
 */

export interface SimpleEvent {
  id: string;
  type: "simple";
  title: string;
  text: string | ((m: any) => string);
  stages: string[];
  effects: Partial<StatEffects>;
  flavor?: string;
  /** 触发条件函数，返回 true 才触发 */
  condition?: (state: any) => boolean;
  /** 触发概率 0-1，默认使用引擎配置 */
  probability?: number;
}

export interface ChoiceEvent {
  id: string;
  type: "choice";
  title: string;
  text: string | ((m: any) => string);
  stages: string[];
  /** 适用关系：husband=妻人, son=娚儿, parent=父/母, friend=朋友 */
  roles?: string[];
  choices: EventChoice[];
  /** 触发后是否必须选择（否则不可关闭） */
  forceChoice?: boolean;
}

export interface EventChoice {
  label: string;
  effects: Partial<StatEffects>;
  /** 选择后的反馈文案 */
  response: string;
  /** 该选项的权重（默认 1，越大越容易被 AI 推荐显示在前） */
  weight?: number;
}

export interface StatEffects {
  health: number;
  strength: number;
  intelligence: number;
  charm: number;
  wealth: number;
  reputation: number;
  familyEstate: number;
  energy: number;
}

/** 人生阶段映射（用于 stages 字段） */
export const LIFE_STAGE_NAMES = [
  "童年期", "少年期", "青春期",
  "青年期", "壮年期", "中年期", "老年期",
] as const;

// ============================================================
//  示例事件 — 你可以在这里自由增删改
//  格式参考下面的例子，按阶段分类即可
// ============================================================

export const SIMPLE_EVENTS: SimpleEvent[] = [
  // ── 童年期 ──
  {
    id: "child_learn_walk",
    type: "simple",
    title: "学步",
    text: "你跌跌撞撞学会了走路。母亲在旁边拍手鼓励，父亲紧张地张着双臂随时准备接住你。",
    stages: ["童年期"],
    effects: { health: 2, strength: 3 },
    flavor: "你迈出了人生的第一步。",
  },
  {
    id: "child_sick",
    type: "simple",
    title: "生病",
    text: "你生了一场小病，父亲整夜守在床边照顾你。你迷迷糊糊中感觉到他温暖的手。",
    stages: ["童年期"],
    effects: { health: -3, charm: 1 },
    flavor: "病好之后，你似乎更依赖父亲了。",
  },
  {
    id: "child_neighbor_praise",
    type: "simple",
    title: "邻居的夸奖",
    text: "邻居家的大婶来串门，夸你长得机灵。『这孩子一看就是有出息的。』母亲听了笑得合不拢嘴。",
    stages: ["童年期"],
    effects: { charm: 2, reputation: 1 },
  },

  // ── 少年期 ──
  {
    id: "teen_exam_top",
    type: "simple",
    title: "考试第一",
    text: "学堂的月考成绩出来了，你考了全班第一。女先生当众表扬了你，让你给同学们分享学习心得。",
    stages: ["少年期"],
    effects: { knowledge: 5, reputation: 3 },
  },
  {
    id: "teen_crush_letter",
    type: "simple",
    title: "情书",
    text: "隔壁班的娚生偷偷往你的书里夹了一封信，字迹工整，措辞腼腆。你看了有点好笑，又有点心跳。",
    stages: ["少年期", "青春期"],
    effects: { charm: 3 },
    flavor: "你把信夹回了他的书里——没有回复。",
  },
  {
    id: "teen_debate",
    type: "simple",
    title: "辩论赛",
    text: "学堂举办辩论赛，你代表班级出战。辩题是「女子是否应当读书」。你引经据典，说得对方哑口无言。",
    stages: ["少年期", "青春期"],
    effects: { knowledge: 4, reputation: 5, charm: 2 },
  },

  // ── 青春期 ──
  {
    id: "youth_first_job",
    type: "simple",
    title: "第一份工作",
    text: "你通过了城里一家商号的面试，成为了一名见习账房。虽然薪水微薄，但这是你独立的第一步。",
    stages: ["青春期", "青年期"],
    effects: { wealth: 15, reputation: 5, knowledge: 3 },
  },
  {
    id: "youth_mentor",
    type: "simple",
    title: "贵人相助",
    text: "一位女掌柜看中了你的才干，主动提出要带你学做生意。『你有天赋，别浪费了。』她的话让你备受鼓舞。",
    stages: ["青春期", "青年期", "壮年期"],
    effects: { knowledge: 5, wealth: 10, reputation: 8 },
  },
  {
    id: "youth_festival",
    type: "simple",
    title: "上元灯会",
    text: "上元节，城里办了盛大的灯会。你约了几个朋友一起去看花灯。街上人来人往，热闹非凡。你在猜灯谜的摊子上赢了一盏兔子灯。",
    stages: ["青春期", "青年期", "壮年期"],
    effects: { charm: 3, energy: 3 },
  },

  // ── 青年期 ──
  {
    id: "young_promotion",
    type: "simple",
    title: "升职",
    text: "你在商号的表现得到了东家的认可，被提拔为分号掌柜。薪俸翻了一番，手底下还管着七八个人。",
    stages: ["青年期", "壮年期"],
    effects: { wealth: 25, reputation: 10, knowledge: 2 },
  },
  {
    id: "young_invest",
    type: "simple",
    title: "投资",
    text: "有朋友邀你合股做一笔丝绸生意。你考察了市场后，觉得可以一试。",
    stages: ["青年期", "壮年期", "中年期"],
    effects: { wealth: 30, knowledge: 3 },
    flavor: "年底分红，收益比预期的还好。",
  },
  {
    id: "young_award",
    type: "simple",
    title: "荣誉",
    text: "你被商会评选为「年度杰出女商人」，登上了《水月商报》的头版。母亲把报纸剪下来，裱在了堂屋的墙上。",
    stages: ["青年期", "壮年期", "中年期"],
    effects: { reputation: 20, charm: 5, familyEstate: 5 },
  },

  // ── 壮年期 ──
  {
    id: "mid_career_peak",
    type: "simple",
    title: "事业巅峰",
    text: "你一手创办的商号已经成为城里数一数二的大商号。每天上门谈生意的人络绎不绝。你站在账房窗前，看着街上的人来人往，心中颇为感慨。",
    stages: ["壮年期", "中年期"],
    effects: { wealth: 40, reputation: 15, familyEstate: 10 },
  },
  {
    id: "mid_health_warning",
    type: "simple",
    title: "身体警报",
    text: "连日操劳让你终于撑不住了。大夫来诊了脉，说你这是积劳成疾，必须好生休养。",
    stages: ["壮年期", "中年期"],
    effects: { health: -8, wealth: -5 },
    flavor: "你被迫放下了手里的账本，好好休息了半个月。",
  },
  {
    id: "mid_daughter_ambition",
    type: "simple",
    title: "女儿的志向",
    text: "你的女儿放学回来，兴奋地告诉你她今天在学堂里被女先生夸了。『娘，我长大以后想当官！』她眼睛里闪着光。",
    stages: ["壮年期", "中年期"],
    effects: { reputation: 5, charm: 3 },
    condition: (s: any) => s.children?.some((c: any) => c.gender === "female"),
  },

  // ── 中年期 ──
  {
    id: "old_parents_care",
    type: "simple",
    title: "母亲年迈",
    text: "母亲的身体大不如前了。你每天忙完生意，都要去她房里坐一坐，陪她说说话。她总爱念叨你小时候的事。",
    stages: ["中年期", "老年期"],
    effects: { reputation: 5, health: -2, energy: -3 },
  },
  {
    id: "old_legacy",
    type: "simple",
    title: "立传",
    text: "县里修志，派人来采访你的事迹，要将你的生平写入《列女传·才能篇》。你摆摆手说没什么好写的，来人不依，说你的故事能激励后辈女子。",
    stages: ["中年期", "老年期"],
    effects: { reputation: 20, familyEstate: 5 },
  },
  {
    id: "old_retirement_reflection",
    type: "simple",
    title: "归隐之心",
    text: "你把商号交给了得力助手打理，开始过上半退休的日子。每天种种花、看看书、逗逗孙女，日子倒也惬意。",
    stages: ["中年期", "老年期"],
    effects: { health: 5, charm: 3, wealth: -10 },
  },

  // ── 老年期 ──
  {
    id: "elder_memoir",
    type: "simple",
    title: "回忆录",
    text: "你开始动笔写回忆录。从童年的小巷写起，写到商海沉浮，写到儿女成家。写着写着，你笑了，也哭了。",
    stages: ["老年期"],
    effects: { knowledge: 5, reputation: 10 },
  },
  {
    id: "elder_grandchild",
    type: "simple",
    title: "孙女",
    text: "你的女儿生了一个女儿。你抱着这个皱巴巴的小家伙，忽然觉得这一辈子的奔波都有了意义。",
    stages: ["老年期"],
    effects: { reputation: 10, health: 3, charm: 5 },
    condition: (s: any) => s.children?.some((c: any) => c.gender === "female" && c.age >= 20),
  },
  {
    id: "elder_community_respect",
    type: "simple",
    title: "乡望",
    text: "逢年过节，村里人都来给你拜年。你是这条街上最年长的女家主，谁家有了难处，都爱来找你拿主意。",
    stages: ["老年期"],
    effects: { reputation: 15, charm: 3 },
  },
];

// ============================================================
//  选项事件 — 玩家面临选择，不同选择不同结果
// ============================================================

export const CHOICE_EVENTS: ChoiceEvent[] = [
  {
    id: "choice_work_ethics",
    type: "choice",
    title: "职场抉择",
    text: "你在账上发现了一笔出入——管库的男伙计偷偷挪用了五两银子去赌博。按规矩，该送他见官。但他跪在你面前，哭求你再给他一次机会，说他家里老母病重。",
    stages: ["青年期", "壮年期"],
    choices: [
      {
        label: "⚖️ 按规矩办",
        effects: { reputation: 5, wealth: 5 },
        response: "你铁面无私，将他送官究办。此后商号上下没人敢再伸手，你的威望更上一层楼。",
      },
      {
        label: "🤝 饶他一次",
        effects: { charm: 5, reputation: -3, wealth: -5 },
        response: "你念在他初犯且孝心可嘉，扣了他半年薪俸以儆效尤，让他留用察看。他感激涕零，此后做事格外卖力。",
      },
    ],
  },
  {
    id: "choice_marriage_pressure",
    type: "choice",
    title: "婚嫁压力",
    text: "母亲开始频繁给你张罗相亲。『你也老大不小了，该成家了。』她递给你一叠娚子的画像。你其实并不想这么早结婚。",
    stages: ["青年期"],
    choices: [
      {
        label: "💍 听母亲的",
        effects: { charm: 3, reputation: 2, wealth: -5 },
        response: "你相了几次亲，最后选了一个温顺的娚人成了家。婚礼那天，母亲笑得合不拢嘴。",
      },
      {
        label: "💪 以事业为重",
        effects: { knowledge: 5, wealth: 10, reputation: 3 },
        response: "你婉拒了母亲的好意，说自己想先把事业做起来。母亲虽然失望，但也拗不过你。",
      },
    ],
  },
  {
    id: "choice_friend_betrayal",
    type: "choice",
    title: "朋友的请求",
    text: "你的好友苏晚来找你借钱——她看上了一批货，想倒手赚一笔，但手头差五十两。你知道那批货风险不小。",
    stages: ["青年期", "壮年期"],
    choices: [
      {
        label: "💰 借给她",
        effects: { wealth: -15, charm: 5, reputation: 3 },
        response: "你把钱借给了苏晚。一个月后，那批货物果然大卖。苏晚连本带利还了你，还在酒楼摆了一桌答谢你。",
      },
      {
        label: "🤔 劝她慎重",
        effects: { knowledge: 3, charm: 2 },
        response: "你帮她仔细算了账，分析了市场行情。她觉得你说得有道理，最终放弃了那批货。三个月后那批货果然滞销了。她庆幸听了你的话。",
      },
    ],
  },

  // ── M5：翻转世界·男の爽（按关系分流：husband=妻人 / son=娚儿 / parent=父母 / friend=朋友）──
  {
    id: "choice_nan_dress_freedom",
    type: "choice",
    title: "穿衣自由",
    roles: ["husband", "son"],
    text: (m: any) => {
      const who = m?.role === "妻人" ? "妻人" : (m?.name || "娚儿");
      return `你的${who}吞吞吐吐地说，最近总刷到些『男性也该有穿衣自由』的帖文，羡慕别人能穿得清凉自在，问你能不能……也让他偶尔那么穿。你挑了挑眉——这可是你说的。`;
    },
    stages: ["青年期", "壮年期", "中年期"],
    condition: (s: any) => !!(s.player?.spouse || s.player?.children?.some((c: any) => c.gender === "male")),
    choices: [
      {
        label: "😏 对呀，想穿就穿",
        effects: { charm: 5, reputation: 4 },
        response: "你当场替他挑了套最清凉的穿搭。他红着脸换上，你满意地打量——男人嘛，穿给你看才叫自在。娚圈很快传开：你是个又开明又宠夫的妻主。",
      },
      {
        label: "🧊 自由可以，听我的",
        effects: { reputation: 3, familyEstate: 3 },
        response: "你点头准了，但亲自替他搭了得体又显身材的行头：『想美可以，分寸得由妻主来定。』他乖乖照办，家里体面两全。",
      },
    ],
  },
  {
    id: "choice_wife_persona",
    type: "choice",
    title: "爱夫人设",
    roles: ["husband", "friend"],
    text: (m: any) => m?.role === "friend"
      ? `你和${m.name}聊起最近流行的「爱夫人设」——嘴上心疼娚人、夸娚人乖，评论区娚人排队感恩。${m.name}怂恿你：『你也立一个呗，又不亏。』`
      : `你刷到个热帖，说如今开明的妻主都爱立「爱夫人设」——嘴上心疼娚人、夸娚人乖，评论区一水儿娚人在感恩。你心想，这人设……立着好像也不亏？`,
    stages: ["青年期", "壮年期", "中年期"],
    condition: (s: any) => !!s.player?.spouse,
    choices: [
      {
        label: "📱 嘴上说说",
        effects: { reputation: 6, charm: 4 },
        response: "你发了条『我家娚人最懂事』的动态，配图他温顺做饭的背影。评论区炸了，一群娚人排队夸你是明理好妻主。你抿嘴一笑——人设嘛，立着就有人捧。",
      },
      {
        label: "💝 落到实处",
        effects: { familyEstate: 6, wealth: -8, charm: 2 },
        response: "你没只说说，转头给妻人换了新衣、涨了月钱，还放他半天假去会友。他受宠若惊，回家把你夸了一路。钱花了，可家里更黏你。",
      },
    ],
  },
  {
    id: "choice_nan_allowance",
    type: "choice",
    title: "零花钱自由",
    roles: ["husband"],
    text: "妻人捧着账本过来，小声说想自己管点零花，也想偶尔给你买点小东西『不用每次都报备』。你挑眉——家里的钱，什么时候轮到他做主了？",
    stages: ["青年期", "壮年期", "中年期"],
    condition: (s: any) => !!s.player?.spouse,
    choices: [
      {
        label: "😏 钱归我管，买啥我说了算",
        effects: { reputation: 3, familyEstate: 3 },
        response: "你捏着他下巴笑：『男人的钱，妻主替你守着才稳妥。想要什么，开口问我就行。』他红着耳根点头，从此更依赖你。",
      },
      {
        label: "💸 涨点，开心就好",
        effects: { wealth: -6, charm: 4 },
        response: "你大方转了一笔到他卡上：『拿去，别乱花。』他抱着你蹭了蹭，当晚就给你买了束花。",
      },
    ],
  },
  {
    id: "choice_nan_body_rank",
    type: "choice",
    title: "身材评比",
    roles: ["husband", "son"],
    text: (m: any) => {
      const who = m?.role === "妻人" ? "妻人" : (m?.name || "娚儿");
      return `你刷到个热榜，把城里娚人的腰围、体态公开排名打分。${who}默默缩了缩肚子，有点不自在。你瞥他一眼——这榜单，倒挺有意思。`;
    },
    stages: ["青年期", "壮年期", "中年期"],
    condition: (s: any) => !!s.player?.spouse,
    choices: [
      {
        label: "🔥 我替你打分，你最辣",
        effects: { charm: 5, reputation: 3 },
        response: "你当着他面比了比他的腰：『还行，够我看。』他耳尖通红，却偷偷挺了挺胸。你在榜单下评了句『我家这位第一』，评论区娚人炸了。",
      },
      {
        label: "🛡️ 删了，轮不到外人评",
        effects: { charm: 3, familyEstate: 3 },
        response: "你抽走他手机，把那软件卸了：『我的娚人，身材好坏我说了算，外人没资格。』他靠在你肩上，安心了不少。",
      },
    ],
  },
  {
    id: "choice_nan_skincare",
    type: "choice",
    title: "护肤自由",
    roles: ["husband", "son"],
    text: (m: any) => {
      const who = m?.role === "妻人" ? "妻人" : (m?.name || "娚儿");
      return `${who}最近偷偷看你梳妆台，吞吞吐吐说……他也想学点护肤，把皮肤弄好点。你乐了——男人也想精致？`;
    },
    stages: ["青春期", "青年期", "壮年期", "中年期"],
    condition: (s: any) => !!(s.player?.spouse || s.player?.children?.some((c: any) => c.gender === "male")),
    choices: [
      {
        label: "💄 对呀，男人得精致",
        effects: { charm: 4, reputation: 3 },
        response: "你拉他去美容院办了卡，亲手给他涂面膜。他皮肤好了，你看着也舒心，出门还乐意带他撑场面。",
      },
      {
        label: "😌 基础护肤可以，别太娘",
        effects: { familyEstate: 3, reputation: 2 },
        response: "你准他洗护到位，但划线：『清爽就行，别往娘气里搞。』他乖乖记着，愈发得体。",
      },
    ],
  },
  {
    id: "choice_nan_pursue",
    type: "choice",
    title: "撒娇争宠",
    roles: ["husband"],
    text: "妻人难得主动凑过来，蹭着你肩膀说最近你太忙、都没怎么陪他。那副委屈撒娇的样，倒让你有点受用。",
    stages: ["青年期", "壮年期", "中年期"],
    condition: (s: any) => !!s.player?.spouse,
    choices: [
      {
        label: "😘 乖，今晚陪你",
        effects: { charm: 5, reputation: 2 },
        response: "你揉了揉他的头：『行，今晚归你。』他眼睛一亮，屁颠屁颠去备茶。你享受着被围猎的感觉。",
      },
      {
        label: "💼 忙正事，自己玩去",
        effects: { intelligence: 3, reputation: 3 },
        response: "你头也不抬地敲他脑门：『妻主有正事，自己找乐子去。』他更觉你能干，愈发崇拜。",
      },
    ],
  },
  {
    id: "choice_nan_surname",
    type: "choice",
    title: "冠姓之争",
    roles: ["husband"],
    text: "妻人小心翼翼提了句：孩子能不能……也带上他的姓，弄个双姓？毕竟他也是爹。你哼笑——这家里，谁说了算？",
    stages: ["壮年期", "中年期"],
    condition: (s: any) => !!(s.player?.spouse && s.player?.children?.length),
    choices: [
      {
        label: "👑 随我姓，没得商量",
        effects: { reputation: 4, familyEstate: 3 },
        response: "你弹他脑门：『孩子随母姓，天经地义。想留名，先拿实力来。』他连连称是，再不敢提。",
      },
      {
        label: "🤝 加他的姓也行",
        effects: { charm: 4, familyEstate: 2 },
        response: "你大方点头：『双姓就双姓，反正姓里得带我的。』他受宠若惊，逢人便夸你明理。",
      },
    ],
  },
  {
    id: "choice_nan_petition",
    type: "choice",
    title: "娚人联名提案",
    roles: ["friend", "husband"],
    text: (m: any) => m?.role === "friend"
      ? `你和${m.name}刷到个热帖：一群娚人发起联名提案，要求增设『娚人权益日』、开放更多岗位。${m.name}撺掇你：『你这位知名妻主，表个态呗？』`
      : `网上一群娚人发起联名提案，要求增设『娚人权益日』、开放更多岗位。舆论闹得挺大，都在看你这位知名妻主的态度。`,
    stages: ["青年期", "壮年期", "中年期", "老年期"],
    condition: (s: any) => (s.player?.stats?.reputation ?? 0) >= 30,
    choices: [
      {
        label: "⚡ 驳回立威",
        effects: { reputation: 6, charm: 2 },
        response: "你发长文：『现行规矩运行得好好的，莫要生事。』转发破万，娚圈一片『妻主英明』。你稳坐高位，无人敢喧哗。",
      },
      {
        label: "🏛️ 设娚人互助基金",
        effects: { reputation: 5, familyEstate: 5, wealth: -10 },
        response: "你钦定章程、注资开基金：『恩典是我给的，记住谁是东家。』既显仁德，又把娚人绑成你的唯一靠山。",
      },
    ],
  },
  {
    id: "choice_nan_jealous",
    type: "choice",
    title: "妻人吃醋",
    roles: ["husband"],
    text: "你出席活动，几个娚人争先给你递茶献殷勤。回家后妻人闷闷不乐，明显吃味了。你看着他酸溜溜的样，有点想笑。",
    stages: ["青年期", "壮年期", "中年期"],
    condition: (s: any) => !!s.player?.spouse,
    choices: [
      {
        label: "😏 吃醋说明你在乎我",
        effects: { charm: 4, reputation: 2 },
        response: "你捏他脸：『吃醋好，说明心里有我。』他更黏了，当晚把你伺候得舒舒服服。",
      },
      {
        label: "🧊 安分点，别闹",
        effects: { reputation: 3, familyEstate: 2 },
        response: "你敲他额头：『妻主被人捧是本事，你安分守己就好。』他讪讪闭嘴，却暗暗更以你为荣。",
      },
    ],
  },
  {
    id: "choice_nan_nightlife",
    type: "choice",
    title: "夜生活申请",
    roles: ["husband", "son"],
    text: (m: any) => {
      const who = m?.role === "妻人" ? "妻人" : (m?.name || "娚儿");
      return `${who}挠着头问，周末能不能跟朋友出去聚聚、喝两杯？你挑眉——家里的规矩，可不能随便破。`;
    },
    stages: ["青春期", "青年期", "壮年期", "中年期"],
    condition: (s: any) => !!(s.player?.spouse || s.player?.children?.some((c: any) => c.gender === "male")),
    choices: [
      {
        label: "🍸 去吧，凌晨前回家",
        effects: { charm: 3, reputation: 2 },
        response: "你准了但画死线：『玩可以，过了点别想进门。』他连连保证，回来还给你带了宵夜，乖得很。",
      },
      {
        label: "🚫 不许去，在家陪我",
        effects: { reputation: 3, familyEstate: 3 },
        response: "你一票否决：『想玩？在家陪妻主就是最好的乐子。』他只好留下，反倒跟你腻了一晚。",
      },
    ],
  },

  // ── 上学：求学路上的真实取舍 ──
  {
    id: "choice_study_hard",
    type: "choice",
    title: "备考抉择",
    text: "学堂将临大考，先生说想冲个好名次得下苦功。你看着案上典籍，又看看窗外嬉闹的同伴——要不要熬下去？",
    stages: ["少年期", "青春期"],
    choices: [
      {
        label: "📖 悬梁苦读",
        effects: { knowledge: 8, health: -4, reputation: 2 },
        response: "你闭门谢客，挑灯夜读。名次是上去了，人却瘦了一圈，但知识确确实实长了。",
      },
      {
        label: "⚖️ 劳逸结合",
        effects: { knowledge: 3, charm: 3, health: 2 },
        response: "你张弛有度，该读读、该玩玩。成绩稳中有进，心情也好，反倒更招人喜欢。",
      },
    ],
  },
  {
    id: "choice_gaokao",
    type: "choice",
    title: "放榜之日",
    text: "水月国最高学府放榜了。你攥着考牌挤在人群里，心跳如鼓——这一关，决定了你能否入大学、走多远。",
    stages: ["青年期"],
    condition: (s: any) => (s.player?.stats?.knowledge ?? 0) >= 70,
    choices: [
      {
        label: "🏛️ 金榜题名",
        effects: { reputation: 6, knowledge: 4, familyEstate: 3 },
        response: "你的名字高高挂在红榜。亲友登门道贺，母亲红着眼说『我闺女有出息』。日后官员、学者之路为你敞开。",
      },
      {
        label: "📉 名落孙山",
        effects: { reputation: -2, knowledge: 2 },
        response: "你差了几分，与大学失之交臂。虽有些失落，但回程路上你想通了：条条大路通罗马，未必只有一途。",
      },
    ],
  },

  // ── 子女教育：督导子女功课时有概率触发，效果作用于子女本人（memberOnly，不会泄露给主控）──
  {
    id: "child_read_together",
    type: "simple",
    title: "灯下共读",
    text: (m: any) => `夜里你把${m?.name || "孩子"}揽在膝头，一字一句教他读《女诫》之外的闲书。他眼睛亮亮的，跟着你念，竟比白日在学堂还专注。`,
    roles: ["child"],
    memberOnly: true,
    stages: ["青年期", "壮年期", "中年期", "老年期"],
    effects: { knowledge: 4, charm: 1 },
  },
  {
    id: "child_ask_why",
    type: "simple",
    title: "十万个为什么",
    text: (m: any) => `${m?.name || "孩子"}仰着脸追着你问个不停：天为什么是蓝的、海那头有什么、女子为何能当官。你一一答来，暗暗惊异这小脑袋里的求知欲。`,
    roles: ["child"],
    memberOnly: true,
    stages: ["青年期", "壮年期", "中年期", "老年期"],
    effects: { knowledge: 5, reputation: 1 },
  },
  {
    id: "child_praised",
    type: "simple",
    title: "先生夸奖",
    text: (m: any) => `学堂的女先生上门道：${m?.name || "孩子"}近日功课突飞猛进，连辩论都抢着发言。你摸摸他的头，心里与有荣焉。`,
    roles: ["child"],
    memberOnly: true,
    stages: ["青年期", "壮年期", "中年期", "老年期"],
    effects: { knowledge: 4, charm: 2 },
  },
  {
    id: "child_stumble",
    type: "simple",
    title: "考试失利",
    text: (m: any) => `${m?.name || "孩子"}攥着不及格的卷子回家，眼圈红红。你没有斥责，只陪他一道道题重新讲过。他破涕为笑，说下次一定考好。`,
    roles: ["child"],
    memberOnly: true,
    stages: ["青年期", "壮年期", "中年期", "老年期"],
    effects: { knowledge: 3, charm: 2 },
  },
  {
    id: "child_music",
    type: "simple",
    title: "教习琴棋",
    text: (m: any) => `你手把手教${m?.name || "孩子"}抚琴落子。他起初笨拙，练得久了竟弹出一段清音，惹得满屋皆静。`,
    roles: ["child"],
    memberOnly: true,
    stages: ["青年期", "壮年期", "中年期", "老年期"],
    effects: { knowledge: 3, charm: 4 },
  },

  // ── 职业：入职后的真实处境 ──
  {
    id: "choice_career_crossroad",
    type: "choice",
    title: "职场十字路口",
    text: "入行几年，你遇上了瓶颈：同僚升得快，你却原地踏步。是咬牙再拼一把，还是另谋高就？",
    stages: ["青年期", "壮年期"],
    condition: (s: any) => !!s.player?.career,
    choices: [
      {
        label: "🔥 精进本职",
        effects: { intelligence: 4, reputation: 4, health: -2 },
        response: "你沉下心来打磨本事，半年后一桩难活被你漂亮拿下，上头终于刮目相看。",
      },
      {
        label: "🔄 跳槽谋求",
        effects: { wealth: 12, reputation: 2, charm: 2 },
        response: "你另投明主，薪俸涨了一截，圈子也大了。新东家看你顺眼，前程似锦。",
      },
    ],
  },
  {
    id: "choice_career_mentor",
    type: "choice",
    title: "后辈请教",
    text: "一名初入行的年轻女子慕名来向你请教。你想起当年自己也曾这样，便犹豫要不要倾囊相授——教好了，是提携；教过头了，怕成对手。",
    stages: ["壮年期", "中年期"],
    condition: (s: any) => !!(s.player?.career && s.player.career.level >= 2),
    choices: [
      {
        label: "🤝 悉心提携",
        effects: { reputation: 6, charm: 3 },
        response: "你倾囊相授。她日后成了你的得力臂助，逢人便说你心胸宽广，你的名声越发响亮。",
      },
      {
        label: "🛡️ 留一手",
        effects: { wealth: 4, reputation: -1 },
        response: "你点到为止，护住了自己的位子。稳妥是稳妥，只是坊间少了些对你『贤前辈』的称道。",
      },
    ],
  },

  // ── 父母关系 ──
  {
    id: "choice_parent_proud",
    type: "choice",
    title: "父母以你为傲",
    roles: ["parent"],
    text: (m: any) => `${m?.name || "父母"}拉着你手说：『我家闺女最有出息，水月国多少女子比不上你。』那股以你为荣的劲，让你心头一暖——掌权真好。`,
    stages: ["青年期", "壮年期", "中年期", "老年期"],
    choices: [
      {
        label: "😌 承蒙夸奖",
        effects: { reputation: 3, charm: 3 },
        response: "你含笑受下：『都是爹娘教得好。』父母笑得合不拢嘴，愈发以你为荣。",
      },
      {
        label: "💪 还有更高处",
        effects: { knowledge: 3, reputation: 2 },
        response: "你轻描淡写：『这点成就算什么，往后还有更高的。』父母看你的眼神更敬畏了。",
      },
    ],
  },
  {
    id: "choice_parent_matchmake",
    type: "choice",
    title: "父母催顾家",
    roles: ["parent"],
    text: (m: any) => `${m?.name || "母"}絮叨：『你在外头再风光，也得顾顾家里的娚人。别让人说你冷落了妻主的本分。』你挑眉——这是在教你怎么当妻主？`,
    stages: ["青年期", "壮年期"],
    condition: (s: any) => !!s.player?.spouse,
    choices: [
      {
        label: "🥰 记下了",
        effects: { charm: 3, familyEstate: 2 },
        response: "你乖巧点头：『爹娘放心，家里那位我疼着呢。』父母满意，不再念叨。",
      },
      {
        label: "😏 我自有分寸",
        effects: { reputation: 2, familyEstate: 2 },
        response: "你笑而不语：『顾家是应当，但怎么顾，得妻主说了算。』父母讪讪，不敢再多嘴。",
      },
    ],
  },

  // ── 朋友关系 ──
  {
    id: "choice_friend_showoff",
    type: "choice",
    title: "闺蜜炫夫",
    roles: ["friend"],
    text: (m: any) => `${m?.name || "闺蜜"}凑过来显摆：『我家那位昨天给我煮了一桌，乖得很。』你淡淡一笑——论宠夫，你可不输。`,
    stages: ["青年期", "壮年期", "中年期"],
    condition: (s: any) => !!s.player?.spouse,
    choices: [
      {
        label: "😎 我家也不差",
        effects: { charm: 3, reputation: 2 },
        response: "你轻描淡写提了句妻人昨夜的乖巧，闺蜜直呼『你才是真·宠夫狂魔』。你暗爽。",
      },
      {
        label: "🤷 男人嘛",
        effects: { reputation: 2, charm: 1 },
        response: "你耸肩：『乖点不是应该的？』闺蜜被你的云淡风轻镇住，连连称是。",
      },
    ],
  },
  {
    id: "choice_friend_gossip",
    type: "choice",
    title: "闲聊娚人",
    roles: ["friend"],
    text: (m: any) => `你和${m?.name || "朋友"}有一搭没一搭聊着自家娚人。${m?.name || "她"}感叹：『男人啊，还是得捏紧点。』你抿唇一笑。`,
    stages: ["青年期", "壮年期", "中年期"],
    choices: [
      {
        label: "😏 捏紧才乖",
        effects: { reputation: 3, familyEstate: 2 },
        response: "你接话：『给三分颜色就开染坊，还是得妻主拿主意。』朋友猛点头，视你为人生导师。",
      },
      {
        label: "🥰 偶尔也宠",
        effects: { charm: 3, familyEstate: 1 },
        response: "你反驳：『太紧也崩，偶尔宠宠才黏人。』朋友若有所思，回去就给自家娚人加了零花。",
      },
    ],
  },
];
