// 人生模拟互动故事 - Web Component（基于 InteractiveStory，扩展属性系统）
class LifeStory extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.currentSceneIndex = 0;
    this.showingFeedback = false;
    this.scores = {};
    this.stats = {};
    this.childCount = 0;
  }

  async connectedCallback() {
    const topic = this.getAttribute("data-topic");
    try {
      const module = await import(`/js/interactive-story/${topic}.js`);
      this.data = module.default;
    } catch (e) {
      this.shadowRoot.innerHTML = `<p style="color: #999; text-align: center; padding: 40px;">找不到对应主题：${topic}</p>`;
      return;
    }
    this.initStats();
    this.render();
  }

  initStats() {
    const defs = this.data.stats || {};
    const initial = this.data.initialStats || {};
    for (const [key, cfg] of Object.entries(defs)) {
      if (initial[key] !== undefined) {
        this.stats[key] = initial[key];
      } else {
        this.stats[key] = Math.round((cfg.min || 0) + Math.random() * ((cfg.max || 100) - (cfg.min || 0)));
      }
    }
  }

  render() {
    this.shadowRoot.innerHTML = this.getStyle() + this.getContent();
    this.bindEvents();
  }

  getStyle() {
    const c = this.data.themeColor || "#7c3aed";
    return `<style>
      :host { display: block; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
      .c { max-width:600px; margin:0 auto; padding:24px; background:#fff; border-radius:16px; box-shadow:0 4px 20px rgba(0,0,0,0.08); }
      .hdr { text-align:center; margin-bottom:12px; }
      .hdr h2 { font-size:22px; font-weight:700; color:${c}; margin:0 0 6px 0; }
      .hdr p { font-size:13px; color:#666; margin:0; line-height:1.5; }
      .bar { height:5px; background:#f0f0f0; border-radius:3px; margin-bottom:12px; overflow:hidden; }
      .bar-fill { height:100%; background:${c}; border-radius:3px; transition:width .3s; }

      .stats { display:flex; flex-wrap:wrap; gap:4px; margin-bottom:12px; padding:10px 12px; background:#fafafa; border-radius:8px; border:1px solid #eee; }
      .stat { flex:1; min-width:72px; }
      .stat-lbl { font-size:10px; color:#888; margin-bottom:1px; display:flex; justify-content:space-between; }
      .stat-bar { height:5px; background:#e8e8e8; border-radius:3px; overflow:hidden; }
      .stat-fill { height:100%; border-radius:3px; transition:width .4s; min-width:2px; }

      .st { font-size:17px; font-weight:600; color:#333; margin:0 0 12px 0; }
      .age { font-size:11px; color:#bbb; font-weight:500; margin-bottom:6px; }
      .story { font-size:14px; line-height:1.8; color:#444; margin-bottom:14px; white-space:pre-line; }
      .opts { display:flex; flex-direction:column; gap:8px; }
      .opt { padding:12px 16px; border:2px solid #e5e5e5; border-radius:10px; cursor:pointer; transition:all .2s; font-size:13px; line-height:1.5; color:#333; background:#fff; }
      .opt:hover { border-color:${c}; background:${c}10; }
      .opt-eff { font-size:10px; color:#999; margin-top:4px; display:flex; gap:6px; flex-wrap:wrap; }
      .opt-eff span { padding:1px 5px; border-radius:2px; background:#f5f5f5; }
      .opt-eff .pos { color:#16a34a; background:#f0fdf4; }
      .opt-eff .neg { color:#dc2626; background:#fef2f2; }

      .fb { margin-top:14px; padding:14px; background:${c}08; border-left:4px solid ${c}; border-radius:0 8px 8px 0; font-size:13px; line-height:1.7; color:#444; white-space:pre-line; }
      .fb-eff { font-size:11px; margin-top:8px; display:flex; gap:8px; flex-wrap:wrap; }
      .fb-eff span { padding:2px 7px; border-radius:3px; font-weight:500; }
      .fb-eff .pos { color:#16a34a; background:#f0fdf4; }
      .fb-eff .neg { color:#dc2626; background:#fef2f2; }
      .insight { margin-top:14px; padding:14px; background:#f9f9f9; border-radius:8px; font-size:12px; line-height:1.6; color:#666; }
      .next { margin-top:16px; width:100%; padding:12px; background:${c}; color:#fff; border:none; border-radius:10px; font-size:15px; font-weight:600; cursor:pointer; }
      .next:hover { opacity:.9; }

      .end { text-align:center; }
      .end-story { text-align:left; font-size:14px; line-height:1.8; color:#444; margin-bottom:20px; white-space:pre-line; }
      .end-stats { margin:16px 0; padding:14px; background:#f9fafb; border-radius:10px; }
      .end-stat { display:flex; justify-content:space-between; padding:5px 0; font-size:13px; border-bottom:1px solid #eee; }
      .end-stat:last-child { border-bottom:none; }
      .end-stat-lbl { color:#666; }
      .end-stat-val { font-weight:600; color:#333; }
      .restart { margin-top:24px; padding:10px 28px; background:transparent; color:${c}; border:2px solid ${c}; border-radius:20px; font-size:13px; font-weight:600; cursor:pointer; }
      .restart:hover { background:${c}; color:#fff; }
      @media(max-width:480px){ .c{ padding:16px; } .stats{ padding:8px; } .stat{ min-width:56px; } }
    </style>`;
  }

  getContent() {
    const total = this.data.scenes.length;
    if (this.currentSceneIndex >= total) return this.getEndingHtml();
    const scene = this.data.scenes[this.currentSceneIndex];
    const pct = ((this.currentSceneIndex + 1) / total) * 100;

    let optsHtml = "";
    if (!this.showingFeedback) {
      optsHtml = scene.options.map(o => `
        <div class="opt" data-oid="${o.id}">
          ${o.text}${o.effects ? this.effectsHtml(o.effects) : ""}
        </div>
      `).join("");
    }

    let fbHtml = "", effHtml = "", insHtml = "", nextHtml = "";
    if (this.showingFeedback) {
      const sel = scene.options.find(o => o.id === this.selectedOptionId);
      fbHtml = `<div class="fb">${sel.feedback}</div>`;
      if (sel.effects) effHtml = `<div class="fb-eff">${this.effectLabels(sel.effects)}</div>`;
      if (scene.insight) insHtml = `<div class="insight">💡 ${scene.insight}</div>`;
      nextHtml = `<button class="next">${this.currentSceneIndex === total - 1 ? "查看结局 →" : "下一个场景 →"}</button>`;
    }

    const ageLabel = scene.age ? `<div class="age">📅 ${scene.age}</div>` : "";

    return `
      <div class="c">
        <div class="hdr"><h2>${this.data.title}</h2><p>${this.data.subtitle}</p></div>
        <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
        ${this.statsPanel()}
        <div class="st">${scene.title}</div>${ageLabel}
        <div class="story">${scene.story}</div>
        <div class="opts">${optsHtml}</div>${fbHtml}${effHtml}${insHtml}${nextHtml}
      </div>
    `;
  }

  statsPanel() {
    const d = this.data.stats || {};
    const items = Object.entries(d).filter(([k]) => this.stats[k] !== undefined);
    if (!items.length) return "";
    return `<div class="stats">${items.map(([k, cfg]) => {
      const v = Math.round(this.stats[k]);
      const p = Math.min(100, Math.max(0, (v / (cfg.max || 100)) * 100));
      return `<div class="stat"><div class="stat-lbl"><span>${cfg.label}</span><span>${v}</span></div><div class="stat-bar"><div class="stat-fill" style="width:${p}%;background:${cfg.color||'#888'}"></div></div></div>`;
    }).join("")}</div>`;
  }

  effectsHtml(effects) {
    const parts = Object.entries(effects).filter(([, v]) => v !== 0);
    if (!parts.length) return "";
    return `<div class="opt-eff">${parts.map(([k, v]) => {
      const cfg = (this.data.stats || {})[k] || { label: k };
      return `<span class="${v > 0 ? 'pos' : 'neg'}">${cfg.label} ${v > 0 ? '+' : ''}${v}</span>`;
    }).join("")}</div>`;
  }

  effectLabels(effects) {
    return Object.entries(effects).filter(([, v]) => v !== 0).map(([k, v]) => {
      const cfg = (this.data.stats || {})[k] || { label: k };
      return `<span class="${v > 0 ? 'pos' : 'neg'}">${cfg.label} ${v > 0 ? '+' : ''}${v}</span>`;
    }).join("");
  }

  getEndingHtml() {
    return `
      <div class="c end">
        <div class="hdr"><h2>${this.data.title}</h2></div>
        <div class="end-story">${this.data.ending?.story || ""}</div>
        <div class="end-stats">${Object.entries(this.data.stats || {}).filter(([k]) => this.stats[k] !== undefined).map(([k, cfg]) =>
          `<div class="end-stat"><span class="end-stat-lbl">${cfg.label}</span><span class="end-stat-val">${Math.round(this.stats[k])}</span></div>`
        ).join("")}</div>
        ${this.data.ending?.epilogue || ""}
        <button class="restart">🔄 重新体验</button>
      </div>
    `;
  }

  bindEvents() {
    const root = this.shadowRoot;
    root.querySelectorAll(".opt").forEach(el => el.addEventListener("click", e => this.selectOption(e.currentTarget.getAttribute("data-oid"))));
    const nb = root.querySelector(".next");
    if (nb) nb.addEventListener("click", () => this.nextScene());
    const rb = root.querySelector(".restart");
    if (rb) rb.addEventListener("click", () => this.restart());
  }

  selectOption(optionId) {
    const scene = this.data.scenes[this.currentSceneIndex];
    const opt = scene.options.find(o => o.id === optionId);
    this.selectedOptionId = optionId;
    this.showingFeedback = true;

    if (opt.effects) {
      const defs = this.data.stats || {};
      for (const [key, val] of Object.entries(opt.effects)) {
        if (this.stats[key] !== undefined && val !== 0) {
          const cfg = defs[key] || { max: 999, min: 0 };
          this.stats[key] = Math.max(cfg.min || 0, Math.min(cfg.max || 999, this.stats[key] + val));
        }
      }
    }
    if (opt.type && this.scores.hasOwnProperty(opt.type)) {
      this.scores[opt.type] = (this.scores[opt.type] || 0) + 1;
    }
    this.render();
    if (this.data.scenes[this.currentSceneIndex]?.autoNext) {
      setTimeout(() => this.nextScene(), 1200);
    }
  }

  nextScene() {
    this.scrollIntoView({ behavior: "smooth", block: "start" });
    this.currentSceneIndex++;
    this.showingFeedback = false;
    this.selectedOptionId = null;
    this.render();
  }

  restart() {
    this.currentSceneIndex = 0;
    this.showingFeedback = false;
    this.selectedOptionId = null;
    for (const k in this.scores) this.scores[k] = 0;
    this.childCount = 0;
    this.initStats();
    this.render();
  }
}

customElements.define("life-story", LifeStory);
