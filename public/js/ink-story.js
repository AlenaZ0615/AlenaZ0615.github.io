class InkStory extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    const src = this.getAttribute("src");
    if (!src) return this.show("请指定 src 属性");

    try {
      // 优先尝试加载预编译的 JSON（性能更好）
      let storyData;
      const jsonSrc = src.replace(/\.ink$/, '.json');
      
      try {
        const res = await fetch(jsonSrc);
        if (res.ok) {
          storyData = await res.json();
        }
      } catch (e) {
        // JSON 不存在，回退到编译 .ink
      }

      if (storyData) {
        // 使用预编译的 JSON：只需轻量运行时（约 128KB，不含编译器）
        const ink = await import("/js/ink-runtime.mjs");
        this.story = new ink.Story(storyData);
      } else {
        // 回退：运行时编译 .ink 文件
        const res = await fetch(src);
        const srcText = await res.text();
        const ink = await import("/js/ink-full.mjs");
        const compiler = new ink.Compiler(srcText);
        this.story = compiler.Compile();
      }
      
      this.story.onError = function(){};
      this.show();
    } catch (e) {
      this.show("加载失败：" + e.message);
    }
  }

  show(err) {
    try {
      if (err) { this.shadowRoot.innerHTML = `<p style="color:#e00;padding:40px;text-align:center;">${err}</p>`; return; }
      this.shadowRoot.innerHTML = this.css() + this.html();
      this.bind();
    } catch (e) {
      this.shadowRoot.innerHTML = `<p style="color:#e00;padding:40px;text-align:center;">渲染错误：${e.message}</p>`;
    }
  }

  css() {
    const c = this.getAttribute("color") || "#7c3aed";
    return `<style>
      :host{display:block;font-family:-apple-system,BlinkMacSystemFont,sans-serif}
      .c{max-width:600px;margin:0 auto;padding:24px;background:#fff;border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,.08)}
      .t{font-size:15px;line-height:1.9;color:#444;white-space:pre-wrap;margin-bottom:20px}
      .t p{margin:0 0 12px 0}
      .opts{display:flex;flex-direction:column;gap:10px}
      .opt{padding:14px 18px;border:2px solid #e5e5e5;border-radius:12px;cursor:pointer;font-size:14px;line-height:1.5;color:#333;background:#fff;text-align:left;font-family:inherit}
      .opt:hover{border-color:${c};background:${c}10}
      .insight{margin-top:16px;padding:16px;background:${c}08;border-left:4px solid ${c};border-radius:0 8px 8px 0;font-size:13px;line-height:1.7;color:#666;white-space:pre-wrap}
      .r{margin-top:24px;padding:10px 28px;background:transparent;color:${c};border:2px solid ${c};border-radius:20px;font-size:13px;font-weight:600;cursor:pointer}
      .r:hover{background:${c};color:#fff}
      .end{text-align:center;padding:20px 0}
      .end p{font-size:14px;color:#999;margin-bottom:16px}
    </style>`;
  }

  html() {
    if (!this.story) return `<div class="c"><p style="text-align:center;color:#999;">加载中...</p></div>`;

    let txt = "";
    let safety = 0;
    while (this.story.canContinue && (!this.story.currentChoices || !this.story.currentChoices.length) && safety < 100) {
      txt += this.story.Continue();
      safety++;
    }

    const isEnd = !this.story.canContinue && (!this.story.currentChoices || !this.story.currentChoices.length);
    const choices = this.story.currentChoices || [];
    const tags = this.story.currentTags || [];

    // 检查是否有洞察标签
    const hasInsight = tags.indexOf("insight") >= 0;

    let oHtml = choices.length
      ? `<div class="opts">${choices.map((c, i) => `<button class="opt" data-i="${i}">${c.text}</button>`).join("")}</div>`
      : "";

    // 把最后一组文本拆成故事部分和洞察部分
    let storyHtml = this.fmt(txt);
    let insightHtml = "";
    if (hasInsight) {
      // 如果有 #insight 标签，把最后一段挪到洞察框里
      const parts = storyHtml.split("</p><p>");
      if (parts.length > 1) {
        const lastP = parts.pop();
        storyHtml = parts.join("</p><p>");
        insightHtml = `<div class="insight">${lastP.replace(/<\/?p>/g,"")}</div>`;
      }
    }

    const endHtml = isEnd
      ? `<div class="end"><p>— END —</p><button class="r">🔄 重新体验</button></div>`
      : "";

    return `<div class="c"><div class="t">${storyHtml}</div>${insightHtml}${oHtml}${endHtml}</div>`;
  }

  fmt(t) {
    return t.replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n\n/g,"</p><p>").replace(/\n/g,"<br>").replace(/\*([^*]+)\*/g,"<em>$1</em>");
  }

  bind() {
    this.shadowRoot.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      this.story.ChooseChoiceIndex(+b.dataset.i);
      this.show();
    });
    this.shadowRoot.querySelector(".r")?.addEventListener("click", () => {
      this.connectedCallback();
    });
  }
}

customElements.define("ink-story", InkStory);
