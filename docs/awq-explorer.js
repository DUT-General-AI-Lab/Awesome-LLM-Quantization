/* AWQ design explorer. Standalone custom element; no dependencies. */
(()=>{if(customElements.get('awq-design-explorer'))return;
class AWQDesignExplorer extends HTMLElement {
connectedCallback(){if(this._ready)return;this._ready=true;
const host=this,root=this.shadowRoot||this.attachShadow({mode:'open'});
const themeStyle = document.createElement('style');
themeStyle.textContent = `
  :host { font-family: var(--font-body); color: var(--text); }
  .rail-wrap { display: flex; flex-direction: column; background: transparent; border: 0; box-shadow: none; }
  .caption { order: 1; padding: .14rem 0 0; }
  .intro h2 { font: 400 .66rem var(--font-body); color: color-mix(in srgb, var(--text-muted) 79%, var(--bg)); letter-spacing: 0; }
  .popover { right: auto; }
  .rail { padding: 0 0 .2rem; gap: clamp(.5rem, 1vw, 1rem); }
  .perspective { background: color-mix(in srgb, var(--accent) 7%, transparent); }
  .method { background: transparent; }
  .title { color: var(--text); }
  .scroll { scrollbar-color: var(--text-faint) var(--surface-solid); }
  .popover { background: var(--surface-solid); border-color: var(--glass-border); }
  .controls, .kicker { border-color: var(--hairline); }
  .pophead {
    position: absolute;
    z-index: 1;
    top: .35rem;
    right: .45rem;
    padding: 0;
    border: 0;
  }
  .popheading {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .tools { padding: .12rem; border-radius: .4rem; background: var(--surface-solid); }
  .artscroll { border-radius: 14px; }
  .art { width: 100%; min-width: 850px; height: auto; aspect-ratio: 1280 / 260; }
  #diagram > rect { fill: color-mix(in srgb, var(--surface-solid) 66%, var(--bg)); }
  @media (max-width: 760px) { .art { min-width: 750px; } }
  .controls { min-height: 2.35rem; padding-block: .3rem; }
  .perspective h3 { padding-top: .4rem; }
  .tab { gap: .34rem; padding-block: .52rem .64rem; }
  .tab svg { width: 22px; height: 22px; }
  @media (prefers-reduced-motion: no-preference) {
    .rail.is-entering .perspective {
      animation: awq-rail-enter .46s ease-out backwards;
      animation-delay: var(--group-delay, 0ms);
    }
    .rail.is-entering .perspective.opt { --group-delay: 230ms; }
    .rail.is-entering .perspective.sys { --group-delay: 430ms; }
    .rail.is-entering .tab span {
      animation: awq-type .39s steps(12, end) backwards;
      animation-delay: calc(var(--group-delay, 0ms) + 120ms + var(--tab-order, 0) * 58ms);
    }
    @keyframes awq-rail-enter {
      from { opacity: 0; transform: translateX(-.65rem); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes awq-type {
      from { clip-path: inset(0 100% 0 0); opacity: .55; }
      to { clip-path: inset(0 0 0 0); opacity: 1; }
    }
  }
  .controls, .action { background: var(--surface-elev); }
  .controls .action { border-color: var(--glass-border); }
  :host([data-theme="dark"]) .perspective { --wash: color-mix(in srgb, var(--accent) 10%, transparent); --rule: color-mix(in srgb, var(--accent) 36%, transparent); }
  :host([data-theme="dark"]) .perspective.rep,
  :host([data-theme="dark"]) .tab.rep { --accent: #9cc6ff; --tint: #253b62; }
  :host([data-theme="dark"]) .perspective.opt,
  :host([data-theme="dark"]) .tab.opt { --accent: #f5cd82; --tint: #3c352d; }
  :host([data-theme="dark"]) .perspective.sys,
  :host([data-theme="dark"]) .tab.sys { --accent: #6cdecb; --tint: #224444; }
  :host([data-theme="dark"]) .popover { --accent: #9cc6ff; }
  :host([data-theme="dark"]) .popover.opt { --accent: #f5cd82; }
  :host([data-theme="dark"]) .popover.sys { --accent: #6cdecb; }
  :host([data-theme="dark"]) .artscroll { background: #121b2e; }
  #diagram #art text { font-family: var(--font-body); font-size: var(--diagram-size, 15px); }
  #diagram #art .math { font-family: "STIX Two Math", "Cambria Math", Georgia, serif; font-size: 19px; font-style: normal; }
  #diagram #art .code { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
  #diagram #art .heading { font-family: var(--font-display); font-weight: 650; }
  :host([data-theme="dark"]) .popover,
  :host([data-theme="dark"]) .tools,
  :host([data-theme="dark"]) #diagram > rect { background: #121b2e; fill: #121b2e; }
  :host([data-theme="dark"]) #art text { fill: #e2ecfc; }
  :host([data-theme="dark"]) #art :is(.label, .micro, .section-label) { fill: #adbed6; }
  :host([data-theme="dark"]) #art .gold { fill: #f1c782; }
  :host([data-theme="dark"]) #art .teal { fill: #78dbc5; }
  :host([data-theme="dark"]) #art .blue { fill: #a5caff; }
  :host([data-theme="dark"]) #diagram marker path { fill: #83a0c4; }
  :host([data-theme="dark"]) #diagram #goldArrow path { fill: #e4b46e; }
  :host([data-theme="dark"]) #diagram #tealArrow path { fill: #6ebcaa; }
  :host([data-theme="dark"]) .iconbtn:hover { background: #25344f; color: #dbe9fc; }
  :host([data-theme="dark"]) .action.primary { background: #44362b; color: #f5cd82; }
`;
const NS='http://www.w3.org/2000/svg',$=id=>root.getElementById(id);
root.innerHTML="<style>\n:host{display:block;position:relative;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#173553;--blue:#3778d8;--gold:#be882b;--teal:#138e80;--line:#dce6f1}*{box-sizing:border-box}button,input{font:inherit}button{cursor:pointer;color:inherit;-webkit-tap-highlight-color:transparent}button:focus-visible,input:focus-visible{outline:3px solid #4084df;outline-offset:3px}.widget{position:relative;text-align:left}.rail-wrap{border:1px solid #d7e4f1;border-radius:13px;background:#ffffffd9;box-shadow:0 5px 24px -18px #264e7d40}.caption{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:16px 18px 13px}.intro{min-width:0}.intro-title{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.intro h2{margin:0;color:#24415f;font-size:17px;font-weight:680;letter-spacing:-.3px;line-height:1.4}.intro p{margin:4px 0 0;color:#75899e;font-size:13px;line-height:1.5}.method{font-size:12px;font-weight:650;letter-spacing:.1px;color:#56738f;border:1px solid #dfe8f0;border-radius:5px;padding:3px 7px;white-space:nowrap;background:#f8fbff}.explore{display:flex;align-items:center;gap:6px;font-size:12px;color:#8294a7;white-space:nowrap}.explore svg{width:13px;height:13px}.scroll{overflow-x:auto;scrollbar-width:thin;scrollbar-color:#b9cce4 #f1f6fc;border-radius:0 0 13px 13px}.rail{min-width:990px;display:grid;grid-template-columns:5fr 3fr 1fr;gap:10px;padding:0 8px 8px}.perspective{min-width:0;border-radius:8px;background:var(--wash);color:var(--accent)}.perspective.rep{--accent:#3778ce;--wash:#f3f8ff;--rule:#c3d8f4}.perspective.opt{--accent:#ac7c29;--wash:#fffaf0;--rule:#e9d8b3}.perspective.sys{--accent:#138f7f;--wash:#f0faf6;--rule:#bde2d7}.perspective h3{display:flex;align-items:center;gap:10px;margin:0;padding:10px 10px 3px;font-size:14px;font-weight:650;line-height:20px;letter-spacing:-.1px}.perspective h3::before,.perspective h3::after{content:'';height:1px;flex:1;background:var(--rule)}.group-tabs{display:grid;grid-template-columns:repeat(var(--columns),minmax(0,1fr))}.perspective.active{box-shadow:inset 0 0 0 1px var(--rule)}.tab{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;border:0;border-radius:7px;padding:12px 4px 13px;background:transparent;min-width:0;transition:background .16s,color .16s;color:var(--accent)}.tab svg{height:22px;width:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.tab span{font-size:14px;font-weight:600;letter-spacing:-.1px;white-space:nowrap}.tab::after{content:'';position:absolute;left:13px;right:13px;bottom:1px;background:var(--accent);height:2px;border-radius:2px;opacity:0;transition:opacity .16s}.tab[aria-expanded=true]{background:var(--tint)}.tab[aria-expanded=true]::after{opacity:1}.tab.rep{--accent:#3778ce;--tint:#eaf3ff}.tab.opt{--accent:#b78633;--tint:#fff5e2}.tab.sys{--accent:#138f7f;--tint:#e6f6ef}.popover{position:absolute;left:0;right:0;bottom:calc(100% + 12px);z-index:20;border:1px solid #d9e5f1;border-radius:14px;background:#fff;box-shadow:0 16px 65px -24px #27496b45,0 2px 10px #35537308;opacity:0;visibility:hidden;pointer-events:none;transform:translateY(6px);transition:opacity .16s,transform .16s,visibility .16s;--accent:#3277d0;overflow:visible}.popover::after{content:'';position:absolute;left:0;right:0;bottom:-15px;height:15px}.popover.below{bottom:auto;top:calc(100% + 12px);transform:translateY(-6px)}.popover.below::after{bottom:auto;top:-15px}.popover.open{opacity:1;visibility:visible;pointer-events:auto;transform:translateY(0)}.popover.opt{--accent:#b8862f}.popover.sys{--accent:#168d7e}.pophead{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:16px 20px 10px;border-bottom:1px solid #edf2f7}.popheading{display:flex;align-items:center;gap:12px;min-width:0}.kicker{font-size:11px;letter-spacing:1px;font-weight:750;text-transform:uppercase;color:var(--accent);white-space:nowrap;border-right:1px solid #dbe5ef;padding-right:12px}.title{margin:0;font-weight:650;font-size:17px;letter-spacing:-.25px;line-height:1.3}.tools{display:flex;gap:6px;align-items:center}.tag{font-size:10px;color:#91a0b1;white-space:nowrap;margin-right:7px}.iconbtn{border:0;padding:5px;border-radius:5px;background:transparent;display:grid;place-items:center;color:#8192a6}.iconbtn:hover{background:#f0f5fa;color:#345f8c}.iconbtn svg{height:15px;width:15px}.artscroll{overflow-x:auto;overscroll-behavior-x:contain;border-radius:0 0 14px 14px}.art{display:block;width:100%;min-width:860px}.controls{border-top:1px solid #edf2f7;padding:10px 20px;display:flex;align-items:center;gap:12px;border-radius:0 0 14px 14px;background:#fcfdff;min-height:48px}.controls[hidden]{display:none}.controls label{font-size:13px;font-weight:650}.controls output{font-size:12px;min-width:31px;color:var(--accent);font-variant-numeric:tabular-nums}input[type=range]{width:140px;accent-color:var(--accent)}.action{border:1px solid #dbe5ef;background:#fff;border-radius:5px;padding:5px 9px;font-size:11px;white-space:nowrap}.action.primary{background:#fff7e9;border-color:#e6cea2;color:#a67829}.metric{font-size:11px;color:#8193a7;margin-left:auto;font-variant-numeric:tabular-nums}.metric strong{font-weight:650;color:var(--accent)}@media(max-width:700px){.caption{padding:13px 12px 11px;align-items:flex-start}.intro h2{font-size:16px}.intro-title{gap:7px}.intro p{max-width:310px;font-size:12px}.method{font-size:11px}.explore{font-size:11px;margin-top:4px}.explore svg{display:none}.rail{min-width:990px}.rail-wrap{border-radius:10px}.pophead{padding:13px 14px}.popheading{display:block}.kicker{display:block;border:0;padding:0;margin-bottom:4px;font-size:10px}.title{font-size:15px}.tag{display:none}.controls{padding:10px 14px;gap:8px;flex-wrap:wrap}.metric{margin-left:0}.controls input{width:112px}.popover{border-radius:10px}.artscroll{max-height:290px}.art{min-width:860px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n</style>\n<div class=\"widget\" id=\"widget\">\n<div class=\"rail-wrap\"><div class=\"caption\"><div class=\"intro\"><div class=\"intro-title\"><h2>Our framework in AWQ \u00b7 W4A16</h2></div></div></div><div class=\"scroll\"><div id=\"rail\" class=\"rail\" aria-label=\"AWQ through our survey framework\"><div class=\"perspective rep\" id=\"group-rep\" role=\"group\" aria-labelledby=\"label-rep\"><h3 id=\"label-rep\">Representation</h3><div class=\"group-tabs\" id=\"tabs-rep\" style=\"--columns:5\"></div></div><div class=\"perspective opt\" id=\"group-opt\" role=\"group\" aria-labelledby=\"label-opt\"><h3 id=\"label-opt\">Optimization</h3><div class=\"group-tabs\" id=\"tabs-opt\" style=\"--columns:3\"></div></div><div class=\"perspective sys\" id=\"group-sys\" role=\"group\" aria-labelledby=\"label-sys\"><h3 id=\"label-sys\">System</h3><div class=\"group-tabs\" id=\"tabs-sys\" style=\"--columns:1\"></div></div></div></div></div>\n<section id=\"popover\" class=\"popover\" aria-hidden=\"true\" aria-labelledby=\"title\" inert><div class=\"pophead\"><div class=\"popheading\"><span class=\"kicker\" id=\"kicker\"></span><h2 class=\"title\" id=\"title\"></h2></div><div class=\"tools\"><button id=\"close\" class=\"iconbtn\" aria-label=\"Close diagram\" title=\"Close\"><svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M5 5l10 10M15 5L5 15\"/></svg></button></div></div>\n<div class=\"artscroll\"><svg id=\"diagram\" class=\"art\" viewBox=\"0 0 1280 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-labelledby=\"diagram-title\"><title id=\"diagram-title\"></title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 10 5 0 10Z\" fill=\"#9aafc8\"/></marker><marker id=\"goldArrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 10 5 0 10Z\" fill=\"#cea14a\"/></marker><marker id=\"tealArrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M0 0 10 5 0 10Z\" fill=\"#68aa9a\"/></marker></defs><style>text{font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;fill:#21415e}.label{font-size:15px;fill:#7088a0}.micro{font-size:12px;fill:#8a9caf}.heading{font-size:19px;font-weight:650}.math{font-family:Georgia,'Times New Roman',serif;font-style:italic}.code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace}.gold{fill:#b7842e}.teal{fill:#288b79}.blue{fill:#487ebd}.section-label{font-size:11px;letter-spacing:1.4px;fill:#8298b0;font-weight:650}</style><rect width=\"1280\" height=\"260\" fill=\"white\"/><g id=\"art\"></g></svg></div>\n<div id=\"controls\" class=\"controls\" hidden><label for=\"alpha\">\u03b1</label><output id=\"alpha-out\" for=\"alpha\">0.70</output><input id=\"alpha\" type=\"range\" min=\"0\" max=\"0.95\" step=\"0.05\" value=\"0.70\" aria-label=\"Scaling strength alpha\"><button id=\"unscaled\" class=\"action\">Reset</button><button id=\"search\" class=\"action primary\">Play search</button><span class=\"metric\" id=\"status\" aria-live=\"polite\"></span></div>\n</section></div>\n";
root.append(themeStyle);
const themeRoot = document.documentElement;
function syncTheme() {
  host.dataset.theme = themeRoot.dataset.theme === 'dark' ? 'dark' : 'light';
}
syncTheme();

function diagramPaint(value, role) {
  if (host.dataset.theme !== 'dark' || typeof value !== 'string' || !/^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(value)) {
    return value;
  }
  const hex = value.length === 4 ? [...value.slice(1)].map((digit) => digit.repeat(2)).join('') : value.slice(1);
  const rgb = hex.match(/../g).map((byte) => parseInt(byte, 16));
  const lightness = (Math.max(...rgb) + Math.min(...rgb)) / 2;
  const average = rgb.reduce((sum, channel) => sum + channel, 0) / 3;
  const canvas = [18, 27, 46];
  if (role === 'text') {
    return `rgb(${rgb.map((channel) => Math.round(199 + channel * .2)).join(',')})`;
  }
  if (role === 'stroke' && lightness > 244) return '#253650';
  const tone = role === 'stroke' ? (lightness > 204 ? 29 : 78) : Math.max(0, (247 - lightness) * .93);
  const chroma = role === 'stroke' ? .6 : 1.3;
  return `rgb(${rgb.map((channel, index) =>
    Math.round(Math.min(255, Math.max(0, canvas[index] + tone + (channel - average) * chroma)))).join(',')})`;
}

function el(tag, attrs = {}, parent) {
  const element = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    let attribute = value;
    if (key === 'fill' || key === 'stroke') {
      attribute = diagramPaint(value, key === 'fill' && tag === 'text' ? 'text' : key);
    } else if (key === 'style' && tag === 'text') {
      attribute = value.replace(/fill:\s*(#[\da-f]{3,6})/gi, (_, color) => `fill:${diagramPaint(color, 'text')}`);
    }
    element.setAttribute(key, attribute);
  }
  if (parent) parent.appendChild(element);
  return element;
}

function txt(parent, x, y, text, attributes = {}) {
  const inputSize = Number(attributes['font-size']);
  const size = inputSize >= 36 ? 28 : inputSize >= 23 ? 20 : inputSize >= 17 ? 17 : inputSize <= 12 ? 13 : 15;
  const element = el('text', { x, y, ...attributes }, parent);
  element.style.setProperty('--diagram-size', `${size}px`);
  element.textContent = text;
  return element;
}
const colors={blue:['#eff5fe','#cbdcf2','#4272ae'],gold:['#fff4df','#ead0a2','#a3752e'],teal:['#ecf8f3','#b6dcd0','#317f72']};
function rect(p,x,y,w,h,fill='#f7faff',stroke='#e0eaf5',rx=10){return el('rect',{x,y,width:w,height:h,rx,fill,stroke},p)}
function node(p,x,y,w,h,lines,color='blue',size=15){const a=colors[color];rect(p,x,y,w,h,a[0],a[1],7);const ls=Array.isArray(lines)?lines:[lines];ls.forEach((s,i)=>txt(p,x+w/2,y+h/2-(ls.length-1)*9+5+i*18,s,{'text-anchor':'middle','font-size':size,'font-weight':i===0?650:400,style:`fill:${a[2]}`}));}
function line(p,d,color='blue',dash=false){el('path',{d,fill:'none',stroke:{blue:'#97adc6',gold:'#cda04a',teal:'#64aa9a'}[color],'stroke-width':1.5,'stroke-dasharray':dash?'4 4':'none','marker-end':`url(#${color==='gold'?'goldArrow':color==='teal'?'tealArrow':'arrow'})`},p)}
function textLines(p,x,y,lines,attrs={}){lines.forEach((s,i)=>txt(p,x,y+i*21,s,{class:'label',...attrs}));}
function chip(p,x,y,text,color='blue',w=110){node(p,x,y,w,29,text,color,12)}
function codeGrid(p,x,y,cell=29,gap=3,bitText=false){state.codes.forEach((row,r)=>row.forEach((v,c)=>{const xx=x+c*(cell+gap),yy=y+r*(cell+gap),gold=c===5;rect(p,xx,yy,cell,cell,gold?'#f4d494':'#dceafa','#fff',3);txt(p,xx+cell/2,yy+cell/2+5,bitText?'4':v,{'text-anchor':'middle','font-size':cell<25?12:15,'font-weight':gold?700:450,style:`fill:${gold?'#a67322':'#4d78ad'}`});}));}
function bars(p,values,x,y,w,h,color='blue'){const max=Math.max(...values);values.forEach((v,i)=>rect(p,x+i*w,y-h*v/max,w-6,h*v/max,i===5?'#e2ab49':color==='teal'?'#91cbbd':'#abc7ed','none',3));}
function header(p,x,y,kicker,title){txt(p,x,y,kicker,{class:'section-label'});txt(p,x,y+27,title,{class:'heading'});}
const DEMO={"X": [[-1.43087, -0.93655, 0.39394, -0.52409, 0.52562, 8.07324, -1.44353, 1.01706], [-0.59565, 2.09408, 0.72869, -0.53899, 0.20149, 2.14978, 0.32952, 1.39326], [0.53284, 1.66064, 0.63422, -0.17774, -1.52441, -15.6054, 0.20479, 0.69098], [1.44331, -0.6133, 0.07777, -0.81298, -0.42233, -22.79449, 0.73884, -0.72261], [-0.0727, 0.44573, 0.33909, -1.31423, 1.51817, 7.57314, 0.50014, -0.6596], [-1.60428, -1.63016, -0.20842, 0.16067, -0.70336, 18.29445, 0.30114, 0.99852], [0.90657, -1.07047, 0.99388, 0.4502, -1.26863, 7.2344, 1.07198, 0.97659], [1.05185, -1.41012, -0.2475, -0.54572, 0.05429, 1.0625, 1.12608, 0.75215], [-0.82895, 0.90146, 1.62613, 0.30636, -1.50562, -6.44705, -0.17951, -1.62335], [-0.1383, -1.27266, 0.79262, 0.68438, -0.07647, -12.54787, 0.28921, -0.63747], [-0.68775, 1.11003, -0.75715, -1.37681, 0.79037, 17.78029, 1.60928, 0.78102], [2.0921, -0.35553, 2.17536, 2.09846, -0.34232, 4.13146, -1.28682, -1.02622]], "W": [[0.69185, 0.92333, -0.94403, -1.34523, 0.32536, -0.02946, 0.89928, 0.97643], [-1.92279, -1.15809, 1.46602, 0.6893, 1.16025, 0.17585, 0.37602, -0.70584], [-0.85694, 0.48341, 0.47129, 1.6742, 0.5026, 0.04796, -1.93267, 0.64094], [1.51571, 0.56186, 0.07857, -0.647, 1.97487, -0.14855, 1.12474, -0.02239]]};
const X=DEMO.X,W=DEMO.W,C=8,G=4;
const act=Array.from({length:C},(_,c)=>X.reduce((s,r)=>s+Math.abs(r[c]),0)/X.length);
const Y=X.map(r=>W.map(w=>r.reduce((s,x,c)=>s+x*w[c],0)));
function quantize(w){let codes=w.map(r=>r.slice()),deq=w.map(r=>r.slice());for(let r=0;r<w.length;r++)for(let k=0;k<C;k+=G){const group=w[r].slice(k,k+G),lo=Math.min(...group),hi=Math.max(...group),delta=Math.max(hi-lo,1e-8)/15,z=Math.max(0,Math.min(15,-Math.round(lo/delta)));for(let c=k;c<k+G;c++){const q=Math.max(0,Math.min(15,Math.round(w[r][c]/delta)+z));codes[r][c]=q;deq[r][c]=(q-z)*delta;}}return{codes,deq};}
function calculate(alpha){let s=act.map(a=>Math.pow(a,alpha)),normal=Math.min(...s);s=s.map(v=>v/normal);const scaledW=W.map(r=>r.map((v,c)=>v*s[c])),scaledX=X.map(r=>r.map((v,c)=>v/s[c]));const q=quantize(scaledW);let out=scaledX.map(r=>q.deq.map(w=>r.reduce((sum,x,c)=>sum+x*w[c],0)));const mse=out.reduce((sum,r,t)=>sum+r.reduce((z,v,o)=>z+(v-Y[t][o])**2,0),0)/(X.length*W.length);return{alpha,s,scaledX,scaledW,...q,out,mse};}
// A common scale normalization keeps min(s)=1, so the illustrated W channels grow while X shrinks.
// It preserves XW and all INT4 codes in this example (up to floating-point roundoff).
const trials=Array.from({length:20},(_,i)=>calculate(i/20));const best=trials.reduce((a,b)=>a.mse<b.mse?a:b);let state=calculate(.7);
function cube(p,x,y,h,gold=false){const w=17,d=12,top=gold?'#f2bf63':'#9bbff0',left=gold?'#dba03a':'#6399df',right=gold?'#eab866':'#84afe8';el('polygon',{points:`${x},${y-h} ${x+d},${y-h+d*.38} ${x+d},${y+d*.38} ${x},${y}`,fill:left},p);el('polygon',{points:`${x+d},${y-h+d*.38} ${x+w+d},${y-h-w*.36+d*.38} ${x+w+d},${y-w*.36+d*.38} ${x+d},${y+d*.38}`,fill:right},p);el('polygon',{points:`${x},${y-h} ${x+w},${y-h-w*.36} ${x+w+d},${y-h-w*.36+d*.38} ${x+d},${y-h+d*.38}`,fill:top,stroke:'#fff','stroke-width':.5},p);}
function matrix(p,data,x,y,scale){el('path',{d:`M${x-7} ${y+2}l153 -55 69 27 -153 55Z`,fill:'#dfeafa',opacity:.55},p);for(let r=0;r<4;r++)for(let c=7;c>=0;c--)cube(p,x+c*19+r*15,y-c*6.8+r*5.8,Math.max(2,Math.abs(data[r][c])*scale),c===5);}


const dims=[
{id:'target',name:'Targets',group:'rep',icon:'M4 4h7v7H4zm13 0h7v7h-7zM4 17h7v7H4zm13 0h7v7h-7z',title:'Weights only'},
{id:'scale',name:'Transformation',group:'rep',icon:'M4 23V15h4v8m4 0V6h4v17m4 0V11h4v12',title:'Scale salient channels'},
{id:'granularity',name:'Granularity',group:'rep',icon:'M3 4h10v20H3zM17 4h8v20h-8M3 10h10M3 17h10M17 10h8M17 17h8',title:'One group, one quantizer'},
{id:'mapping',name:'Mapping',group:'rep',icon:'M3 22h22M5 17h5v-5h6V7h7M5 20v4m6-4v4m6-4v4m6-4v4',title:'Round to 16 levels'},
{id:'bits',name:'Bit width',group:'rep',icon:'M3 6h22v16H3zM8 6v16m5-16v16m5-16v16',title:'Fixed INT4 weights'},
{id:'data',name:'Data',group:'opt',icon:'M7 3h11l5 5v17H7zM18 3v6h5M3 7v18m8-12h8m-8 5h8',title:'Text → activations → importance'},
{id:'objective',name:'Objective',group:'opt',icon:'M3 23V4m0 19h22M6 17l5-8 5 6 8-10M6 20l5-8 5 4 8-8',title:'Match the original output'},
{id:'procedure',name:'Variables',group:'opt',icon:'M4 7h20M4 14h20M4 21h20M9 4v6m10 1v6m-6 1v6',title:'Search scales and clipping'},
{id:'system',name:'System',group:'sys',icon:'M7 7h14v14H7zM11 11h6v6h-6M10 3v4m8-4v4m-8 14v4m8-4v4M3 10h4m-4 8h4m14-8h4m-4 8h4',title:'DI · OO · KI'}
];

// Isometric weight matrix. Grouped mode separates groups within each output row.
function isoWeights(p,x,y,{size=1.25,grouped=false,bits=null,selected=false}={}){
 const g=el('g',{transform:`translate(${x} ${y}) scale(${size})`},p);
 const at=(r,c)=>({x:c*19+r*15+(grouped?Math.floor(c/4)*19:0),y:-c*6.8+r*(grouped?14.8:5.8)-(grouped?Math.floor(c/4)*6.8:0)});
 const band=(r,k)=>{const a=at(r,k*4),dx=4*19-1,dy=-4*6.8;return `${a.x-3},${a.y+2} ${a.x+dx},${a.y+dy+2} ${a.x+dx+15},${a.y+dy+8} ${a.x+12},${a.y+8}`};
 if(grouped){for(let r=0;r<4;r++)for(let k=0;k<2;k++)el('polygon',{points:band(r,k),fill:k?'#e5effc':'#eff5fe',stroke:selected&&r===3&&k===1?'#4c83c6':'#b6cee9','stroke-width':selected&&r===3&&k===1?1.5:.7},g);}
 else el('path',{d:'M-7 2l153 -55 69 27 -153 55Z',fill:'#e1ebf9'},g);
 for(let r=0;r<4;r++)for(let c=7;c>=0;c--){const a=at(r,c);cube(g,a.x,a.y,bits===null?Math.max(2,Math.abs(W[r][c])*9):bits*2,c===5);}
 if(grouped&&selected){const a=at(3,4);el('path',{d:`M${a.x+12} ${a.y+8}l${4*19-1} ${-4*6.8}`,fill:'none',stroke:'#3e79bd','stroke-width':2.5},g);}
 return g;
}
function drawTarget(p){
 // Two actual operand paths meet only at MatMul.
 matrix(p,X,62,104,2.1);txt(p,54,27,'X · FP16',{'font-size':15,'font-weight':650,class:'blue'});
 matrix(p,W,62,221,9);txt(p,54,153,'W · FP16',{'font-size':15,'font-weight':650,class:'blue'});
 line(p,'M286 82H1106V144');txt(p,685,68,'FP16 activation path',{'text-anchor':'middle',class:'micro'});
 line(p,'M286 190H337','gold');node(p,348,168,118,44,'Quantize','gold',15);
 line(p,'M476 190H518','gold');codeGrid(p,530,148,20,3);txt(p,620,131,'INT4 codes',{'text-anchor':'middle',class:'micro'});
 line(p,'M717 190H772','gold');node(p,783,168,164,44,'Dequantize W','teal',15);
 line(p,'M956 190H1022','teal');txt(p,987,174,'FP16',{'text-anchor':'middle',class:'micro'});
 node(p,1033,151,146,78,['MatMul','X · Ŵᵀ'],'teal',18);line(p,'M1189 190H1220','teal');txt(p,1240,196,'Ŷ',{'text-anchor':'middle','font-size':22,'font-weight':650,class:'teal'});
}
function drawScale(p){
rect(p,31,19,463,218,'#f7faff','#e3ecf6',10);rect(p,562,19,463,218,'#f7faff','#e3ecf6',10);txt(p,52,45,'Before',{class:'label'});txt(p,585,45,'After',{class:'label'});
txt(p,55,96,'X',{'font-size':20,'font-weight':650});matrix(p,X,219,108,2.25);txt(p,55,200,'W',{'font-size':20,'font-weight':650});matrix(p,W,219,215,8.5);
chip(p,582,73,'X ÷ s','blue',78);matrix(p,state.scaledX,750,108,2.25);chip(p,582,181,'W × s','gold',78);matrix(p,state.scaledW,750,215,8.5);line(p,'M507 128h40');
txt(p,1147,54,'SAME GOLD CHANNEL',{'text-anchor':'middle',class:'section-label','font-size':10});node(p,1054,75,184,51,`X ÷ ${state.s[5].toFixed(2)}`,'blue',22);node(p,1054,146,184,51,`W × ${state.s[5].toFixed(2)}`,'gold',22);txt(p,1147,225,'min(s) = 1 · product preserved',{'text-anchor':'middle',class:'micro','font-size':11});}
function drawGranularity(p){
 txt(p,52,37,'Weight matrix',{'font-size':16,'font-weight':650});isoWeights(p,62,166,{size:1.28});txt(p,193,226,'W',{'text-anchor':'middle',class:'math','font-size':23});
 line(p,'M351 140H410');txt(p,385,115,'group',{'text-anchor':'middle',class:'micro'});
 txt(p,455,37,'Within each output row',{'font-size':16,'font-weight':650});isoWeights(p,462,142,{size:1.28,grouped:true,selected:true});
 line(p,'M762 156H876');txt(p,823,139,'one group',{'text-anchor':'middle',class:'micro'});
 rect(p,894,43,340,183,'#f7faff','#d7e5f6',10);
 const g=el('g',{transform:'translate(948 145) scale(1.55)'},p);for(let c=3;c>=0;c--)cube(g,c*29,-c*10.3,Math.max(3,Math.abs(W[3][c+4])*11),c===1);
 txt(p,1064,199,'Shared Δ, z',{'text-anchor':'middle','font-size':18,'font-weight':600,class:'blue'});
 txt(p,624,243,'G128 · 4 weights shown per group',{'text-anchor':'middle',class:'micro'});
}
function drawMapping(p){
const group=state.scaledW[1].slice(4,8),delta=(Math.max(...group)-Math.min(...group))/15,z=Math.max(0,Math.min(15,-Math.round(Math.min(...group)/delta))),v=state.scaledW[1][5],q=state.codes[1][5],x0=69,step=54,xRaw=x0+(v/delta+z)*step;
txt(p,69,44,`Scaled w = ${v.toFixed(3)}`,{'font-size':24,'font-weight':650,class:'gold'});txt(p,879,44,`Δ = ${delta.toFixed(3)} · z = ${z}`,{'text-anchor':'end','font-size':15,class:'label'});el('path',{d:`M${x0} 138h810`,stroke:'#a9bfd8','stroke-width':1.5},p);for(let i=0;i<16;i++){el('path',{d:`M${x0+i*step} 130v16`,stroke:i===q?'#bf8b2f':'#9db8d9','stroke-width':i===q?3:1.4},p);txt(p,x0+i*step,169,i,{'text-anchor':'middle','font-size':14,style:`fill:${i===q?'#ab7628':'#7491b3'}`});}el('circle',{cx:xRaw,cy:79,r:6,fill:'#d6a244'},p);line(p,`M${xRaw} 90L${x0+q*step} 127`,'gold');el('circle',{cx:x0+q*step,cy:138,r:6,fill:'#be8934'},p);txt(p,474,218,'q = clip(round(w / Δ) + z, 0, 15)',{'text-anchor':'middle',class:'math','font-size':23});
rect(p,939,32,294,192,'#fcfaf4','#eaddc5',10);const bits=q.toString(2).padStart(4,'0');for(let i=0;i<4;i++)node(p,961+i*63,55,55,47,bits[i],'gold',22);txt(p,1086,138,`${bits}₂ = ${q}`,{'text-anchor':'middle',class:'code','font-size':17});txt(p,1086,181,'ŵ = Δ(q − z)',{'text-anchor':'middle',class:'math','font-size':23});txt(p,640,247,'Shared α rescales weights; INT4 stays fixed.',{'text-anchor':'middle',class:'micro'});}
function drawBits(p){
 txt(p,67,35,'FP16 weights',{'font-size':16,'font-weight':650});isoWeights(p,96,164,{size:1.4,bits:16});chip(p,169,207,'16 bits / weight','blue',158);
 line(p,'M433 131H497','gold');txt(p,466,112,'quantize',{'text-anchor':'middle',class:'micro'});
 txt(p,546,35,'INT4 weights',{'font-size':16,'font-weight':650});isoWeights(p,574,164,{size:1.4,bits:4});chip(p,647,207,'4 bits / weight','gold',158);
 rect(p,964,35,272,192,'#f8fbff','#e0e9f5',10);txt(p,1000,112,'¼',{'font-size':53,'font-weight':650,class:'blue'});textLines(p,1070,83,['weight','payload'],{'font-size':16});node(p,987,150,226,46,'X remains FP16','blue',16);
 txt(p,477,254,'Block height shows storage bits; gold also uses INT4.',{'text-anchor':'middle',class:'micro'});
}
function drawData(p){
[0,1,2].forEach(i=>{rect(p,53+i*6,71-i*6,94,116,'#fff','#d9bf92',5);for(let r=0;r<6;r++)el('path',{d:`M${68+i*6} ${88-i*6+r*13}h${r%3===2?46:64}`,stroke:'#cdb996','stroke-width':2},p)});txt(p,108,218,'Calibration text',{'text-anchor':'middle',class:'label'});line(p,'M181 126h53','gold');
node(p,251,80,187,96,['FP16 model','forward pass'],'blue',18);line(p,'M450 126h57');matrix(p,X,540,163,2.7);txt(p,654,218,'Activations X',{'text-anchor':'middle','font-size':18,'font-weight':650});line(p,'M788 126h48','gold');
txt(p,1026,58,'aⱼ = meanₜ |Xₜⱼ|',{'text-anchor':'middle',class:'math','font-size':26});bars(p,act,872,179,43,90);txt(p,1110,208,'salient channel',{'text-anchor':'middle','font-size':13,class:'gold'});}
function drawObjective(p){
node(p,45,102,82,58,'X','blue',23);line(p,'M135 131h26V57h27');line(p,'M161 131v75h27','gold');node(p,199,32,208,51,'Original W','blue',17);node(p,199,181,208,51,'Quantized candidate','gold',16);line(p,'M417 58h32');line(p,'M417 206h32','gold');node(p,461,32,63,51,'Y','blue',23);node(p,461,181,63,51,'Ŷ','gold',23);
line(p,'M536 58h27v63h36');line(p,'M536 206h27v-64h36','gold');txt(p,346,137,'min MSE(Y, Ŷ)',{'text-anchor':'middle',class:'math','font-size':23});
// Both output and residual axes stay fixed for the entire alpha search.
const ref=Y.map(r=>r[0]),out=state.out.map(r=>r[0]),all=trials.flatMap(t=>t.out.map(r=>r[0])),lo=Math.floor(Math.min(...ref,...all)),hi=Math.ceil(Math.max(...ref,...all));
const errors=out.map((v,i)=>v-ref[i]),base=trials[0].out.map((r,i)=>r[0]-ref[i]),errMax=Math.ceil(Math.max(...trials.flatMap(t=>t.out.map((r,i)=>Math.abs(r[0]-ref[i]))))*4)/4;
const xx=i=>681+i*47,yy=v=>119-(v-lo)/(hi-lo)*72,zero=191,ey=v=>zero-v/errMax*23;
rect(p,619,16,614,234,'#fbfcff','#e4ebf4',10);
txt(p,640,35,'Output · channel 0',{'font-size':12,'font-weight':600,class:'label'});txt(p,1020,35,'Y original',{'font-size':12,class:'blue'});txt(p,1120,35,'Ŷ quantized',{'font-size':12,class:'gold'});
el('path',{d:'M673 43v80h534',fill:'none',stroke:'#ceddeb','stroke-width':1},p);
for(const v of [lo,0,hi]){const y=yy(v);el('path',{d:`M675 ${y}h532`,stroke:'#e2ebf5','stroke-dasharray':'3 4'},p);txt(p,663,y+3,String(v),{'text-anchor':'end','font-size':10,class:'micro'});}
el('polyline',{points:ref.map((v,i)=>`${xx(i)},${yy(v)}`).join(' '),fill:'none',stroke:'#5c8ac5','stroke-width':2.1,'stroke-linejoin':'round'},p);
el('polyline',{points:out.map((v,i)=>`${xx(i)},${yy(v)}`).join(' '),fill:'none',stroke:'#cf9c3f','stroke-width':2.1,'stroke-dasharray':'4 3','stroke-linejoin':'round'},p);
txt(p,640,151,'Error  Ŷ − Y',{'font-size':12,'font-weight':650,class:'gold'});txt(p,897,151,'fixed scale',{'font-size':10,class:'micro'});txt(p,1020,151,'α = 0',{'font-size':11,style:'fill:#a6b2c2'});txt(p,1120,151,'current α',{'font-size':11,class:'gold'});
el('path',{d:'M673 164v54h534',fill:'none',stroke:'#ceddeb','stroke-width':1},p);el('path',{d:`M675 ${zero}h532`,stroke:'#b7c8da','stroke-width':1,'stroke-dasharray':'4 3'},p);
for(const v of [-errMax,0,errMax])txt(p,663,ey(v)+3,v===0?'0':(v>0?'+':'')+v.toFixed(2),{'text-anchor':'end','font-size':10,class:'micro'});
el('polyline',{points:base.map((v,i)=>`${xx(i)},${ey(v)}`).join(' '),fill:'none',stroke:'#b5c1d0','stroke-width':1.3,'stroke-dasharray':'3 4'},p);
const residualPoints=errors.map((v,i)=>`${xx(i)},${ey(v)}`).join(' ');
el('polygon',{points:`${xx(0)},${zero} ${residualPoints} ${xx(errors.length-1)},${zero}`,fill:'#e5b55c',opacity:.18},p);
el('polyline',{points:residualPoints,fill:'none',stroke:'#c99536','stroke-width':2.1,'stroke-linejoin':'round'},p);errors.forEach((v,i)=>el('circle',{cx:xx(i),cy:ey(v),r:2.3,fill:'#c99536'},p));
for(const i of [0,5,11])txt(p,xx(i),234,String(i+1),{'text-anchor':'middle','font-size':10,class:'micro'});txt(p,944,244,'Token index',{'text-anchor':'middle','font-size':11,class:'label'});
}
function drawVariables(p){
txt(p,49,71,'sⱼ ∝ aⱼᵅ',{'font-size':34,class:'math'});txt(p,49,108,'20 candidates',{class:'label'});node(p,49,142,202,55,`α* = ${best.alpha.toFixed(2)}`,'teal',22);txt(p,49,224,'Keep the smallest output MSE',{class:'micro'});
const max=Math.max(...trials.map(t=>t.mse)),xx=i=>319+i*29,yy=e=>193-e/max*138;txt(p,305,31,'OUTPUT MSE',{class:'section-label'});el('path',{d:'M305 41v157h584',stroke:'#dfd5c4',fill:'none'},p);trials.forEach((t,i)=>{const on=i===Math.round(state.alpha*20);rect(p,xx(i),yy(t.mse),19,193-yy(t.mse),on?'#d6a142':t===best?'#62b29e':'#e6d8bd','none',3);});txt(p,327,225,'0',{'text-anchor':'middle',class:'micro'});txt(p,878,225,'0.95',{'text-anchor':'middle',class:'micro'});txt(p,601,225,'α',{'text-anchor':'middle',class:'math','font-size':18});
rect(p,934,21,299,217,'#fcfaf5','#e8dcc6',10);txt(p,958,49,'Clipping bounds',{class:'label'});const hs=[9,16,31,48,67,82,88,80,64,45,28,16,9];hs.forEach((v,i)=>rect(p,954+i*20,172-v,14,v,i<2||i>10?'#e7e3dc':'#cfb784','none',2));[990,1166].forEach(x=>el('path',{d:`M${x} 64v123`,stroke:'#bd9551','stroke-width':1.5,'stroke-dasharray':'4 3'},p));txt(p,990,208,'−c',{'text-anchor':'middle',class:'math','font-size':17});txt(p,1166,208,'c',{'text-anchor':'middle',class:'math','font-size':17});}
function drawSystem(p){
 const panels=[{x:26,w:297,code:'DI',name:'Deployment Integration'},{x:339,w:546,code:'OO',name:'Operator Optimization'},{x:901,w:353,code:'KI',name:'Kernel Implementation'}];
 panels.forEach(({x,w,code,name})=>{rect(p,x,20,w,220,'#f6fbf8','#d1e5dc',10);chip(p,x+14,34,code,'teal',33);txt(p,x+57,54,name,{'font-size':15,'font-weight':650});});
 // DI: checkpoint representation is matched to the runtime.
 node(p,44,91,136,65,['AWQ checkpoint','INT4 + Δ, z'],'teal',13);line(p,'M188 123H201','teal');node(p,210,91,96,65,'TinyChat','teal',14);txt(p,174,198,'Compatible W4A16 operators',{'text-anchor':'middle','font-size':13,class:'label'});
 // OO: a simplified attention sublayer, with a residual connection.
 el('path',{d:'M349 108H361M354 108V76H842V97',fill:'none',stroke:'#a2bfb6','stroke-width':1.2},p);el('circle',{cx:354,cy:108,r:2.3,fill:'#8bb8a6'},p);
 const boxes=[{x:361,w:87,t:'Norm′'},{x:474,w:88,t:'QKV'},{x:588,w:87,t:'Attention'},{x:701,w:86,t:'Proj'}];
 boxes.forEach(({x,w,t})=>node(p,x,92,w,32,t,'teal',12));
 for(const [a,b] of [[449,466],[563,580],[676,693],[788,828]])line(p,`M${a} 108H${b}`,'teal');
 el('circle',{cx:842,cy:108,r:11,fill:'#fff',stroke:'#8dbbaa','stroke-width':1.2},p);txt(p,842,113,'+',{'text-anchor':'middle','font-size':17,class:'teal'});line(p,'M855 108H873','teal');
 txt(p,404,147,'γ / s, β / s',{'text-anchor':'middle',class:'math','font-size':14});txt(p,404,169,'scale folded',{'text-anchor':'middle','font-size':11,class:'teal'});
 // Dashed leaders indicate a magnified QKV linear, not another data path.
 el('path',{d:'M483 127L473 154M553 127L862 154',fill:'none',stroke:'#a9cdbf','stroke-width':1,'stroke-dasharray':'3 4'},p);
 rect(p,469,158,397,61,'#e6f5ed','#9fcab8',8);node(p,484,173,144,31,'Dequantize W','teal',13);line(p,'M637 189H653','teal');node(p,663,173,186,31,'MatMul','teal',13);txt(p,668,234,'one fused linear operator',{'text-anchor':'middle',class:'micro'});
 // KI: schematic four-nibble storage word, followed by local unpack/dequantize and compute.
 // Display the most significant nibble on the left; no backend-specific interleave is implied.
 txt(p,920,79,'Packed INT4',{'font-size':12,'font-weight':650,class:'teal'});txt(p,1236,79,'4 × 4 bits = 16 bits',{'text-anchor':'end','font-size':11,class:'micro'});
 const packed=el('g',{},p),nibbles=[7,6,5,4],word=nibbles.reduce((acc,c)=>(acc<<4)|state.codes[0][c],0);
 rect(packed,920,89,316,36,'#edf8f2','#6daa96',5);
 nibbles.forEach((c,i)=>{const q=state.codes[0][c],cell=el('g',{},packed),x=920+i*79;if(c===5)rect(cell,x+1,90,77,34,'#f6dfad','none',0);if(i)el('path',{d:`M${x} 90V124`,stroke:'#91beac','stroke-width':1},cell);txt(cell,x+39.5,112,q.toString(2).padStart(4,'0'),{'text-anchor':'middle',class:'code','font-size':14,'font-weight':600,style:`fill:${c===5?'#9b6f29':'#397765'}`});el('title',{},cell).textContent=`4-bit code: ${q} (0x${q.toString(16).toUpperCase()}); bits ${15-i*4}–${12-i*4}`;});
 el('title',{},packed).textContent=`One 16-bit storage word: 0x${word.toString(16).toUpperCase().padStart(4,'0')}. Four INT4 codes, not one 16-bit weight. Illustrative layout; backend permutations are omitted.`;
 line(p,'M1078 130V156H962V174','teal');txt(p,1093,148,'Unpack +',{'font-size':12,class:'teal'});txt(p,1093,165,'dequantize',{'font-size':12,class:'teal'});
 rect(p,920,180,316,48,'#e7f5ee','#aad1c1',8);
 for(let r=0;r<3;r++)for(let c=0;c<4;c++)rect(p,935+c*10,190+r*9,8,7,(r+c)%2?'#91c3ad':'#bfded0','none',1);
 txt(p,984,208,'FP16 tile',{'font-size':12,class:'teal'});line(p,'M1044 204H1101','teal');
 rect(p,1115,190,106,29,'#f2faf6','#8fbcaa',5);for(let i=0;i<5;i++)el('path',{d:`M${1126+i*20} 186v4M${1126+i*20} 219v4`,stroke:'#83b5a1','stroke-width':1.2},p);txt(p,1168,209,'MatMul',{'text-anchor':'middle','font-size':12,'font-weight':650,class:'teal'});

}

const perspectiveNames={rep:'Representation',opt:'Optimization',sys:'System'};
const perspectivePath=d=>d.group==='sys'?'System':`${perspectiveNames[d.group]} / ${d.name}`;
const drawers={target:drawTarget,scale:drawScale,granularity:drawGranularity,mapping:drawMapping,bits:drawBits,data:drawData,objective:drawObjective,procedure:drawVariables,system:drawSystem};
let active='target',opened=false,timer=null,hideTimer=null,suppressFocus=false;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
function animateDiagram() {
  if (motion.matches || !$('art').animate) return;
  const parts = [...$('art').children];
  const batch = Math.max(1, Math.ceil(parts.length / 12));
  parts.forEach((part, index) => part.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 340, delay: Math.floor(index / batch) * 39, easing: 'ease-out', fill: 'backwards',
  }));
  $('art').animate([{ transform: 'translateX(-12px)', opacity: .6 }, { transform: 'translateX(0)', opacity: 1 }], {
    duration: 440, easing: 'cubic-bezier(.2,.7,.25,1)',
  });
}
function draw(){const p=$('art');p.replaceChildren();drawers[active](p);$('alpha').value=state.alpha;$('alpha-out').value=state.alpha.toFixed(2);$('alpha-out').textContent=state.alpha.toFixed(2);$('status').innerHTML=`MSE <strong>${state.mse.toFixed(4)}</strong> · demo tensor`;}
function place() {
  if (!opened) return;
  const dimension = dims.find(({ id }) => id === active);
  const box = host.getBoundingClientRect();
  const panel = $(`group-${dimension.group}`).getBoundingClientRect();
  const popup = $('popover');
  const width = Math.min(box.width, Math.max(1120, panel.width));
  const left = Math.max(0, Math.min(box.width - width, panel.left - box.left + (panel.width - width) / 2));
  popup.style.width = `${width}px`;
  popup.style.left = `${left}px`;
  const rail = $('rail').getBoundingClientRect();
  const height = popup.offsetHeight;
  const above = rail.top >= height + 24 || rail.top > window.innerHeight - box.bottom;
  popup.classList.toggle('below', !above);
}
const searchDimensions = new Set(['scale', 'mapping', 'objective', 'procedure']);
let hoverSearchTimer;
function playHoveredSearch(id) {
  if (motion.matches || !searchDimensions.has(id)) return;
  hoverSearchTimer = setTimeout(() => {
    hoverSearchTimer = undefined;
    if (opened && active === id) startSearch(135);
  }, 550);
}
function show(id){clearTimeout(hideTimer);const animate=!opened||active!==id;if(active!==id)stop();active=id;opened=true;const d=dims.find(d=>d.id===id);$('popover').className=`popover open ${d.group}`;$('popover').setAttribute('aria-hidden','false');$('popover').inert=false;$('kicker').textContent=perspectivePath(d);$('title').textContent=d.title;$('diagram-title').textContent=`Our survey framework — AWQ / ${perspectivePath(d)}: ${d.title}`;root.querySelectorAll('.perspective').forEach(g=>g.classList.toggle('active',g.id===`group-${d.group}`));$('controls').hidden=!searchDimensions.has(id);root.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.id===id)));draw();place();if(animate)animateDiagram();}
function stop(){clearTimeout(hoverSearchTimer);hoverSearchTimer=undefined;if(timer)clearInterval(timer);timer=null;$('search').textContent='Play search';$('search').setAttribute('aria-pressed','false');}
function hide(){clearTimeout(hideTimer);opened=false;stop();$('popover').classList.remove('open');$('popover').setAttribute('aria-hidden','true');$('popover').inert=true;root.querySelectorAll('.perspective').forEach(g=>g.classList.remove('active'));root.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-expanded','false'));}
function scheduleHide(){clearTimeout(hideTimer);hideTimer=setTimeout(hide,160);}
function setAlpha(v){state=calculate(v);draw();}
dims.forEach((d,i)=>{const b=document.createElement('button');b.className=`tab ${d.group}`;b.dataset.id=d.id;b.type='button';b.id=`tab-${d.id}`;b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','popover');b.setAttribute('aria-label',d.name);b.innerHTML=`<svg viewBox="0 0 28 28" aria-hidden="true"><path d="${d.icon}"/></svg><span>${d.id==='system'?'DI · OO · KI':d.name}</span>`;b.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || (opened && active === d.id)) return;
  show(d.id);
  playHoveredSearch(d.id);
});let pointerInitiated=false;b.addEventListener('pointerdown',()=>{pointerInitiated=true});b.addEventListener('focus',()=>{if(!pointerInitiated&&!suppressFocus){show(d.id)}});b.addEventListener('click',e=>{if(e.pointerType==='touch'&&opened&&active===d.id)hide();else show(d.id);pointerInitiated=false});b.addEventListener('blur',()=>{pointerInitiated=false});b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%dims.length;else if(e.key==='ArrowLeft')n=(i+dims.length-1)%dims.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=dims.length-1;if(n!==undefined){e.preventDefault();const next=$(`tab-${dims[n].id}`);next.focus();next.scrollIntoView({block:'nearest',inline:'nearest'});}});$( `tabs-${d.group}`).appendChild(b);});
$('widget').addEventListener('pointerenter',()=>clearTimeout(hideTimer));$('widget').addEventListener('pointerleave',scheduleHide);$('popover').addEventListener('pointerenter',()=>clearTimeout(hideTimer));$('popover').addEventListener('pointerleave',e=>{if(!e.relatedTarget||!root.contains(e.relatedTarget))scheduleHide()});
root.addEventListener('focusout',e=>{if((!e.relatedTarget||!root.contains(e.relatedTarget))&&!$('widget').matches(':hover'))scheduleHide()});root.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();const tab=$(`tab-${active}`);hide();suppressFocus=true;tab.focus({preventScroll:true});suppressFocus=false;}});
$('close').addEventListener('click',()=>{hide();suppressFocus=true;$(`tab-${active}`).focus({preventScroll:true});suppressFocus=false;});
$('alpha').addEventListener('input',()=>{stop();setAlpha(Number($('alpha').value))});$('unscaled').addEventListener('click',()=>{stop();setAlpha(0)});
function startSearch(delay = 220) {
  stop();
  let index = 0;
  setAlpha(trials[0].alpha);
  $('search').textContent = 'Pause';
  $('search').setAttribute('aria-pressed', 'true');
  $('status').textContent = 'Candidate 1 / 20';
  timer = setInterval(() => {
    index++;
    if (index === trials.length) {
      stop();
      setAlpha(best.alpha);
      $('status').innerHTML = `Best α <strong>${best.alpha.toFixed(2)}</strong> · MSE <strong>${best.mse.toFixed(4)}</strong>`;
      return;
    }
    setAlpha(trials[index].alpha);
    $('status').textContent = `Candidate ${index + 1} / ${trials.length}`;
  }, delay);
}
$('search').addEventListener('click', () => {
  
  if (timer) stop();
  else startSearch();
});
const rail = $('rail');
for (const group of rail.querySelectorAll('.group-tabs')) {
  [...group.children].forEach((tab, index) => tab.style.setProperty('--tab-order', index));
}
let entryObserver;
if (!motion.matches) {
  if ('IntersectionObserver' in window) {
    entryObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      rail.classList.add('is-entering');
      entryObserver.disconnect();
    }, { threshold: .2 });
    entryObserver.observe(rail);
  } else {
    rail.classList.add('is-entering');
  }
}

const themeWatcher = new MutationObserver(() => {
  syncTheme();
  if (opened) draw();
});
themeWatcher.observe(themeRoot, { attributes: true, attributeFilter: ['data-theme'] });
const outside=e=>{if(!e.composedPath().includes(host))hide()};document.addEventListener('pointerdown',outside);window.addEventListener('resize',place);root.querySelector('.scroll').addEventListener('scroll',place,{passive:true});host._teardown=()=>{clearTimeout(hideTimer);stop();entryObserver?.disconnect();themeWatcher.disconnect();document.removeEventListener('pointerdown',outside);window.removeEventListener('resize',place);};state=calculate(best.alpha);

}
disconnectedCallback(){this._teardown?.();this._ready=false;}
}
customElements.define('awq-design-explorer',AWQDesignExplorer);
})();
