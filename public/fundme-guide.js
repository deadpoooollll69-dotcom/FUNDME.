/* FundMe guide: Fund Me the penguin (fixed answers), the door intro. Self-contained, no AI service. */
(function(){
 if(window.__fmGuide)return;window.__fmGuide=true;
 var st=document.createElement("style");st.textContent="'/* Fund Me: a real 3D penguin who walks around, talks in bubbles, and is the chat */\n.wrap{position:relative;z-index:1}\n#pw3d{position:fixed;left:0;top:0;z-index:0;pointer-events:none;display:none}\n#pw3d.on{display:block}\nbody.pw-hand,body.pw-hand *{cursor:pointer}\n.pw-kb{position:fixed;left:-9999px;top:auto;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:63;border:0;border-radius:999px;background:var(--inv);color:var(--on-color);font:600 14px var(--font-body);padding:10px 16px;cursor:pointer}\n.pw-kb:focus{left:16px}\n.pw-fb{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:55;width:64px;height:86px;border:0;background:transparent;padding:0;cursor:pointer}\n.pw-fb img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 5px rgba(11,34,57,.3))}\n.pw-fb[hidden],.pc-bub[hidden],.pc-chips[hidden]{display:none!important}\n.pw-say{position:fixed;z-index:62;left:0;top:0;max-width:210px;background:var(--surface);color:var(--ink);font:600 14px/1.35 var(--font-body);padding:8px 12px;border-radius:14px;box-shadow:var(--lift),0 0 0 1px var(--line);pointer-events:none;opacity:0;transform:translateY(4px) scale(.96);transition:opacity .22s,transform .22s}\n.pw-say.on{opacity:1;transform:none}\n.pw-say::after{content:\"\";position:absolute;left:var(--tx,50%);bottom:-5px;width:10px;height:10px;margin-left:-5px;background:var(--surface);transform:rotate(45deg);box-shadow:2px 2px 0 -1px var(--line)}\n/* chat panel */\n.pc-bub{position:fixed;z-index:61;left:16px;bottom:100px;width:min(384px,calc(100vw - 24px));height:var(--ph,480px);display:flex;flex-direction:column;background:var(--surface);color:var(--ink);border-radius:20px;overflow:hidden;\n  box-shadow:var(--lift),0 24px 60px -22px rgba(11,34,57,.55),0 0 0 1px var(--line)}\n.pc-head{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 12px;background:var(--inv-soft);border-bottom:1px solid var(--line);flex:none}\n.pc-av{width:38px;height:38px;border-radius:50%;object-fit:cover;object-position:50% 12%;background:var(--surface);box-shadow:0 0 0 2px var(--surface);flex:none}\n.pc-ttl{min-width:0;display:flex;flex-direction:column;line-height:1.2}\n.pc-ttl b{font:700 16px var(--font-display);color:var(--ink)}\n.pc-ttl span{font-size:12.5px;color:var(--ink-2)}\n.pc-clr{margin-left:auto;border:0;background:transparent;color:var(--inv-text);font:600 13.5px var(--font-body);padding:0 10px;min-height:40px;border-radius:10px;cursor:pointer}\n.pc-x{border:0;background:transparent;color:var(--ink-2);width:40px;height:40px;border-radius:10px;font-size:24px;line-height:1;cursor:pointer}\n.pc-clr:hover,.pc-x:hover{background:var(--surface-2)}\n.pc-log{position:relative;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px 14px 8px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;scrollbar-width:thin}\n.pc-m{max-width:86%;padding:9px 13px;border-radius:16px;font-size:15px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}\n.pc-m.bot{align-self:flex-start;background:var(--surface-2);color:var(--ink);border-bottom-left-radius:5px}\n.pc-m.me{align-self:flex-end;background:var(--inv);color:var(--on-color);border-bottom-right-radius:5px}\n.pc-jump{position:absolute;left:50%;transform:translateX(-50%);bottom:132px;z-index:2;border:0;border-radius:999px;background:var(--ink);color:var(--bg);font:600 13px var(--font-body);padding:8px 14px;box-shadow:var(--lift);cursor:pointer}\n.pc-chips{display:flex;gap:8px;padding:6px 12px 8px;overflow-x:auto;flex:none;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch}\n.pc-chips::-webkit-scrollbar{display:none}\n.pc-chip{flex:none;scroll-snap-align:start;border:0;cursor:pointer;background:var(--surface-2);color:var(--inv-text);box-shadow:inset 0 0 0 1px var(--line);font:600 13.5px var(--font-body);padding:8px 13px;border-radius:999px;min-height:38px;white-space:nowrap}\n.pc-form{display:flex;gap:8px;padding:8px 12px;border-top:1px solid var(--line);background:var(--surface);flex:none}\n.pc-in{flex:1;min-width:0;font:16px var(--font-body);color:var(--ink);background:var(--surface-2);border:1px solid var(--line);border-radius:14px;padding:10px 13px}\n.pc-send{border:0;cursor:pointer;background:var(--inv);color:var(--on-color);font:700 15px var(--font-body);padding:0 18px;border-radius:14px;min-height:44px}\n.pc-send:disabled{opacity:.55;cursor:default}\n.pc-note{margin:0;padding:0 14px 10px;font-size:11.5px;color:var(--ink-3);text-align:center;flex:none}\n.pc-clr:focus-visible,.pc-x:focus-visible,.pc-send:focus-visible,.pc-chip:focus-visible,.pc-in:focus-visible,.pc-jump:focus-visible,.pc-log:focus-visible{outline:3px solid var(--inv-text);outline-offset:2px}\n.pc-dots i{display:inline-block;width:7px;height:7px;margin-right:5px;border-radius:50%;background:var(--ink-3)}\n.pc-bub[hidden],.pc-jump[hidden]{display:none!important}\n@media (max-width:720px){.pc-bub{border-radius:18px}.pc-m{font-size:15.5px}}\n\n.pw-drag{position:fixed;left:0;top:0;z-index:31;touch-action:none;display:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}\n.pw-drag.on{display:block}\n.pw-hide{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:61;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);border-radius:999px;padding:6px 14px;font:500 13px var(--font-body);min-height:34px;cursor:pointer}\n.pw-hide:hover{color:var(--ink);border-color:var(--ink-3)}\n.pw-hide:focus-visible{outline:3px solid var(--inv-text);outline-offset:2px}\nbody.pw-chat .pw-hide{display:none!important}\n@media (pointer:coarse),(max-width:720px){.pw-hide{bottom:calc(88px + env(safe-area-inset-bottom,0px));min-height:36px;padding:6px 14px;font-size:13px}}\n@media (pointer:coarse){.pw-hide{top:calc(10px + env(safe-area-inset-top,0px))!important;bottom:auto!important;right:10px!important;min-height:32px!important;padding:5px 12px!important;font-size:12.5px!important;opacity:.92}}\n\n\n@media (max-width:720px){.pw-say{max-width:180px}}\n@media (prefers-reduced-motion:no-preference){\n  .pc-bub{animation:pcin .18s ease-out}@keyframes pcin{from{transform:translateY(8px);opacity:0}}\n  .pc-dots i{animation:pcdot .9s ease-in-out infinite}.pc-dots i:nth-child(2){animation-delay:.15s}.pc-dots i:nth-child(3){animation-delay:.3s}\n  @keyframes pcdot{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-5px);opacity:1}}\n}\n";document.head.appendChild(st);
 var box=document.createElement("div");box.innerHTML="<canvas id=\"pw3d\" width=\"270\" height=\"310\" aria-hidden=\"true\"></canvas>\n<img id=\"pw-src\" alt=\"\" hidden src=\"/fundme-cut.webp\">\n<button type=\"button\" class=\"pw-kb\" id=\"pw-kb\" aria-expanded=\"false\" aria-controls=\"pc-bub\">Talk to Fund Me, the penguin</button>\n<button type=\"button\" class=\"pw-fb\" id=\"pw-fb\" aria-label=\"Talk to Fund Me, the penguin\" hidden><img alt=\"\" src=\"/fundme-cut.webp\"></button>\n<div class=\"pw-say\" id=\"pw-say\" aria-hidden=\"true\"></div>\n<section class=\"pc-bub\" id=\"pc-bub\" role=\"dialog\" aria-label=\"Chat with Fund Me\" hidden>\n <header class=\"pc-head\"><img class=\"pc-av\" id=\"pc-av\" alt=\"\"><div class=\"pc-ttl\"><b>Fund Me</b><span>Your FundMe guide</span></div><button type=\"button\" class=\"pc-clr\" id=\"pc-clr\">Clear</button><button type=\"button\" class=\"pc-x\" id=\"pc-x\" aria-label=\"Close chat\">&times;</button></header>\n <div class=\"pc-log\" id=\"pc-log\" role=\"log\" aria-live=\"polite\" aria-label=\"Conversation\" tabindex=\"0\"></div>\n <button type=\"button\" class=\"pc-jump\" id=\"pc-jump\" hidden>&darr; Latest</button>\n <div class=\"pc-chips\" id=\"pc-chips\" aria-label=\"Quick questions\"></div>\n <form class=\"pc-form\" id=\"pc-form\"><input class=\"pc-in\" id=\"pc-in\" type=\"text\" maxlength=\"400\" placeholder=\"Ask Fund Me anything\" autocomplete=\"off\" aria-label=\"Your question\"><button class=\"pc-send\" id=\"pc-send\" type=\"submit\">Send</button></form>\n <p class=\"pc-note\">Fund Me can make mistakes. This is not investment advice.</p>\n</section>\n";while(box.firstChild)document.body.appendChild(box.firstChild);
 
/* ---------- Opening scene: Fund Me opens the door, two people shake hands, then the site appears ---------- */
(function(){
 var reduce=false;try{reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
 var seen=false;try{seen=sessionStorage.getItem('fm-intro')==='1';sessionStorage.setItem('fm-intro','1')}catch(e){}
 if(reduce||seen)return;
 var pimg=document.getElementById("pw-src"),PSRC=pimg?pimg.getAttribute("src"):"";
 window.__fmIntroActive=true;
 var st=document.createElement("style");
 st.textContent='#fm-intro{position:fixed;inset:0;z-index:10000;overflow:hidden;background:linear-gradient(180deg,#050B14 0%,#0C1B2E 55%,#1B3550 100%);color:#fff;transition:opacity .7s ease,transform .7s ease}'+
 '#fm-intro.out{opacity:0;pointer-events:none;transition:opacity .45s ease}#fm-intro.out>*{opacity:0!important;transition:opacity .2s ease}#fm-intro.out .cap,#fm-intro.out .skip,#fm-intro.out #fm-cap{opacity:0!important;transition:none!important}'+
 '#fm-intro .aur{position:absolute;left:-10%;right:-10%;top:-8%;height:55%;background:radial-gradient(60% 60% at 30% 40%,rgba(94,234,212,.2),transparent 70%),radial-gradient(50% 55% at 72% 30%,rgba(124,160,200,.2),transparent 70%);filter:blur(18px);animation:fmaur 9s ease-in-out infinite alternate}'+
 '@keyframes fmaur{from{transform:translateX(-4%) skewX(-4deg)}to{transform:translateX(5%) skewX(5deg)}}'+
 '#fm-intro .fl{position:absolute;top:-12px;border-radius:50%;background:#fff;opacity:.85;animation:fmfall linear infinite}'+
 '@keyframes fmfall{to{transform:translate3d(var(--dx,20px),calc(100dvh + 30px),0)}}'+
 '#fm-intro .stage{position:absolute;left:50%;bottom:0;transform:translateX(-50%);height:92vh;height:92dvh;aspect-ratio:4/3}'+
 '@media (orientation:portrait){#fm-intro .stage{height:auto;width:185vw;bottom:13vh;bottom:13dvh;transform:translateX(calc(-50% - 6vw))}#fm-intro .cap{top:calc(max(14px,env(safe-area-inset-top,0px)) + 58px)!important}}'+
 '#fm-intro .st{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;animation:fmtw 3.2s ease-in-out infinite}@keyframes fmtw{50%{opacity:.2}}'+
 '#fm-intro .aur2{position:absolute;left:-20%;right:-20%;top:4%;height:38%;background:radial-gradient(45% 55% at 62% 50%,rgba(120,150,255,.16),transparent 72%),radial-gradient(40% 50% at 25% 45%,rgba(80,230,200,.14),transparent 70%);filter:blur(22px);animation:fmaur 12s ease-in-out infinite alternate-reverse}'+
 '#fm-intro svg{display:block;width:100%;height:100%;overflow:visible}'+
 '#fm-intro .cap{position:absolute;left:0;right:0;top:max(18px,env(safe-area-inset-top,0px));text-align:center;font:600 clamp(22px,4vw,36px)/1.15 "Bricolage Grotesque","Segoe UI",system-ui,sans-serif;letter-spacing:.02em;opacity:0;transform:translateY(8px);transition:opacity .5s,transform .5s;padding:0 16px;text-shadow:0 2px 18px rgba(0,0,0,.35)}'+
 '#fm-intro .cap.on{opacity:1;transform:none}'+
 '#fm-intro .cap small{display:block;margin-top:6px;font:500 clamp(14px,2.2vw,18px)/1.3 "DM Sans","Segoe UI",system-ui,sans-serif;opacity:.85}'+
 '#fm-intro .skip{position:absolute;right:max(16px,env(safe-area-inset-right,0px));top:max(14px,env(safe-area-inset-top,0px));z-index:3;border:0;border-radius:999px;background:rgba(255,255,255,.08);color:rgba(255,255,255,.85);font:500 14px "DM Sans","Segoe UI",system-ui,sans-serif;padding:12px 20px;min-height:44px;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}'+
 '#fm-intro .skip:hover{background:rgba(255,255,255,.26)}#fm-intro .skip:focus-visible{outline:3px solid #fff;outline-offset:3px}';
 document.head.appendChild(st);

 var ov=document.createElement("div");ov.id="fm-intro";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Welcome to FundMe");
 var fl="";for(var i=0;i<14;i++){var sz=(2+Math.random()*3.4).toFixed(1);fl+='<i class="fl" style="left:'+(Math.random()*100).toFixed(1)+'%;width:'+sz+'px;height:'+sz+'px;animation-duration:'+(6+Math.random()*7).toFixed(1)+'s;animation-delay:-'+(Math.random()*10).toFixed(1)+'s;--dx:'+(Math.random()*60-30).toFixed(0)+'px"></i>'}

 function figure(id,o){
  return '<g id="'+id+'"><ellipse cx="0" cy="1" rx="24" ry="5" fill="rgba(0,0,0,.22)"/>'+
   '<path id="'+id+'a2" fill="none" stroke="'+o.sleeve+'" stroke-width="9.5" stroke-linecap="round"/><circle id="'+id+'h2" r="5.2" fill="'+o.skin+'"/>'+(o.case?'<g id="'+id+'bc"><rect x="-10" y="0" width="20" height="14" rx="3" fill="#3A2A1E"/><rect x="-4" y="-3" width="8" height="4" rx="2" fill="none" stroke="#5B3517" stroke-width="2"/><rect x="-2" y="5" width="4" height="3" rx="1" fill="#B08D57"/></g>':'')+
   '<line id="'+id+'l1" stroke="'+o.pants+'" stroke-width="10" stroke-linecap="round"/><line id="'+id+'l2" stroke="'+o.pants+'" stroke-width="10" stroke-linecap="round"/>'+
   '<ellipse id="'+id+'s1" rx="7.5" ry="4.2" fill="'+o.shoe+'"/><ellipse id="'+id+'s2" rx="7.5" ry="4.2" fill="'+o.shoe+'"/>'+
   '<rect x="-18" y="-82" width="36" height="54" rx="14" fill="'+o.body+'"/>'+o.torso+
   '<path id="'+id+'a1" fill="none" stroke="'+o.sleeve+'" stroke-width="9.5" stroke-linecap="round"/><circle id="'+id+'h1" r="5.6" fill="'+o.skin+'"/>'+
   '<g id="'+id+'hd"><circle cx="0" cy="-101" r="18" fill="'+o.skin+'"/>'+o.hair+
   '<g id="'+id+'ey"><circle cx="-6.5" cy="-102" r="2.1" fill="none"/><circle cx="6.5" cy="-102" r="2.1" fill="none"/></g>'+o.extra+
   '<path d="M-5.5 -94.5 Q0 -89 5.5 -94.5" fill="none" stroke="none" stroke-width="2" stroke-linecap="round"/>'+
   '</g></g>'}

 var F1=figure("F",{sleeve:"#1A1F2A",body:"#1E2430",skin:"#2B2522",pants:"#161A23",shoe:"#0C0F15",case:false,
  torso:'<path d="M-13 -80 Q0 -70 13 -80 L13 -73 Q0 -63 -13 -73Z" fill="#B08D57"/>',
  hair:'<path d="M-18 -104 Q-20 -124 0 -123 Q20 -124 18 -104 Q10 -112 0 -111 Q-10 -112 -18 -104Z" fill="#1E1611"/><path d="M-17 -112 Q-14 -126 2 -124 Q18 -124 17 -108Z" fill="#1E1611"/>',extra:''});
 var F2=figure("I",{sleeve:"#152238",body:"#1A2A44",skin:"#2B2522",pants:"#111B2D",shoe:"#0C0F15",case:true,
  torso:'<path d="M-8 -82 L0 -62 L8 -82Z" fill="#2A3A55"/><path d="M0 -76 L-3.2 -70 L0 -56 L3.2 -70Z" fill="#B08D57"/><path d="M-18 -78 L-9 -82 L0 -62 L-12 -50Z" fill="#1B4F7C" opacity=".6"/><path d="M18 -78 L9 -82 L0 -62 L12 -50Z" fill="#1B4F7C" opacity=".6"/>',
  hair:'<path d="M-18 -104 Q-19 -121 0 -120 Q19 -121 18 -104 Q8 -114 -4 -112 Q-12 -110 -18 -104Z" fill="#4A3426"/><path d="M-14 -112 Q-8 -118 0 -117" fill="none" stroke="#C9C2B8" stroke-width="3" stroke-linecap="round"/>',
  extra:'<g fill="none" stroke="#1B1B25" stroke-width="1.8"><circle cx="-6.5" cy="-102" r="5.4"/><circle cx="6.5" cy="-102" r="5.4"/><path d="M-1.1 -102 H1.1"/></g>'});

 var starPath="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2Z",sp="",k;
 for(k=0;k<6;k++)sp+='<g id="sp'+k+'" opacity="0"><path d="'+starPath+'" fill="'+(k%2?'#D9B877':'#F3E3BD')+'"/></g>';
 for(k=0;k<3;k++)sp+='<g id="co'+k+'" opacity="0"><circle r="9" fill="#B08D57" stroke="#8A6C3A" stroke-width="2"/><text y="4.6" text-anchor="middle" font-size="12" font-weight="700" fill="#2A1E0A" font-family="Segoe UI,Arial,sans-serif">&#8377;</text></g>';

 var svg='<svg viewBox="0 0 800 600" role="img" aria-label="Fund Me the penguin opens a door. Inside, a founder and an investor shake hands.">'+
  '<defs><clipPath id="dw"><rect x="300" y="230" width="200" height="290" rx="3"/></clipPath>'+
  '<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E6C4"/><stop offset=".7" stop-color="#E2B873"/><stop offset="1" stop-color="#B98A4A"/></linearGradient>'+
  '<linearGradient id="spill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D28F" stop-opacity=".7"/><stop offset="1" stop-color="#F3D28F" stop-opacity="0"/></linearGradient>'+
  '<linearGradient id="fac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2C44"/><stop offset="1" stop-color="#0F1B2C"/></linearGradient>'+
  '<linearGradient id="flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#142238"/><stop offset="1" stop-color="#060C15"/></linearGradient><radialGradient id="lant"><stop offset="0" stop-color="#FFD58A" stop-opacity=".85"/><stop offset="1" stop-color="#FFD58A" stop-opacity="0"/></radialGradient><radialGradient id="moon"><stop offset=".5" stop-color="#F6EBCB" stop-opacity=".5"/><stop offset="1" stop-color="#F6EBCB" stop-opacity="0"/></radialGradient></defs>'+
  '<polygon points="-700,520 -500,300 -300,380 -120,170 40,300 150,230 330,40 430,170 560,20 700,170 820,110 980,300 1140,200 1300,380 1500,520" fill="#0D1B2E"/>'+
  '<polygon points="-700,520 -420,380 -200,440 0,300 190,420 400,200 560,380 760,240 960,420 1160,300 1500,520" fill="#13294A" opacity=".95"/>'+
  '<path d="M330 40L300 110L345 90L330 150M560 20L535 80L575 70" fill="none" stroke="#9FB7D3" stroke-opacity=".35" stroke-width="2"/>'+
  '<circle cx="250" cy="64" r="46" fill="url(#moon)"/><circle cx="250" cy="64" r="17" fill="#F6EBCB"/><circle cx="256" cy="60" r="15" fill="#0B1626" opacity=".0"/>'+
  '<rect x="-2000" y="520" width="4800" height="400" fill="url(#flr)"/>'+
  '<rect x="150" y="100" width="500" height="424" fill="url(#fac)"/>'+
  '<rect x="150" y="100" width="500" height="424" fill="none" stroke="#B08D57" stroke-opacity=".55" stroke-width="1.5"/>'+
  '<rect x="164" y="114" width="472" height="396" fill="none" stroke="#B08D57" stroke-opacity=".25" stroke-width="1"/>'+
  '<g stroke="#B08D57" stroke-opacity=".28" stroke-width="1.5"><path d="M196 150V524M236 150V524M564 150V524M604 150V524"/></g>'+
  '<circle id="lg1" cx="232" cy="300" r="70" fill="url(#lant)"/><circle id="lg2" cx="568" cy="300" r="70" fill="url(#lant)"/>'+
  '<g fill="#F0DAA6" stroke="#B08D57" stroke-width="1.5"><rect x="226" y="286" width="12" height="24" rx="4"/><rect x="562" y="286" width="12" height="24" rx="4"/></g><path d="M232 262V286M568 262V286" stroke="#B08D57" stroke-width="2"/>'+
  '<rect x="276" y="206" width="248" height="318" fill="none" stroke="#B08D57" stroke-width="2"/>'+
  '<rect x="290" y="222" width="220" height="302" fill="#0A111B"/>'+
  '<g clip-path="url(#dw)"><rect x="300" y="230" width="200" height="290" fill="url(#wall)"/>'+
   '<g fill="#FFF6DD" opacity=".28"><path d="M320 230L360 520H336Z"/><path d="M430 230L470 520H446Z"/></g>'+
   '<rect x="300" y="476" width="200" height="44" fill="#5C4326"/><path d="M300 476H500" stroke="#B08D57" stroke-width="2"/><ellipse cx="400" cy="504" rx="84" ry="8" fill="#000" opacity=".25"/>'+
   '<rect id="glow" x="300" y="230" width="200" height="290" fill="#FFD58A" opacity="0"/>'+
   F1+F2+
  '</g>'+
  '<polygon id="spillp" points="300,522 500,522 600,600 200,600" fill="url(#spill)" opacity="0"/>'+
  '<path d="M290 222H510V524H290Z" fill="none" stroke="#B08D57" stroke-width="3" stroke-linejoin="round"/>'+
  '<g id="door"><polygon id="dpoly" fill="#1B2B42" stroke="#B08D57" stroke-width="2" stroke-linejoin="round"/><g id="dlines" stroke="#B08D57" stroke-opacity=".5" stroke-width="1.5"><line id="dl1"/><line id="dl2"/></g>'+
   '<circle id="dwin" r="0" fill="none"/><circle id="dknob" r="5" fill="#D9B877" stroke="#8A6C3A" stroke-width="1.5"/></g>'+
  '<text x="400" y="170" text-anchor="middle" font-size="30" font-weight="600" letter-spacing="3" fill="#E9D5A6" font-family="Bricolage Grotesque,Segoe UI,Arial,sans-serif">FundMe</text><path d="M356 186H444" stroke="#B08D57" stroke-width="1.5"/>'+
  '<g id="pg"><ellipse id="psh" cx="0" cy="2" rx="48" ry="9" fill="rgba(8,22,38,.3)"/><image id="pimg" href="'+PSRC+'" x="-65" y="-173" width="130" height="173" preserveAspectRatio="xMidYMax meet"/></g>'+
  '<g id="say" opacity="0"><rect id="sayr" x="0" y="0" rx="19" height="38" fill="#F4E9CE" stroke="#B08D57" stroke-width="1.5"/><path id="sayt" fill="#F4E9CE"/><text id="sayx" y="25" font-size="16" font-weight="600" fill="#1B2432" font-family="DM Sans,Segoe UI,Arial,sans-serif"></text></g>'+
  sp+'<circle id="ring" cx="400" cy="464" r="0" fill="none" stroke="#F6EBCB" stroke-width="2.5" opacity="0"/></svg>';

 var stl='';for(var q=0;q<70;q++){stl+='<i class="st" style="left:'+(Math.random()*100).toFixed(1)+'%;top:'+(Math.random()*62).toFixed(1)+'%;animation-delay:-'+(Math.random()*3).toFixed(1)+'s;opacity:'+(.35+Math.random()*.65).toFixed(2)+'"></i>'}
 ov.innerHTML='<div class="aur"></div><div class="aur2"></div>'+stl+fl+'<div class="stage">'+svg+'</div><div class="cap" id="fm-cap">Where founders meet investors<small>Back a founder. Or become one.</small></div><button type="button" class="skip" id="fm-skip">Skip intro</button>';
 document.body.appendChild(ov);
 var inertEls=[].slice.call(document.querySelectorAll(".wrap,.tabbar"));inertEls.forEach(function(e){try{e.inert=true}catch(_){}});
 var prevOv=document.body.style.overflow;document.body.style.overflow="hidden";

 function $(id){return ov.querySelector("#"+id)}
 var el={door:$("dpoly"),dl1:$("dl1"),dl2:$("dl2"),dwin:$("dwin"),dknob:$("dknob"),glow:$("glow"),spill:$("spillp"),pg:$("pg"),psh:$("psh"),say:$("say"),sayr:$("sayr"),sayt:$("sayt"),sayx:$("sayx"),cap:$("fm-cap")};
 function lerp(a,b,t){return a+(b-a)*t}function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
 function ss(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
 function eo(t){t=clamp(t,0,1);return 1-Math.pow(1-t,3)}
 function ff(id){var o={g:$(id),l1:$(id+"l1"),l2:$(id+"l2"),s1:$(id+"s1"),s2:$(id+"s2"),a1:$(id+"a1"),a2:$(id+"a2"),h1:$(id+"h1"),h2:$(id+"h2"),hd:$(id+"hd"),bc:$(id+"bc"),ey:$(id+"ey")};return o}
 var FO=ff("F"),IO=ff("I");

 /* one person: place him, walk or stand, and reach one hand toward a target */
 function drawFig(o,x,y,dir,walk,ph,reach,tx,ty,shakeY,nod){
  var s=.92,ex=0;o.g.setAttribute("transform","translate("+x.toFixed(1)+","+(y-(walk?Math.abs(Math.sin(ph))*2.2:0)).toFixed(1)+") scale("+(dir*s)+","+s+")");
  var sw=walk?Math.sin(ph):0,hipL=[-5,-30],hipR=[5,-30];
  function leg(l,sh,hx,ph2){var a=walk?Math.sin(ph2)*11:0,lift=walk?Math.max(0,Math.cos(ph2))*5:0,fx=hx+a,fy=-3-lift;l.setAttribute("x1",hx);l.setAttribute("y1",-30);l.setAttribute("x2",fx);l.setAttribute("y2",fy);sh.setAttribute("cx",fx+2);sh.setAttribute("cy",fy+1)}
  leg(o.l1,o.s1,-5,ph);leg(o.l2,o.s2,5,ph+Math.PI);
  /* far arm hangs (or carries the case) */
  var fh=[-21+(walk?Math.sin(ph+Math.PI)*6:0),-45],S2=[-16,-70];
  o.h2.setAttribute("cx",fh[0]);o.h2.setAttribute("cy",fh[1]);o.a2.setAttribute("d","M"+S2[0]+" "+S2[1]+" Q"+(S2[0]-9)+" "+(-56)+" "+fh[0]+" "+fh[1]);
  if(o.bc)o.bc.setAttribute("transform","translate("+fh[0]+","+(fh[1]+2)+")");
  /* near arm: rests, or reaches for the handshake */
  var S1=[16,-70],rest=[21+(walk?Math.sin(ph)*6:0),-46],hx=rest[0],hy=rest[1];
  if(reach>0){var lx=dir*(tx-x)/s,ly=(ty-y)/s+shakeY/s;hx=lerp(rest[0],lx,reach);hy=lerp(rest[1],ly,reach)}
  var dx=hx-S1[0],dy=hy-S1[1],L=Math.hypot(dx,dy),mx=(S1[0]+hx)/2,my=(S1[1]+hy)/2,nx=-dy/(L||1),ny=dx/(L||1);if(ny<0){nx=-nx;ny=-ny}
  var bend=reach>0?6+4*(1-reach):7;
  o.h1.setAttribute("cx",hx);o.h1.setAttribute("cy",hy);o.a1.setAttribute("d","M"+S1[0]+" "+S1[1]+" Q"+(mx+nx*bend*2).toFixed(1)+" "+(my+ny*bend*2).toFixed(1)+" "+hx.toFixed(1)+" "+hy.toFixed(1));
  o.hd.setAttribute("transform","translate(0,"+(nod?Math.sin(nod)*1.6:0)+") rotate("+(nod?Math.sin(nod)*4:0)+" 0 -90)");
  o.ey.setAttribute("transform","translate("+(reach>0?2.2:0)+",0)")}

 var PX=548,PY=556,say_t=-9,sayTxt="";
 function bubble(txt,px,py){var w=Math.max(80,txt.length*9.4+28);el.sayx.textContent=txt;el.sayx.setAttribute("x",w/2);el.sayx.setAttribute("text-anchor","middle");el.sayr.setAttribute("width",w);
  var bx=clamp(px-w/2,10,628-w),by=py-196;el.say.setAttribute("transform","translate("+bx+","+by+")");var tx=clamp(px-bx,18,w-18);el.sayt.setAttribute("d","M"+(tx-9)+" 37 L"+tx+" 50 L"+(tx+9)+" 37Z")}
 function sparkle(k,t0,t,cx,cy){var u=t-t0;var g=$("sp"+k);if(!g)return;if(u<0||u>1.5){g.setAttribute("opacity",0);return}
  var a=k*2.1+.5,r=18+u*52+k*3,sc=(.5+Math.sin(clamp(u/1.5,0,1)*Math.PI)*.9);g.setAttribute("opacity",Math.sin(clamp(u/1.5,0,1)*Math.PI).toFixed(2));
  g.setAttribute("transform","translate("+(cx+Math.cos(a)*r).toFixed(1)+","+(cy-14+Math.sin(a)*r*.8-u*26).toFixed(1)+") scale("+sc.toFixed(2)+") rotate("+(u*120)+")")}
 function coin(k,t0,t,cx,cy){var u=t-t0,g=$("co"+k);if(!g)return;if(u<0||u>1.7){g.setAttribute("opacity",0);return}
  g.setAttribute("opacity",Math.sin(clamp(u/1.7,0,1)*Math.PI).toFixed(2));g.setAttribute("transform","translate("+(cx+(k-1)*34).toFixed(1)+","+(cy-24-u*70).toFixed(1)+") scale("+(.7+.3*Math.sin(u*6))+",1)")}

 var done=false,t0=0,raf=0,DUR=7.3;
 function frame(now){
  if(done)return;if(!t0)t0=now;var t=(now-t0)/1000*1.46;
  /* door: swings open toward the viewer when Fund Me pulls it */
  var th=100*eo((t-2.25)/1.25)*Math.PI/180,sn=Math.sin(th),cs=Math.cos(th);
  var fxx=300+200*cs*(1+.1*sn),hh=290*(1+.2*sn),top=375-hh/2,bot=375+hh/2;
  el.door.setAttribute("points","300,230 "+fxx.toFixed(1)+","+top.toFixed(1)+" "+fxx.toFixed(1)+","+bot.toFixed(1)+" 300,520");
  var sh=Math.round(177-90*sn);el.door.setAttribute("fill","rgb("+(62-Math.round(28*sn))+","+(70-Math.round(30*sn))+","+(84-Math.round(34*sn))+")");
  function at(f,y){return[300+(fxx-300)*f,lerp(230,top,f)+(lerp(520,bot,f)-lerp(230,top,f))*y]}
  var p1=at(.34,0),p1b=at(.34,1),p2=at(.68,0),p2b=at(.68,1);
  el.dl1.setAttribute("x1",p1[0]);el.dl1.setAttribute("y1",p1[1]);el.dl1.setAttribute("x2",p1b[0]);el.dl1.setAttribute("y2",p1b[1]);
  el.dl2.setAttribute("x1",p2[0]);el.dl2.setAttribute("y1",p2[1]);el.dl2.setAttribute("x2",p2b[0]);el.dl2.setAttribute("y2",p2b[1]);
  var w=at(.5,.3),kb=at(.86,.52);el.dwin.setAttribute("cx",w[0]);el.dwin.setAttribute("cy",w[1]);el.dwin.setAttribute("rx",14*Math.max(.12,Math.abs(cs)));el.dwin.setAttribute("r",14);
  el.dwin.setAttribute("transform","translate("+w[0]+" "+w[1]+") scale("+Math.max(.12,Math.abs(cs)).toFixed(2)+",1) translate("+(-w[0])+" "+(-w[1])+")");
  el.dknob.setAttribute("cx",kb[0]);el.dknob.setAttribute("cy",kb[1]);el.dknob.setAttribute("r",6*Math.max(.4,Math.abs(cs)));
  var glow=ss(2.3,3.6,t);el.glow.setAttribute("opacity",(.0+.18*Math.sin(t*3)*glow).toFixed(3));el.spill.setAttribute("opacity",(glow*.9).toFixed(2));

  /* Fund Me: walks in, pulls the door, then welcomes everyone */
  var walkp=ss(.15,2.0,t),px=lerp(-80,PX,walkp),walking=t>.15&&t<2.0,bob=walking?Math.abs(Math.sin(t*9.5))*5:0,rot=walking?Math.sin(t*9.5)*2.6:0;
  var pull=ss(2.0,2.45,t)-ss(3.3,3.75,t);px+=16*pull;rot+=10*pull;
  var hop=Math.max(0,Math.sin(clamp((t-3.5)/.5,0,1)*Math.PI))*18+(t>3.9&&t<7?Math.abs(Math.sin((t-3.9)*3.2))*5:0);
  if(t>5.0&&t<6.7)rot+=Math.sin((t-5.0)*7)*4;
  el.pg.setAttribute("transform","translate("+px.toFixed(1)+","+PY+")");
  $("pimg").setAttribute("transform","translate(0,"+(-bob-hop).toFixed(1)+") rotate("+rot.toFixed(2)+" 0 0)");
  el.psh.setAttribute("rx",(48*(1-.2*clamp((bob+hop)/18,0,1))).toFixed(1));
  var tip=null;if(t>3.65&&t<5.2)tip="Welcome to FundMe.";else if(t>5.3&&t<6.9)tip="A good match.";
  if(tip){if(tip!==sayTxt){sayTxt=tip}bubble(sayTxt,px,PY-hop);el.say.setAttribute("opacity",Math.min(1,ss(3.65,3.8,t),tip==="A good match."?ss(5.3,5.45,t):1))}else el.say.setAttribute("opacity",0);

  /* the two people: walk in, reach, shake hands */
  var fxp=lerp(286,358,eo((t-3.25)/1.15)),ixp=lerp(514,442,eo((t-3.25)/1.15)),walkF=t>3.25&&t<4.4,phs=(t-3.25)*11,FY=505;
  var reach=ss(4.4,4.9,t)-ss(6.35,6.8,t),shk=0;
  if(t>4.9&&t<6.5)shk=Math.sin((t-4.9)*17)*4.2*ss(6.5,6.2,t)*ss(4.9,5.1,t);
  var Mx=400,My=464,nodp=t>4.2&&t<6.6?(t-4.2)*5.5:0;
  drawFig(FO,fxp,FY,1,walkF,phs,reach,Mx,My,shk,nodp);drawFig(IO,ixp,FY,-1,walkF,phs+1.2,reach,Mx,My,shk,nodp+1);
  var gl=ss(4.8,5.0,t)*(1-ss(6.6,6.9,t));
  for(var k=0;k<6;k++)sparkle(k,4.95+k*.11,t,Mx,My);for(k=0;k<3;k++)coin(k,5.1+k*.16,t,Mx,My);
  var sv=ov.querySelector("svg");if(sv){sv.style.transformOrigin="50% 72%";sv.style.transform="scale("+(1+.075*clamp(t/7.3,0,1)).toFixed(4)+")"}
  var l1=$("lg1"),l2=$("lg2");if(l1){l1.setAttribute("opacity",(.8+.18*Math.sin(t*5.1)+.05*Math.sin(t*13)).toFixed(2));l2.setAttribute("opacity",(.8+.18*Math.sin(t*4.3+1)+.05*Math.sin(t*11)).toFixed(2))}
  var rg=$("ring"),ru=t-4.95;if(rg){if(ru>0&&ru<1.3){rg.setAttribute("r",(8+ru*90).toFixed(1));rg.setAttribute("opacity",((1-ru/1.3)*.85).toFixed(2))}else rg.setAttribute("opacity",0)}
  el.cap.classList.toggle("on",t>4.7);
  if(t>DUR-.7&&!ov.classList.contains("out"))ov.classList.add("out");
  if(t>DUR){finish();return}
  raf=requestAnimationFrame(frame)}

 function finish(){if(done)return;done=true;cancelAnimationFrame(raf);ov.classList.add("out");
  setTimeout(function(){try{ov.remove()}catch(e){}document.body.style.overflow=prevOv;inertEls.forEach(function(e){try{e.inert=false}catch(_){}});
   window.__fmIntroActive=false;try{document.dispatchEvent(new Event("fundme-intro-done"))}catch(e){}},720)}
 $("fm-skip").addEventListener("click",finish);
 document.addEventListener("keydown",function onk(e){if(done){document.removeEventListener("keydown",onk);return}if(e.key==="Escape"||e.key==="Enter"){finish()}});
 setTimeout(function(){try{$("fm-skip").focus({preventScroll:true})}catch(e){}},50);
 raf=requestAnimationFrame(frame);
})();

 function boot(){
 
/* ---------- Fund Me: a real 3D penguin ---------- */
(function(){
 var cvs=document.getElementById("pw3d"),srcImg=document.getElementById("pw-src"),kb=document.getElementById("pw-kb"),fb=document.getElementById("pw-fb"),
  sayEl=document.getElementById("pw-say"),bub=document.getElementById("pc-bub"),log=document.getElementById("pc-log"),jump=document.getElementById("pc-jump"),clr=document.getElementById("pc-clr"),
  form=document.getElementById("pc-form"),inp=document.getElementById("pc-in"),send=document.getElementById("pc-send"),chips=document.getElementById("pc-chips");
 var S={startups:[],boosts:[]};function byId(){return null}function inr(n){return "₹"+Number(n||0).toLocaleString("en-IN")}function stats(){return {}}
 var hist=[],busy=false,sample=null,ctl=null,greeted=false,chat=false,gen=0,sayT=0,sayRaf=0,ready=false;
 var coarse=false;try{coarse=window.matchMedia("(pointer:coarse)").matches}catch(e){}
 var savedPos=null,off=false;try{off=localStorage.getItem("fm-off")==="1"}catch(e){}
 var still=false;try{still=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
 var THREE=window.THREE;
 var SW=92,SH=122,CW=300,CH=340,FY=.82;
 var FW=innerWidth,FH=innerHeight,renderer,scene,cam,group,mesh,shadow,geo,nv,posArr,nrmAttr,P={},C={},Tg={};
 var camZ=1500,behind=false,X=0,Y=0,vel=0,hd=1,mv=null,sc=1,time=0,ph=0,M={name:"idle",t:0},probe,lastT=0,ptr={x:-1,y:-1,t:0};
 function rnd(a,b){return a+Math.random()*(b-a)}
 function one(a){return a[Math.floor(Math.random()*a.length)]}
 function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
 function ss(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
 var RAD=Math.PI/180;

 /* ---------- ground and size ---------- */
 function safeB(){try{return probe.offsetHeight||0}catch(e){return 0}}
 function gy(){return FH-(FW<=720?80:12)-safeB()}
 function baseSc(){return FW<=720?.4:.66}
 function bandSc(y){return baseSc()*(1-.22*clamp((gy()-y)/60,0,1))}
 function minX(){return 8+SW*sc*.5}function maxX(){return Math.max(minX(),FW-8-SW*sc*.5)}
 function box(){var w=SW*sc,h=SH*sc*(C.sqy||1)+(C.hop||0);return{cx:X,left:X-w*.5,right:X+w*.5,top:Y-h,bottom:Y,w:w,h:h}}

 /* ---------- speech bubbles ---------- */
 function trackSay(){cancelAnimationFrame(sayRaf);(function f(){if(!sayEl.classList.contains("on"))return;
   var r=box(),w=sayEl.offsetWidth,h=sayEl.offsetHeight,l=clamp(r.cx-w/2,8,FW-w-8),t=Math.max(8,Y-SH*sc-h-10);
   sayEl.style.left=l+"px";sayEl.style.top=t+"px";sayEl.style.setProperty("--tx",clamp(r.cx-l,14,w-14)+"px");sayRaf=requestAnimationFrame(f)})()}
 function hideSay(){clearTimeout(sayT);sayEl.classList.remove("on")}
 function speak(text,ms){if(chat)return;clearTimeout(sayT);sayEl.textContent=text;sayEl.classList.add("on");trackSay();sayT=setTimeout(hideSay,ms||Math.max(2300,text.length*85))}
 function chatter(lines,p){if(Math.random()<(p==null?.85:p))speak(one(lines))}

 var L={
  walk:["Off to review the newest pitches!","Checking who's on the Top 50 today...","Taking a pledge note to a founder!","On my way to a very important meeting.","Busy day: three new startups to read!","Let me see who needs backers today."],
  run:["Late for the investor meeting!","A founder is waiting for me!","Gotta go fast, new listings just came in!"],
  moon:["Watch my moves! Smooth like a good pitch.","Walking backwards, just like I review old pitch decks."],
  look:["Hmm, is that a new startup over there?","I spy a founder with a great idea!","Scanning the page for startups that need backers..."],
  wave:["Hi! Looking to list a startup or back one?","Welcome to FundMe! Need a hand?","Hello, friend! Founders on the left, investors on the right."],
  yawn:["*yaaawn* So many pitches to read today...","Long day of matching startups with backers.","Five more minutes, then back to work!"],
  sit:["Break time. Even penguins need a coffee... I mean fish.","Reading a pitch while I rest my feet.","Phew, I walked a lot of startups to investors today."],
  hop:["Yay, another pledge came in!","A new startup just listed! Wheee!","Boing! That's my happy work dance."],
  dance:["Dance time! Somebody just hit their goal!","Cha cha cha! Another founder got backed!","Feel the beat of a growing startup!"],
  slide:["Scooting to my next meeting! Wheee!","Weeee, delivering pitches at top speed!"],
  spin:["Look, I'm twirling like a startup that just got funded!","Wheeee! Another deal in motion!"],
  bow:["Thank you, founders and investors!","At your service. Happy to help you get started."],
  think:["Hmm... how can I help this founder stand out?","Thinking... which startup should I recommend?","What makes a great pitch? Clear, short, and honest."],
  peek:["Peekaboo! Just checking on the boxes.","Shh, I'm reviewing pitches in secret.","Boo! Did you finish your listing?"],
  hide:["Psst, I'm doing some very serious work back here.","Hiding from my inbox..."]
 };
 var TIPS=[
  "Founders: a clear one-line pitch gets more attention than a long one.",
  "Tip for founders: add your city and stage so investors can find you.",
  "Investors: read the pitch first, then check the minimum pledge.",
  "A pledge only shows interest. No money moves through FundMe.",
  "Boosts start at just ₹100. To pass someone on the Top 50 you must be at least ₹100 above their total.",
  "The Top 50 resets every day at midnight, India time.",
  "Ranking tip: if you're within ₹100 of the startup above you, you won't pass them. Aim for ₹100 more.",
  "Update your listing often. Fresh startups get noticed.",
  "Before you back a startup, talk to the founder. Always.",
  "Founders: say what you will do with the money you raise.",
  "Good pitch checklist: who is the customer, what is the problem, why now?",
  "Investing in startups is risky. Never put in money you can't afford to lose.",
  "Listing takes about three minutes. Choose Startup Owner on the home page.",
  "No KYC to browse or pledge on FundMe. Easy, right?",
  "Founders: reply to interested backers quickly. Speed builds trust.",
  "Paid placement on the Top 50 is clearly labelled, so everyone knows what they're seeing."
 ];
 function dynLines(){var out=[];try{
   var tot={};S.boosts.forEach(function(b){tot[b.sid]=(tot[b.sid]||0)+b.amount});
   var best=null,bv=0;Object.keys(tot).forEach(function(k){if(tot[k]>bv){bv=tot[k];best=byId(k)}});
   if(best)out.push("Today's #1 on the Top 50 is "+best.name+". Go say hello!");
   if(S.startups.length){var st=one(S.startups);out.push("Have you seen "+st.name+" in "+st.city+"? "+st.tagline+".");out.push(st.name+" is looking for "+inr(st.goal)+". Take a look!")}
  }catch(e){}return out}
 function workLine(){var pool=TIPS.concat(dynLines(),dynLines());return one(pool)}

 /* ---------- build the 3D model from his picture ---------- */
 var IW=0,IH=0,hf=null,AL=null;
 function buildHeight(){
  var c=document.createElement("canvas");IW=srcImg.naturalWidth;IH=srcImg.naturalHeight;c.width=IW;c.height=IH;
  var x=c.getContext("2d");x.drawImage(srcImg,0,0);var d=x.getImageData(0,0,IW,IH).data,n=IW*IH,f=new Float32Array(n),i,j;AL=new Uint8Array(n);for(i=0;i<n;i++)AL[i]=d[i*4+3];
  for(i=0;i<n;i++)f[i]=d[i*4+3]>110?1e4:0;
  for(j=0;j<IH;j++)for(i=0;i<IW;i++){var k=j*IW+i;if(!f[k])continue;var v=f[k];if(i>0)v=Math.min(v,f[k-1]+1);if(j>0)v=Math.min(v,f[k-IW]+1);if(i>0&&j>0)v=Math.min(v,f[k-IW-1]+1.4);if(i<IW-1&&j>0)v=Math.min(v,f[k-IW+1]+1.4);f[k]=v}
  for(j=IH-1;j>=0;j--)for(i=IW-1;i>=0;i--){var k2=j*IW+i;if(!f[k2])continue;var w=f[k2];if(i<IW-1)w=Math.min(w,f[k2+1]+1);if(j<IH-1)w=Math.min(w,f[k2+IW]+1);if(i<IW-1&&j<IH-1)w=Math.min(w,f[k2+IW+1]+1.4);if(i>0&&j<IH-1)w=Math.min(w,f[k2+IW-1]+1.4);f[k2]=w}
  var mx=0;for(i=0;i<n;i++)if(f[i]>mx)mx=f[i];
  var g=new Float32Array(n),t=new Float32Array(n),pass,r=4;
  for(i=0;i<n;i++)g[i]=f[i];
  for(pass=0;pass<2;pass++){
   for(j=0;j<IH;j++)for(i=0;i<IW;i++){var s=0,cnt=0;for(var q=-r;q<=r;q++){var ii=i+q;if(ii>=0&&ii<IW){s+=g[j*IW+ii];cnt++}}t[j*IW+i]=s/cnt}
   for(j=0;j<IH;j++)for(i=0;i<IW;i++){var s2=0,c2=0;for(var q2=-r;q2<=r;q2++){var jj=j+q2;if(jj>=0&&jj<IH){s2+=t[jj*IW+i];c2++}}g[j*IW+i]=s2/c2}
  }
  for(i=0;i<n;i++)g[i]=Math.pow(Math.min(1,g[i]/(mx*.8)),.72);
  hf=g}
 function alphaNear(u,v,r){var x=Math.round(u*(IW-1)),y=Math.round(v*(IH-1));for(var dj=-r;dj<=r;dj++)for(var di=-r;di<=r;di++){var xx=x+di,yy=y+dj;if(xx>=0&&yy>=0&&xx<IW&&yy<IH&&AL[yy*IW+xx]>128)return true}return false}
 function hAt(u,v){var x=clamp(u*(IW-1),0,IW-1),y=clamp(v*(IH-1),0,IH-1),x0=Math.floor(x),y0=Math.floor(y),x1=Math.min(IW-1,x0+1),y1=Math.min(IH-1,y0+1),fx=x-x0,fy=y-y0;
  return(hf[y0*IW+x0]*(1-fx)+hf[y0*IW+x1]*fx)*(1-fy)+(hf[y1*IW+x0]*(1-fx)+hf[y1*IW+x1]*fx)*fy}

 /* rig regions, measured on the 380 x 505 cut-out of the picture */
 var INS,NX=64,NY=86,RX,RY,RZ,WARM,WBAG,WFL,WFR,WHEAD,WHAT,OFF,PIV={};
 function build(){
  buildHeight();
  var T=.3*SW;nv=(NX+1)*(NY+1);
  RX=new Float32Array(nv);RY=new Float32Array(nv);RZ=new Float32Array(nv);WARM=new Float32Array(nv);WBAG=new Float32Array(nv);WFL=new Float32Array(nv);WFR=new Float32Array(nv);WHEAD=new Float32Array(nv);WHAT=new Float32Array(nv);OFF=new Float32Array(nv);
  INS=new Uint8Array(nv);posArr=new Float32Array(nv*2*3);var uvs=new Float32Array(nv*2*2),cols=new Float32Array(nv*2*3),idx=[];
  var ax=.55,ay=-.83;
  for(var j=0;j<=NY;j++)for(var i=0;i<=NX;i++){var k=j*(NX+1)+i,u=i/NX,v=j/NY,X0=u*380,Y0=v*505;
   RX[k]=(u-.5)*SW;RY[k]=(1-v)*SH;RZ[k]=hAt(u,v)*T;
   var px=X0-300,py=Y0-300,t=px*ax+py*ay,sp=Math.abs(px*ay-py*ax);
   WARM[k]=ss(8,70,t)*(1-ss(20,32,sp));
   WBAG[k]=ss(372,402,Y0)*(1-ss(150,200,X0));
   var feet=ss(432,450,Y0);
   WFL[k]=feet*ss(140,160,X0)*(1-ss(215,232,X0));
   WFR[k]=feet*ss(215,232,X0)*(1-ss(300,315,X0));
   WHEAD[k]=(1-ss(250,300,Y0))*(1-WARM[k]);
   WHAT[k]=1-ss(110,165,Y0);
   OFF[k]=(9*(1-ss(0,34,Math.hypot(X0-213,Y0-215)))+7*(1-ss(0,42,Math.hypot(X0-241,Y0-352)))+14*WBAG[k]+7*WARM[k]+5*WHAT[k])*clamp(hAt(u,v)*5,0,1);
   INS[k]=alphaNear(u,v,3)?1:0;
   uvs[k*2]=u;uvs[k*2+1]=1-v;uvs[(k+nv)*2]=u;uvs[(k+nv)*2+1]=1-v;
   cols[k*3]=cols[k*3+1]=cols[k*3+2]=1;cols[(k+nv)*3]=cols[(k+nv)*3+1]=cols[(k+nv)*3+2]=.78}
  for(var jj=0;jj<NY;jj++)for(var ii=0;ii<NX;ii++){var a=jj*(NX+1)+ii,b=a+1,c=a+NX+1,d=c+1;if(!(INS[a]&&INS[b]&&INS[c]&&INS[d]))continue;
   idx.push(a,c,b,b,c,d);idx.push(a+nv,b+nv,c+nv,b+nv,d+nv,c+nv)}
  PIV.arm=[(305/380-.5)*SW,(1-305/505)*SH];PIV.bag=[(85/380-.5)*SW,(1-372/505)*SH];PIV.neck=[(190/380-.5)*SW,(1-290/505)*SH];
  geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.BufferAttribute(posArr,3));
  geo.setAttribute("uv",new THREE.BufferAttribute(uvs,2));
  geo.setAttribute("color",new THREE.BufferAttribute(cols,3));
  geo.setIndex(idx);
  var tex=new THREE.Texture(srcImg);tex.encoding=THREE.sRGBEncoding;tex.needsUpdate=true;tex.anisotropy=4;
  var mat=new THREE.MeshLambertMaterial({map:tex,transparent:true,alphaTest:.5,vertexColors:true});
  mesh=new THREE.Mesh(geo,mat);group=new THREE.Group();group.rotation.order="YXZ";group.add(mesh);
  scene=new THREE.Scene();scene.add(group);
  scene.add(new THREE.AmbientLight(0xffffff,.9));var dl=new THREE.DirectionalLight(0xffffff,.2);dl.position.set(-.4,.8,1);scene.add(dl);var rl=new THREE.DirectionalLight(0xa8dcff,.2);rl.position.set(.9,.3,-.8);scene.add(rl);
  shadow=new THREE.Mesh(new THREE.CircleGeometry(1,36),new THREE.MeshBasicMaterial({color:0x081626,transparent:true,opacity:.3,depthWrite:false}));scene.add(shadow);
  renderer=new THREE.WebGLRenderer({canvas:cvs,alpha:true,antialias:true});
  renderer.outputEncoding=THREE.sRGBEncoding;renderer.setClearColor(0x000000,0);renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(CW,CH,false);
  cvs.style.width=CW+"px";cvs.style.height=CH+"px";
  cam=new THREE.PerspectiveCamera(30,1,10,6000);
  ["yaw","pitch","roll","sqx","sqy","hop","arm","bag","fl","fr","head","hat","hy","nod"].forEach(function(k){C[k]=Tg[k]=(k==="sqx"||k==="sqy")?1:0});
  resize();deform();}

 function rot(x,y,cx,cy,a){var s=Math.sin(a),c=Math.cos(a),dx=x-cx,dy=y-cy;return[cx+dx*c-dy*s,cy+dx*s+dy*c]}
 function deform(){
  var armA=C.arm*RAD,bagA=C.bag*RAD,headA=C.head*RAD,hyA=C.hy*RAD,nodA=C.nod*RAD,i,x,y,r,nx=PIV.neck[0],ny=PIV.neck[1];
  for(i=0;i<nv;i++){x=RX[i];y=RY[i];var w=WHEAD[i];
   if(w>.001){r=rot(x,y,nx,ny,headA*w);x=r[0];y=r[1]}
   if(WHAT[i]>.001)y+=C.hat*WHAT[i];
   if(WARM[i]>.001){r=rot(x,y,PIV.arm[0],PIV.arm[1],armA*WARM[i]);x=r[0];y=r[1]}
   if(WBAG[i]>.001){r=rot(x,y,PIV.bag[0],PIV.bag[1],bagA*WBAG[i]);x=r[0];y=r[1]}
   if(WFL[i]>.001)y+=C.fl*WFL[i];
   if(WFR[i]>.001)y+=C.fr*WFR[i];
   x*=C.sqx;y*=C.sqy;
   for(var sd=0;sd<2;sd++){
    var z=sd?(-RZ[i]*.2+OFF[i]*.35):(RZ[i]+OFF[i]),px=x,py=y,pz=z;
    if(w>.001){
     var a1=hyA*w,dx=px-nx*C.sqx,c1=Math.cos(a1),s1=Math.sin(a1);px=nx*C.sqx+dx*c1+pz*s1;pz=-dx*s1+pz*c1;
     var a2=nodA*w,dy=py-ny*C.sqy,c2=Math.cos(a2),s2=Math.sin(a2);py=ny*C.sqy+dy*c2-pz*s2;pz=dy*s2+pz*c2}
    var o=(i+(sd?nv:0))*3;posArr[o]=px;posArr[o+1]=py;posArr[o+2]=pz}}
  geo.attributes.position.needsUpdate=true;geo.computeVertexNormals()}

 function resize(){FW=innerWidth;FH=innerHeight;if(!cam)return;cam.aspect=FW/FH;camZ=(FH/2)/Math.tan(15*RAD);cam.position.set(0,0,camZ);cam.lookAt(0,0,0);
  if(X>maxX())X=maxX();if(!chat&&Y>gy())Y=gy()}
 function render(){
  var s=sc,offX=Math.round(X-CW/2),offY=Math.round(Y-CH*FY);
  cam.setViewOffset(FW,FH,offX,offY,CW,CH);cam.updateProjectionMatrix();
  group.position.set(X-FW/2,FH/2-Y+C.hop,0);group.scale.set(s,s,s);
  var yf=-Math.atan2(X-FW/2,camZ),pf=Math.atan2(FH/2-(Y-SH*s*.5),camZ);group.rotation.set(C.pitch*RAD+pf,C.yaw*RAD+yf,-C.roll*RAD);
  var lift=C.hop/(24*s);shadow.position.set(X-FW/2,FH/2-Y+1,-2);shadow.scale.set(SW*.36*s*(1-.25*clamp(lift,0,1)),SW*.36*s*.28*(1-.25*clamp(lift,0,1)),1);shadow.material.opacity=.3*(1-.5*clamp(lift,0,1));
  cvs.style.transform="translate("+offX+"px,"+offY+"px)";renderer.render(scene,cam)}

 /* ---------- poses (what each action does to the model) ---------- */
 function setMode(n){M.name=n;M.t=0}
 var SMOOTH={yaw:7,pitch:7,roll:9,sqx:10,sqy:10,hop:16,arm:12,bag:9,fl:18,fr:18,head:9,hat:12,hy:8,nod:9};
 function pose(dt){
  M.t+=dt;time+=dt;var t=M.t,n=M.name,T=Tg,amp=clamp(vel/30,0,1),f=vel/(22*sc);
  T.yaw=0;T.pitch=0;T.roll=0;T.sqx=1;T.sqy=1+.012*Math.sin(time*2.2);T.hop=0;T.arm=Math.sin(time*1.4)*5;T.bag=Math.sin(time*1.1)*3;T.fl=0;T.fr=0;T.head=Math.sin(time*.9)*1.5;T.hat=0;T.hy=Math.sin(time*.5)*5;T.nod=Math.sin(time*.7)*2;
  if(n==="idle"&&ptr.t>time-2.5&&!still){var r=box();var pn=clamp((ptr.x-r.cx)/Math.max(300,FW*.5),-1,1);T.yaw=pn*12;T.hy=pn*22;T.nod=clamp((ptr.y-r.top)/Math.max(300,FH*.5),-1,1)*8}
  if(n==="walk"||n==="run"||n==="moon"||n==="climb"){
   ph+=dt*f*Math.PI;var s=Math.sin(ph),run=n==="run",dirv=n==="moon"?-hd:hd;
   /* face stays exactly as in the picture while he walks: no head turn, nod, tilt, squash or hat bounce */
   T.fl=Math.max(0,s)*(run?8:5.5)*amp;T.fr=Math.max(0,-s)*(run?8:5.5)*amp;
   T.hop=Math.abs(s)*(run?6:2.8)*amp;T.roll=s*1.6*amp+(run?dirv*3*amp:0);
   T.bag=-s*(run?10:6)*amp;
   T.yaw=0;T.pitch=0;T.hy=0;T.nod=0;T.head=0;T.hat=0;T.arm=0;T.sqx=1;T.sqy=1}
  else if(n==="look"){T.yaw=Math.sin(t*1.1)*8;T.hy=Math.sin(t*1.1)*30;T.nod=3*Math.sin(t*2.2);T.head=Math.sin(t*1.1+1)*7}
  else if(n==="wave"){T.yaw=6;T.hy=10;T.nod=4*Math.sin(t*4);T.arm=26*Math.sin(t*8);T.head=3*Math.sin(t*4)}
  else if(n==="think"){T.hy=-16;T.nod=9+3*Math.sin(t*1.5);T.head=-10;T.roll=-3;T.yaw=-8;T.arm=8+3*Math.sin(t*2)}
  else if(n==="yawn"){var u=t<1?ss(0,1,t):1-ss(2.4,3.3,t);T.sqy=1+.09*u;T.pitch=-6*u;T.head=-9*u;T.hat=3*u;T.arm=20*u}
  else if(n==="sit"){T.sqy=.84;T.sqx=1.07;T.roll=Math.sin(time*.8)*1.2}
  else if(n==="nap"){T.sqy=.9+.015*Math.sin(t*1.6);T.sqx=1.05;T.roll=-10*hd;T.head=-12;T.arm=0}
  else if(n==="hop"){var h=Math.abs(Math.sin(t*5.2));T.hop=h*18;T.sqy=1-.08*(1-h)*(h<.25?1:0)+.03*h;T.arm=14*Math.sin(t*10);T.yaw=Math.sin(t*2)*6}
  else if(n==="spin"){var q=clamp(t/1.3,0,1);T.yaw=24*Math.sin(q*Math.PI*2);T.hop=Math.sin(Math.PI*q)*20;T.arm=22*Math.sin(t*12);T.roll=5*Math.sin(q*Math.PI*2)}
  else if(n==="bow"){var b=clamp(t/2,0,1);T.pitch=18*Math.pow(Math.sin(Math.PI*b),.6);T.head=6*Math.sin(Math.PI*b)}
  else if(n==="explain"){T.yaw=6*Math.sin(t*.9);T.hy=16*Math.sin(t*1.2);T.nod=6*Math.sin(t*3.1);T.arm=18+14*Math.sin(t*2.4);T.bag=5*Math.sin(t*2);T.roll=1.6*Math.sin(t*1.2);T.hop=Math.max(0,Math.sin(t*3.1))*2}
  else if(n==="nod"){T.nod=14*Math.sin(t*7);T.hy=0;T.arm=10}
  else if(n==="tap"){T.fr=Math.max(0,Math.sin(t*9))*5;T.hy=-20;T.nod=3;T.roll=-2}
  else if(n==="dance"){var d=Math.sin(t*6);T.roll=9*d;T.hop=Math.abs(d)*5;T.arm=24*Math.sin(t*6+1);T.bag=15*d;T.yaw=10*Math.sin(t*3);T.head=5*d}
  else if(n==="slide"){var sh2=Math.sin(t*16);T.roll=7*hd;T.yaw=6*hd;T.hop=Math.abs(sh2)*2.5;T.fl=Math.max(0,sh2)*6;T.fr=Math.max(0,-sh2)*6;T.arm=16*Math.sin(t*8);T.sqy=.98}
  else if(n==="talk"){T.hy=Math.sin(t*1.6)*18;T.nod=7*Math.sin(t*5);T.hop=Math.abs(Math.sin(t*5.5))*6;T.yaw=Math.sin(t*2)*6;T.arm=16*Math.sin(t*9);T.head=3*Math.sin(t*4)}
  else if(n==="wiggle"){var w=Math.sin(t*14);T.roll=7*w;T.sqx=1+.03*w;T.arm=18*Math.sin(t*14+1);T.bag=12*w;T.hop=Math.abs(w)*3}
  else if(n==="cheer"){var c=Math.abs(Math.sin(t*6));T.hop=c*22;T.arm=30*Math.sin(t*12);T.fl=c*7;T.fr=c*7;T.hy=-8;T.nod=-6;T.sqy=1+.04*c}
  else if(n==="shake"){T.hy=Math.sin(t*12)*34;T.yaw=Math.sin(t*12)*10;T.head=Math.sin(t*12)*8;T.arm=6}
  else if(n==="stretch"){var u2=Math.sin(clamp(t/1.8,0,1)*Math.PI);T.sqy=1+.1*u2;T.arm=28*u2;T.pitch=-5*u2;T.head=-6*u2;T.hy=-10*u2}
  else if(n==="peek"){T.hy=Math.sin(t*1.6)*24;T.nod=4*Math.sin(t*2.4);T.yaw=Math.sin(t*1.6)*8;T.hop=1.2+1.2*Math.sin(t*3);T.head=Math.sin(t*1.6+1)*6;T.arm=10*Math.sin(t*4)}
  for(var k in SMOOTH){C[k]+=(T[k]-C[k])*(1-Math.exp(-SMOOTH[k]*dt))}
 }
 function move(dt){
  if(mv){var dx=mv.tx-X,dy=mv.ty-Y,d=Math.hypot(dx,dy);
   if(d<1.2){X=mv.tx;Y=mv.ty;var r=mv.res;mv=null;vel=0;if(r)r()}
   else{var want=Math.min(mv.speed,Math.max(10,d*3.2));vel+=(want-vel)*(1-Math.exp(-5*dt));var st=Math.min(d,vel*dt);X+=dx/d*st;Y+=dy/d*st;if(Math.abs(dx)>1.5)hd=dx>0?1:-1}}
  else vel*=Math.exp(-9*dt);
  var ts=(M.name==="climb"||M.name==="peek"||M.name==="hide")?bandSc(Y):bandSc(Y);sc+=(ts-sc)*(1-Math.exp(-8*dt))}
 function frame(now){
  requestAnimationFrame(frame);if(!ready||document.hidden||off)return;
  var dt=Math.min(.05,(now-(lastT||now))/1000);lastT=now;if(dt<=0)return;
  move(dt);pose(dt);deform();render();placeHandle()}

 /* ---------- helpers for actions ---------- */
 function sleep(ms,g){return new Promise(function(res,rej){setTimeout(function(){g===gen?res():rej("cancel")},ms)})}
 function moveTo(x,y,speed,g){return new Promise(function(res,rej){mv={tx:x,ty:y,speed:speed,res:function(){g===gen?res():rej("cancel")}}})}
 function setLayer(b){behind=!!b;cvs.style.zIndex=b?0:30}
 function put(x,y){mv=null;vel=0;X=x;Y=y;sc=bandSc(y)}
 function stop(){gen++;mv=null;vel=0;hideSay();setLayer(false);setMode("idle");if(Y<gy()-70||Y>gy()+1){Y=gy()}X=clamp(X,minX(),maxX());sc=bandSc(Y)}
 function opaque(el){for(var n=el;n&&n!==document.body&&n!==document.documentElement;n=n.parentElement){var cs=getComputedStyle(n),bg=cs.backgroundColor,m=bg&&bg.match(/rgba?\(([^)]+)\)/);if(m){var p=m[1].split(",");if((p.length>3?parseFloat(p[3]):1)>.35)return true}if(cs.backgroundImage&&cs.backgroundImage!=="none")return true}return false}

 var ACTS={
  walk:function(g,kind){
   var tx=clamp(X+(Math.random()<.5?-1:1)*rnd(90,230),minX(),maxX());if(Math.abs(tx-X)<60)tx=X>FW/2?minX()+rnd(0,160):maxX()-rnd(0,160);
   var ty=Math.random()<.55&&kind!=="run"?gy()-rnd(0,56):gy();
   hd=tx>X?1:-1;setMode(kind||"walk");chatter(L[kind||"walk"],.8);
   return moveTo(tx,ty,kind==="run"?170:62,g).then(function(){setMode("idle")})},
  run:function(g){return ACTS.go(g,true)},
  moon:function(g){return ACTS.walk(g,"moon")},
  look:function(g){setMode("look");chatter(L.look);return sleep(rnd(1800,2400),g).then(function(){setMode("idle")})},
  wave:function(g){setMode("wave");chatter(L.wave,.95);return sleep(rnd(1000,1300),g).then(function(){setMode("idle")})},
  think:function(g){setMode("think");chatter(L.think,.95);return sleep(2200,g).then(function(){setMode("idle")})},
  yawn:function(g){setMode("yawn");speak(one(L.yawn),2400);return sleep(2600,g).then(function(){setMode("idle")})},
  nap:function(g){setMode("yawn");speak("I'm so sleepy...",2400);return sleep(3000,g).then(function(){setMode("nap");speak("zzz... zzz...",3600);return sleep(rnd(5200,7500),g)}).then(function(){setMode("idle");speak("*stretch* ...I'm awake!",2200);return sleep(2400,g)})},
  sit:function(g){setMode("sit");chatter(L.sit,.95);return sleep(rnd(2400,3200),g).then(function(){setMode("idle")})},
  wiggle:function(g){setMode("wiggle");return sleep(1000,g).then(function(){setMode("idle")})},
  cheer:function(g){setMode("cheer");return sleep(1700,g).then(function(){setMode("idle")})},
  shake:function(g){setMode("shake");return sleep(1500,g).then(function(){setMode("idle")})},
  stretch:function(g){setMode("stretch");return sleep(1900,g).then(function(){setMode("idle")})},
  go:function(g,fast){var ty=coarse?Y:gy(),dist=fast?rnd(150,260):rnd(90,160),dir=Math.random()<.5?-1:1,tx=clamp(X+dir*dist,minX(),maxX());
   if(Math.abs(tx-X)<50)tx=clamp(X-dir*dist,minX(),maxX());
   hd=tx>X?1:-1;setMode(fast?"run":"walk");return moveTo(tx,ty,fast?210:125,g).then(function(){setMode("idle")})},
  shuffle:function(g){var dx=(Math.random()<.5?-1:1)*rnd(50,110),tx=clamp(X+dx,minX(),maxX());if(Math.abs(tx-X)<30)tx=clamp(X-dx,minX(),maxX());
   hd=tx>X?1:-1;setMode("walk");return moveTo(tx,Y,46,g).then(function(){setMode("idle")})},
  hop:function(g){setMode("hop");chatter(L.hop);return sleep(1000,g).then(function(){setMode("idle")})},
  spin:function(g){setMode("spin");chatter(L.spin,.95);return sleep(1100,g).then(function(){setMode("idle")})},
  bow:function(g){setMode("bow");chatter(L.bow,.95);return sleep(1900,g).then(function(){setMode("idle")})},
  dance:function(g){setMode("dance");chatter(L.dance,.95);return sleep(rnd(2200,3000),g).then(function(){setMode("idle")})},
  slide:function(g){var tx=X>FW/2?minX():maxX();if(Math.abs(tx-X)<220)return ACTS.walk(g);
   hd=tx>X?1:-1;setMode("slide");chatter(L.slide,.95);return sleep(350,g).then(function(){return moveTo(tx,gy(),240,g)}).then(function(){setMode("idle");return sleep(450,g)})},
  /* duck behind a real box and peek over its top edge. His head and shoulders always stay in view */
  hide:function(g){
   var els=[].slice.call(document.querySelectorAll(".card,.panel,.role,.scard,.how section,.risk,.row")),w=SW*sc;
   var ok=els.filter(function(e){var r=e.getBoundingClientRect();return r.width>w+70&&r.height>SH*.7&&r.top>SH*.7+30&&r.top<FH-170&&r.left>=0&&r.right<=FW+1&&opaque(e)});
   if(!ok.length)return ACTS.walk(g);
   var r=one(ok).getBoundingClientRect(),xb=clamp(r.left+rnd(.2,.8)*r.width,minX(),maxX()),topY=r.top+SH*bandSc(r.top)*.4;
   hd=xb>X?1:-1;setMode("walk");
   return moveTo(xb,gy(),34,g)
    .then(function(){setMode("climb");return moveTo(xb,topY,70,g)})
    .then(function(){setMode("hop");return sleep(420,g)})
    .then(function(){setLayer(true);setMode("peek");chatter(L.peek,.95);return sleep(rnd(2400,3400),g)})
    .then(function(){if(Math.random()<.5){return moveTo(clamp(xb+rnd(-60,60),minX(),maxX()),topY,26,g).then(function(){speak("Boo!",1600);return sleep(1700,g)})}})
    .then(function(){setLayer(false);setMode("hop");hideSay();return sleep(450,g)})
    .then(function(){setMode("climb");return moveTo(X,gy(),70,g)})
    .then(function(){setMode("idle")})}
 };
 var BAG=["go","go","go","go","go","go","go","go","go","go","run","run","run","run","run","shuffle","shuffle","hop","wave"];
 var BAG_STAY=BAG;
 var lastK="";
 function pick(g){var k,B=coarse?BAG_STAY:BAG;do{k=one(B)}while(k===lastK&&k!=="walk"&&k!=="shuffle");lastK=k;return ACTS[k](g)}
 function workTalk(g){var t=workLine(),ms=Math.max(2600,t.length*58);setMode("explain");speak(t,ms);return sleep(ms+350,g).then(function(){setMode("idle")})}
 function roam(){if(still||off||chat||!ready)return;var g=++gen;(function loop(){sleep(rnd(40,160),g).then(function(){return Math.random()<.03?workTalk(g):pick(g)}).then(loop).catch(function(){})})()}

 /* ---------- tapping him ---------- */
 function visibleAt(x,y){var el=document.elementFromPoint(x,y);if(!el)return true;
  if(el.closest&&el.closest(".pc-bub,.pw-say,.tabbar,.pw-kb,.pw-fb,.pw-ask,.pw-drag,.pw-hide"))return false;
  if(!behind)return true;
  if(el.closest&&el.closest("a,button,input,select,textarea,label,summary,[data-go],[data-back]"))return false;return !opaque(el)}
 function overHim(x,y){var r=box();return ready&&x>r.cx-r.w*.6&&x<r.cx+r.w*.6&&y>r.top-10&&y<r.bottom+10&&visibleAt(x,y)}
 document.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;ptr.x=e.clientX;ptr.y=e.clientY;ptr.t=time;
  if(!ptr.raf){ptr.raf=requestAnimationFrame(function(){ptr.raf=0;document.body.classList.toggle("pw-hand",overHim(ptr.x,ptr.y))})}},{passive:true});
/* touch screens: he stays where you put him. Drag him anywhere, tap him to chat. */
 function loadPos(){try{var o=JSON.parse(localStorage.getItem("fm-pen")||"null");if(o&&typeof o.x==="number"&&typeof o.y==="number")return o}catch(e){}return null}
 function savePos(){try{localStorage.setItem("fm-pen",JSON.stringify({x:X/FW,y:Y/FH}))}catch(e){}}
 function minY(){return Math.min(gy(),Math.max(190,SH*baseSc()+70))}

 /* one reusable drag + tap helper (pointer events work for finger, pen and mouse) */
 function dragify(el,get,set,onStart,onTap,onSave){var d=null;
  el.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"&&e.button!==0)return;var p=get();d={id:e.pointerId,sx:e.clientX,sy:e.clientY,ox:p.x,oy:p.y,moved:false};try{el.setPointerCapture(e.pointerId)}catch(_){}});
  el.addEventListener("pointermove",function(e){if(!d||e.pointerId!==d.id)return;var dx=e.clientX-d.sx,dy=e.clientY-d.sy;
   if(!d.moved&&Math.hypot(dx,dy)>8){d.moved=true;if(onStart)onStart()}
   if(d.moved){set(d.ox+dx,d.oy+dy);e.preventDefault()}});
  el.addEventListener("pointerup",function(e){if(!d||e.pointerId!==d.id)return;var m=d.moved;d=null;if(m){if(onSave)onSave()}else if(onTap)onTap()});
  el.addEventListener("pointercancel",function(){d=null})}
 /* an invisible handle that follows him, so a finger can grab him anywhere on his body */
 var handle=document.createElement("div");handle.className="pw-drag";handle.id="pw-drag";handle.setAttribute("aria-hidden","true");document.body.appendChild(handle);
 function placeHandle(){if(!coarse||off||chat||!ready){handle.classList.remove("on");return}var r=box(),w=Math.max(56,r.w*1.3),h=Math.max(70,r.h*1.2);
  handle.style.width=w+"px";handle.style.height=h+"px";handle.style.transform="translate("+Math.round(r.cx-w/2)+"px,"+Math.round(r.bottom-h+6)+"px)";handle.classList.add("on")}
 if(coarse)dragify(handle,function(){return{x:X,y:Y}},function(x,y){put(clamp(x,minX(),maxX()),clamp(y,minY(),gy()))},
  function(){gen++;hideSay();setMode("idle")},function(){window.__fmTap=Date.now();chat?close():open()},function(){savePos();setMode("wave");setTimeout(function(){if(M.name==="wave")setMode("idle");roam()},900)});
 /* the still-picture fallback can be dragged too */
 (function(){var o=null;try{o=JSON.parse(localStorage.getItem("fm-fb")||"null")}catch(e){}
  function pos(x,y){fb.style.left=clamp(x,4,FW-fb.offsetWidth-4)+"px";fb.style.top=clamp(y,4,FH-fb.offsetHeight-80)+"px";fb.style.right="auto";fb.style.bottom="auto"}
  fb.style.touchAction="none";fb.addEventListener("click",function(e){e.stopImmediatePropagation()},true);
  dragify(fb,function(){var r=fb.getBoundingClientRect();return{x:r.left,y:r.top}},pos,null,function(){chat?close():open()},function(){var r=fb.getBoundingClientRect();try{localStorage.setItem("fm-fb",JSON.stringify({x:r.left,y:r.top}))}catch(e){}});
  window.__fbRestore=function(){if(o)pos(o.x,o.y)}})();
 /* hide and show him */
 var hideBtn=document.createElement("button");hideBtn.type="button";hideBtn.className="pw-hide";hideBtn.id="pw-hide";document.body.appendChild(hideBtn);
 function applyOff(){hideBtn.textContent=off?"Show Fund Me":"Hide Fund Me";hideBtn.setAttribute("aria-pressed",off?"true":"false");
  var A=document.getElementById("pw-ask");if(A)A.style.display=off?"none":"";
  fb.style.display=off?"none":"";if(off){gen++;mv=null;hideSay();if(chat)close();cvs.classList.remove("on");handle.classList.remove("on")}else if(ready){cvs.classList.add("on")}}
 function setOff(v){off=v;try{localStorage.setItem("fm-off",v?"1":"0")}catch(e){}applyOff();if(!v&&ready&&!still){var sp=coarse?loadPos():null;if(sp)put(clamp(sp.x*FW,minX(),maxX()),clamp(sp.y*FH,minY(),gy()));else put(clamp(X,minX(),maxX()),gy());setLayer(false);setMode("wave");setTimeout(function(){if(!off){setMode("idle");roam()}},1200)}}
 hideBtn.addEventListener("click",function(){setOff(!off)});applyOff();
 window.addEventListener("click",function(e){if(Date.now()-(window.__fmTap||0)<700){e.stopPropagation();e.preventDefault();return}if(overHim(e.clientX,e.clientY)){e.stopPropagation();e.preventDefault();chat?close():open()}},true);


 /* ---------- chat panel ---------- */
 var stick=true,GREET="Hi, I'm Fund Me! Ask me anything about listing a startup, backing one, or the Top 50.";
 var CHIPS=["How do I list my startup?","What is the Top 50?","How do pledges work?","Which startups need backers?","Tips for my pitch"];
 function place(){if(bub.hidden)return;var vv=window.visualViewport,vh=vv?vv.height:FH,kbd=vv&&vh<FH*.8,bw=bub.offsetWidth,tp=Y-SH*sc,avail,bottom;
  if(kbd){bottom=Math.max(8,FH-(vv.offsetTop+vh)+8);avail=vh-20}else{bottom=Math.round(FH-tp+8);avail=tp-16}
  bub.style.setProperty("--ph",clamp(avail,260,540)+"px");bub.style.bottom=bottom+"px";bub.style.left=clamp(X+SW*sc*.5-bw+24,12,Math.max(12,FW-bw-12))+"px"}
 function atBottom(){return log.scrollHeight-log.scrollTop-log.clientHeight<56}
 function toEnd(force){if(force||stick){log.style.scrollBehavior="auto";log.scrollTop=log.scrollHeight;log.style.scrollBehavior="";stick=true;jump.hidden=true}else jump.hidden=false}
 log.addEventListener("scroll",function(){stick=atBottom();jump.hidden=stick},{passive:true});
 jump.addEventListener("click",function(){toEnd(true);try{inp.focus({preventScroll:true})}catch(e){}});
 function addMsg(text,who){var d=document.createElement("div");d.className="pc-m "+who;d.textContent=text;log.appendChild(d);while(log.children.length>40)log.removeChild(log.firstChild);toEnd(who==="me");return d}
 function dots(el){el.innerHTML='<span class="pc-dots" aria-label="Fund Me is typing"><i></i><i></i><i></i></span>'}
 function buildChips(){chips.innerHTML="";CHIPS.forEach(function(q){var b=document.createElement("button");b.type="button";b.className="pc-chip";b.textContent=q;b.onclick=function(){ask(q)};chips.appendChild(b)})}
 function greet(){log.innerHTML="";hist=[];stick=true;addMsg(GREET,"bot");jump.hidden=true}
 function open(){document.body.classList.add("pw-chat");var _a=document.getElementById("pw-ask");if(_a)_a.hidden=true;
  if(chat)return;chat=true;if(coarse)savedPos={x:X,y:Y};stop();setMode("idle");
  var g=gen;bub.hidden=false;if(kb)kb.setAttribute("aria-expanded","true");
  if(!greeted){greeted=true;document.getElementById("pc-av").src=srcImg.src;greet();buildChips()}
  place();toEnd(true);
  if(ready&&Y<gy()-4){moveTo(X,gy(),160,g).then(place)}
  (function f(){if(!chat)return;place();requestAnimationFrame(f)})();
  setTimeout(function(){try{inp.focus({preventScroll:true})}catch(e){}},80)}
 function close(){document.body.classList.remove("pw-chat");var _a=document.getElementById("pw-ask");if(_a)_a.hidden=false;if(ctl){try{ctl.abort()}catch(e){}}chat=false;bub.hidden=true;if(kb)kb.setAttribute("aria-expanded","false");setMode("idle");if(coarse&&savedPos&&ready){put(clamp(savedPos.x,minX(),maxX()),clamp(savedPos.y,minY(),gy()))}setTimeout(roam,1200)}
 function facts(){
  var list=S.startups.slice(0,30).map(function(s){var st=stats(s.id);return "- "+s.name+" ("+s.city+", "+s.category+", "+s.stage+"): "+s.tagline+". Seeking "+inr(s.goal)+" for "+s.equity+"% equity, minimum pledge "+inr(s.minTicket||0)+", pledged so far "+inr(st.raised)}).join("\n");
  return "You are Fund Me, the friendly penguin mascot of the website FundMe, where founders list their startup and investors browse and pledge interest. You speak in the first person, warm and brief.\n"+
  "Rules you must follow:\n- Answer in 1 to 4 short sentences of plain language. No markdown, no lists unless asked.\n"+
  "- A pledge only records interest. No money moves through FundMe. Investors never go through KYC on this site.\n"+
  "- To list a startup: choose Startup Owner on the home page, log in with email, fill the 3-step form. Anyone can browse without logging in.\n"+
  "- The Top 50 page ranks startups for today by how much they paid for a boost. Minimum boost is Rs 100. To pass the startup above you, your total for today must be at least ₹100 more than theirs. It is paid placement and is labelled so. It resets every day (India time).\n"+
  "- Never give investment advice, never promise returns, never say a startup is safe or good. Say investing in startups is risky and suggest talking to a qualified adviser for decisions.\n"+
  "- Only use the startup facts below. If you do not know, say so. Do not invent startups, numbers or features.\n"+
  "- In this preview, listings and pledges stay on this screen only.\n- You may share short, practical tips for founders (clear one-line pitch, say how the money will be used, reply fast) and for investors (read the pitch, check the minimum pledge, talk to the founder) when it helps.\n\nStartups on the site now:\n"+(list||"(none yet)");
 }

 function ask(q){
  q=String(q||"").trim();if(!q||busy)return;inp.value="";addMsg(q,"me");
  var bot=addMsg("","bot");
  if(!sample){bot.textContent="I can't answer right now. Please try again later.";return}
  hist.push({r:"Visitor",t:q});hist=hist.slice(-8);
  busy=true;send.disabled=true;if(ready)setMode("talk");dots(bot);
  var convo=hist.map(function(h){return h.r+": "+h.t}).join("\n");
  ctl=new AbortController();
  sample(facts()+"\n\nConversation so far:\n"+convo+"\n\nWrite only Fund Me's next reply.",{modelTier:"quick",cache:false,signal:ctl.signal,onText:function(e){if(e&&e.text){bot.textContent=e.text;toEnd(false)}}})
   .then(function(r){var t=(r&&r.text||"").trim()||"Sorry, I could not think of an answer.";bot.textContent=t;hist.push({r:"Fund Me",t:t});hist=hist.slice(-8)})
   .catch(function(e){if(e&&e.name==="AbortError")return;var c=e&&e.code;bot.textContent=c==="rate_limited"?"I need a short rest. Please ask again in a minute.":c==="not_granted"?"The chat was not allowed on this page.":"Sorry, something went wrong. Please try again."})
   .then(function(){busy=false;send.disabled=false;if(ready&&chat)setMode("idle");toEnd(false);try{inp.focus({preventScroll:true})}catch(e){}});
 }
 clr.addEventListener("click",function(){if(ctl){try{ctl.abort()}catch(e){}}busy=false;send.disabled=false;greet();try{inp.focus({preventScroll:true})}catch(e){}});
 if(window.visualViewport){window.visualViewport.addEventListener("resize",place);window.visualViewport.addEventListener("scroll",place)}
 document.getElementById("pc-x").addEventListener("click",close);
 form.addEventListener("submit",function(e){e.preventDefault();ask(inp.value)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&chat)close()});
 kb.addEventListener("click",function(){chat?close():open()});
 fb.addEventListener("click",function(){chat?close():open()});
 window.addEventListener("resize",function(){resize();if(still&&ready){put(maxX(),gy());pose(0);deform();render()}});
 window.addEventListener("scroll",function(){var n=M.name;if(!chat&&(n==="peek"||n==="hide"||n==="climb")){stop();roam()}},{passive:true});

 /* ---------- start ---------- */
 function fallback(){cvs.classList.remove("on");fb.hidden=false;if(window.__fbRestore)window.__fbRestore()}
 function start(){
  probe=document.createElement("div");probe.style.cssText="position:fixed;left:0;bottom:0;width:0;height:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none";document.body.appendChild(probe);
  if(!THREE||!THREE.WebGLRenderer){fallback();return}
  function go(){if(window.__fmIntroActive){document.addEventListener("fundme-intro-done",go,{once:true});return}
   try{build()}catch(e){try{console.warn("3D penguin unavailable",e)}catch(_){}fallback();return}
   ready=true;cvs.classList.add("on");setLayer(false);sc=bandSc(gy());
   if(still){put(maxX(),gy());pose(0);deform();render();return}
   var sp=coarse?loadPos():null;if(sp){put(clamp(sp.x*FW,minX(),maxX()),clamp(sp.y*FH,minY(),gy()))}else put(Math.max(minX(),FW-SW*1.6-60),gy());hd=-1;setMode("wave");var g=++gen;speak(coarse?"Hi! I'm Fund Me. Drag me anywhere. Tap me to chat!":"Hi! I'm Fund Me, your guide at FundMe. Tap me to chat!",4200);
   sleep(2600,g).then(function(){setMode("idle");roam()}).catch(function(){});
   if(off)applyOff();requestAnimationFrame(frame)}
  if(srcImg.complete&&srcImg.naturalWidth)go();else srcImg.onload=go}

 var AN=[
  [/list|add.*startup|submit|owner|register my|post my|create.*listing/,"To list your startup, choose Startup Owner on the home page and fill the 3-step form. It takes about three minutes."],
  [/top ?50|rank|boost|first place|top spot|on top/,"The Top 50 ranks startups for today by how much they paid for a boost. The minimum is ₹100, and to pass the startup above you, your total for today must be at least ₹100 more than theirs. It is paid placement and it is labelled. The list resets every day."],
  [/kyc|verify|verification|identity|aadhaar|pan/,"No KYC to browse or pledge on FundMe. Easy, right?"],
  [/pledge|invest|back a|how.*(work|money)|money|pay/,"A pledge only shows a founder that you are interested. No money moves through FundMe. Talk to the founder before you decide anything."],
  [/risk|safe|return|profit|guarantee|advice|should i/,"I can't give investment advice or promise returns. Investing in startups is risky, so only use money you can afford to lose and talk to a qualified adviser."],
  [/pitch|tip|improve|attention/,"Start with a clear one-line pitch: who is the customer, what is the problem, and why now. Add your city and stage, say how you will use the money, and reply to backers quickly."],
  [/browse|show.*startup|look for|find startup/,"Open Browse startups from the menu. You can search and filter by category, and the Top 50 page shows who is getting the most attention today."],
  [/who are you|your name|fund me|penguin/,"I'm Fund Me, the penguin guide of FundMe. I answer questions about listing a startup, backing one and the Top 50."],
  [/hi\b|hello|hey|namaste/,"Hi there! Ask me how to list a startup, how pledges work, or how the Top 50 is ranked."],
  [/thank/,"You're welcome! Tap me any time."]
 ];
 var FALL="I can help with listing a startup, how pledges work, the Top 50, and pitch tips. Try one of the quick questions below!";
 function localSample(prompt){var m=String(prompt).split("\n").filter(function(l){return l.indexOf("Visitor: ")===0}),q=(m.length?m[m.length-1].slice(9):"").toLowerCase(),t=FALL;
  for(var i=0;i<AN.length;i++){if(AN[i][0].test(q)){t=AN[i][1];break}}
  return new Promise(function(r){setTimeout(function(){r({text:t})},550)})}
 var _hc=false;try{_hc=!!(window.claude&&window.claude.use)}catch(e){}
 if(_hc){try{window.claude.use("sample").then(function(f){sample=f||localSample;start()},function(){sample=localSample;start()})}catch(e){sample=localSample;start()}}
 else{sample=localSample;start()}
})();

 }
 var h=document.createElement("script");h.src="/three.min.js";h.async=true;
 h.onload=function(){try{boot()}catch(e){try{console.warn("guide",e)}catch(_){}}};
 h.onerror=function(){var f=document.getElementById("pw-fb");if(f)f.hidden=false};
 document.head.appendChild(h);
})();
