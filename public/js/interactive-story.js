// 互动故事/测试 - 通用 Web Components
class InteractiveStory extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.currentSceneIndex = 0;
    this.showingFeedback = false;
    this.scores = {};
  }

  async connectedCallback() {
    const topic = this.getAttribute("data-topic");

    try {
      const module = await import(`/js/interactive-story/${topic}.js`);
      this.data = module.default;
    } catch (e) {
      this.shadowRoot.innerHTML = `<p style="color: #999; text-align: center; padding: 40px;">找不到对应的主题：${topic}</p>`;
      return;
    }

    // 初始化计分（从第一个场景的选项里提取类型）
    if (this.data.scenes && this.data.scenes.length > 0) {
      this.data.scenes[0].options.forEach(opt => {
        if (opt.type) {
          this.scores[opt.type] = 0;
        }
      });
    }

    this.render();
  }

  render() {
    const style = this.getStyle();
    const content = this.getContent();
    this.shadowRoot.innerHTML = `${style}${content}`;
    this.bindEvents();
  }

  getStyle() {
    const color = this.data.themeColor || "#f97316";
    return `
      <style>
        :host {
          display: block;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        }
        .gsl-container {
          max-width: 600px;
          margin: 0 auto;
          padding: 24px;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }
        .gsl-header {
          text-align: center;
          margin-bottom: 24px;
        }
        .gsl-title {
          font-size: 24px;
          font-weight: 700;
          color: ${color};
          margin: 0 0 8px 0;
        }
        .gsl-subtitle {
          font-size: 14px;
          color: #666;
          margin: 0;
          line-height: 1.6;
        }
        .gsl-progress {
          height: 6px;
          background: #f0f0f0;
          border-radius: 3px;
          margin-bottom: 24px;
          overflow: hidden;
        }
        .gsl-progress-bar {
          height: 100%;
          background: ${color};
          border-radius: 3px;
          transition: width 0.3s ease;
        }
        .gsl-scene-title {
          font-size: 18px;
          font-weight: 600;
          color: #333;
          margin: 0 0 16px 0;
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .gsl-scene-body {
          animation: fadeSlideIn 0.35s ease-out;
        }
        .gsl-story {
          font-size: 15px;
          line-height: 1.8;
          color: #444;
          margin-bottom: 24px;
          white-space: pre-line;
        }
        .gsl-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .gsl-option {
          padding: 14px 18px;
          border: 2px solid #e5e5e5;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 14px;
          line-height: 1.6;
          color: #333;
          background: #fff;
        }
        .gsl-option:hover {
          border-color: ${color};
          background: ${color}10;
        }
        .gsl-feedback {
          margin-top: 20px;
          padding: 16px;
          background: ${color}08;
          border-left: 4px solid ${color};
          border-radius: 0 8px 8px 0;
          font-size: 14px;
          line-height: 1.8;
          color: #444;
          white-space: pre-line;
        }
        .gsl-insight {
          margin-top: 20px;
          padding: 16px;
          background: #f9f9f9;
          border-radius: 8px;
          font-size: 13px;
          line-height: 1.7;
          color: #666;
        }
        .gsl-next-btn {
          margin-top: 24px;
          width: 100%;
          padding: 14px;
          background: ${color};
          color: #fff;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s ease;
        }
        .gsl-next-btn:hover {
          opacity: 0.9;
        }
        .gsl-ending {
          text-align: center;
        }
        .gsl-ending-type-title {
          font-size: 28px;
          font-weight: 700;
          color: ${color};
          margin: 0 0 8px 0;
        }
        .gsl-ending-type-subtitle {
          font-size: 16px;
          color: #666;
          margin: 0 0 24px 0;
          font-weight: 500;
        }
        .gsl-ending-content {
          text-align: left;
          font-size: 15px;
          line-height: 1.8;
          color: #444;
          margin-bottom: 24px;
        }
        .gsl-ending-content p {
          margin: 0 0 12px 0;
        }
        .gsl-divider {
          height: 1px;
          background: #e5e5e5;
          margin: 32px 0;
        }
        .gsl-reflection-title {
          font-size: 18px;
          font-weight: 600;
          color: #333;
          margin: 0 0 16px 0;
          text-align: center;
        }
        .gsl-ending-highlight {
          background: ${color}08;
          padding: 16px;
          border-radius: 8px;
          margin: 16px 0;
        }
        .gsl-ending-highlight p {
          margin: 0 0 8px 0;
          font-size: 14px;
        }
        .gsl-ending-highlight p:last-child {
          margin-bottom: 0;
        }
        .gsl-ending-final {
          margin-top: 24px;
          padding: 20px;
          background: ${color}15;
          border-radius: 12px;
          text-align: center;
        }
        .gsl-ending-final p {
          margin: 0 0 8px 0;
          font-size: 14px;
          line-height: 1.7;
        }
        .gsl-ending-final p:last-child {
          margin-bottom: 0;
        }
        .gsl-restart-btn {
          margin-top: 32px;
          padding: 12px 32px;
          background: transparent;
          color: ${color};
          border: 2px solid ${color};
          border-radius: 24px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .gsl-restart-btn:hover {
          background: ${color};
          color: #fff;
        }
        .gsl-score-chart {
          margin: 28px 0 12px;
          padding: 20px 16px 12px;
          background: #f9fafb;
          border-radius: 12px;
        }
        .gsl-score-title {
          font-size: 14px;
          font-weight: 600;
          color: #333;
          text-align: center;
          margin: 0 0 16px 0;
        }
        .gsl-score-item {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        .gsl-score-label {
          width: 52px;
          font-size: 12px;
          color: #666;
          text-align: right;
          flex-shrink: 0;
        }
        .gsl-score-bar-track {
          flex: 1;
          height: 18px;
          background: #eee;
          border-radius: 9px;
          overflow: hidden;
        }
        .gsl-score-bar-fill {
          height: 100%;
          border-radius: 9px;
          transition: width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
          min-width: 4px;
        }
        .gsl-score-value {
          width: 28px;
          font-size: 12px;
          font-weight: 600;
          color: #888;
          text-align: center;
          flex-shrink: 0;
        }
        .gsl-share-section {
          margin-top: 24px;
          text-align: center;
        }
        .gsl-share-btn {
          padding: 10px 24px;
          background: ${color}12;
          color: ${color};
          border: 1.5px solid ${color}40;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .gsl-share-btn:hover {
          background: ${color}22;
          border-color: ${color};
        }
        @media (max-width: 480px) {
          .gsl-container {
            padding: 16px;
          }
          .gsl-title {
            font-size: 20px;
          }
        }
      </style>
    `;
  }

  getContent() {
    const totalScenes = this.data.scenes.length;
    const progress = ((this.currentSceneIndex + 1) / totalScenes) * 100;

    // 结局页
    if (this.currentSceneIndex >= totalScenes) {
      return this.getEndingContent();
    }

    const scene = this.data.scenes[this.currentSceneIndex];

    let optionsHtml = "";
    if (!this.showingFeedback) {
      optionsHtml = scene.options.map(
        (opt) => `
        <div class="gsl-option" data-option-id="${opt.id}">
          ${opt.text}
        </div>
      `
      ).join("");
    }

    let feedbackHtml = "";
    let insightHtml = "";
    let nextBtnHtml = "";

    if (this.showingFeedback) {
      const selectedOption = scene.options.find(
        (opt) => opt.id === this.selectedOptionId
      );
      feedbackHtml = `<div class="gsl-feedback">${selectedOption.feedback}</div>`;
      if (scene.insight) {
        insightHtml = `<div class="gsl-insight">💡 ${scene.insight}</div>`;
      }
      nextBtnHtml = `
        <button class="gsl-next-btn">
          ${this.currentSceneIndex === totalScenes - 1 ? "查看结果 →" : "下一个场景 →"}
        </button>
      `;
    }

    return `
      <div class="gsl-container">
        <div class="gsl-header">
          <h2 class="gsl-title">${this.data.title}</h2>
          <p class="gsl-subtitle">${this.data.subtitle}</p>
        </div>
        
        <div class="gsl-progress">
          <div class="gsl-progress-bar" style="width: ${progress}%"></div>
        </div>

        <div class="gsl-scene-body">
          <h3 class="gsl-scene-title">${scene.title}</h3>
          <div class="gsl-story">${scene.story}</div>
          
          <div class="gsl-options">
            ${optionsHtml}
          </div>
          
          ${feedbackHtml}
          ${insightHtml}
          ${nextBtnHtml}
        </div>
      </div>
    `;
  }

  getEndingContent() {
    const type = this.getDominantType();
    const ending = this.data.ending.types[type];
    const scoreChart = this.buildScoreChart();

    return `
      <div class="gsl-container gsl-ending">
        <div class="gsl-header">
          <h2 class="gsl-title">${this.data.title}</h2>
        </div>

        <div class="gsl-scene-body">
          <div class="gsl-ending-type-title">${ending.title}</div>
          <div class="gsl-ending-type-subtitle">${ending.subtitle}</div>
          
          <div class="gsl-ending-content">
            ${ending.content}
          </div>

          ${scoreChart}

          ${this.data.ending.reflection || ""}

          <div class="gsl-share-section">
            <button class="gsl-share-btn" id="gsl-share-btn">📤 生成分享卡片</button>
          </div>

          <button class="gsl-restart-btn">🔄 重新体验</button>
        </div>
      </div>
    `;
  }

  buildScoreChart() {
    const total = Object.values(this.scores).reduce((a, b) => a + b, 0) || 1;
    const color = this.data.themeColor || "#f97316";
    // 按分值排序
    const entries = Object.entries(this.scores).sort((a, b) => b[1] - a[1]);
    const maxScore = Math.max(...entries.map(e => e[1]), 1);

    const bars = entries.map(([type, score], i) => {
      const pct = Math.round((score / total) * 100);
      const barPct = Math.round((score / maxScore) * 100);
      const label = (this.data.typeLabels && this.data.typeLabels[type]) || type;
      // 渐变色：主题色 + 不同透明度
      const opacity = 1 - i * 0.18;
      const barColor = `${color}${Math.round(opacity * 100).toString(16).padStart(2, "0")}`;
      return `
        <div class="gsl-score-item">
          <span class="gsl-score-label">${label}</span>
          <div class="gsl-score-bar-track">
            <div class="gsl-score-bar-fill" style="width: ${barPct}%; background: ${barColor};"></div>
          </div>
          <span class="gsl-score-value">${pct}%</span>
        </div>
      `;
    }).join("");

    return `
      <div class="gsl-score-chart">
        <div class="gsl-score-title">📊 你的选择分布</div>
        ${bars}
      </div>
    `;
  }

  generateShareCard() {
    const type = this.getDominantType();
    const ending = this.data.ending.types[type];
    const color = this.data.themeColor || "#f97316";
    const W = 750, H = 1000;
    const scale = 2; // 2x 高清

    const canvas = document.createElement("canvas");
    canvas.width = W * scale;
    canvas.height = H * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);

    // 背景渐变
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#fafafa");
    bg.addColorStop(0.3, "#f8f4f0");
    bg.addColorStop(1, "#f0eef5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 顶部装饰条
    const topBar = ctx.createLinearGradient(0, 0, W, 0);
    topBar.addColorStop(0, color);
    topBar.addColorStop(1, this.lightenColor(color, 40));
    ctx.fillStyle = topBar;
    ctx.fillRect(0, 0, W, 8);

    // 白色卡片区域
    const cardX = 40, cardY = 50, cardW = W - 80, cardH = H - 120;
    this.roundRect(ctx, cardX, cardY, cardW, cardH, 20);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#e8e8e8";
    ctx.lineWidth = 1;
    ctx.stroke();

    // 标题
    ctx.fillStyle = color;
    ctx.font = "bold 32px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(this.data.title, W / 2, cardY + 60);

    // 分隔线
    const sepY = cardY + 85;
    ctx.strokeStyle = color + "40";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 60, sepY);
    ctx.lineTo(W / 2 + 60, sepY);
    ctx.stroke();

    // 结局标题（去掉 emoji）
    const endingTitle = ending.title.replace(/[^\u4e00-\u9fa5]/g, "");
    ctx.fillStyle = color;
    ctx.font = "bold 42px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(endingTitle, W / 2, sepY + 55);

    // 副标题
    ctx.fillStyle = "#888";
    ctx.font = "18px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(ending.subtitle, W / 2, sepY + 90);

    // 计分分布
    const scoreY = sepY + 140;
    const entries = Object.entries(this.scores).sort((a, b) => b[1] - a[1]);
    const maxScore = Math.max(...entries.map(e => e[1]), 1);
    const total = Object.values(this.scores).reduce((a, b) => a + b, 0) || 1;

    // 小标题
    ctx.fillStyle = "#555";
    ctx.font = "bold 20px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("你的选择分布", W / 2, scoreY);

    const barStartY = scoreY + 30;
    const barH = 32, barGap = 18, barMaxW = 400;
    const barX = (W - barMaxW) / 2;

    entries.forEach(([type, score], i) => {
      const y = barStartY + i * (barH + barGap);
      const pct = Math.round((score / total) * 100);
      const barW = Math.max((score / maxScore) * barMaxW, 10);
      const label = (this.data.typeLabels && this.data.typeLabels[type]) || type;
      const barColor = this.hexToRgba(color, 1 - i * 0.18);

      // 标签
      ctx.fillStyle = "#666";
      ctx.font = "16px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(label, barX - 14, y + barH / 2 + 5);

      // 底色
      ctx.fillStyle = "#eee";
      this.roundRect(ctx, barX, y, barMaxW, barH, barH / 2);
      ctx.fill();

      // 填充条
      ctx.fillStyle = barColor;
      this.roundRect(ctx, barX, y, barW, barH, barH / 2);
      ctx.fill();

      // 百分比
      ctx.fillStyle = "#555";
      ctx.font = "bold 16px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`${pct}%`, barX + barMaxW + 14, y + barH / 2 + 5);
    });

    // 底部标语
    const footerY = H - 100;
    ctx.fillStyle = "#aaa";
    ctx.font = "15px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("HerStory · 她的故事", W / 2, footerY);
    ctx.fillText("性转实验室 — 换个位置，看清世界", W / 2, footerY + 25);

    // 转为 blob 并触发下载 / 复制
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const timestamp = new Date().toISOString().slice(0, 10);
      const filename = `性转实验室_${endingTitle}_${timestamp}.png`;
      this.triggerDownload(url, filename);
      this.showToast("✅ 分享卡片已生成，正在下载...");
    }, "image/png");
  }

  triggerDownload(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  showToast(msg) {
    // 在 shadow DOM 内显示 toast
    let toast = this.shadowRoot.querySelector(".gsl-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "gsl-toast";
      toast.style.cssText = `
        position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
        padding: 12px 28px; background: #333; color: #fff; border-radius: 24px;
        font-size: 14px; z-index: 9999; opacity: 0; transition: opacity 0.3s ease;
        pointer-events: none; white-space: nowrap;
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      `;
      this.shadowRoot.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    setTimeout(() => { toast.style.opacity = "0"; }, 2500);
  }

  hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  lightenColor(hex, amount) {
    const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + amount);
    const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + amount);
    const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + amount);
    return `rgb(${r},${g},${b})`;
  }

  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  getDominantType() {
    let maxScore = 0;
    let dominantType = Object.keys(this.scores)[0] || "gentle";

    for (const [type, score] of Object.entries(this.scores)) {
      if (score > maxScore) {
        maxScore = score;
        dominantType = type;
      }
    }

    return dominantType;
  }

  bindEvents() {
    const container = this.shadowRoot.querySelector(".gsl-container");
    if (!container) return;

    // 选项点击
    const options = container.querySelectorAll(".gsl-option");
    options.forEach((opt) => {
      opt.addEventListener("click", (e) => {
        const optionId = e.currentTarget.getAttribute("data-option-id");
        this.selectOption(optionId);
      });
    });

    // 下一题按钮
    const nextBtn = container.querySelector(".gsl-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        this.nextScene();
      });
    }

    // 重新体验按钮
    const restartBtn = container.querySelector(".gsl-restart-btn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        this.restart();
      });
    }

    // 分享卡片按钮
    const shareBtn = container.querySelector("#gsl-share-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        this.generateShareCard();
      });
    }
  }

  selectOption(optionId) {
    const scene = this.data.scenes[this.currentSceneIndex];
    const option = scene.options.find((opt) => opt.id === optionId);
    
    this.selectedOptionId = optionId;
    this.showingFeedback = true;

    // 计分
    if (option.type && this.scores.hasOwnProperty(option.type)) {
      this.scores[option.type]++;
    }

    this.render();
  }

  nextScene() {
    this.currentSceneIndex++;
    this.showingFeedback = false;
    this.selectedOptionId = null;
    this.render();
  }

  restart() {
    this.currentSceneIndex = 0;
    this.showingFeedback = false;
    this.selectedOptionId = null;
    // 重置计分
    for (const key in this.scores) {
      this.scores[key] = 0;
    }
    this.render();
  }
}

customElements.define("interactive-story", InteractiveStory);