/**
 * 水月国 · 人生模拟器 — 游戏引擎
 * 纯逻辑，不依赖 DOM，UI 层通过 getState() 读取状态渲染
 */

// ── 配置常量 ──

const STATS_CONFIG = {
  health:      { label: "健康", icon: "❤️", color: "#10b981", min: 0, max: 100 },
  strength:    { label: "力量", icon: "💪", color: "#ef4444", min: 0, max: 100 },
  intelligence:{ label: "智慧", icon: "🧠", color: "#6366f1", min: 0, max: 100 },
  knowledge:   { label: "知识", icon: "📖", color: "#0ea5e9", min: 0, max: 100 },
  charm:       { label: "魅力", icon: "✨", color: "#ec4899", min: 0, max: 100 },
  wealth:      { label: "财富", icon: "💰", color: "#f59e0b", min: 0, max: 99999 },
  reputation:  { label: "声望", icon: "⭐", color: "#8b5cf6", min: 0, max: 100 },
  familyEstate:{ label: "家业", icon: "🏠", color: "#06b6d4", min: 0, max: 100 },
};

// 与 events.ts 的 stages 字段保持一致（修复「童年期事件永不触发」的 bug）
const LIFE_STAGES = [
  { key: "童年期", min: 0,  max: 5,   baseEvents: 2 },
  { key: "少年期", min: 6,  max: 12,  baseEvents: 2 },
  { key: "青春期", min: 13, max: 18,  baseEvents: 3 },
  { key: "青年期", min: 19, max: 25,  baseEvents: 3 },
  { key: "壮年期", min: 26, max: 40,  baseEvents: 4 },
  { key: "中年期", min: 41, max: 55,  baseEvents: 3 },
  { key: "老年期", min: 56, max: 100, baseEvents: 2 },
];

// ── 学历阶段（随年龄推进，18 岁按「知识值」过高考门槛）──
const EDU_LEVELS = [
  { level: 0, label: "未入学" },
  { level: 1, label: "幼稚园" },
  { level: 2, label: "义务教育" },
  { level: 3, label: "中学" },
  { level: 4, label: "大学" },
];

// ── 职业定义（needEdu=所需学历 level；baseWealth=基础收益；promoStat=晋升主属性）──
const CAREERS = [
  { id: "official",  name: "官员",     needEdu: 4, baseWealth: 14, promoStat: "reputation", desc: "需大学学历，靠声望掌权，水月国女子天然占优" },
  { id: "scholar",   name: "学者/女官", needEdu: 4, baseWealth: 10, promoStat: "intelligence", desc: "需大学学历，靠智慧立足，清贵而稳" },
  { id: "merchant",  name: "商贾",     needEdu: 3, baseWealth: 18, promoStat: "wealth", desc: "需中学以上，靠财富与人脉，进益最快" },
  { id: "doctor",    name: "医师",     needEdu: 3, baseWealth: 12, promoStat: "charm", desc: "需中学以上，靠仁心与口碑，受人敬重" },
  { id: "craft",     name: "工匠/画师", needEdu: 2, baseWealth: 11, promoStat: "charm", desc: "需义务教育，靠巧手与魅力，自在小富" },
  { id: "farmer",    name: "农户当家", needEdu: 0, baseWealth: 8,  promoStat: "strength", desc: "几乎无门槛，稳妥但收益平平" },
];

// ── 人生目标（开局选择，给初始偏向 + 结局加成）──
const GOALS = [
  { id: "power",  name: "权倾朝野", stat: "reputation",  bias: 8,  desc: "以声望与权柄立身" },
  { id: "wealth", name: "富甲一方", stat: "wealth",      bias: 15, desc: "以家财万贯为目标" },
  { id: "wisdom", name: "学富五车", stat: "knowledge",  bias: 8,  desc: "以学识渊博、求知问道为志" },
  { id: "family", name: "一家之主", stat: "reputation",  bias: 8,  desc: "以掌家立业、子孝家兴为荣" },
];

const ACTIONS = {
  // 婴幼儿 (0-2岁)
  sleep:    { name: "😴 睡觉",   desc: "吃饱了就睡，好好长身体",           cost: 0, effects: { health: 3 } },
  cry:      { name: "😭 哭闹",   desc: "饿了、困了、不高兴了就哭",           cost: 0, effects: { charm: 1 } },

  // 幼儿 (3-5岁)
  play:     { name: "🎮 玩耍",   desc: "和小伙伴一起开心玩耍",               cost: 1, effects: { health: 2, charm: 2 } },
  nursery:  { name: "🏫 上幼稚园", desc: "去幼稚园学写字、做游戏",             cost: 1, effects: { knowledge: 1, charm: 1 } },

  // 少年 (6-12岁)
  study:    { name: "📚 学习",   desc: "认真读书，积累学识（受智慧影响吸收）", cost: 2, effects: { knowledge: 3, reputation: 1 } },

  // 通用行动
  rest:     { name: "😴 休息",   desc: "放松身心，恢复体力",                 cost: 1, effects: { health: 6, energy: 4 } },
  exercise: { name: "💪 锻炼",   desc: "锻炼身体，增强体魄",                 cost: 2, effects: { health: 4, strength: 3 } },
  read:     { name: "📖 读书",   desc: "读万卷书，积累学识",                 cost: 2, effects: { knowledge: 4, charm: 2 } },

  // 工作 (16岁+)
  work:     { name: "💼 上班",   desc: "正常工作，稳健收入",                 cost: 4, effects: { wealth: 12, reputation: 2, health: -1 } },
  overtime: { name: "🔋 加班",   desc: "拼一把，赚更多",                     cost: 6, effects: { wealth: 22, reputation: 4, health: -3 } },
  jobhop:   { name: "🔄 跳槽",   desc: "寻找更好的机会",                     cost: 4, effects: { wealth: 18, reputation: 3, knowledge: 2 } },

  // 社交 / 生活
  social:    { name: "🍷 社交应酬", desc: "维持人脉，扩大圈子",               cost: 3, effects: { charm: 3, reputation: 5, wealth: -3 } },
  shopping:  { name: "🛍️ 买衣服", desc: "添置新衣，打扮自己",                cost: 2, effects: { charm: 4, wealth: -3 } },
  makefriend:{ name: "👥 结交朋友", desc: "认识新朋友，拓展人脉",             cost: 3, effects: { charm: 2, reputation: 2 } },

  // 扩展
  travel:  { name: "✈️ 旅行",   desc: "出门走走，开阔眼界",                 cost: 5, effects: { charm: 4, intelligence: 3, health: 2, wealth: -8 } },
  learn:   { name: "🎨 学才艺", desc: "学习琴棋书画，提升修养",             cost: 3, effects: { charm: 5, knowledge: 3, wealth: -4 } },
  buybook: { name: "📚 买书",   desc: "藏书万卷，传家之宝",                 cost: 2, effects: { knowledge: 2, wealth: -3, familyEstate: 2 } },
  gift:    { name: "🎁 买礼物", desc: "给家人朋友带礼物",                   cost: 3, effects: { charm: 3, wealth: -5, reputation: 2 } },
  estate:  { name: "🏘️ 置办家产", desc: "买房置地，光大家业",               cost: 3, effects: { familyEstate: 8, wealth: -15, reputation: 3 } },
};

const FEMALE_GIVEN = ["林昭","梁之栋","叶昭明","岳凌霄","沈毅","赵宏图","王志远","李建国","陈立群","刘振华","黄光耀","周世昌","吴劲松"];
const MALE_GIVEN =   ["沈清和","陈若蕙","顾盼盼","林守柔","周婉如","苏梦蝶","柳依依","白怜花","秦玉书","魏明珠","杜若飞","韩雪吟","曹墨香"];
const SURNAMES =     ["林","沈","陈","王","李","张","刘","赵","黄","周","吴","郑","孙","钱"];

// ── 工具 ──

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function genName(gender, forcedSurname) {
  const sur = forcedSurname || pick(SURNAMES);
  const pool = gender === "female" ? FEMALE_GIVEN : MALE_GIVEN;
  return sur + pick(pool).slice(1);
}
function genStats() {
  return {
    health: rand(50, 85), strength: rand(30, 65), intelligence: rand(40, 70),
    charm: rand(30, 70), wealth: rand(10, 40), reputation: rand(5, 25), familyEstate: rand(5, 20),
    knowledge: 0, // 知识不天生，纯靠长年苦学积累
  };
}
function genMemberStats() {
  return { strength: rand(20, 60), intelligence: rand(20, 60), charm: rand(20, 60), knowledge: 0 };
}

// 娚人专属水月国特征：配饰（喉结罩/丁丁托）、体态、温顺度
function genNanTraits() {
  const r = Math.random();
  const physique = r < 0.5 ? "娇小柔弱" : r < 0.82 ? "标准" : "超标硬朗";
  return {
    accessory: { throatGuard: true, dingGuard: true }, // 喉结罩、丁丁托（出门刚需配饰）
    physique,
    compliant: Math.random() < 0.7, // 是否温顺认命
  };
}
const FEMALE_CAREERS = ["女官","掌柜","教书先生","医师","绣坊主理","商贾","农户当家","账房","女师","讼师"];
function actionCategory(id) {
  const map = {
    work:"work", overtime:"work", jobhop:"work",
    social:"social", makefriend:"social", gift:"social",
    play:"entertainment", travel:"entertainment", shopping:"entertainment",
    nursery:"study", study:"study", read:"study", buybook:"study", learn:"study",
    exercise:"sports",
    rest:"rest", sleep:"rest", cry:"rest",
    estate:"work",
  };
  return map[id] || null;
}

// UI 层需要引用的工具函数
export { rand, genName, genStats, genMemberStats };

// ── 引擎类 ──

export class LifeSimEngine {
  constructor({ simpleEvents, choiceEvents } = {}) {
    this.simpleEvents = simpleEvents || [];
    this.choiceEvents = choiceEvents || [];
    this.state = this._freshState();
  }

  // ── 内部状态 ──

  _freshState() {
    return { phase: "start", player: null, currentTab: "status", modal: null };
  }

  _newPlayer() {
    return {
      name: genName("female"),
      gender: "female",
      age: 0,
      year: 1,
      stats: genStats(),
      energy: 20,
      maxEnergy: 20,
      spouse: null,         // 配偶
      children: [],         // 自己的子女
      family: [],           // 原生家庭成员：父、母、兄弟姐妹
      friends: [],
      log: [],
      education: { level: 0, label: "未入学" }, // 学历
      career: null,         // 职业 { id, name, level }
      goal: null,           // 人生目标 id
      buyEnergyUsed: false,
      hasGivenBirthThisYear: false,
      actionChain: 0,
    };
  }

  // ── 公共 API ──

  // 统一生成家庭成员（娚人自动附带水月国特征）
  createFamilyMember({ gender, role, surname, age, health }) {
  const m = {
    name: genName(gender, surname),
    age: age ?? 0,
    gender,
    role,
    health: health ?? rand(70, 95),
    affinity: rand(40, 70), // 好感度（与主控的感情深浅）
    stats: genMemberStats(),
  };
    if (gender === "male") Object.assign(m, genNanTraits());
    else m.career = age < 15 ? "在学少女" : pick(FEMALE_CAREERS);
    return m;
  }

  startNewGame() {
    this.state.phase = "create";
    this.state.player = this._newPlayer();
    this.state.player.actionChain = 0;
  }

  setGender(g) {
    // 水月国只允许女性主控
    if (!this.state.player) return;
    this.state.player.gender = "female";
    this.state.player.name = genName("female");
  }

  setName(n) {
    if (!this.state.player) return;
    this.state.player.name = n || "无名氏";
  }

  /** 开局选择人生目标（给对应属性初始偏向） */
  setGoal(goalId) {
    const p = this.state.player;
    if (!p) return;
    const g = GOALS.find(x => x.id === goalId);
    if (!g) return;
    p.goal = goalId;
    if (p.stats[g.stat] !== undefined) {
      p.stats[g.stat] = clamp(p.stats[g.stat] + g.bias, 0, STATS_CONFIG[g.stat]?.max ?? 100);
    }
  }

  getCareers() { return CAREERS; }
  getGoals() { return GOALS; }
  getEduLevels() { return EDU_LEVELS; }

  /** 根据当前学历，返回可选的职业（满足 needEdu 门槛） */
  getAvailableCareers() {
    const p = this.state.player;
    if (!p) return [];
    const lvl = p.education?.level ?? 0;
    return CAREERS.filter(c => lvl >= c.needEdu);
  }

  /** 选择职业 */
  chooseCareer(careerId) {
    const p = this.state.player;
    if (!p || p.career) return { error: "已选定职业" };
    const c = CAREERS.find(x => x.id === careerId);
    if (!c) return { error: "职业不存在" };
    if ((p.education?.level ?? 0) < c.needEdu) return { error: "学历不足" };
    p.career = { id: c.id, name: c.name, level: 1 };
    this._log(`💼 你选定了人生职业——${c.name}。`);
    return { ok: true, career: c };
  }

  rerollStats() {
    if (!this.state.player) return;
    this.state.player.stats = genStats();
  }

  confirmPlayer() {
    const p = this.state.player;
    if (!p) return;
    p.age = 0;
    p.year = 1;
    p.log = [{ year: 1, age: 0, text: `${p.name}出生了。` }];

    // ── 生成原生家庭（全姓玩家姓 + 含属性）──
    const sur = p.name[0];
    const mother = this.createFamilyMember({ gender: "female", role: "母", surname: sur, age: rand(22, 32) });
    const father = this.createFamilyMember({ gender: "male", role: "父", surname: sur, age: rand(20, 30) });
    const family = [mother, father];

    // 50%概率有一个哥哥或姐姐
    if (Math.random() < 0.5) {
      const sibGender = Math.random() < 0.6 ? "female" : "male";
      const sibRole = sibGender === "female" ? "姐" : "兄";
      const sib = this.createFamilyMember({ gender: sibGender, role: sibRole, surname: sur, age: rand(2, 6) });
      family.push(sib);
    }
    p.family = family;

    this._updateEducation(p);

    this.state.phase = "playing";
    this.state.currentTab = "status";
    this.state.modal = null;
  }

  getState() { return this.state; }
  getPlayer() { return this.state.player; }
  getStatsConfig() { return STATS_CONFIG; }
  getLifeStages() { return LIFE_STAGES; }

  getLifeStage(age) {
    if (age == null) age = this.state.player?.age ?? 0;
    return LIFE_STAGES.find(s => age >= s.min && age <= s.max) || LIFE_STAGES[LIFE_STAGES.length - 1];
  }

  getAvailableActions() {
    const p = this.state.player;
    if (!p) return [];
    const age = p.age;
    const list = [];

    // 所有阶段都能休息
    list.push({ id: "rest", ...ACTIONS.rest });

    if (age <= 2) {
      // 婴儿期：只能吃睡哭闹
      list.push({ id: "sleep", ...ACTIONS.sleep });
      list.push({ id: "cry", ...ACTIONS.cry });
    } else if (age <= 5) {
      // 幼儿期：玩耍、上幼稚园
      list.push({ id: "play", ...ACTIONS.play });
      list.push({ id: "nursery", ...ACTIONS.nursery });
    } else if (age <= 11) {
      // 小学：学习、玩耍、读书、锻炼
      list.push({ id: "study", ...ACTIONS.study });
      list.push({ id: "play", ...ACTIONS.play });
      list.push({ id: "read", ...ACTIONS.read });
      list.push({ id: "exercise", ...ACTIONS.exercise });
    } else if (age <= 17) {
      // 中学/高中：备考升学，仍可锻炼社交
      list.push({ id: "study", ...ACTIONS.study });
      list.push({ id: "exercise", ...ACTIONS.exercise });
      list.push({ id: "read", ...ACTIONS.read });
      list.push({ id: "social", ...ACTIONS.social });
      list.push({ id: "shopping", ...ACTIONS.shopping });
    } else if (age >= 18) {
      // 成年：先选职业，再就业
      if (!p.career) {
        list.push({ id: "chooseCareer", name: "💼 选择人生职业", desc: "已成年，需选定一条职业道路（受学历门槛限制）", cost: 0, effects: {} });
        list.push({ id: "study", ...ACTIONS.study });
        list.push({ id: "read", ...ACTIONS.read });
        list.push({ id: "social", ...ACTIONS.social });
        list.push({ id: "shopping", ...ACTIONS.shopping });
        list.push({ id: "learn", ...ACTIONS.learn });
        list.push({ id: "travel", ...ACTIONS.travel });
        list.push({ id: "makefriend", ...ACTIONS.makefriend });
        list.push({ id: "exercise", ...ACTIONS.exercise });
      } else {
        // 已就业：工作收益随职业/等级/属性缩放
        list.push({ id: "work", ...ACTIONS.work });
        list.push({ id: "overtime", ...ACTIONS.overtime });
        list.push({ id: "jobhop", ...ACTIONS.jobhop });
        list.push({ id: "social", ...ACTIONS.social });
        list.push({ id: "travel", ...ACTIONS.travel });
        list.push({ id: "learn", ...ACTIONS.learn });
        list.push({ id: "read", ...ACTIONS.read });
        list.push({ id: "shopping", ...ACTIONS.shopping });
        list.push({ id: "buybook", ...ACTIONS.buybook });
        list.push({ id: "gift", ...ACTIONS.gift });
        list.push({ id: "estate", ...ACTIONS.estate });
        list.push({ id: "makefriend", ...ACTIONS.makefriend });
        list.push({ id: "exercise", ...ACTIONS.exercise });
      }

      // 老年限制
      if (age > 60) {
        const restricted = new Set(["overtime", "jobhop", "exercise"]);
        return list.filter(a => !restricted.has(a.id));
      }
    }

    return list;
  }

  /** 工作类行动的实际收益（随职业、等级、属性缩放） */
  _careerWorkEffects(actionId) {
    const p = this.state.player;
    const c = p.career ? CAREERS.find(x => x.id === p.career.id) : null;
    const base = c ? c.baseWealth : 6;
    const lvl = p.career ? p.career.level : 1;
    const intBonus = Math.floor(p.stats.intelligence / 12);
    const repBonus = Math.floor(p.stats.reputation / 15);
    if (actionId === "work")    return { wealth: base + intBonus + repBonus + lvl * 2, reputation: 2, health: -1 };
    if (actionId === "overtime")return { wealth: (base + intBonus + repBonus) * 2 + lvl * 3, reputation: 4, health: -3 };
    if (actionId === "jobhop")  return { wealth: Math.round(base * 1.5) + intBonus, reputation: 3, intelligence: 3 };
    return ACTIONS[actionId]?.effects || {};
  }

  /** 根据年龄推进学历（18 岁按智慧过高考门槛决定能否上大学） */
  _updateEducation(p) {
    const age = p.age;
    let level = 0;
    if (age >= 3) level = 1;
    if (age >= 6) level = 2;
    if (age >= 12) level = 3;
    if (age >= 18) {
      // 大学门槛看「知识值」：需达 70（水月国女子录取线偏低，娚人需更高）。
      // 知识不靠天生，全凭长年用功苦读——智力只决定吸收快慢，不代你过关。
      level = (p.stats.knowledge ?? 0) >= 70 ? 4 : 3;
    }
    const info = EDU_LEVELS.find(e => e.level === level) || EDU_LEVELS[0];
    p.education = { level, label: info.label };
  }

  doAction(actionId) {
    const p = this.state.player;
    if (!p || this.state.phase !== "playing") return null;
    const action = ACTIONS[actionId];
    if (!action) return null;
    if (p.energy < action.cost) return { error: "体力不足" };

    p.energy -= action.cost;
    // 工作类行动使用职业缩放后的收益
    const effects = ["work", "overtime", "jobhop"].includes(actionId)
      ? this._careerWorkEffects(actionId)
      : action.effects;
    this._applyEffects(effects);

    const logText = action.name + (action.desc ? "——" + action.desc : "");
    this._log(logText);

    // 按行动分类触发随机事件
    const evt = this._triggerRandomEvent(actionCategory(actionId));
    if (evt) return { event: evt };

    return { ok: true };
  }

  buyEnergy() {
    const p = this.state.player;
    if (!p || p.buyEnergyUsed) return { error: "每年限购一次" };
    if (p.stats.wealth < 20) return { error: "财富不足（需要 20）" };
    p.stats.wealth -= 20;
    p.energy = Math.min(p.maxEnergy, p.energy + 10);
    p.buyEnergyUsed = true;
    this._log("💰 购买了体力，感觉精力充沛。");
    return { ok: true };
  }

  advanceYear() {
    const p = this.state.player;
    if (!p) return;
    p.age++;
    p.year++;
    p.energy = p.maxEnergy;
    p.buyEnergyUsed = false;
    p.hasGivenBirthThisYear = false;
    p.actionChain = 0;

    // ── 学历随年龄推进（18 岁按智慧决定能否上大学）──
    this._updateEducation(p);

    // ── 职业晋升（随主属性与等级提升，收益水涨船高）──
    if (p.career) {
      const c = CAREERS.find(x => x.id === p.career.id);
      if (c) {
        const metric = p.stats[c.promoStat] ?? 0;
        const need = 30 + p.career.level * 20;
        if (p.career.level < 5 && metric >= need && Math.random() < 0.5) {
          p.career.level++;
          p.stats.reputation = clamp(p.stats.reputation + 2, 0, 100);
          this._log(`💼 你在${c.name}一途更上层楼，晋升至第${p.career.level}级，声望 +2。`);
        }
      }
    }

    // 年龄自然衰减
    if (p.age > 30) p.stats.health -= rand(1, 2);
    if (p.age > 50) p.stats.health -= rand(1, 3);

    // ── 原生家庭成员年龄增长 ──
    p.family.forEach(m => {
      m.age++;
      if (Math.random() < 0.08) m.health = clamp(m.health - rand(1, 4), 0, 100);
    });

    // ── 娚人家庭成员青春期规训（水月国化核心体验）──
    [...p.family, ...p.children].forEach(m => {
      if (m.gender === "male" && m.age >= 13 && m.age <= 18 && Math.random() < 0.4) {
        this._nanPubertyEvent(m);
      }
    });

    // ── 主控女性掌权反差事件（M2：让玩家体会女尊）──
    if (p.age >= 16 && Math.random() < 0.35) this._matriarchEvent();

    // 父母生孩子（玩家在 3~16 岁之间，且家庭孩子数 < 3）
    if (p.age >= 3 && p.age <= 16) {
      const siblingCount = p.family.filter(m => ["兄","姐","弟","妹"].includes(m.role)).length;
      const totalKids = siblingCount + 1; // 加上玩家自己
      if (totalKids < 3 && Math.random() < 0.08) {
        const isFemale = Math.random() < 0.6;
        const gender = isFemale ? "female" : "male";
        const role = isFemale ? "妹" : "弟";
        const baby = this.createFamilyMember({ gender, role, surname: p.name[0], age: 0, health: rand(80, 100) });
        p.family.push(baby);
        this._log(`👶 你有了一个${role}，取名${baby.name}。`);
      }
    }

    // ── 配偶及子女年龄增长 ──
    if (p.spouse) {
      p.spouse.age++;
      if (Math.random() < 0.08) p.spouse.health = clamp(p.spouse.health - rand(1, 4), 0, 100);
    }
    p.children.forEach(c => {
      c.age++;
      if (Math.random() < 0.08) c.health = clamp(c.health - rand(1, 4), 0, 100);
    });

    // ── 朋友随时间增减亲密度 ──
    p.friends.forEach(f => {
      f.affinity = clamp(f.affinity + rand(-2, 1), 0, 100);
    });

    // 检查是否寿终
    if (this._checkDeath()) return;

    // 年度总结 + 可能的事件
    const stage = this.getLifeStage(p.age);
    const evt = this._triggerRandomEvent();
    if (evt) {
      this.state.modal = { type: "event", event: evt, stage: stage.key };
    } else {
      this.state.modal = { type: "yearEnd", stage: stage.key };
    }
  }

  resolveChoice(choiceIndex) {
    const modal = this.state.modal;
    if (!modal || modal.type !== "event" || !modal.event || modal.event.type !== "choice") return;
    const choice = modal.event.choices[choiceIndex];
    if (!choice) return;
    this._applyEffects(choice.effects);
    this._log("【抉择】" + choice.response);
    this.state.modal = { type: "choiceResult", event: modal.event, choice };
  }

  closeModal() {
    const modal = this.state.modal;
    // 关闭 simple 事件时，真正应用其效果（之前只展示文案不生效）
    if (modal && modal.type === "event" && modal.event?.type === "simple" && modal.event.effects) {
      this._applyEffects(modal.event.effects);
      this._log((modal.stage ? "【" + modal.stage + "】" : "") + modal.event.title);
    }
    this.state.modal = null;
    if (this._checkDeath()) return;
  }

  goToMenu() {
    this.state = this._freshState();
  }

  save() {
    try {
      localStorage.setItem("shuiyue_save_v2", JSON.stringify(this.state));
      return true;
    } catch { return false; }
  }

  load() {
    try {
      const raw = localStorage.getItem("shuiyue_save_v2");
      if (!raw) return false;
      this.state = JSON.parse(raw);
      return true;
    } catch { return false; }
  }

  hasSave() {
    try { return !!localStorage.getItem("shuiyue_save_v2"); }
    catch { return false; }
  }

  // ── 内部方法 ──

  _applyEffects(effects) {
    const s = this.state.player?.stats;
    if (!s || !effects) return;
    // 智力决定「知识吸收系数」：智力高则同样的学习获得更多知识，低则需更用心
    const absorb = 0.5 + (s.intelligence ?? 50) / 100; // 30→0.8, 50→1.0, 70→1.2, 90→1.4
    for (const [k, v] of Object.entries(effects)) {
      if (k === "energy") {
        this.state.player.energy = clamp(this.state.player.energy + v, 0, this.state.player.maxEnergy);
        continue;
      }
      if (k === "knowledge") {
        const gained = Math.max(1, Math.round(v * absorb)); // 即便低智力也至少 +1，但高智力明显更快
        s.knowledge = clamp((s.knowledge || 0) + gained, STATS_CONFIG.knowledge.min, STATS_CONFIG.knowledge.max);
        continue;
      }
      if (s[k] !== undefined) {
        const cfg = STATS_CONFIG[k];
        s[k] = clamp(s[k] + v, cfg?.min ?? 0, cfg?.max ?? 999);
      }
    }
  }

  _log(text) {
    const p = this.state.player;
    if (!p) return;
    p.log.unshift({ year: p.year, age: p.age, text });
  }

  _triggerRandomEvent(category) {
    const p = this.state.player;
    if (!p) return null;
    const stage = this.getLifeStage(p.age);

    // 按行动分类的概率表
    const PROB_MAP = {
      work: 0.20,
      family: 0.15,
      social: 0.20,
      entertainment: 0.10,
      study: 0.30,
      sports: 0.15,
    };
    // 无分类（年度总结等）使用原概率 45%
    const baseProb = category && PROB_MAP[category] !== undefined ? PROB_MAP[category] : 0.45;

    // 保底机制：连续 5 次行动未触发事件，第 5 次必定触发
    if (p.actionChain >= 4) {
      p.actionChain = 0;
      // 强制触发
    } else if (Math.random() > baseProb) {
      p.actionChain = (p.actionChain || 0) + 1;
      return null; // 无事发生
    } else {
      p.actionChain = 0;
    }

    const candidates = this.choiceEvents.filter(e =>
      !e.memberOnly && e.stages.includes(stage.key) && (!e.condition || e.condition(this.state))
    );
    const simpleCandidates = this.simpleEvents.filter(e =>
      !e.memberOnly && e.stages.includes(stage.key) && (!e.condition || e.condition(this.state))
    );

    const all = [...candidates, ...simpleCandidates];
    if (all.length === 0) return null;
    return pick(all);
  }

  /** UI层调用：家族/朋友互动后触发事件 */
  triggerEventAfterAction(category) {
    return this._triggerRandomEvent(category);
  }

  /** 关系归类：husband=妻人, son=娚儿, parent=父/母, friend=朋友 */
  _relOf(member) {
    if (!member) return "self";
    if (member.role === "妻人") return "husband";
    if (member.role === "父" || member.role === "母") return "parent";
    if (member.role === "娚儿" || member.role === "儿子") return "son";
    if (member.role === "朋友" || member.role === "friend") return "friend";
    return "other";
  }

  /** 点击人物卡聊天时，按关系(roles)抽取对应的「男の爽」选项事件（M5） */
  rollNanChatEvent(member) {
    const p = this.state.player;
    if (!p) return null;
    const stage = this.getLifeStage(p.age).key;
    const rel = this._relOf(member);
    const cands = this.choiceEvents.filter(e =>
      Array.isArray(e.roles) && e.roles.includes(rel) &&
      e.stages.includes(stage) &&
      (!e.condition || e.condition(this.state))
    );
    if (!cands.length) return null;
    return pick(cands);
  }

  /** 督导子女功课时，按关系抽取「子女成长」专属事件（memberOnly，只作用于子女，不泄露给主控） */
  rollChildTeachEvent(member) {
    const p = this.state.player;
    if (!p) return null;
    const stage = this.getLifeStage(p.age).key;
    const cands = [...this.simpleEvents, ...this.choiceEvents].filter(e =>
      e.memberOnly && Array.isArray(e.roles) && e.roles.includes("child") &&
      e.stages.includes(stage) &&
      (!e.condition || e.condition(this.state))
    );
    if (!cands.length) return null;
    return pick(cands);
  }

  /** 对家族成员施加属性效果 */
  _applyMemberEffects(member, effects) {
    if (!member || !effects) return;
    const memberStats = member.stats || {};
    const statKeys = ["strength","intelligence","charm","health","knowledge"];
    for (const [k, v] of Object.entries(effects)) {
      if (k === "health" && member.health !== undefined) {
        member.health = clamp(member.health + v, 0, 100);
      } else if (k === "affinity") {
        member.affinity = clamp((member.affinity ?? 0) + v, 0, 100);
      } else if (statKeys.includes(k) && memberStats[k] !== undefined) {
        memberStats[k] = clamp(memberStats[k] + v, 0, 100);
      }
    }
  }

  // ── 娚人青春期规训事件（水月国化）──
  _nanPubertyEvent(m) {
    const p = this.state.player;
    if (!p || !m) return;
    const pool = [
      {
        text: `${m.name}进入青春期，身量猛长。母父忧心他体态超标、将来难婚配，开始刻意控制饮食、限制高蛋白进补。`,
        apply: () => {
          m.physique = "娇小柔弱";
          m.stats.strength = clamp(m.stats.strength - rand(2, 5), 0, 100);
          m.stats.charm = clamp(m.stats.charm + rand(1, 3), 0, 100);
        },
      },
      {
        text: `${m.name}体毛渐显，被家人强行带去脱毛净面，斥为"粗野失礼、夫德败坏"。他低头不语。`,
        apply: () => {
          m.compliant = true;
          m.stats.charm = clamp(m.stats.charm + rand(1, 2), 0, 100);
        },
      },
      {
        text: `家人送${m.name}去学形体礼仪与家务实训，言道"提升婚恋价值与家教素养"。他学会了温顺垂首。`,
        apply: () => {
          m.compliant = true;
          m.stats.charm = clamp(m.stats.charm + rand(1, 3), 0, 100);
        },
      },
      {
        text: `${m.name}想报文科以外的学科，被师长亲友集体劝退："那不是娚人该想的。"他最终顺从了。`,
        apply: () => {
          m.compliant = true;
          m.stats.intelligence = clamp(m.stats.intelligence - rand(1, 3), 0, 100);
        },
      },
    ];
    const ev = pick(pool);
    ev.apply();
    this._log(ev.text);
  }

  // ── 主控女性掌权反差事件（让玩家体会女尊娚卑）──
  _matriarchEvent() {
    const p = this.state.player;
    if (!p) return;
    const all = [
      { text: `你被破格提拔，空降集团高管。水月国本就是女子掌权，这天经地义。`, apply: () => { p.stats.reputation = clamp(p.stats.reputation + 2, 0, 100); p.stats.knowledge = clamp((p.stats.knowledge || 0) + 1, 0, 100); } },
      { text: `一名娚人同僚因"失柔顺之态"被公司劝退。你望着空出的位置，更懂手中权柄的分量。`, apply: () => { p.stats.reputation = clamp(p.stats.reputation + 1, 0, 100); } },
      { text: `子女随你姓，亲友圈里都夸你是"当代标杆女性"。`, needChild: true, apply: () => { p.stats.familyEstate = clamp(p.stats.familyEstate + 2, 0, 100); } },
      { text: `你进董事会列席，满场皆是女高管之声。天母庇佑，水月国长治久安。`, apply: () => { p.stats.reputation = clamp(p.stats.reputation + 1, 0, 100); p.stats.charm = clamp(p.stats.charm + 1, 0, 100); } },
    ];
    const pool = p.children.length > 0 ? all : all.filter(e => !e.needChild);
    const ev = pick(pool);
    ev.apply();
    this._log("👑 " + ev.text);
  }

  _finalizeEnding() {
    const p = this.state.player;
    if (!p) return;
    const hasDaughter = p.children && p.children.some(c => c.gender === "female");
    if (hasDaughter) {
      this.state.endingInherit = "👩‍👧 血脉延续——有女承业";
    } else {
      this.state.endingInherit = "💔 血脉断绝——后继无人";
    }
  }

  _checkDeath() {
    const p = this.state.player;
    if (!p) return false;
    if (p.stats.health <= 0) {
      this.state.phase = "ending";
      this.state.deathReason = "健康耗尽，你离开了人世。";
      this._finalizeEnding();
      return true;
    }
    const maxAge = 70 + Math.floor(p.stats.health / 20);
    if (p.age >= maxAge) {
      this.state.phase = "ending";
      this.state.deathReason = "你走完了这一生。";
      this._finalizeEnding();
      return true;
    }
    return false;
  }

  getEndingEvaluation() {
    const p = this.state.player;
    const s = p?.stats;
    if (!s) return { title: "未知", desc: "" };

    // 继承判断
    const hasDaughter = p.children && p.children.some(c => c.gender === "female");
    const inheritLine = hasDaughter
      ? "👩‍👧 血脉延续——有女承业，家名不坠。"
      : "💔 血脉断绝——后继无人，家业凋零。";

    const eduLine = `🎓 学历：${p.education?.label || "未入学"}`;
    const careerLine = p.career ? `💼 职业：${p.career.name}（第${p.career.level}级）` : "💼 职业：未入仕途";

    const total = s.wealth + s.reputation + s.intelligence + s.charm;
    let title, desc;

    // 人生目标达成判定
    const goal = GOALS.find(g => g.id === p.goal);
    if (goal && (s[goal.stat] ?? 0) >= 70) {
      const goalTitle = {
        power:  "👑 一代女权臣",
        wealth: "💰 富甲一方的女巨贾",
        wisdom: "📚 桃李天下的女学者",
        family: "🏠 一家之主·阖家敬仰",
      }[goal.id];
      title = goalTitle;
      desc = `你以「${goal.name}」为志，终得其所。\n${eduLine}\n${careerLine}\n${inheritLine}`;
      return { title, desc };
    }

    if (total >= 350 && s.reputation >= 80) {
      title = "🏆 传世家主"; desc = "你一生辉煌，名垂青史，是家族的骄傲。\n" + `${eduLine}\n${careerLine}\n${inheritLine}`;
    } else if (total >= 300) {
      title = "🌟 成功人士"; desc = "你事业有成，家庭美满。\n" + `${eduLine}\n${careerLine}\n${inheritLine}`;
    } else if (s.intelligence >= 80) {
      title = "📚 智者人生"; desc = "你一生求知若渴，留下了宝贵的精神财富。\n" + `${eduLine}\n${careerLine}\n${inheritLine}`;
    } else if (s.charm >= 80) {
      title = "💫 魅力人生"; desc = "你魅力四射，身边总是围绕着爱你的人。\n" + `${eduLine}\n${careerLine}\n${inheritLine}`;
    } else if (total >= 200) {
      title = "🌸 充实人生"; desc = "你的一生充实而有意义。\n" + `${eduLine}\n${careerLine}\n${inheritLine}`;
    } else {
      title = "🍃 平淡一生"; desc = "平凡而安稳，也是一种幸福。\n" + `${eduLine}\n${careerLine}\n${inheritLine}`;
    }
    return { title, desc };
  }

  eventRequiresChoice() {
    const m = this.state.modal;
    return m?.type === "event" && m.event?.type === "choice";
  }
}
