<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#795cff">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Image Rebuild Studio">
<link id="dynamicManifestLink" rel="manifest" href="./manifest.json">
<link id="dynamicAppleIcon" rel="apple-touch-icon" href="./icon-192.png">
<link id="dynamicFavicon" rel="icon" type="image/png" href="./icon-192.png">
<title>Image Rebuild Studio — 4K PWA</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Almarai:wght@700;800&family=Cairo:wght@700;800;900&family=Changa:wght@700;800&family=IBM+Plex+Sans+Arabic:wght@700&family=Montserrat:wght@700;800;900&family=Oswald:wght@700&family=Playfair+Display:wght@700;800&family=Poppins:wght@700;800&family=Tajawal:wght@700;800;900&display=swap" rel="stylesheet">

<style>
:root {
 --bg:#080c18;
 --panel:#11182b;
 --card:#0b1120;
 --line:#283655;
 --accent:#795cff;
 --accent-hover:#6544f5;
 --gold:#f59e0b;
 --success:#10b981;
 --cyan:#38bdf8;
 --text:#f5f7ff;
 --muted:#9aa7c4;
}
*{box-sizing:border-box}
body{
 margin:0;
 background:var(--bg);
 color:var(--text);
 font-family:'Cairo',Tahoma,Arial,sans-serif;
 padding-bottom:env(safe-area-inset-bottom);
}
header{
 padding:16px 24px;
 border-bottom:1px solid var(--line);
 background:linear-gradient(90deg,#0f172a,#16203a);
 display:flex;
 flex-wrap:wrap;
 align-items:center;
 justify-content:space-between;
 gap:14px;
}
.brand-wrap{
 display:flex;
 align-items:center;
 gap:14px;
}
.header-app-icon{
 width:52px;
 height:52px;
 border-radius:14px;
 object-fit:cover;
 border:2px solid rgba(255,255,255,.22);
 box-shadow:0 8px 20px rgba(0,0,0,.45);
 background:#151e33;
 flex-shrink:0;
}
header h1{
 margin:0 0 3px;
 font-size:20px;
 font-weight:800;
 display:flex;
 align-items:center;
 gap:9px;
 flex-wrap:wrap;
}
.badge-4k{
 background:linear-gradient(135deg,#f59e0b,#d97706);
 color:#0b0f19;
 font-size:10.5px;
 font-weight:900;
 padding:2px 8px;
 border-radius:6px;
 letter-spacing:.5px;
}
header p{margin:0;color:var(--muted);font-size:12px}

.header-actions{
 display:flex;
 align-items:center;
 gap:8px;
 flex-wrap:wrap;
}
.install-btn{
 background:linear-gradient(135deg,#10b981,#059669);
 color:#042013;
 padding:10px 15px;
 border-radius:10px;
 font-weight:900;
 display:inline-flex;
 align-items:center;
 gap:7px;
 box-shadow:0 6px 18px rgba(16,185,129,.25);
}
.install-btn:hover:not(:disabled){filter:brightness(1.08)}

main{
 max-width:1540px;
 margin:auto;
 padding:20px;
 display:grid;
 grid-template-columns:445px 1fr;
 gap:20px;
 align-items:start;
}
.panel{
 background:var(--panel);
 border:1px solid var(--line);
 border-radius:16px;
 padding:18px;
 box-shadow:0 10px 30px rgba(0,0,0,.3);
}
h2{
 font-size:15px;
 font-weight:800;
 margin:0 0 14px;
 color:#e2e8f0;
 display:flex;
 align-items:center;
 justify-content:space-between;
 gap:8px;
}
.section-box{
 background:var(--card);
 border:1px solid var(--line);
 border-radius:12px;
 padding:13px;
 margin-bottom:14px;
}
.field{margin-bottom:11px}
.field:last-child{margin-bottom:0}
label{
 display:flex;
 justify-content:space-between;
 align-items:center;
 font-size:12px;
 font-weight:700;
 margin-bottom:5px;
 color:#cbd5e1;
}
label span.val{
 color:#a78bfa;
 font-family:monospace;
 font-size:12px;
}
input,textarea,select{
 width:100%;
 padding:8.5px 11px;
 border-radius:9px;
 border:1px solid var(--line);
 background:#070c17;
 color:white;
 font:inherit;
 font-size:12.5px;
 transition:border-color .15s;
}
input:focus,textarea:focus,select:focus{
 outline:none;
 border-color:var(--accent);
}
input[type=color]{height:38px;padding:3px;cursor:pointer}
input[type=file]{font-size:11.5px;padding:7px}
input[type=range]{
 padding:4px 0;
 background:transparent;
 border:0;
 accent-color:var(--accent);
 cursor:pointer;
}
.row{
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:10px;
}
.row-3{
 display:grid;
 grid-template-columns:1fr 1fr 1fr;
 gap:8px;
}

.app-icon-preview-box{
 display:flex;
 align-items:center;
 gap:12px;
 background:#070c17;
 border:1px solid var(--line);
 border-radius:10px;
 padding:10px;
 margin-top:8px;
}
.app-icon-mock{
 width:64px;
 height:64px;
 border-radius:16px;
 object-fit:cover;
 border:2px solid rgba(255,255,255,.25);
 box-shadow:0 8px 18px rgba(0,0,0,.5);
 background:#151e33;
 flex-shrink:0;
}
.app-icon-meta{
 flex:1;
 font-size:11.5px;
 color:var(--muted);
 line-height:1.65;
}
.app-icon-meta strong{
 display:block;
 color:#f8fafc;
 font-size:12.5px;
 margin-bottom:2px;
}

.diag-box{
 background:#070c17;
 border:1px solid #334155;
 border-radius:10px;
 padding:10px;
 font-size:11.5px;
 color:#cbd5e1;
 line-height:1.7;
 margin-top:8px;
}
.diag-ok{color:#34d399;font-weight:800}
.diag-warn{color:#fbbf24;font-weight:800}

.neon-bar{
 display:flex;
 align-items:center;
 justify-content:space-between;
 gap:10px;
 background:#070c17;
 border:1px solid var(--line);
 border-radius:9px;
 padding:7px 10px;
}
.neon-toggle{
 display:flex;
 align-items:center;
 gap:7px;
 font-size:12px;
 font-weight:700;
 color:#38bdf8;
 cursor:pointer;
 margin:0;
}
.neon-toggle input{width:auto;margin:0;cursor:pointer;accent-color:#00f5ff}
.neon-presets{
 display:flex;
 align-items:center;
 gap:5px;
}
.neon-dot{
 width:18px;
 height:18px;
 border-radius:50%;
 border:1.5px solid rgba(255,255,255,.65);
 padding:0;
 cursor:pointer;
}
.neon-dot:hover{transform:scale(1.15)}

button{
 padding:10px 13px;
 border:0;
 border-radius:10px;
 background:var(--accent);
 color:white;
 font-weight:800;
 font:inherit;
 font-size:12px;
 cursor:pointer;
 transition:all .15s;
}
button:hover:not(:disabled){background:var(--accent-hover);transform:translateY(-1px)}
button.secondary{
 background:#1e293b;
 border:1px solid #334155;
}
button.secondary:hover:not(:disabled){background:#293548}
button.gold{
 background:linear-gradient(135deg,#f59e0b,#ea580c);
 color:#090d16;
}
button.gold:hover:not(:disabled){filter:brightness(1.08)}
button.success{
 background:var(--success);
 color:#052e16;
}
button.success:hover:not(:disabled){filter:brightness(1.08)}
button:disabled{opacity:.45;cursor:not-allowed;transform:none}

.actions{
 display:flex;
 flex-wrap:wrap;
 gap:8px;
 margin-top:10px;
}
.actions button{flex:1 1 auto}

.preview-header{
 display:flex;
 justify-content:space-between;
 align-items:center;
 margin-bottom:12px;
 flex-wrap:wrap;
 gap:8px;
}
.res-pill{
 background:#0b1120;
 border:1px solid var(--line);
 color:#38bdf8;
 font-family:monospace;
 font-size:12px;
 padding:4px 10px;
 border-radius:999px;
}
.art-stage{
 min-height:540px;
 display:grid;
 place-items:center;
 background:#04060d;
 border:1px dashed #334155;
 border-radius:14px;
 padding:20px;
 overflow:hidden;
}
.art{
 position:relative;
 width:100%;
 background:#141b2d;
 border-radius:10px;
 overflow:hidden;
 box-shadow:0 20px 50px rgba(0,0,0,.75);
 user-select:none;
}
.art-bg{
 position:absolute;
 inset:0;
 width:100%;
 height:100%;
 object-fit:cover;
 display:none;
 pointer-events:none;
}
.art-overlay{
 position:absolute;
 inset:0;
 background:linear-gradient(180deg,rgba(0,0,0,.38) 0%,rgba(0,0,0,.14) 50%,rgba(0,0,0,.45) 100%);
 pointer-events:none;
 z-index:1;
}

.art-title{
 position:absolute;
 z-index:5;
 transform:translate(-50%,-50%);
 text-align:center;
 font-weight:800;
 line-height:1.25;
 white-space:pre-line;
 max-width:88%;
 padding:4px 10px;
 border-radius:8px;
 touch-action:none;
}
.art-title.draggable{
 cursor:grab;
 outline:1.5px dashed rgba(56,189,248,.65);
 outline-offset:3px;
}
.art-title.draggable:active{
 cursor:grabbing;
 outline-color:#f59e0b;
}
.art-title.locked{
 cursor:default;
 outline:none;
 pointer-events:none;
}

@keyframes textPulse {
 0%, 100% { transform: translate(-50%,-50%) scale(1); }
 50% { transform: translate(-50%,-50%) scale(1.05); }
}
@keyframes textFloat {
 0%, 100% { transform: translate(-50%,-50%) translateY(0); }
 50% { transform: translate(-50%,-50%) translateY(-7px); }
}
@keyframes textNeonPulse {
 0%, 100% { filter: brightness(1) drop-shadow(0 0 6px var(--title-neon, #00f5ff)); }
 50% { filter: brightness(1.25) drop-shadow(0 0 20px var(--title-neon, #00f5ff)); }
}
@keyframes textFlash {
 0%, 100% { opacity: 1; }
 50% { opacity: 0.72; }
}

.art-title.t-anim-pulse { animation: textPulse 2s infinite ease-in-out; }
.art-title.t-anim-float { animation: textFloat 2.4s infinite ease-in-out; }
.art-title.t-anim-neon  { animation: textNeonPulse 1.7s infinite ease-in-out; }
.art-title.t-anim-flash { animation: textFlash 1.6s infinite ease-in-out; }

.cta{
 position:absolute;
 z-index:4;
 left:50%;
 transform:translateX(-50%);
 border-radius:999px;
 border:2px solid #ffffff;
 box-shadow:0 8px 24px rgba(0,0,0,.55);
 color:#ffffff;
 font-weight:800;
 overflow:hidden;
 padding:0;
 cursor:pointer;
}
.cta.full-bar{
 left:0;
 right:0;
 transform:none;
 border-radius:0;
 border-left:0;
 border-right:0;
 border-bottom:0;
 border-top:2px solid rgba(255,255,255,.85);
}
.cta-label{
 position:absolute;
 left:50%;
 top:50%;
 transform:translate(-50%,-50%);
 white-space:nowrap;
 cursor:grab;
 padding:2px 8px;
 border-radius:6px;
 touch-action:none;
 user-select:none;
 outline:1px dashed rgba(255,255,255,.45);
}
.cta-label:active{
 cursor:grabbing;
 outline-color:#fbbf24;
}

.art-logo{
 position:absolute;
 z-index:20;
 display:none;
 object-fit:contain;
 filter:drop-shadow(0 4px 12px rgba(0,0,0,.75));
 touch-action:none;
 transition:outline .15s;
}
.art-logo.draggable{
 cursor:grab;
 outline:2px dashed rgba(245,158,11,.85);
 outline-offset:4px;
 border-radius:6px;
}
.art-logo.draggable:active{
 cursor:grabbing;
 outline-color:#38bdf8;
}
.art-logo.locked{
 cursor:default;
 outline:none;
 pointer-events:none;
}

.status-pill{
 font-size:11px;
 padding:2px 8px;
 border-radius:999px;
 font-weight:800;
}
.status-pill.unlocked{
 background:rgba(245,158,11,.18);
 color:#fbbf24;
 border:1px solid rgba(245,158,11,.45);
}
.status-pill.locked{
 background:rgba(16,185,129,.18);
 color:#34d399;
 border:1px solid rgba(16,185,129,.45);
}

@keyframes motionPulse {
 0%, 100% { transform: translateX(-50%) scale(1); }
 50% { transform: translateX(-50%) scale(1.06); }
}
@keyframes motionPulseFull {
 0%, 100% { transform: scaleY(1); filter: brightness(1); }
 50% { transform: scaleY(1.04); filter: brightness(1.12); }
}
@keyframes motionFloat {
 0%, 100% { transform: translateX(-50%) translateY(0); }
 50% { transform: translateX(-50%) translateY(-6px); }
}
@keyframes motionFloatFull {
 0%, 100% { transform: translateY(0); }
 50% { transform: translateY(-4px); }
}
@keyframes motionGlow {
 0%, 100% { box-shadow: 0 0 10px rgba(255,255,255,.4), 0 8px 24px rgba(0,0,0,.55); }
 50% { box-shadow: 0 0 26px rgba(255,255,255,.95), 0 0 40px var(--btn-glow, #795cff); }
}
@keyframes motionTextNeon {
 0%, 100% { filter: brightness(1); }
 50% { filter: brightness(1.3); }
}
@keyframes motionShimmer {
 0% { left: -120%; }
 60%, 100% { left: 140%; }
}

.cta.anim-pulse { animation: motionPulse 1.8s infinite ease-in-out; }
.cta.full-bar.anim-pulse { animation: motionPulseFull 1.8s infinite ease-in-out; }

.cta.anim-float { animation: motionFloat 2.2s infinite ease-in-out; }
.cta.full-bar.anim-float { animation: motionFloatFull 2.2s infinite ease-in-out; }

.cta.anim-glow { animation: motionGlow 1.8s infinite ease-in-out; }
.cta.anim-text-neon { animation: motionTextNeon 1.6s infinite ease-in-out; }

.cta.anim-shimmer::after {
 content: "";
 position: absolute;
 top: 0;
 left: -120%;
 width: 65%;
 height: 100%;
 background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
 transform: skewX(-22deg);
 animation: motionShimmer 2.4s infinite ease-in-out;
 pointer-events: none;
}

.status{
 background:#090f1d;
 border:1px solid var(--line);
 border-radius:10px;
 padding:11px 13px;
 color:var(--muted);
 font-size:12px;
 line-height:1.8;
 margin-top:12px;
}
.platforms{
 display:grid;
 grid-template-columns:repeat(3,1fr);
 gap:7px;
}
.platform{
 display:flex;
 align-items:center;
 gap:6px;
 padding:7px 8px;
 background:#070c17;
 border:1px solid var(--line);
 border-radius:8px;
 font-size:11.5px;
 cursor:pointer;
}
.platform input{width:auto;margin:0;cursor:pointer}
.note{
 color:var(--muted);
 font-size:11.5px;
 line-height:1.75;
 margin:8px 0 0;
}
@media(max-width:960px){
 main{grid-template-columns:1fr;padding:12px}
 .art-stage{min-height:320px;padding:12px}
 .platforms{grid-template-columns:repeat(2,1fr)}
}
</style>
</head>

<body>

<header>
 <div class="brand-wrap">
  <img id="headerAppIcon" class="header-app-icon" alt="أيقونة التطبيق">
  <div>
   <h1>Image Rebuild Studio <span class="badge-4k">4K PWA APP</span></h1>
   <p>تثبيت فعلي على الكمبيوتر والموبايل والتابلت بأيقونة حقيقية في وسط التطبيقات وتصدير 4K مطابق 100%</p>
  </div>
 </div>
 <div class="header-actions">
  <button type="button" class="install-btn" id="installAppBtn">📲 تثبيت التطبيق الآن</button>
  <button type="button" class="gold" id="downloadPwaBundleBtn">📦 تنزيل ملفات PWA الكاملة</button>
 </div>
</header>

<main>

<section class="panel">

 <!-- 0. تثبيت التطبيق الفعلي وحزمة PWA -->
 <div class="section-box">
  <h2>
   <span>0. التثبيت الفعلي وأيقونة التطبيق</span>
   <span class="status-pill unlocked" id="pwaModeBadge">فحص البيئة...</span>
  </h2>
  <div class="row">
   <div class="field">
    <label>اسم التطبيق في قائمة التطبيقات</label>
    <input type="text" id="appNameInput" value="Image Rebuild Studio">
   </div>
   <div class="field">
    <label>صورة أيقونة التطبيق (1:1)</label>
    <input type="file" id="appIconInput" accept="image/*">
   </div>
  </div>
  <div class="app-icon-preview-box">
   <img id="appIconPreview" class="app-icon-mock" alt="معاينة أيقونة التطبيق">
   <div class="app-icon-meta">
    <strong id="appIconTitleLabel">Image Rebuild Studio</strong>
    <span>يُنشئ ملفات <code>manifest.json</code> و <code>sw.js</code> و <code>icon-192.png</code> و <code>icon-512.png</code> لظهور أيقونة حقيقية في وسط التطبيقات.</span>
   </div>
  </div>
  <div class="actions">
   <button type="button" class="success" id="applyIconBtn">حفظ وتطبيق الأيقونة ✓</button>
   <button type="button" class="secondary" id="downloadManifestBtn">تنزيل manifest.json</button>
   <button type="button" class="secondary" id="downloadSwBtn">تنزيل sw.js</button>
  </div>
  <div class="diag-box" id="pwaDiagBox">جاري فحص حالة التثبيت...</div>
 </div>

 <!-- 1. الصورة والمقاس -->
 <div class="section-box">
  <h2>1. الصورة والمقاس</h2>
  <div class="field">
   <label>الصورة الأساسية</label>
   <input type="file" id="imageInput" accept="image/*">
  </div>
  <div class="row">
   <div class="field">
    <label>نسبة العرض (Aspect Ratio)</label>
    <select id="aspectRatio">
     <option value="original">أصلي (حسب الصورة)</option>
     <option value="16:9" selected>16:9 (أفقي يوتيوب/ويب)</option>
     <option value="1:1">1:1 (مربع سوشيال)</option>
     <option value="9:16">9:16 (ستوري / ريلز)</option>
    </select>
   </div>
   <div class="field">
    <label>جودة التصدير</label>
    <select id="exportQuality">
     <option value="4k" selected>4K Ultra HD (3840px)</option>
     <option value="hd">Full HD (1920px)</option>
    </select>
   </div>
  </div>
 </div>

 <!-- 2. العنوان الحر الحركة والخطوط والنيون -->
 <div class="section-box">
  <h2>
   <span>2. العنوان (حر الحركة على اللوحة)</span>
   <span class="status-pill unlocked" id="titleLockBadge">حر للسحب</span>
  </h2>
  <div class="field">
   <label>نص العنوان (اسحبه فوق الصورة لوضعه في أي مكان)</label>
   <textarea id="titleInput" rows="2" placeholder="اكتب العنوان هنا (يدعم تعدد الأسطر)"></textarea>
  </div>
  <div class="row">
   <div class="field">
    <label>خط العنوان (عربي / إنجليزي)</label>
    <select id="fontFamily">
     <optgroup label="خطوط عربية عالمية">
      <option value="'Cairo', sans-serif" selected>Cairo — القاهرة</option>
      <option value="'Tajawal', sans-serif">Tajawal — تجول</option>
      <option value="'Almarai', sans-serif">Almarai — المراعي</option>
      <option value="'Changa', sans-serif">Changa — تشانغا</option>
      <option value="'IBM Plex Sans Arabic', sans-serif">IBM Plex Arabic</option>
     </optgroup>
     <optgroup label="خطوط إنجليزية عالمية">
      <option value="'Montserrat', sans-serif">Montserrat</option>
      <option value="'Poppins', sans-serif">Poppins</option>
      <option value="'Oswald', sans-serif">Oswald</option>
      <option value="'Playfair Display', serif">Playfair Display</option>
     </optgroup>
    </select>
   </div>
   <div class="field">
    <label>حركة العنوان (Text Motion)</label>
    <select id="titleMotion">
     <option value="none" selected>بدون حركة (ثابت)</option>
     <option value="neon">نبض نيون متوهج (Neon Glow)</option>
     <option value="pulse">نبض حجمي (Pulse)</option>
     <option value="float">طفو عائم (Float)</option>
     <option value="flash">وميض ساطع (Flash)</option>
    </select>
   </div>
  </div>
  <div class="row">
   <div class="field">
    <label>حجم العنوان <span class="val" id="titleScaleVal">100%</span></label>
    <input type="range" id="titleScale" min="60" max="170" value="100">
   </div>
   <div class="field">
    <label>لون العنوان الأساسي</label>
    <input type="color" id="titleColor" value="#ffffff">
   </div>
  </div>
  <div class="field">
   <label>إضاءة نيون للعنوان (تظهر بوضوح في الظلام)</label>
   <div class="neon-bar">
    <label class="neon-toggle">
     <input type="checkbox" id="titleNeonEnabled" checked>
     تفعيل توهج النيون
    </label>
    <div class="neon-presets">
     <button type="button" class="neon-dot" style="background:#00f5ff" data-target="titleNeonColor" data-color="#00f5ff" title="سماوي نيون"></button>
     <button type="button" class="neon-dot" style="background:#39ff14" data-target="titleNeonColor" data-color="#39ff14" title="أخضر فسفوري"></button>
     <button type="button" class="neon-dot" style="background:#ff007f" data-target="titleNeonColor" data-color="#ff007f" title="وردي نيون"></button>
     <button type="button" class="neon-dot" style="background:#ffe600" data-target="titleNeonColor" data-color="#ffe600" title="أصفر نيون"></button>
     <input type="color" id="titleNeonColor" value="#00f5ff" style="width:36px;height:28px;padding:1px">
    </div>
   </div>
  </div>
  <div class="actions">
   <button type="button" class="success" id="saveTitleBtn">تثبيت وحفظ موضع العنوان 📌</button>
   <button type="button" class="secondary" id="centerTitleBtn">توسيط العنوان</button>
  </div>
  <p class="note" id="titleCoordsInfo">
   اسحب نص العنوان مباشرة في المعاينة وضعه في أي مكان (أفقي: 50% | رأسي: 19%).
  </p>
 </div>

 <!-- 3. إعدادات الزر وتحريك النص بداخله -->
 <div class="section-box">
  <h2>3. الزر وتحريك النص بداخله</h2>
  <div class="field">
   <label>الرابط المستهدف (مخفي ويعمل عند النقر)</label>
   <input id="targetUrl" type="url" placeholder="https://example.com">
  </div>
  <div class="row">
   <div class="field">
    <label>النص داخل الزر</label>
    <input id="buttonText" value="اضغط هنا">
   </div>
   <div class="field">
    <label>خط نص الزر</label>
    <select id="buttonFontFamily">
     <option value="same" selected>نفس خط العنوان</option>
     <optgroup label="خطوط عربية عالمية">
      <option value="'Cairo', sans-serif">Cairo — القاهرة</option>
      <option value="'Tajawal', sans-serif">Tajawal — تجول</option>
      <option value="'Almarai', sans-serif">Almarai — المراعي</option>
      <option value="'Changa', sans-serif">Changa — تشانغا</option>
      <option value="'IBM Plex Sans Arabic', sans-serif">IBM Plex Arabic</option>
     </optgroup>
     <optgroup label="خطوط إنجليزية عالمية">
      <option value="'Montserrat', sans-serif">Montserrat</option>
      <option value="'Poppins', sans-serif">Poppins</option>
      <option value="'Oswald', sans-serif">Oswald</option>
      <option value="'Playfair Display', serif">Playfair Display</option>
     </optgroup>
    </select>
   </div>
  </div>

  <div class="row">
   <div class="field">
    <label>إزاحة النص أفقياً داخل الزر <span class="val" id="btnTextXVal">0%</span></label>
    <input type="range" id="btnTextOffsetX" min="-42" max="42" value="0">
   </div>
   <div class="field">
    <label>إزاحة النص رأسياً داخل الزر <span class="val" id="btnTextYVal">0%</span></label>
    <input type="range" id="btnTextOffsetY" min="-35" max="35" value="0">
   </div>
  </div>
  <div class="actions" style="margin-top:0;margin-bottom:11px">
   <button type="button" class="secondary" id="centerBtnTextBtn">توسيط النص داخل الزر ⊕</button>
  </div>

  <div class="row-3">
   <div class="field">
    <label>لون خلفية الزر</label>
    <input type="color" id="buttonColor" value="#12192c">
   </div>
   <div class="field">
    <label>لون خط الزر</label>
    <input type="color" id="buttonTextColor" value="#ffffff">
   </div>
   <div class="field">
    <label>حجم خط الزر <span class="val" id="btnFontScaleVal">100%</span></label>
    <input type="range" id="btnFontScale" min="50" max="180" value="100">
   </div>
  </div>

  <div class="field">
   <label>إضاءة نيون لنص الزر وإطاره (مضيء في الظلام)</label>
   <div class="neon-bar">
    <label class="neon-toggle">
     <input type="checkbox" id="btnNeonEnabled" checked>
     تفعيل نيون الزر
    </label>
    <div class="neon-presets">
     <button type="button" class="neon-dot" style="background:#00f5ff" data-target="btnNeonColor" data-color="#00f5ff" title="سماوي نيون"></button>
     <button type="button" class="neon-dot" style="background:#39ff14" data-target="btnNeonColor" data-color="#39ff14" title="أخضر فسفوري"></button>
     <button type="button" class="neon-dot" style="background:#ff007f" data-target="btnNeonColor" data-color="#ff007f" title="وردي نيون"></button>
     <button type="button" class="neon-dot" style="background:#ffe600" data-target="btnNeonColor" data-color="#ffe600" title="أصفر نيون"></button>
     <input type="color" id="btnNeonColor" value="#39ff14" style="width:36px;height:28px;padding:1px">
    </div>
   </div>
  </div>

  <div class="row">
   <div class="field">
    <label>مكان وشكل الزر</label>
    <select id="placement">
     <option value="bottom">أسفل الصورة (وسط)</option>
     <option value="bottom-full">نهاية الصورة من أسفل (عرض كامل 100%)</option>
     <option value="top">أعلى الصورة (وسط)</option>
     <option value="both">أعلى وأسفل</option>
    </select>
   </div>
   <div class="field">
    <label>حركة موشن الزر</label>
    <select id="buttonMotion">
     <option value="shimmer" selected>لمعان عابر (Shimmer)</option>
     <option value="pulse">نبض تفاعلي (Pulse)</option>
     <option value="glow">توهج نيون (Glow)</option>
     <option value="text-neon">نبض إضاءة النص (Text Neon)</option>
     <option value="float">طفو ناعم (Float)</option>
     <option value="none">بدون حركة (ثابت)</option>
    </select>
   </div>
  </div>

  <div class="row">
   <div class="field">
    <label>عرض / تعريض الزر <span class="val" id="btnWidthVal">42%</span></label>
    <input type="range" id="btnWidth" min="20" max="100" value="42">
   </div>
   <div class="field">
    <label>ارتفاع / إطالة الزر <span class="val" id="btnHeightVal">10%</span></label>
    <input type="range" id="btnHeight" min="5" max="20" value="10">
   </div>
  </div>
 </div>

 <!-- 4. الشعار -->
 <div class="section-box">
  <h2>
   <span>4. الشعار (الطبقة الأولى)</span>
   <span class="status-pill unlocked" id="logoLockBadge">حر للسحب</span>
  </h2>
  <div class="field">
   <label>ملف الشعار (يفضل PNG شفاف)</label>
   <input type="file" id="logoInput" accept="image/*">
  </div>
  <div class="row">
   <div class="field">
    <label>موضع سريع للشعار</label>
    <select id="logoPosition">
     <option value="custom">حر (سحب وإفلات على الشاشة)</option>
     <option value="above-button">أعلى الزر (في المنتصف)</option>
     <option value="top-right" selected>أعلى اليمين</option>
     <option value="top-left">أعلى اليسار</option>
     <option value="bottom-right">أسفل اليمين</option>
     <option value="bottom-left">أسفل اليسار</option>
    </select>
   </div>
   <div class="field">
    <label>حجم الشعار <span class="val" id="logoSizeLabel">14%</span></label>
    <input type="range" id="logoSize" min="5" max="40" value="14">
   </div>
  </div>
  <div class="actions">
   <button type="button" class="success" id="saveLogoBtn">تثبيت وحفظ موضع الشعار 📌</button>
   <button type="button" class="secondary" id="centerLogoBtn">توسيط أفقياً</button>
  </div>
  <p class="note" id="logoCoordsInfo">
   اسحب الشعار بالماوس أو اللمس وضعه في أي مكان فوق الصورة، ثم اضغط "تثبيت وحفظ".
  </p>
 </div>

 <div class="actions">
  <button id="updateBtn">تحديث المعاينة</button>
  <button class="secondary" id="undoBtn" disabled>تراجع ↩</button>
  <button class="gold" id="downloadBtn">تنزيل 4K PNG</button>
 </div>

 <p class="note">
  موضع العنوان، وموضع النص داخل الزر، وموضع الشعار في الطبقة الأولى تخرج جميعها في ملف الـ 4K PNG مطابقة للمعاينة 100%.
 </p>

 <hr style="border-color:#283655;margin:18px 0">

 <h2>منصات المشاركة</h2>
 <div class="platforms" id="platforms"></div>

 <div class="actions">
  <button id="shareBtn">مشاركة وإرسال الصورة 4K</button>
  <button class="secondary" id="copyBtn">نسخ الرابط</button>
 </div>

 <div class="status" id="status">
  ارفع صورة وأدخل الرابط ثم ابدأ التصميم، أو ثبّت التطبيق على جهازك بأيقونته المخصصة.
 </div>

</section>

<section class="panel">
 <div class="preview-header">
  <h2 style="margin:0">معاينة الناتج النهائي (مطابق للتصدير 100%)</h2>
  <span class="res-pill" id="resPill">3840 × 2160 px (4K)</span>
 </div>

 <div class="art-stage" id="artStage">
  <div class="art" id="art">
   <img id="artBg" class="art-bg" alt="">
   <div class="art-overlay"></div>
   <div class="art-title draggable" id="artTitle" title="اسحب لتحريك العنوان في أي مكان"></div>
   <button type="button" class="cta" id="ctaTop"><span class="cta-label" id="ctaTopLabel" title="اسحب لتحريك النص داخل الزر">اضغط هنا</span></button>
   <button type="button" class="cta" id="ctaBottom"><span class="cta-label" id="ctaBottomLabel" title="اسحب لتحريك النص داخل الزر">اضغط هنا</span></button>
   <img id="artLogo" class="art-logo draggable" alt="" title="اسحب لتحريك الشعار في أي مكان">
  </div>
 </div>

 <div class="status">
  <strong>تلميح:</strong> يمكنك سحب <strong>العنوان</strong> في أي مكان على الصورة، وسحب <strong>النص داخل الزر</strong>، وسحب <strong>الشعار</strong> في الطبقة الأولى، وتثبيت التطبيق كأيقونة مستقلة على جهازك.
 </div>
</section>

</main>

<script>
const $ = id => document.getElementById(id);

let baseImageUrl = "";
let baseImageDims = { width: 3840, height: 2160 };
let logoImageUrl = "";
let logoAspectRatio = 1;

let customAppIconDataUrl = "";
let deferredInstallPrompt = null;

let logoCustomNorm = { x: 0.82, y: 0.04 };
let isLogoLocked = false;
let titleCustomNorm = { x: 0.50, y: 0.19 };
let isTitleLocked = false;
let suppressNextButtonClick = false;

function generateDefaultAppIcon(size = 512){
 const c = document.createElement("canvas");
 c.width = size;
 c.height = size;
 const ctx = c.getContext("2d");

 const grad = ctx.createLinearGradient(0, 0, size, size);
 grad.addColorStop(0, "#16203a");
 grad.addColorStop(0.55, "#4f46e5");
 grad.addColorStop(1, "#795cff");
 ctx.fillStyle = grad;
 ctx.fillRect(0, 0, size, size);

 ctx.strokeStyle = "rgba(0, 245, 255, 0.75)";
 ctx.lineWidth = Math.round(size * 0.025);
 ctx.beginPath();
 ctx.arc(size * 0.5, size * 0.5, size * 0.34, 0, Math.PI * 2);
 ctx.stroke();

 ctx.fillStyle = "#ffffff";
 ctx.textAlign = "center";
 ctx.textBaseline = "middle";
 ctx.font = `900 ${Math.round(size * 0.24)}px 'Cairo', sans-serif`;
 ctx.shadowColor = "rgba(0,0,0,0.5)";
 ctx.shadowBlur = Math.round(size * 0.04);
 ctx.fillText("4K", size * 0.5, size * 0.46);

 ctx.fillStyle = "#38bdf8";
 ctx.font = `800 ${Math.round(size * 0.11)}px 'Cairo', sans-serif`;
 ctx.fillText("STUDIO", size * 0.5, size * 0.67);

 return c.toDataURL("image/png");
}

function renderSquareIconFromSource(src, size){
 return new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => {
   const c = document.createElement("canvas");
   c.width = size;
   c.height = size;
   const ctx = c.getContext("2d");

   ctx.fillStyle = "#0b1120";
   ctx.fillRect(0, 0, size, size);

   const sW = img.naturalWidth || size;
   const sH = img.naturalHeight || size;
   const imgRatio = sW / sH;
   let dw, dh, dx, dy;

   if(imgRatio > 1){
    dh = size;
    dw = size * imgRatio;
    dx = (size - dw) / 2;
    dy = 0;
   }else{
    dw = size;
    dh = size / imgRatio;
    dx = 0;
    dy = (size - dh) / 2;
   }

   ctx.imageSmoothingEnabled = true;
   ctx.imageSmoothingQuality = "high";
   ctx.drawImage(img, dx, dy, dw, dh);
   resolve(c.toDataURL("image/png"));
  };
  img.onerror = () => reject(new Error("تعذر معالجة صورة الأيقونة."));
  img.src = src;
 });
}

function buildManifestJsonObject(){
 const appName = ($("appNameInput").value || "Image Rebuild Studio").trim();
 return {
  name: appName,
  short_name: appName.slice(0, 18),
  id: "./",
  start_url: "./",
  scope: "./",
  display: "standalone",
  display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
  background_color: "#080c18",
  theme_color: "#795cff",
  icons: [
   {
    src: "./icon-192.png",
    sizes: "192x192",
    type: "image/png",
    purpose: "any"
   },
   {
    src: "./icon-512.png",
    sizes: "512x512",
    type: "image/png",
    purpose: "any"
   },
   {
    src: "./icon-512.png",
    sizes: "512x512",
    type: "image/png",
    purpose: "maskable"
   }
  ]
 };
}

function buildServiceWorkerSource(){
 return `const CACHE_NAME = "image-rebuild-studio-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type === "basic") {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone)).catch(() => {});
        }
        return response;
      }).catch(() => cached);
    })
  );
});
`;
}

function updateAppIconVisuals(){
 const appName = ($("appNameInput").value || "Image Rebuild Studio").trim();
 const icon192 = customAppIconDataUrl || generateDefaultAppIcon(192);

 $("headerAppIcon").src = icon192;
 $("appIconPreview").src = icon192;
 $("appIconTitleLabel").textContent = appName;
 $("dynamicAppleIcon").href = icon192;
 $("dynamicFavicon").href = icon192;
 document.title = appName;
}

function updatePwaDiagnostics(){
 const isStandalone = window.matchMedia && window.matchMedia("(display-mode: standalone)").matches;
 const isSecure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
 const inIframe = window.self !== window.top;

 const badge = $("pwaModeBadge");
 const box = $("pwaDiagBox");

 if(isStandalone){
  badge.textContent = "مثبّت كتطبيق ✓";
  badge.className = "status-pill locked";
  box.innerHTML = `<span class="diag-ok">يعمل حالياً كتطبيق مستقل</span> داخل قائمة التطبيقات بدون شريط متصفح.`;
  return;
 }

 if(deferredInstallPrompt){
  badge.textContent = "جاهز للتثبيت الفوري";
  badge.className = "status-pill locked";
  box.innerHTML = `<span class="diag-ok">المتصفح يدعم التثبيت المباشر الآن!</span> اضغط <strong>تثبيت التطبيق الآن</strong> ليظهر في قائمة التطبيقات.`;
  return;
 }

 badge.textContent = isSecure ? "يحتاج ملفات PWA" : "يتطلب HTTPS/خادم";
 badge.className = "status-pill unlocked";

 const reasons = [];
 if(!isSecure) reasons.push("الصفحة مفتوحة عبر <code>file://</code> أو رابط غير آمن؛ المتصفحات تمنع التثبيت من الملفات المباشرة.");
 if(inIframe) reasons.push("الصفحة تعمل داخل إطار معاينة مضمّن؛ افتحها في نافذة مستقلة عبر <code>HTTPS</code> أو خادم محلي.");
 reasons.push("لظهور أيقونة التطبيق في وسط التطبيقات على كل الأجهزة، اضغط <strong>تنزيل ملفات PWA الكاملة</strong> وضع الملفات في مجلد واحد على خادم/استضافة.");

 box.innerHTML = `<span class="diag-warn">لماذا لم يظهر التثبيت الفوري بعد؟</span><br>` + reasons.join("<br>");
}

// تسجيل Service Worker الحقيقي إذا كان الملف مرفوعاً على خادم HTTPS/Localhost
(async function initRealPwaIfHosted(){
 const isSecure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
 if(!isSecure || !("serviceWorker" in navigator)) return;

 try{
  const manifestRes = await fetch("./manifest.json", { cache: "no-store" });
  if(manifestRes.ok){
   $("dynamicManifestLink").href = "./manifest.json";
  }
 }catch(e){}

 try{
  const swRes = await fetch("./sw.js", { cache: "no-store" });
  if(swRes.ok){
   await navigator.serviceWorker.register("./sw.js", { scope: "./" });
  }
 }catch(e){}
})();

window.addEventListener("beforeinstallprompt", e => {
 e.preventDefault();
 deferredInstallPrompt = e;
 updatePwaDiagnostics();
 $("status").textContent = "تم اكتشاف إمكانية التثبيت الفعلي! اضغط زر (تثبيت التطبيق الآن).";
});

window.addEventListener("appinstalled", () => {
 deferredInstallPrompt = null;
 updatePwaDiagnostics();
 $("status").textContent = "تم تثبيت التطبيق بنجاح! ابحث عن أيقونته في قائمة التطبيقات.";
});

function triggerDownloadTextFile(content, filename, mimeType){
 const blob = new Blob([content], { type: mimeType });
 const url = URL.createObjectURL(blob);
 const a = document.createElement("a");
 a.href = url;
 a.download = filename;
 document.body.appendChild(a);
 a.click();
 a.remove();
 setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function triggerDownloadDataUrl(dataUrl, filename){
 const a = document.createElement("a");
 a.href = dataUrl;
 a.download = filename;
 document.body.appendChild(a);
 a.click();
 a.remove();
}

async function downloadCompletePwaBundle(){
 const baseSrc = customAppIconDataUrl || generateDefaultAppIcon(512);
 const icon192 = await renderSquareIconFromSource(baseSrc, 192);
 const icon512 = await renderSquareIconFromSource(baseSrc, 512);
 const manifestText = JSON.stringify(buildManifestJsonObject(), null, 2);
 const swText = buildServiceWorkerSource();
 const pageHtml = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;

 triggerDownloadTextFile(manifestText, "manifest.json", "application/manifest+json");
 setTimeout(() => triggerDownloadTextFile(swText, "sw.js", "application/javascript"), 220);
 setTimeout(() => triggerDownloadDataUrl(icon192, "icon-192.png"), 440);
 setTimeout(() => triggerDownloadDataUrl(icon512, "icon-512.png"), 660);
 setTimeout(() => triggerDownloadTextFile(pageHtml, "index.html", "text/html;charset=utf-8"), 880);

 $("status").textContent = "تم تنزيل ملفات التطبيق الكاملة (index.html + manifest.json + sw.js + icon-192.png + icon-512.png). ضعها في مجلد واحد على خادم/استضافة HTTPS لظهور التثبيت الفعلي والأيقونة في وسط التطبيقات.";
}

$("downloadPwaBundleBtn").onclick = downloadCompletePwaBundle;
$("downloadManifestBtn").onclick = () => {
 triggerDownloadTextFile(JSON.stringify(buildManifestJsonObject(), null, 2), "manifest.json", "application/manifest+json");
 $("status").textContent = "تم تنزيل ملف manifest.json بنجاح.";
};
$("downloadSwBtn").onclick = () => {
 triggerDownloadTextFile(buildServiceWorkerSource(), "sw.js", "application/javascript");
 $("status").textContent = "تم تنزيل ملف Service Worker (sw.js) بنجاح.";
};

$("installAppBtn").onclick = async () => {
 if(deferredInstallPrompt){
  deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice;
  if(choice && choice.outcome === "accepted"){
   $("status").textContent = "جاري تثبيت التطبيق على جهازك...";
  }else{
   $("status").textContent = "تم إلغاء نافذة التثبيت.";
  }
  deferredInstallPrompt = null;
  updatePwaDiagnostics();
  return;
 }

 const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
 if(isIOS){
  $("status").textContent = "على iPhone / iPad (Safari): اضغط زر المشاركة ثم اختر (إضافة إلى الشاشة الرئيسية) بعد رفع الملفات على HTTPS.";
 }else{
  await downloadCompletePwaBundle();
 }
};

try{
 const savedApp = JSON.parse(localStorage.getItem("irs_saved_app_meta") || "null");
 if(savedApp){
  if(savedApp.appName) $("appNameInput").value = savedApp.appName;
  if(savedApp.iconDataUrl) customAppIconDataUrl = savedApp.iconDataUrl;
 }
 const savedLogo = JSON.parse(localStorage.getItem("irs_saved_logo_pos") || "null");
 if(savedLogo && typeof savedLogo.x === "number" && typeof savedLogo.y === "number"){
  logoCustomNorm = { x: savedLogo.x, y: savedLogo.y };
  if(savedLogo.size) $("logoSize").value = savedLogo.size;
  if(savedLogo.position) $("logoPosition").value = savedLogo.position;
  isLogoLocked = Boolean(savedLogo.locked);
 }
 const savedTitle = JSON.parse(localStorage.getItem("irs_saved_title_pos") || "null");
 if(savedTitle && typeof savedTitle.x === "number" && typeof savedTitle.y === "number"){
  titleCustomNorm = { x: savedTitle.x, y: savedTitle.y };
  isTitleLocked = Boolean(savedTitle.locked);
 }
}catch(e){}

$("appIconInput").addEventListener("change", async e => {
 const file = e.target.files[0];
 if(!file) return;
 const tempUrl = URL.createObjectURL(file);
 try{
  customAppIconDataUrl = await renderSquareIconFromSource(tempUrl, 512);
  updateAppIconVisuals();
  $("status").textContent = "تمت معالجة صورة الأيقونة. اضغط (حفظ وتطبيق الأيقونة) ثم (تنزيل ملفات PWA الكاملة).";
 }catch(err){
  $("status").textContent = err.message;
 }finally{
  URL.revokeObjectURL(tempUrl);
 }
});

$("applyIconBtn").onclick = async () => {
 if(!customAppIconDataUrl){
  customAppIconDataUrl = generateDefaultAppIcon(512);
 }
 try{
  customAppIconDataUrl = await renderSquareIconFromSource(customAppIconDataUrl, 512);
 }catch(e){}
 updateAppIconVisuals();
 try{
  localStorage.setItem("irs_saved_app_meta", JSON.stringify({
   appName: ($("appNameInput").value || "Image Rebuild Studio").trim(),
   iconDataUrl: customAppIconDataUrl
  }));
 }catch(e){}
 $("status").textContent = "تم حفظ وتطبيق اسم وأيقونة التطبيق بنجاح.";
};

$("appNameInput").addEventListener("input", () => {
 updateAppIconVisuals();
 updatePwaDiagnostics();
});

document.querySelectorAll(".neon-dot").forEach(dot => {
 dot.addEventListener("click", () => {
  const targetInput = $(dot.dataset.target);
  if(targetInput){
   targetInput.value = dot.dataset.color;
   updatePreview(true);
  }
 });
});

const historyStack = [];
let isRestoringHistory = false;

const platformNames = [
 "Facebook","Instagram","TikTok",
 "WhatsApp","Telegram","YouTube",
 "X","Pinterest","LinkedIn",
 "Snapchat","Threads"
];

$("platforms").innerHTML = platformNames.map(name => `
<label class="platform">
 <input type="checkbox" value="${name}">
 ${name}
</label>
`).join("");

function getCurrentStateSnapshot(){
 const selectedPlatforms = [...document.querySelectorAll("#platforms input:checked")].map(el => el.value);
 return {
  aspectRatio: $("aspectRatio").value,
  exportQuality: $("exportQuality").value,
  fontFamily: $("fontFamily").value,
  titleMotion: $("titleMotion").value,
  title: $("titleInput").value,
  titleScale: $("titleScale").value,
  titleColor: $("titleColor").value,
  titleNeonEnabled: $("titleNeonEnabled").checked,
  titleNeonColor: $("titleNeonColor").value,
  titleCustomNorm: { ...titleCustomNorm },
  isTitleLocked,
  targetUrl: $("targetUrl").value,
  buttonText: $("buttonText").value,
  buttonFontFamily: $("buttonFontFamily").value,
  btnTextOffsetX: $("btnTextOffsetX").value,
  btnTextOffsetY: $("btnTextOffsetY").value,
  buttonColor: $("buttonColor").value,
  buttonTextColor: $("buttonTextColor").value,
  btnFontScale: $("btnFontScale").value,
  btnNeonEnabled: $("btnNeonEnabled").checked,
  btnNeonColor: $("btnNeonColor").value,
  placement: $("placement").value,
  buttonMotion: $("buttonMotion").value,
  btnWidth: $("btnWidth").value,
  btnHeight: $("btnHeight").value,
  logoPosition: $("logoPosition").value,
  logoSize: $("logoSize").value,
  logoCustomNorm: { ...logoCustomNorm },
  isLogoLocked,
  platforms: selectedPlatforms
 };
}

function pushHistory(){
 if(isRestoringHistory) return;
 const snap = getCurrentStateSnapshot();
 const last = historyStack[historyStack.length - 1];
 if(!last || JSON.stringify(snap) !== JSON.stringify(last)){
  historyStack.push(snap);
  if(historyStack.length > 40) historyStack.shift();
  $("undoBtn").disabled = historyStack.length <= 1;
 }
}

function applySnapshot(snap){
 isRestoringHistory = true;
 $("aspectRatio").value = snap.aspectRatio;
 $("exportQuality").value = snap.exportQuality;
 $("fontFamily").value = snap.fontFamily;
 $("titleMotion").value = snap.titleMotion || "none";
 $("titleInput").value = snap.title;
 $("titleScale").value = snap.titleScale;
 $("titleColor").value = snap.titleColor;
 $("titleNeonEnabled").checked = Boolean(snap.titleNeonEnabled);
 $("titleNeonColor").value = snap.titleNeonColor || "#00f5ff";
 if(snap.titleCustomNorm) titleCustomNorm = { ...snap.titleCustomNorm };
 isTitleLocked = Boolean(snap.isTitleLocked);

 $("targetUrl").value = snap.targetUrl;
 $("buttonText").value = snap.buttonText;
 $("buttonFontFamily").value = snap.buttonFontFamily || "same";
 $("btnTextOffsetX").value = snap.btnTextOffsetX || 0;
 $("btnTextOffsetY").value = snap.btnTextOffsetY || 0;
 $("buttonColor").value = snap.buttonColor;
 $("buttonTextColor").value = snap.buttonTextColor || "#ffffff";
 $("btnFontScale").value = snap.btnFontScale || 100;
 $("btnNeonEnabled").checked = Boolean(snap.btnNeonEnabled);
 $("btnNeonColor").value = snap.btnNeonColor || "#39ff14";
 $("placement").value = snap.placement;
 $("buttonMotion").value = snap.buttonMotion;
 $("btnWidth").value = snap.btnWidth;
 $("btnHeight").value = snap.btnHeight;
 $("logoPosition").value = snap.logoPosition;
 $("logoSize").value = snap.logoSize;
 if(snap.logoCustomNorm) logoCustomNorm = { ...snap.logoCustomNorm };
 isLogoLocked = Boolean(snap.isLogoLocked);

 const set = new Set(snap.platforms || []);
 document.querySelectorAll("#platforms input[type=checkbox]").forEach(cb => {
  cb.checked = set.has(cb.value);
 });

 isRestoringHistory = false;
 syncPreviewGeometry();
}

$("undoBtn").onclick = () => {
 if(historyStack.length <= 1) return;
 historyStack.pop();
 const prev = historyStack[historyStack.length - 1];
 applySnapshot(prev);
 $("undoBtn").disabled = historyStack.length <= 1;
 $("status").textContent = "تم التراجع عن آخر تعديل.";
};

function getTargetCanvasDimensions(){
 const ratioMode = $("aspectRatio").value;
 const is4K = $("exportQuality").value === "4k";
 const longEdge = is4K ? 3840 : 1920;

 if(ratioMode === "16:9"){
  return is4K ? { width: 3840, height: 2160 } : { width: 1920, height: 1080 };
 }
 if(ratioMode === "1:1"){
  return is4K ? { width: 3840, height: 3840 } : { width: 1920, height: 1920 };
 }
 if(ratioMode === "9:16"){
  return is4K ? { width: 2160, height: 3840 } : { width: 1080, height: 1920 };
 }

 const natW = baseImageDims.width || 1920;
 const natH = baseImageDims.height || 1080;
 const scale = longEdge / Math.max(natW, natH);
 return {
  width: Math.round(natW * scale),
  height: Math.round(natH * scale)
 };
}

function getEffectiveButtonFont(){
 const btnFont = $("buttonFontFamily").value;
 return btnFont === "same" ? $("fontFamily").value : btnFont;
}

function computeLayoutMetrics(width, height){
 const placement = $("placement").value;
 const isFullBottom = placement === "bottom-full";

 const titleScale = Number($("titleScale").value) / 100;
 const titleFontSize = Math.max(14, Math.round(width * 0.043 * titleScale));
 const titleX = Math.round(width * titleCustomNorm.x);
 const titleY = Math.round(height * titleCustomNorm.y);

 const widthPct = isFullBottom ? 1 : (Number($("btnWidth").value) / 100);
 const heightPct = Number($("btnHeight").value) / 100;

 const btnWidth = Math.round(width * widthPct);
 const btnHeight = Math.max(24, Math.round(height * heightPct));

 const btnFontScale = Number($("btnFontScale").value) / 100;
 const baseBtnFont = Math.min(btnHeight * 0.44, width * 0.028);
 const btnFontSize = Math.max(11, Math.round(baseBtnFont * btnFontScale));

 const btnTextOffsetXRatio = Number($("btnTextOffsetX").value) / 100;
 const btnTextOffsetYRatio = Number($("btnTextOffsetY").value) / 100;

 const topY = Math.round(height * 0.11 - btnHeight / 2);
 const bottomY = isFullBottom
  ? Math.round(height - btnHeight)
  : Math.round(height * 0.88 - btnHeight / 2);

 const logoSizePercent = Number($("logoSize").value);
 const logoWidth = Math.round(width * (logoSizePercent / 100));
 const logoHeight = Math.round(logoWidth * logoAspectRatio);
 const pad = Math.round(Math.min(width, height) * 0.032);
 const logoBtnGap = Math.round(height * 0.022);

 return {
  isFullBottom,
  titleFontSize,
  titleX,
  titleY,
  btnFontSize,
  btnWidth,
  btnHeight,
  btnTextOffsetXRatio,
  btnTextOffsetYRatio,
  topY,
  bottomY,
  logoWidth,
  logoHeight,
  pad,
  logoBtnGap
 };
}

function computeLogoCoordinates(width, height, m){
 const pos = $("logoPosition").value;
 const placement = $("placement").value;
 const lW = m.logoWidth;
 const lH = m.logoHeight;

 if(pos === "custom"){
  const maxX = Math.max(0, width - lW);
  const maxY = Math.max(0, height - lH);
  const x = Math.min(maxX, Math.max(0, Math.round(logoCustomNorm.x * width)));
  const y = Math.min(maxY, Math.max(0, Math.round(logoCustomNorm.y * height)));
  return { x, y, lW, lH };
 }

 if(pos === "above-button"){
  const x = Math.round((width - lW) / 2);
  const targetBtnTop = (placement === "top") ? m.topY : m.bottomY;
  const y = Math.max(m.pad, Math.round(targetBtnTop - m.logoBtnGap - lH));
  return { x, y, lW, lH };
 }

 const x = pos.includes("right")
  ? Math.round(width - m.pad - lW)
  : m.pad;

 const extraBottom = (pos.includes("bottom") && m.isFullBottom) ? m.btnHeight : 0;
 const y = pos.includes("bottom")
  ? Math.round(height - m.pad - extraBottom - lH)
  : m.pad;

 return { x, y, lW, lH };
}

function updateTitleLockUI(){
 const saveBtn = $("saveTitleBtn");
 const badge = $("titleLockBadge");
 const titleEl = $("artTitle");
 const titleMotion = $("titleMotion").value;

 if(isTitleLocked){
  saveBtn.textContent = "فك تثبيت العنوان للتعديل 🔓";
  saveBtn.className = "secondary";
  badge.textContent = "مثبّت ومحفوظ ✓";
  badge.className = "status-pill locked";
 }else{
  saveBtn.textContent = "تثبيت وحفظ موضع العنوان 📌";
  saveBtn.className = "success";
  badge.textContent = "حر للسحب";
  badge.className = "status-pill unlocked";
 }

 $("centerTitleBtn").disabled = isTitleLocked;

 titleEl.className = "art-title "
  + (isTitleLocked ? "locked" : "draggable")
  + (titleMotion !== "none" ? ` t-anim-${titleMotion}` : "");

 const pctX = Math.round(titleCustomNorm.x * 100);
 const pctY = Math.round(titleCustomNorm.y * 100);
 $("titleCoordsInfo").textContent = isTitleLocked
  ? `العنوان مثبّت في موضعه (أفقي: ${pctX}% | رأسي: ${pctY}%). اضغط "فك تثبيت" لتحريكه.`
  : `اسحب نص العنوان مباشرة في المعاينة وضعه في أي مكان (أفقي: ${pctX}% | رأسي: ${pctY}%).`;
}

function updateLogoLockUI(){
 const saveBtn = $("saveLogoBtn");
 const badge = $("logoLockBadge");
 const logoEl = $("artLogo");

 if(isLogoLocked){
  saveBtn.textContent = "فك تثبيت الشعار للتعديل 🔓";
  saveBtn.className = "secondary";
  badge.textContent = "مثبّت ومحفوظ ✓";
  badge.className = "status-pill locked";
  logoEl.classList.remove("draggable");
  logoEl.classList.add("locked");
 }else{
  saveBtn.textContent = "تثبيت وحفظ موضع الشعار 📌";
  saveBtn.className = "success";
  badge.textContent = "حر للسحب";
  badge.className = "status-pill unlocked";
  logoEl.classList.remove("locked");
  logoEl.classList.add("draggable");
 }

 $("logoPosition").disabled = isLogoLocked;
 $("centerLogoBtn").disabled = isLogoLocked;

 const pctX = Math.round(logoCustomNorm.x * 100);
 const pctY = Math.round(logoCustomNorm.y * 100);
 $("logoCoordsInfo").textContent = isLogoLocked
  ? `الشعار مثبّت في الطبقة الأولى (أفقي: ${pctX}% | رأسي: ${pctY}%). اضغط "فك تثبيت" لتحريكه.`
  : `اسحب الشعار بالماوس أو اللمس وضعه في أي مكان (أفقي: ${pctX}% | رأسي: ${pctY}%)، ثم اضغط تثبيت وحفظ.`;
}

function updateLabels(){
 const placement = $("placement").value;
 const isFull = placement === "bottom-full";
 $("titleScaleVal").textContent = $("titleScale").value + "%";
 $("btnFontScaleVal").textContent = $("btnFontScale").value + "%";
 $("btnTextXVal").textContent = $("btnTextOffsetX").value + "%";
 $("btnTextYVal").textContent = $("btnTextOffsetY").value + "%";
 $("btnWidth").disabled = isFull;
 $("btnWidthVal").textContent = isFull ? "100% (كامل)" : ($("btnWidth").value + "%");
 $("btnHeightVal").textContent = $("btnHeight").value + "%";
 $("logoSizeLabel").textContent = $("logoSize").value + "%";

 const dims = getTargetCanvasDimensions();
 const qTag = $("exportQuality").value === "4k" ? "4K" : "HD";
 $("resPill").textContent = `${dims.width} × ${dims.height} px (${qTag})`;
 $("downloadBtn").textContent = `تنزيل ${qTag} PNG`;
 updateTitleLockUI();
 updateLogoLockUI();
}

function buildNeonTextShadow(neonColor, scaleUnit){
 const s1 = Math.max(4, Math.round(scaleUnit * 0.006));
 const s2 = Math.max(10, Math.round(scaleUnit * 0.016));
 const s3 = Math.max(20, Math.round(scaleUnit * 0.032));
 return `0 0 ${s1}px #ffffff, 0 0 ${s2}px ${neonColor}, 0 0 ${s3}px ${neonColor}, 0 3px 10px rgba(0,0,0,0.95)`;
}

function syncPreviewGeometry(){
 updateLabels();
 const { width, height } = getTargetCanvasDimensions();
 const stage = $("artStage");
 const art = $("art");

 const availW = Math.max(240, stage.clientWidth - 40);
 const availH = Math.max(240, Math.min(640, window.innerHeight * 0.72));
 const scale = Math.min(availW / width, availH / height, 1);

 const dispW = Math.max(180, Math.round(width * scale));
 const dispH = Math.max(120, Math.round(height * scale));

 art.style.width = dispW + "px";
 art.style.height = dispH + "px";

 const m = computeLayoutMetrics(dispW, dispH);
 const titleFont = $("fontFamily").value;
 const buttonFont = getEffectiveButtonFont();

 const bgEl = $("artBg");
 if(baseImageUrl){
  bgEl.src = baseImageUrl;
  bgEl.style.display = "block";
 }else{
  bgEl.removeAttribute("src");
  bgEl.style.display = "none";
 }

 const titleEl = $("artTitle");
 const titleNeonOn = $("titleNeonEnabled").checked;
 const titleNeonCol = $("titleNeonColor").value;

 titleEl.textContent = $("titleInput").value;
 titleEl.style.color = $("titleColor").value;
 titleEl.style.fontFamily = titleFont;
 titleEl.style.fontSize = m.titleFontSize + "px";
 titleEl.style.left = m.titleX + "px";
 titleEl.style.top = m.titleY + "px";
 titleEl.style.setProperty("--title-neon", titleNeonCol);
 titleEl.style.textShadow = titleNeonOn
  ? buildNeonTextShadow(titleNeonCol, dispW)
  : "0 3px 14px rgba(0,0,0,.92)";

 const placement = $("placement").value;
 const buttonText = $("buttonText").value || "اضغط هنا";
 const btnBgColor = $("buttonColor").value;
 const btnTextCol = $("buttonTextColor").value;
 const btnNeonOn = $("btnNeonEnabled").checked;
 const btnNeonCol = $("btnNeonColor").value;
 const motion = $("buttonMotion").value;

 const labelLeftPct = 50 + Number($("btnTextOffsetX").value);
 const labelTopPct = 50 + Number($("btnTextOffsetY").value);

 const configureBtn = (btnEl, labelEl, visible, topPx, fullBarMode) => {
  btnEl.style.display = visible ? "block" : "none";
  labelEl.textContent = buttonText;
  labelEl.style.left = labelLeftPct + "%";
  labelEl.style.top = labelTopPct + "%";

  btnEl.style.fontFamily = buttonFont;
  btnEl.style.background = btnBgColor;
  btnEl.style.color = btnTextCol;
  btnEl.style.setProperty("--btn-glow", btnNeonOn ? btnNeonCol : btnBgColor);
  btnEl.style.width = fullBarMode ? "100%" : (m.btnWidth + "px");
  btnEl.style.height = m.btnHeight + "px";
  btnEl.style.fontSize = m.btnFontSize + "px";
  btnEl.style.top = topPx + "px";
  btnEl.style.borderWidth = Math.max(1.5, dispW * 0.0024) + "px";

  if(btnNeonOn){
   btnEl.style.borderColor = btnNeonCol;
   btnEl.style.textShadow = buildNeonTextShadow(btnNeonCol, dispW * 0.75);
   btnEl.style.boxShadow = `0 0 ${Math.max(8, Math.round(dispW * 0.014))}px ${btnNeonCol}, inset 0 0 ${Math.max(4, Math.round(dispW * 0.008))}px ${btnNeonCol}, 0 8px 24px rgba(0,0,0,.65)`;
  }else{
   btnEl.style.borderColor = "#ffffff";
   btnEl.style.textShadow = "0 2px 6px rgba(0,0,0,.6)";
   btnEl.style.boxShadow = "0 8px 24px rgba(0,0,0,.55)";
  }

  btnEl.className = "cta"
   + (fullBarMode ? " full-bar" : "")
   + (motion !== "none" ? ` anim-${motion}` : "");
 };

 const showTop = placement === "top" || placement === "both";
 const showBottom = placement === "bottom" || placement === "both" || placement === "bottom-full";

 configureBtn($("ctaTop"), $("ctaTopLabel"), showTop, m.topY, false);
 configureBtn($("ctaBottom"), $("ctaBottomLabel"), showBottom, m.bottomY, m.isFullBottom);

 const logoEl = $("artLogo");
 if(logoImageUrl){
  const coords = computeLogoCoordinates(dispW, dispH, m);
  if($("logoPosition").value !== "custom"){
   logoCustomNorm = {
    x: coords.x / dispW,
    y: coords.y / dispH
   };
  }
  logoEl.src = logoImageUrl;
  logoEl.style.display = "block";
  logoEl.style.width = coords.lW + "px";
  logoEl.style.height = coords.lH + "px";
  logoEl.style.left = coords.x + "px";
  logoEl.style.top = coords.y + "px";
  logoEl.style.right = "auto";
  logoEl.style.bottom = "auto";
 }else{
  logoEl.removeAttribute("src");
  logoEl.style.display = "none";
 }
}

(function initTitleDrag(){
 const titleEl = $("artTitle");
 const artEl = $("art");
 let dragging = false;
 let startPointerX = 0;
 let startPointerY = 0;
 let startCenterX = 0;
 let startCenterY = 0;

 titleEl.addEventListener("pointerdown", e => {
  if(isTitleLocked) return;
  e.preventDefault();
  dragging = true;
  titleEl.setPointerCapture(e.pointerId);
  startPointerX = e.clientX;
  startPointerY = e.clientY;
  startCenterX = parseFloat(titleEl.style.left) || (artEl.clientWidth * 0.5);
  startCenterY = parseFloat(titleEl.style.top) || (artEl.clientHeight * 0.19);
 });

 titleEl.addEventListener("pointermove", e => {
  if(!dragging) return;
  const artW = artEl.clientWidth;
  const artH = artEl.clientHeight;
  const halfW = Math.min(artW * 0.44, titleEl.offsetWidth / 2);
  const halfH = Math.min(artH * 0.44, titleEl.offsetHeight / 2);

  const dx = e.clientX - startPointerX;
  const dy = e.clientY - startPointerY;

  const newX = Math.min(artW - halfW, Math.max(halfW, startCenterX + dx));
  const newY = Math.min(artH - halfH, Math.max(halfH, startCenterY + dy));

  titleEl.style.left = Math.round(newX) + "px";
  titleEl.style.top = Math.round(newY) + "px";

  titleCustomNorm = {
   x: artW > 0 ? newX / artW : 0.5,
   y: artH > 0 ? newY / artH : 0.19
  };
  updateTitleLockUI();
 });

 const endDrag = e => {
  if(!dragging) return;
  dragging = false;
  try{ titleEl.releasePointerCapture(e.pointerId); }catch(_){}
  syncPreviewGeometry();
  pushHistory();
  $("status").textContent = "تم تحريك العنوان. اضغط (تثبيت وحفظ موضع العنوان) لتأمين مكانه.";
 };

 titleEl.addEventListener("pointerup", endDrag);
 titleEl.addEventListener("pointercancel", endDrag);
})();

$("saveTitleBtn").onclick = () => {
 isTitleLocked = !isTitleLocked;
 try{
  localStorage.setItem("irs_saved_title_pos", JSON.stringify({
   x: titleCustomNorm.x,
   y: titleCustomNorm.y,
   locked: isTitleLocked
  }));
 }catch(e){}
 $("status").textContent = isTitleLocked
  ? "تم تثبيت وحفظ موضع العنوان بنجاح."
  : "تم فك تثبيت العنوان. يمكنك الآن سحبه لأي مكان جديد.";
 syncPreviewGeometry();
 pushHistory();
};

$("centerTitleBtn").onclick = () => {
 if(isTitleLocked) return;
 titleCustomNorm.x = 0.50;
 syncPreviewGeometry();
 pushHistory();
 $("status").textContent = "تم توسيط العنوان أفقياً.";
};

(function initButtonTextDrag(){
 const attachDragToButtonLabel = (btnEl, labelEl) => {
  let dragging = false;
  let moved = false;
  let startPointerX = 0;
  let startPointerY = 0;
  let startOffsetX = 0;
  let startOffsetY = 0;

  labelEl.addEventListener("pointerdown", e => {
   e.stopPropagation();
   e.preventDefault();
   dragging = true;
   moved = false;
   labelEl.setPointerCapture(e.pointerId);

   startPointerX = e.clientX;
   startPointerY = e.clientY;
   startOffsetX = Number($("btnTextOffsetX").value);
   startOffsetY = Number($("btnTextOffsetY").value);
  });

  labelEl.addEventListener("pointermove", e => {
   if(!dragging) return;
   const btnW = Math.max(40, btnEl.clientWidth);
   const btnH = Math.max(20, btnEl.clientHeight);

   const dx = e.clientX - startPointerX;
   const dy = e.clientY - startPointerY;
   if(Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;

   const deltaPctX = (dx / btnW) * 100;
   const deltaPctY = (dy / btnH) * 100;

   const nextX = Math.round(Math.min(42, Math.max(-42, startOffsetX + deltaPctX)));
   const nextY = Math.round(Math.min(35, Math.max(-35, startOffsetY + deltaPctY)));

   $("btnTextOffsetX").value = nextX;
   $("btnTextOffsetY").value = nextY;
   syncPreviewGeometry();
  });

  const endDrag = e => {
   if(!dragging) return;
   dragging = false;
   try{ labelEl.releasePointerCapture(e.pointerId); }catch(_){}
   if(moved){
    suppressNextButtonClick = true;
    setTimeout(() => { suppressNextButtonClick = false; }, 120);
    pushHistory();
    $("status").textContent = "تم تحريك النص داخل الزر.";
   }
  };

  labelEl.addEventListener("pointerup", endDrag);
  labelEl.addEventListener("pointercancel", endDrag);
 };

 attachDragToButtonLabel($("ctaTop"), $("ctaTopLabel"));
 attachDragToButtonLabel($("ctaBottom"), $("ctaBottomLabel"));
})();

$("centerBtnTextBtn").onclick = () => {
 $("btnTextOffsetX").value = 0;
 $("btnTextOffsetY").value = 0;
 syncPreviewGeometry();
 pushHistory();
 $("status").textContent = "تم توسيط النص في منتصف الزر.";
};

(function initLogoDrag(){
 const logoEl = $("artLogo");
 const artEl = $("art");
 let dragging = false;
 let startPointerX = 0;
 let startPointerY = 0;
 let startLeft = 0;
 let startTop = 0;

 logoEl.addEventListener("pointerdown", e => {
  if(isLogoLocked || !logoImageUrl) return;
  e.preventDefault();
  dragging = true;
  logoEl.setPointerCapture(e.pointerId);
  $("logoPosition").value = "custom";

  startPointerX = e.clientX;
  startPointerY = e.clientY;
  startLeft = parseFloat(logoEl.style.left) || 0;
  startTop = parseFloat(logoEl.style.top) || 0;
 });

 logoEl.addEventListener("pointermove", e => {
  if(!dragging) return;
  const artW = artEl.clientWidth;
  const artH = artEl.clientHeight;
  const logoW = logoEl.offsetWidth;
  const logoH = logoEl.offsetHeight;

  const dx = e.clientX - startPointerX;
  const dy = e.clientY - startPointerY;

  const maxX = Math.max(0, artW - logoW);
  const maxY = Math.max(0, artH - logoH);

  const newLeft = Math.min(maxX, Math.max(0, startLeft + dx));
  const newTop = Math.min(maxY, Math.max(0, startTop + dy));

  logoEl.style.left = Math.round(newLeft) + "px";
  logoEl.style.top = Math.round(newTop) + "px";

  logoCustomNorm = {
   x: artW > 0 ? newLeft / artW : 0,
   y: artH > 0 ? newTop / artH : 0
  };
  updateLogoLockUI();
 });

 const endDrag = e => {
  if(!dragging) return;
  dragging = false;
  try{ logoEl.releasePointerCapture(e.pointerId); }catch(_){}
  syncPreviewGeometry();
  pushHistory();
  $("status").textContent = "تم تحريك الشعار. اضغط (تثبيت وحفظ موضع الشعار) لتأمين مكانه.";
 };

 logoEl.addEventListener("pointerup", endDrag);
 logoEl.addEventListener("pointercancel", endDrag);
})();

$("saveLogoBtn").onclick = () => {
 if(!logoImageUrl){
  $("status").textContent = "ارفع ملف الشعار أولاً لتثبيته وحفظ موضعه.";
  return;
 }
 isLogoLocked = !isLogoLocked;
 try{
  localStorage.setItem("irs_saved_logo_pos", JSON.stringify({
   x: logoCustomNorm.x,
   y: logoCustomNorm.y,
   size: $("logoSize").value,
   position: $("logoPosition").value,
   locked: isLogoLocked
  }));
 }catch(e){}
 $("status").textContent = isLogoLocked
  ? "تم تثبيت وحفظ موضع الشعار في الطبقة الأولى بنجاح."
  : "تم فك تثبيت الشعار. يمكنك الآن سحبه لأي مكان جديد.";
 syncPreviewGeometry();
 pushHistory();
};

$("centerLogoBtn").onclick = () => {
 if(isLogoLocked) return;
 const artW = $("art").clientWidth || 1000;
 const logoW = $("artLogo").offsetWidth || (artW * (Number($("logoSize").value) / 100));
 $("logoPosition").value = "custom";
 logoCustomNorm.x = Math.max(0, (artW - logoW) / 2 / artW);
 syncPreviewGeometry();
 pushHistory();
 $("status").textContent = "تم توسيط الشعار أفقياً.";
};

function updatePreview(recordHistory = true){
 syncPreviewGeometry();
 if(recordHistory) pushHistory();
}

$("imageInput").addEventListener("change", e => {
 const file = e.target.files[0];
 if(!file) return;

 if(baseImageUrl) URL.revokeObjectURL(baseImageUrl);
 baseImageUrl = URL.createObjectURL(file);

 const probe = new Image();
 probe.onload = () => {
  baseImageDims = {
   width: probe.naturalWidth || 3840,
   height: probe.naturalHeight || 2160
  };
  updatePreview(true);
 };
 probe.onerror = () => {
  $("status").textContent = "تعذر قراءة الصورة المختارة.";
 };
 probe.src = baseImageUrl;
});

$("logoInput").addEventListener("change", e => {
 const file = e.target.files[0];
 if(!file){
  if(logoImageUrl) URL.revokeObjectURL(logoImageUrl);
  logoImageUrl = "";
  logoAspectRatio = 1;
  isLogoLocked = false;
  updatePreview(true);
  return;
 }
 if(logoImageUrl) URL.revokeObjectURL(logoImageUrl);
 logoImageUrl = URL.createObjectURL(file);

 const probe = new Image();
 probe.onload = () => {
  logoAspectRatio = (probe.naturalHeight && probe.naturalWidth)
   ? (probe.naturalHeight / probe.naturalWidth)
   : 1;
  updatePreview(true);
  $("status").textContent = "تم تحميل الشعار في الطبقة الأولى. اسحبه لأي مكان على الشاشة ثم اضغط تثبيت وحفظ.";
 };
 probe.src = logoImageUrl;
});

[
 "aspectRatio","exportQuality","fontFamily","titleMotion","titleInput","titleScale",
 "titleColor","titleNeonEnabled","titleNeonColor","targetUrl","buttonText",
 "buttonFontFamily","btnTextOffsetX","btnTextOffsetY","buttonColor","buttonTextColor",
 "btnFontScale","btnNeonEnabled","btnNeonColor","placement","buttonMotion",
 "btnWidth","btnHeight","logoPosition","logoSize"
].forEach(id => {
 const el = $(id);
 el.addEventListener("input", () => updatePreview(false));
 el.addEventListener("change", () => updatePreview(true));
});

$("platforms").addEventListener("change", () => pushHistory());

$("updateBtn").onclick = () => {
 updatePreview(true);
 $("status").textContent = "تم تحديث المعاينة.";
};

window.addEventListener("resize", () => syncPreviewGeometry());

$("ctaTop").onclick = openTarget;
$("ctaBottom").onclick = openTarget;

function openTarget(){
 if(suppressNextButtonClick) return;
 const url = $("targetUrl").value.trim();
 if(!url){
  $("status").textContent = "أدخل الرابط أولًا.";
  return;
 }
 try{
  const parsed = new URL(url);
  if(!["http:","https:"].includes(parsed.protocol)){
   throw new Error("Invalid URL");
  }
  window.open(parsed.href, "_blank", "noopener,noreferrer");
 }catch{
  $("status").textContent = "الرابط غير صالح.";
 }
}

function loadImagePromise(src){
 return new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => reject(new Error("تعذر تحميل أحد ملفات الصور للتصدير."));
  img.src = src;
 });
}

function drawCoverImage(ctx, img, targetW, targetH){
 const imgRatio = img.naturalWidth / img.naturalHeight;
 const targetRatio = targetW / targetH;
 let drawW, drawH, offsetX, offsetY;

 if(imgRatio > targetRatio){
  drawH = targetH;
  drawW = targetH * imgRatio;
  offsetX = (targetW - drawW) / 2;
  offsetY = 0;
 }else{
  drawW = targetW;
  drawH = targetW / imgRatio;
  offsetX = 0;
  offsetY = (targetH - drawH) / 2;
 }
 ctx.imageSmoothingEnabled = true;
 ctx.imageSmoothingQuality = "high";
 ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

function wrapTextLines(ctx, text, maxWidth){
 const paragraphs = String(text || "").split("\n");
 const lines = [];

 for(const para of paragraphs){
  if(!para.trim()){
   lines.push("");
   continue;
  }
  const words = para.split(/\s+/);
  let current = words[0];

  for(let i = 1; i < words.length; i++){
   const test = current + " " + words[i];
   if(ctx.measureText(test).width <= maxWidth){
    current = test;
   }else{
    lines.push(current);
    current = words[i];
   }
  }
  lines.push(current);
 }
 return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r){
 const radius = Math.min(r, w / 2, h / 2);
 ctx.beginPath();
 ctx.moveTo(x + radius, y);
 ctx.lineTo(x + w - radius, y);
 ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
 ctx.lineTo(x + w, y + h - radius);
 ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
 ctx.lineTo(x + radius, y + h);
 ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
 ctx.lineTo(x, y + radius);
 ctx.quadraticCurveTo(x, y, x + radius, y);
 ctx.closePath();
}

function drawNeonText(ctx, text, x, y, maxWidth, fillColor, neonEnabled, neonColor, scaleUnit){
 if(neonEnabled){
  ctx.save();
  ctx.shadowColor = neonColor;
  ctx.shadowBlur = Math.max(24, Math.round(scaleUnit * 0.032));
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = neonColor;
  ctx.fillText(text, x, y, maxWidth);
  ctx.restore();

  ctx.save();
  ctx.shadowColor = neonColor;
  ctx.shadowBlur = Math.max(12, Math.round(scaleUnit * 0.015));
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = fillColor;
  ctx.fillText(text, x, y, maxWidth);
  ctx.restore();

  ctx.save();
  ctx.shadowColor = "#ffffff";
  ctx.shadowBlur = Math.max(3, Math.round(scaleUnit * 0.004));
  ctx.fillStyle = fillColor;
  ctx.fillText(text, x, y, maxWidth);
  ctx.restore();
 }else{
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.92)";
  ctx.shadowBlur = Math.max(10, Math.round(scaleUnit * 0.012));
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = Math.max(3, Math.round(scaleUnit * 0.003));
  ctx.fillStyle = fillColor;
  ctx.fillText(text, x, y, maxWidth);
  ctx.restore();
 }
}

async function renderFinalImage(){
 if(!baseImageUrl){
  throw new Error("اختر الصورة الأساسية أولًا.");
 }

 if(document.fonts && document.fonts.ready){
  await document.fonts.ready;
 }

 const { width, height } = getTargetCanvasDimensions();
 const m = computeLayoutMetrics(width, height);
 const titleFont = $("fontFamily").value;
 const buttonFont = getEffectiveButtonFont();
 const buttonText = $("buttonText").value || "اضغط هنا";

 const bgImg = await loadImagePromise(baseImageUrl);
 const logoImg = logoImageUrl ? await loadImagePromise(logoImageUrl) : null;

 const canvas = document.createElement("canvas");
 canvas.width = width;
 canvas.height = height;
 const ctx = canvas.getContext("2d");

 ctx.fillStyle = "#141b2d";
 ctx.fillRect(0, 0, width, height);
 drawCoverImage(ctx, bgImg, width, height);

 const grad = ctx.createLinearGradient(0, 0, 0, height);
 grad.addColorStop(0, "rgba(0,0,0,0.38)");
 grad.addColorStop(0.5, "rgba(0,0,0,0.14)");
 grad.addColorStop(1, "rgba(0,0,0,0.45)");
 ctx.fillStyle = grad;
 ctx.fillRect(0, 0, width, height);

 const titleText = $("titleInput").value;
 if(titleText.trim()){
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `800 ${m.titleFontSize}px ${titleFont}`;

  const titleFill = $("titleColor").value;
  const titleNeonOn = $("titleNeonEnabled").checked;
  const titleNeonCol = $("titleNeonColor").value;

  const maxTitleW = width * 0.88;
  const lineHeight = m.titleFontSize * 1.25;
  const lines = wrapTextLines(ctx, titleText, maxTitleW);
  const blockHeight = lines.length * lineHeight;
  const startY = m.titleY - blockHeight / 2 + lineHeight / 2;

  lines.forEach((line, idx) => {
   if(line){
    drawNeonText(
     ctx,
     line,
     m.titleX,
     startY + idx * lineHeight,
     maxTitleW,
     titleFill,
     titleNeonOn,
     titleNeonCol,
     width
    );
   }
  });
  ctx.restore();
 }

 const placement = $("placement").value;
 const btnBgColor = $("buttonColor").value;
 const btnTextCol = $("buttonTextColor").value;
 const btnNeonOn = $("btnNeonEnabled").checked;
 const btnNeonCol = $("btnNeonColor").value;
 const borderW = Math.max(2, Math.round(width * 0.0024));

 const drawButtonInstance = (y, fullBarMode) => {
  ctx.save();

  const effectiveBtnW = fullBarMode ? width : m.btnWidth;
  const btnX = fullBarMode ? 0 : Math.round((width - m.btnWidth) / 2);

  if(btnNeonOn){
   ctx.shadowColor = btnNeonCol;
   ctx.shadowBlur = Math.max(18, Math.round(width * 0.018));
   ctx.shadowOffsetY = 0;
  }else{
   ctx.shadowColor = "rgba(0,0,0,0.55)";
   ctx.shadowBlur = Math.max(12, Math.round(width * 0.014));
   ctx.shadowOffsetY = Math.max(3, Math.round(height * 0.005));
  }

  if(fullBarMode){
   ctx.fillStyle = btnBgColor;
   ctx.fillRect(0, y, width, m.btnHeight);

   ctx.shadowBlur = btnNeonOn ? Math.max(10, Math.round(width * 0.01)) : 0;
   ctx.shadowOffsetY = 0;
   ctx.strokeStyle = btnNeonOn ? btnNeonCol : "rgba(255,255,255,0.85)";
   ctx.lineWidth = borderW;
   ctx.beginPath();
   ctx.moveTo(0, y + borderW / 2);
   ctx.lineTo(width, y + borderW / 2);
   ctx.stroke();
  }else{
   ctx.fillStyle = btnBgColor;
   drawRoundedRect(ctx, btnX, y, m.btnWidth, m.btnHeight, m.btnHeight / 2);
   ctx.fill();

   ctx.shadowBlur = btnNeonOn ? Math.max(10, Math.round(width * 0.01)) : 0;
   ctx.shadowOffsetY = 0;
   ctx.strokeStyle = btnNeonOn ? btnNeonCol : "#ffffff";
   ctx.lineWidth = borderW;
   ctx.stroke();
  }

  ctx.beginPath();
  if(fullBarMode){
   ctx.rect(0, y, width, m.btnHeight);
  }else{
   drawRoundedRect(ctx, btnX, y, m.btnWidth, m.btnHeight, m.btnHeight / 2);
  }
  ctx.clip();

  const textX = btnX + effectiveBtnW * (0.5 + m.btnTextOffsetXRatio);
  const textY = y + m.btnHeight * (0.5 + m.btnTextOffsetYRatio);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `800 ${m.btnFontSize}px ${buttonFont}`;
  const maxTextW = effectiveBtnW - Math.round(width * 0.02);

  drawNeonText(
   ctx,
   buttonText,
   textX,
   textY,
   maxTextW,
   btnTextCol,
   btnNeonOn,
   btnNeonCol,
   width * 0.75
  );

  ctx.restore();
 };

 if(placement === "top" || placement === "both"){
  drawButtonInstance(m.topY, false);
 }
 if(placement === "bottom" || placement === "both" || placement === "bottom-full"){
  drawButtonInstance(m.bottomY, m.isFullBottom);
 }

 if(logoImg){
  ctx.save();
  const coords = computeLogoCoordinates(width, height, m);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.shadowColor = "rgba(0,0,0,0.75)";
  ctx.shadowBlur = Math.max(8, Math.round(width * 0.009));
  ctx.shadowOffsetY = Math.max(3, Math.round(height * 0.004));
  ctx.drawImage(logoImg, coords.x, coords.y, coords.lW, coords.lH);
  ctx.restore();
 }

 return new Promise((resolve, reject) => {
  canvas.toBlob(blob => {
   if(!blob){
    reject(new Error("تعذر إنشاء ملف PNG النهائي."));
    return;
   }
   resolve(blob);
  }, "image/png");
 });
}

function triggerBlobDownload(blob, filename){
 const url = URL.createObjectURL(blob);
 const a = document.createElement("a");
 a.href = url;
 a.download = filename;
 document.body.appendChild(a);
 a.click();
 a.remove();
 setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function downloadImage(){
 const btn = $("downloadBtn");
 btn.disabled = true;
 $("status").textContent = "جاري تصيير الصورة بأعلى دقة (4K PNG)...";
 try{
  const blob = await renderFinalImage();
  const qTag = $("exportQuality").value;
  triggerBlobDownload(blob, `image-rebuild-${qTag}.png`);
  $("status").textContent = `تم تنزيل الصورة بنجاح بدقة ${qTag.toUpperCase()} ومطابقة للمعاينة تماماً.`;
 }catch(error){
  $("status").textContent = error.message;
 }finally{
  btn.disabled = false;
 }
}

$("downloadBtn").onclick = downloadImage;

$("shareBtn").onclick = async function(){
 const btn = $("shareBtn");
 btn.disabled = true;
 $("status").textContent = "جاري تجهيز ملف الصورة للمشاركة...";

 try{
  const blob = await renderFinalImage();
  const qTag = $("exportQuality").value;
  const imageFile = new File([blob], `image-rebuild-${qTag}.png`, { type: "image/png" });

  const title = $("titleInput").value.trim() || "محتوى جديد";
  const link = $("targetUrl").value.trim();
  const selectedPlatforms = [...document.querySelectorAll("#platforms input:checked")].map(el => el.value);

  const text = [
   title,
   $("buttonText").value.trim(),
   link
  ].filter(Boolean).join("\n");

  const fileSharingSupported =
   navigator.share &&
   navigator.canShare &&
   navigator.canShare({ files: [imageFile] });

  const platformNote = selectedPlatforms.length
   ? ` (المنصات المحددة: ${selectedPlatforms.join("، ")})`
   : "";

  if(fileSharingSupported){
   await navigator.share({
    files: [imageFile],
    title: title,
    text: text
   });
   $("status").textContent = `تم فتح قائمة المشاركة مع إرفاق الصورة النهائية${platformNote}.`;
  }else{
   triggerBlobDownload(blob, `image-rebuild-${qTag}.png`);
   if(navigator.clipboard && text){
    try{ await navigator.clipboard.writeText(text); }catch(e){}
   }
   $("status").textContent = `متصفحك لا يدعم مشاركة الملفات مباشرة. تم تنزيل الصورة بجودة ${qTag.toUpperCase()}${platformNote} ونسخ النص؛ أرفقها في المنصة المطلوبة.`;
  }
 }catch(error){
  if(error.name === "AbortError"){
   $("status").textContent = "تم إلغاء المشاركة ولم يتم إرسال الصورة.";
  }else{
   $("status").textContent = error.message || "تعذرت المشاركة. استخدم زر التنزيل.";
  }
 }finally{
  btn.disabled = false;
 }
};

$("copyBtn").onclick = async () => {
 const url = $("targetUrl").value.trim();
 if(!url){
  $("status").textContent = "أدخل الرابط أولًا.";
  return;
 }
 try{
  await navigator.clipboard.writeText(url);
  $("status").textContent = "تم نسخ الرابط.";
 }catch{
  $("status").textContent = "تعذر النسخ في هذا المتصفح.";
 }
};

updateAppIconVisuals();
updatePwaDiagnostics();
updatePreview(true);
</script>

</body>
</html>