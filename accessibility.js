<!doctype html>
<html lang="he" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>תפריט נגישות</title>

  <style>
    /* 1) פונט BIRZIA: החלף נתיבים לקבצים שלך */
    @font-face{
      font-family:"Birzia";
      src:url("./fonts/Birzia-Regular.woff2") format("woff2");
      font-weight:400;
      font-style:normal;
      font-display:swap;
    }
    @font-face{
      font-family:"Birzia";
      src:url("./fonts/Birzia-Medium.woff2") format("woff2");
      font-weight:500;
      font-style:normal;
      font-display:swap;
    }
    @font-face{
      font-family:"Birzia";
      src:url("./fonts/Birzia-Bold.woff2") format("woff2");
      font-weight:700;
      font-style:normal;
      font-display:swap;
    }

    :root{
      --acc-font: "Birzia", system-ui, -apple-system, "Segoe UI", Arial, sans-serif;

      --acc-bg: #0b0f14;
      --acc-card: rgba(255,255,255,.06);
      --acc-border: rgba(255,255,255,.14);
      --acc-text: rgba(255,255,255,.92);
      --acc-muted: rgba(255,255,255,.68);

      --acc-grad-a: #EB7ACF;
      --acc-grad-b: #517AF5;

      --acc-radius: 18px;
      --acc-shadow: 0 18px 50px rgba(0,0,0,.45);
      --acc-blur: 16px;

      --acc-ui-scale: 1;         /* סקייל לתפריט עצמו */
      --acc-motion: 1;           /* 1 רגיל, 0 צמצום אנימציות */
      --acc-focus-ring: 0 0 0 3px rgba(81,122,245,.55), 0 0 0 6px rgba(235,122,207,.35);

      /* נגישות בעמוד */
      --page-font-size: 100%;
      --page-line-height: 1.45;
      --page-letter-spacing: 0px;
      --page-word-spacing: 0px;
      --page-contrast: 1;
      --page-saturate: 1;
      --page-invert: 0;
      --page-grayscale: 0;
      --page-brightness: 1;
      --page-highlight-links: 0;
      --page-big-cursor: 0;
      --page-readable-font: 0; /* פונט קריא (לא חובה) */
    }

    /* 2) שכבת נגישות שמוחלת על כל העמוד */
    html{
      font-size: var(--page-font-size);
      line-height: var(--page-line-height);
      letter-spacing: var(--page-letter-spacing);
      word-spacing: var(--page-word-spacing);
      filter:
        contrast(var(--page-contrast))
        saturate(var(--page-saturate))
        grayscale(var(--page-grayscale))
        invert(var(--page-invert))
        brightness(var(--page-brightness));
    }

    /* הדגשת קישורים */
    html[data-acc-links="1"] a{
      text-decoration: underline !important;
      text-decoration-thickness: 3px !important;
      text-underline-offset: 3px !important;
      text-decoration-color: var(--acc-grad-b) !important;
      box-shadow: 0 0 0 3px rgba(81,122,245,.18);
      border-radius: 8px;
      padding: 2px 4px;
    }

    /* סמן עכבר גדול */
    html[data-acc-cursor="1"]{
      cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><circle cx="16" cy="16" r="10" fill="%23ffffff" stroke="%23517AF5" stroke-width="4"/><circle cx="16" cy="16" r="3" fill="%23EB7ACF"/></svg>') 16 16, auto;
    }
    html[data-acc-cursor="1"] a,
    html[data-acc-cursor="1"] button{
      cursor: pointer;
    }

    /* פונט קריא חלופי (אם אין, נשאר Birzia) */
    html[data-acc-readable="1"] body{
      font-family: system-ui, -apple-system, "Segoe UI", Arial, sans-serif !important;
    }

    /* 3) כפתור צף */
    .acc-fab{
      position: fixed;
      inset-inline-end: 18px;
      inset-block-end: 18px;
      z-index: 2147483000;
      font-family: var(--acc-font);
      transform: scale(var(--acc-ui-scale));
      transform-origin: bottom right;
    }

    .acc-fab button{
      appearance: none;
      border: 0;
      color: var(--acc-text);
      background: radial-gradient(120% 120% at 20% 10%, rgba(235,122,207,.35), transparent 55%),
                  radial-gradient(120% 120% at 90% 90%, rgba(81,122,245,.35), transparent 55%),
                  rgba(15,20,28,.82);
      box-shadow: var(--acc-shadow);
      border: 1px solid var(--acc-border);
      backdrop-filter: blur(var(--acc-blur));
      border-radius: 999px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      outline: none;
      transition: transform .18s ease, border-color .18s ease, background .18s ease;
    }
    .acc-fab button:hover{ transform: translateY(-1px); border-color: rgba(255,255,255,.22); }
    .acc-fab button:focus-visible{ box-shadow: var(--acc-shadow), var(--acc-focus-ring); }

    .acc-icon{
      width: 18px;
      height: 18px;
      display: inline-block;
      border-radius: 6px;
      background:
        linear-gradient(135deg, var(--acc-grad-a), var(--acc-grad-b));
      box-shadow: 0 10px 25px rgba(81,122,245,.20);
    }
    .acc-label{
      font-weight: 700;
      letter-spacing: .2px;
      font-size: 14px;
      white-space: nowrap;
    }

    /* 4) חלון תפריט */
    .acc-panel{
      position: fixed;
      inset-inline-end: 18px;
      inset-block-end: 78px;
      width: min(420px, calc(100vw - 36px));
      z-index: 2147483001;
      font-family: var(--acc-font);
      color: var(--acc-text);
      border-radius: var(--acc-radius);
      border: 1px solid var(--acc-border);
      background:
        radial-gradient(160% 140% at 10% 0%, rgba(235,122,207,.18), transparent 55%),
        radial-gradient(160% 140% at 90% 100%, rgba(81,122,245,.18), transparent 55%),
        rgba(11,15,20,.92);
      backdrop-filter: blur(var(--acc-blur));
      box-shadow: var(--acc-shadow);
      overflow: hidden;
      display: none;
    }
    .acc-panel[aria-hidden="false"]{ display: block; }

    .acc-panel-inner{
      padding: 14px;
    }

    .acc-header{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 14px 14px 10px 14px;
      border-bottom: 1px solid rgba(255,255,255,.10);
    }
    .acc-title{
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 16px;
    }
    .acc-sub{
      font-size: 12px;
      color: var(--acc-muted);
      margin-top: 2px;
    }
    .acc-close{
      appearance: none;
      border: 1px solid rgba(255,255,255,.14);
      background: rgba(255,255,255,.06);
      color: var(--acc-text);
      border-radius: 12px;
      padding: 8px 10px;
      cursor: pointer;
      transition: transform .12s ease, border-color .18s ease;
    }
    .acc-close:hover{ transform: translateY(-1px); border-color: rgba(255,255,255,.22); }
    .acc-close:focus-visible{ box-shadow: var(--acc-focus-ring); outline: none; }

    .acc-grid{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 12px;
    }

    .acc-card{
      border: 1px solid rgba(255,255,255,.12);
      background: rgba(255,255,255,.06);
      border-radius: 16px;
      padding: 10px;
    }

    .acc-card h3{
      margin: 0 0 8px 0;
      font-size: 13px;
      font-weight: 800;
      letter-spacing: .2px;
    }

    .acc-row{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 0;
      border-top: 1px solid rgba(255,255,255,.08);
    }
    .acc-row:first-of-type{ border-top: 0; padding-top: 0; }
    .acc-row label{
      font-size: 13px;
      color: rgba(255,255,255,.86);
      font-weight: 600;
    }

    .acc-btns{
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: flex-start;
    }

    .acc-mini{
      appearance: none;
      border: 1px solid rgba(255,255,255,.14);
      background: rgba(255,255,255,.06);
      color: var(--acc-text);
      border-radius: 12px;
      padding: 8px 10px;
      cursor: pointer;
      font-family: var(--acc-font);
      font-weight: 700;
      font-size: 12px;
      transition: transform .12s ease, border-color .18s ease, background .18s ease;
      outline: none;
    }
    .acc-mini:hover{ transform: translateY(-1px); border-color: rgba(255,255,255,.22); }
    .acc-mini:focus-visible{ box-shadow: var(--acc-focus-ring); }

    .acc-mini[data-state="on"]{
      border-color: rgba(81,122,245,.55);
      background: linear-gradient(135deg, rgba(235,122,207,.16), rgba(81,122,245,.16));
    }

    .acc-range{
      width: 100%;
      accent-color: #517AF5;
    }
    .acc-range-wrap{
      display: grid;
      gap: 8px;
    }
    .acc-range-meta{
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--acc-muted);
    }

    .acc-footer{
      display: flex;
      gap: 10px;
      margin-top: 12px;
    }
    .acc-primary{
      flex: 1;
      appearance: none;
      border: 0;
      border-radius: 14px;
      padding: 10px 12px;
      cursor: pointer;
      font-family: var(--acc-font);
      font-weight: 900;
      color: rgba(10,12,16,.92);
      background: linear-gradient(135deg, var(--acc-grad-a), var(--acc-grad-b));
      box-shadow: 0 18px 40px rgba(81,122,245,.20);
      outline: none;
      transition: transform .12s ease;
    }
    .acc-primary:hover{ transform: translateY(-1px); }
    .acc-primary:focus-visible{ box-shadow: var(--acc-focus-ring); }

    .acc-ghost{
      appearance: none;
      border: 1px solid rgba(255,255,255,.14);
      background: rgba(255,255,255,.06);
      color: var(--acc-text);
      border-radius: 14px;
      padding: 10px 12px;
      cursor: pointer;
      font-family: var(--acc-font);
      font-weight: 900;
      outline: none;
    }
    .acc-ghost:focus-visible{ box-shadow: var(--acc-focus-ring); }

    /* 5) אנימציות (מכבד prefers-reduced-motion) */
    @media (prefers-reduced-motion: reduce){
      *{ animation: none !important; transition: none !important; scroll-behavior: auto !important; }
    }
  </style>
</head>

<body style="font-family: Birzia, system-ui, Arial, sans-serif; margin:0; padding:40px;">
  <h1>דוגמה לעמוד</h1>
  <p>
    זה טקסט לדוגמה. <a href="#">קישור לדוגמה</a>.
    אפשר לבדוק שינוי גודל טקסט, קונטרסט, ריווח, ועוד.
  </p>

  <!-- כפתור צף -->
  <div class="acc-fab" id="accFab">
    <button type="button" id="accOpen" aria-haspopup="dialog" aria-controls="accPanel" aria-expanded="false">
      <span class="acc-icon" aria-hidden="true"></span>
      <span class="acc-label">נגישות</span>
    </button>
  </div>

  <!-- פאנל נגישות -->
  <section class="acc-panel" id="accPanel" role="dialog" aria-modal="true" aria-hidden="true" aria-label="תפריט נגישות">
    <div class="acc-header">
      <div>
        <div class="acc-title">
          <span class="acc-icon" aria-hidden="true"></span>
          <div>
            תפריט נגישות
            <div class="acc-sub">מותאם ל RTL ומקלדת, כולל שמירה אוטומטית</div>
          </div>
        </div>
      </div>
      <button class="acc-close" type="button" id="accClose" aria-label="סגור">סגור</button>
    </div>

    <div class="acc-panel-inner">
      <div class="acc-grid">
        <div class="acc-card">
          <h3>טקסט</h3>
          <div class="acc-row">
            <label>גודל טקסט</label>
            <div class="acc-btns" role="group" aria-label="גודל טקסט">
              <button class="acc-mini" type="button" data-act="fontDown">-</button>
              <button class="acc-mini" type="button" data-act="fontReset">איפוס</button>
              <button class="acc-mini" type="button" data-act="fontUp">+</button>
            </div>
          </div>

          <div class="acc-row">
            <label>ריווח שורות</label>
            <div class="acc-btns" role="group" aria-label="ריווח שורות">
              <button class="acc-mini" type="button" data-act="lhDown">-</button>
              <button class="acc-mini" type="button" data-act="lhReset">איפוס</button>
              <button class="acc-mini" type="button" data-act="lhUp">+</button>
            </div>
          </div>

          <div class="acc-row">
            <label>ריווח אותיות</label>
            <div class="acc-btns" role="group" aria-label="ריווח אותיות">
              <button class="acc-mini" type="button" data-act="lsDown">-</button>
              <button class="acc-mini" type="button" data-act="lsReset">איפוס</button>
              <button class="acc-mini" type="button" data-act="lsUp">+</button>
            </div>
          </div>
        </div>

        <div class="acc-card">
          <h3>תצוגה</h3>

          <div class="acc-row">
            <label>ניגודיות גבוהה</label>
            <button class="acc-mini" type="button" data-toggle="contrast" aria-pressed="false">הפעל</button>
          </div>

          <div class="acc-row">
            <label>גווני אפור</label>
            <button class="acc-mini" type="button" data-toggle="grayscale" aria-pressed="false">הפעל</button>
          </div>

          <div class="acc-row">
            <label>היפוך צבעים</label>
            <button class="acc-mini" type="button" data-toggle="invert" aria-pressed="false">הפעל</button>
          </div>

          <div class="acc-row">
            <label>הדגשת קישורים</label>
            <button class="acc-mini" type="button" data-toggle="links" aria-pressed="false">הפעל</button>
          </div>

          <div class="acc-row">
            <label>סמן עכבר גדול</label>
            <button class="acc-mini" type="button" data-toggle="cursor" aria-pressed="false">הפעל</button>
          </div>
        </div>

        <div class="acc-card" style="grid-column: 1 / -1;">
          <h3>דיוק (סליידרים)</h3>

          <div class="acc-range-wrap">
            <div class="acc-range-meta">
              <span>בהירות</span><span id="mBright">100%</span>
            </div>
            <input class="acc-range" type="range" min="80" max="120" value="100" data-range="brightness" aria-label="בהירות" />
          </div>

          <div style="height:10px;"></div>

          <div class="acc-range-wrap">
            <div class="acc-range-meta">
              <span>רוויה</span><span id="mSat">100%</span>
            </div>
            <input class="acc-range" type="range" min="60" max="130" value="100" data-range="saturate" aria-label="רוויה" />
          </div>

          <div style="height:10px;"></div>

          <div class="acc-range-wrap">
            <div class="acc-range-meta">
              <span>קונטרסט</span><span id="mCon">100%</span>
            </div>
            <input class="acc-range" type="range" min="90" max="140" value="100" data-range="contrast" aria-label="קונטרסט" />
          </div>

          <div style="height:10px;"></div>

          <div class="acc-row">
            <label>פונט קריא (מערכת)</label>
            <button class="acc-mini" type="button" data-toggle="readable" aria-pressed="false">הפעל</button>
          </div>
        </div>
      </div>

      <div class="acc-footer">
        <button class="acc-primary" type="button" id="accResetAll">איפוס מלא</button>
        <button class="acc-ghost" type="button" id="accCopySettings">העתק הגדרות</button>
      </div>
    </div>
  </section>

  <script>
    (function(){
      const $ = (s, r=document) => r.querySelector(s);
      const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

      const root = document.documentElement;

      const state = {
        fontSizePct: 100,     // 90..140
        lineHeight: 1.45,     // 1.2..2.1
        letterSpacingPx: 0,   // 0..2
        contrastHi: false,
        grayscale: false,
        invert: false,
        highlightLinks: false,
        bigCursor: false,
        readableFont: false,
        brightnessPct: 100,   // 80..120
        saturatePct: 100,     // 60..130
        contrastPct: 100      // 90..140 (לסליידר)
      };

      const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

      function apply(){
        root.style.setProperty("--page-font-size", state.fontSizePct + "%");
        root.style.setProperty("--page-line-height", String(state.lineHeight));
        root.style.setProperty("--page-letter-spacing", state.letterSpacingPx + "px");

        root.style.setProperty("--page-brightness", (state.brightnessPct/100).toFixed(2));
        root.style.setProperty("--page-saturate", (state.saturatePct/100).toFixed(2));

        // שילוב: קונטרסט גבוה (טוגל) נותן קפיצה חזקה, וסליידר נותן שליטה עדינה
        const baseContrast = state.contrastHi ? 1.35 : 1.0;
        const fineContrast = state.contrastPct/100;
        root.style.setProperty("--page-contrast", (baseContrast * fineContrast).toFixed(2));

        root.style.setProperty("--page-grayscale", state.grayscale ? "1" : "0");
        root.style.setProperty("--page-invert", state.invert ? "1" : "0");

        root.dataset.accLinks = state.highlightLinks ? "1" : "0";
        root.dataset.accCursor = state.bigCursor ? "1" : "0";
        root.dataset.accReadable = state.readableFont ? "1" : "0";

        // UI meta
        $("#mBright").textContent = state.brightnessPct + "%";
        $("#mSat").textContent = state.saturatePct + "%";
        $("#mCon").textContent = state.contrastPct + "%";

        // sync toggle buttons
        syncToggle("contrast", state.contrastHi);
        syncToggle("grayscale", state.grayscale);
        syncToggle("invert", state.invert);
        syncToggle("links", state.highlightLinks);
        syncToggle("cursor", state.bigCursor);
        syncToggle("readable", state.readableFont);

        save();
      }

      function save(){
        try{ localStorage.setItem("acc_menu_v1", JSON.stringify(state)); }catch(e){}
      }

      function load(){
        try{
          const raw = localStorage.getItem("acc_menu_v1");
          if(!raw) return;
          const s = JSON.parse(raw);
          Object.assign(state, s);
        }catch(e){}
      }

      function syncToggle(key, on){
        const btn = document.querySelector(`[data-toggle="${key}"]`);
        if(!btn) return;
        btn.dataset.state = on ? "on" : "off";
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.textContent = on ? "פעיל" : "הפעל";
      }

      /* פתיחה וסגירה, כולל פוקוס ו ESC */
      const panel = $("#accPanel");
      const openBtn = $("#accOpen");
      const closeBtn = $("#accClose");
      let lastFocus = null;

      function open(){
        lastFocus = document.activeElement;
        panel.setAttribute("aria-hidden", "false");
        openBtn.setAttribute("aria-expanded", "true");

        const first = panel.querySelector("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
        if(first) first.focus();
      }

      function close(){
        panel.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");
        if(lastFocus && lastFocus.focus) lastFocus.focus();
      }

      openBtn.addEventListener("click", () => {
        const hidden = panel.getAttribute("aria-hidden") !== "false";
        hidden ? open() : close();
      });

      closeBtn.addEventListener("click", close);

      document.addEventListener("keydown", (e) => {
        if(e.key === "Escape" && panel.getAttribute("aria-hidden") === "false"){
          e.preventDefault();
          close();
        }
      });

      /* trap focus בתוך הדיאלוג */
      panel.addEventListener("keydown", (e) => {
        if(e.key !== "Tab") return;
        const focusables = $$("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])", panel)
          .filter(el => !el.disabled && el.offsetParent !== null);
        if(!focusables.length) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if(e.shiftKey && document.activeElement === first){
          e.preventDefault();
          last.focus();
        }else if(!e.shiftKey && document.activeElement === last){
          e.preventDefault();
          first.focus();
        }
      });

      /* פעולות טקסט */
      document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-act]");
        if(!btn) return;
        const act = btn.getAttribute("data-act");

        if(act === "fontUp") state.fontSizePct = clamp(state.fontSizePct + 5, 90, 140);
        if(act === "fontDown") state.fontSizePct = clamp(state.fontSizePct - 5, 90, 140);
        if(act === "fontReset") state.fontSizePct = 100;

        if(act === "lhUp") state.lineHeight = clamp(+((state.lineHeight + 0.10).toFixed(2)), 1.2, 2.1);
        if(act === "lhDown") state.lineHeight = clamp(+((state.lineHeight - 0.10).toFixed(2)), 1.2, 2.1);
        if(act === "lhReset") state.lineHeight = 1.45;

        if(act === "lsUp") state.letterSpacingPx = clamp(+((state.letterSpacingPx + 0.25).toFixed(2)), 0, 2);
        if(act === "lsDown") state.letterSpacingPx = clamp(+((state.letterSpacingPx - 0.25).toFixed(2)), 0, 2);
        if(act === "lsReset") state.letterSpacingPx = 0;

        apply();
      });

      /* טוגלים */
      document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-toggle]");
        if(!btn) return;
        const key = btn.getAttribute("data-toggle");

        if(key === "contrast") state.contrastHi = !state.contrastHi;
        if(key === "grayscale") state.grayscale = !state.grayscale;
        if(key === "invert") state.invert = !state.invert;
        if(key === "links") state.highlightLinks = !state.highlightLinks;
        if(key === "cursor") state.bigCursor = !state.bigCursor;
        if(key === "readable") state.readableFont = !state.readableFont;

        apply();
      });

      /* סליידרים */
      $$(".acc-range").forEach((rng) => {
        rng.addEventListener("input", () => {
          const k = rng.getAttribute("data-range");
          const v = parseInt(rng.value, 10);

          if(k === "brightness") state.brightnessPct = v;
          if(k === "saturate") state.saturatePct = v;
          if(k === "contrast") state.contrastPct = v;

          apply();
        });
      });

      /* איפוס מלא */
      $("#accResetAll").addEventListener("click", () => {
        Object.assign(state, {
          fontSizePct: 100,
          lineHeight: 1.45,
          letterSpacingPx: 0,
          contrastHi: false,
          grayscale: false,
          invert: false,
          highlightLinks: false,
          bigCursor: false,
          readableFont: false,
          brightnessPct: 100,
          saturatePct: 100,
          contrastPct: 100
        });

        // reset ranges UI
        const rB = document.querySelector('[data-range="brightness"]');
        const rS = document.querySelector('[data-range="saturate"]');
        const rC = document.querySelector('[data-range="contrast"]');
        if(rB) rB.value = "100";
        if(rS) rS.value = "100";
        if(rC) rC.value = "100";

        apply();
      });

      /* העתקת הגדרות (לשתף או לדבג) */
      $("#accCopySettings").addEventListener("click", async () => {
        const txt = JSON.stringify(state, null, 2);
        try{
          await navigator.clipboard.writeText(txt);
          $("#accCopySettings").textContent = "הועתק";
          setTimeout(() => $("#accCopySettings").textContent = "העתק הגדרות", 900);
        }catch(e){
          alert(txt);
        }
      });

      /* אתחול */
      load();

      // sync ranges from state
      const rB = document.querySelector('[data-range="brightness"]');
      const rS = document.querySelector('[data-range="saturate"]');
      const rC = document.querySelector('[data-range="contrast"]');
      if(rB) rB.value = String(state.brightnessPct);
      if(rS) rS.value = String(state.saturatePct);
      if(rC) rC.value = String(state.contrastPct);

      apply();
    })();
  </script>
</body>
</html>
