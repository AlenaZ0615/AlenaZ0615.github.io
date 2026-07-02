// 伊加利亚自定义汉字渲染组件
// 用法：<ideograph-char>⿱取男</ideograph-char>
// 支持的结构：⿱(上下) ⿰(左右) ⿲(左中右) ⿳(上中下) ⿴(全包围) ⿻(重叠)
//
// 表意文字描述序列 (IDS) 标准：
// ⿰ U+2FF0 左右结构    ⿱ U+2FF1 上下结构
// ⿲ U+2FF2 左中右结构  ⿳ U+2FF3 上中下结构
// ⿴ U+2FF4 全包围      ⿵ U+2FF5 上三包围
// ⿶ U+2FF6 下三包围    ⿷ U+2FF7 左三包围
// ⿸ U+2FF8 左上包围    ⿹ U+2FF9 右上包围
// ⿺ U+2FFA 左下包围    ⿻ U+2FFB 重叠

class IdeographChar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  static get observedAttributes() {
    return ["char", "structure", "c1", "c2", "c3"];
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    // 优先从 char 属性或文本内容获取 IDS 字符串
    const raw = (this.getAttribute("char") || this.textContent || "").trim();

    // 也支持直接传 structure + c1/c2/c3 属性
    const structure = this.getAttribute("structure");
    const c1 = this.getAttribute("c1");
    const c2 = this.getAttribute("c2");
    const c3 = this.getAttribute("c3");

    if (structure && c1 && c2) {
      // 属性模式
      const components = [c1, c2, c3].filter(Boolean);
      this.buildAndRender(structure, components);
      return;
    }

    if (!raw || raw.length < 3) {
      this.shadowRoot.innerHTML =
        '<span style="color:#cc3333;font-size:0.8em;" title="造字数据不完整">▣</span>';
      return;
    }

    const chars = [...raw]; // 正确处理多字节 Unicode
    const idc = chars[0];
    const components = chars.slice(1);
    this.buildAndRender(idc, components);
  }

  buildAndRender(structure, components) {
    const { gridCSS, cellsHTML } = IdeographChar.layout(structure, components);

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-grid;
          vertical-align: text-bottom;
          width: 1em;
          height: 1em;
          font-family: inherit;
          border-radius: 1px;
          ${gridCSS}
        }
        .ic {
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
          color: inherit;
          user-select: none;
        }
      </style>
      ${cellsHTML}
    `;

    // 给宿主元素加上 title 提示
    this.title = `伊加利亚造字：${structure}${components.join("")}`;
  }

  /**
   * 根据结构类型返回 CSS 和 HTML
   */
  static layout(structure, components) {
    const cell = (char, fontSize, extraStyle = "") =>
      `<span class="ic" style="font-size:${fontSize};line-height:1;${extraStyle}">${char}</span>`;

    // 确保 components 足够
    const c = (i) => components[i] || "？";

    switch (structure) {
      // ── ⿱ 上下结构：字体放大 + scaleY 微压扁 ──
      case "\u2FF1":
        return {
          gridCSS: "grid-template-rows: 1fr 1fr;",
          cellsHTML:
            cell(c(0), "0.72em", "transform:scaleX(1.04) scaleY(0.92);") +
            cell(c(1), "0.72em", "transform:scaleX(1.04) scaleY(0.92);"),
        };

      // ── ⿰ 左右结构：字体放大 + scaleX 微挤窄 ──
      case "\u2FF0":
        return {
          gridCSS: "grid-template-columns: 1fr 1fr;",
          cellsHTML:
            cell(c(0), "0.72em", "transform:scaleX(0.92) scaleY(1.04);") +
            cell(c(1), "0.72em", "transform:scaleX(0.92) scaleY(1.04);"),
        };

      // ── ⿳ 上中下结构 ──
      case "\u2FF3":
        return {
          gridCSS: "grid-template-rows: 1fr 1fr 1fr;",
          cellsHTML:
            cell(c(0), "0.52em", "transform:scaleX(1.02) scaleY(0.88);") +
            cell(c(1), "0.52em", "transform:scaleX(1.02) scaleY(0.88);") +
            cell(c(2), "0.52em", "transform:scaleX(1.02) scaleY(0.88);"),
        };

      // ── ⿲ 左中右结构 ──
      case "\u2FF2":
        return {
          gridCSS: "grid-template-columns: 1fr 1fr 1fr;",
          cellsHTML:
            cell(c(0), "0.52em", "transform:scaleX(0.88) scaleY(1.02);") +
            cell(c(1), "0.52em", "transform:scaleX(0.88) scaleY(1.02);") +
            cell(c(2), "0.52em", "transform:scaleX(0.88) scaleY(1.02);"),
        };

      // ── ⿴ 全包围结构 ──
      case "\u2FF4":
        return {
          gridCSS: "",
          cellsHTML: `
            <span class="ic" style="font-size:1em;line-height:1;grid-area:1/1;">${c(0)}</span>
            <span class="ic" style="font-size:0.65em;line-height:1;grid-area:1/1;z-index:1;">${c(1)}</span>
          `,
        };

      // ── ⿻ 重叠结构 ──
      case "\u2FFB":
        return {
          gridCSS: "",
          cellsHTML: `
            <span class="ic" style="font-size:1em;line-height:1;grid-area:1/1;">${c(0)}</span>
            <span class="ic" style="font-size:1em;line-height:1;grid-area:1/1;opacity:0.75;">${c(1)}</span>
          `,
        };

      // ── ⿸ 左上包围 ──
      case "\u2FF8":
        return {
          gridCSS: "",
          cellsHTML: `
            <span class="ic" style="font-size:0.85em;line-height:1;grid-area:1/1;justify-self:start;align-self:start;">${c(0)}</span>
            <span class="ic" style="font-size:0.65em;line-height:1;grid-area:1/1;justify-self:end;align-self:end;">${c(1)}</span>
          `,
        };

      // ── ⿺ 左下包围 ──
      case "\u2FFA":
        return {
          gridCSS: "",
          cellsHTML: `
            <span class="ic" style="font-size:0.65em;line-height:1;grid-area:1/1;justify-self:start;align-self:start;">${c(0)}</span>
            <span class="ic" style="font-size:0.85em;line-height:1;grid-area:1/1;justify-self:end;align-self:end;">${c(1)}</span>
          `,
        };

      // ── ⿹ 右上包围 ──
      case "\u2FF9":
        return {
          gridCSS: "",
          cellsHTML: `
            <span class="ic" style="font-size:0.65em;line-height:1;grid-area:1/1;justify-self:start;align-self:end;">${c(0)}</span>
            <span class="ic" style="font-size:0.85em;line-height:1;grid-area:1/1;justify-self:end;align-self:start;">${c(1)}</span>
          `,
        };

      // ── ⿵ 上三包围 ──
      case "\u2FF5":
        return {
          gridCSS: "grid-template-rows: auto 1fr;",
          cellsHTML:
            cell(c(0), "0.82em", "transform:scaleX(1.02) scaleY(0.8);") +
            cell(c(1), "0.62em", "border-top:1px solid currentColor;"),
        };

      // ── ⿶ 下三包围 ──
      case "\u2FF6":
        return {
          gridCSS: "grid-template-rows: 1fr auto;",
          cellsHTML:
            cell(c(1), "0.62em") +
            cell(c(0), "0.82em", "transform:scaleX(1.02) scaleY(0.8);border-top:1px solid currentColor;"),
        };

      // ── ⿷ 左三包围 ──
      case "\u2FF7":
        return {
          gridCSS: "grid-template-columns: auto 1fr;",
          cellsHTML:
            cell(c(0), "0.82em", "transform:scaleX(0.8) scaleY(1.02);") +
            cell(c(1), "0.62em", "border-left:1px solid currentColor;"),
        };

      // ── 未知/不支持的结构 ──
      default:
        return {
          gridCSS: "border:1px dashed #bbb;",
          cellsHTML: cell(structure + components.join(""), "0.7em", "color:#999;"),
        };
    }
  }
}

customElements.define("ideograph-char", IdeographChar);
