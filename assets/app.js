/* ===== source script 2 ===== */
try{

(function(){
  "use strict";
  var WHATSAPP_CHANNEL = "https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E";
  function waLink(text){ return WHATSAPP_CHANNEL; }

  /* ---------- colour themes ---------- */
  var rootEl = document.documentElement;
  var themeBtn = document.getElementById("themeBtn");
  var themePanel = document.getElementById("themePanel");
  var themeOpts = document.querySelectorAll("[data-theme-set]");
  function currentTheme(){ return rootEl.getAttribute("data-theme") || "midnight"; }
  function applyTheme(name){
    rootEl.setAttribute("data-theme", name);
    try{ localStorage.setItem("botgo-theme", name); }catch(e){}
    themeOpts.forEach(function(b){
      var on = b.getAttribute("data-theme-set") === name;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function closeThemePanel(){
    if (themePanel && !themePanel.hidden){
      themePanel.hidden = true;
      themeBtn.setAttribute("aria-expanded", "false");
    }
  }
  if (themeBtn && themePanel){
    themeBtn.addEventListener("click", function(e){
      e.stopPropagation();
      var willOpen = themePanel.hidden;
      themePanel.hidden = !willOpen;
      themeBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
    themePanel.addEventListener("click", function(e){ e.stopPropagation(); });
    document.addEventListener("click", closeThemePanel);
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeThemePanel(); });
  }
  themeOpts.forEach(function(b){
    b.addEventListener("click", function(){
      applyTheme(b.getAttribute("data-theme-set"));
      closeThemePanel();
    });
  });
  applyTheme(currentTheme());

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobileMenu");
  burger.addEventListener("click", function(){
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  menu.addEventListener("click", function(e){
    if (e.target.tagName === "A") menu.classList.remove("open");
  });

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  function revealAll(){
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold: 0.05, rootMargin: "0px 0px 120px 0px"});
    revealEls.forEach(function(el){ io.observe(el); });
    /* Safety net: content must never stay hidden if the observer
       does not fire (print, full-page capture, odd webviews). */
    setTimeout(revealAll, 2200);
    window.addEventListener("beforeprint", revealAll);
  } else {
    revealAll();
  }

  /* ---------- service finder ---------- */
  var TICK = '<span class="tick"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>';
  var finderData = {
    whatsapp: {
      title: "WhatsApp Bots",
      desc: "WhatsApp is where customers already chat. A bot there can run groups, answer questions and take orders without you touching the phone.",
      caps: ["Group management with admin tools, anti-link and welcome messages","Auto-reply and menu bots with button-style command flows","Order-taking bots with catalog, cart and confirmation","Pairing systems and multi-session setups for teams","Broadcast and notification bots for your customer list"],
      code: ["// whatsapp bot — sample plan","","platform : WhatsApp","type     : menu + command bot","features : [","  group-admin,","  auto-reply,","  order-flow,","  multi-session","]","status   : ready to build"],
      cta: "Hi! I want a WhatsApp bot for my business."
    },
    telegram: {
      title: "Telegram Bots",
      desc: "Telegram bots are fast, flexible and free to run — ideal for communities, channels and behind-the-scenes control of other systems.",
      caps: ["Controller bots that manage other bots and sessions","Channel and group automation with scheduled posts","Broadcast bots that reach every subscriber at once","File, media and download bots","Inline buttons and step-by-step user flows"],
      code: ["// telegram bot — sample plan","","platform : Telegram","type     : controller bot","features : [","  pairing-control,","  broadcast,","  scheduler,","  inline-menus","]","status   : ready to build"],
      cta: "Hi! I want a Telegram bot built."
    },
    discord: {
      title: "Discord Bots",
      desc: "A good Discord bot keeps a server active and under control while the owner is offline — moderation, engagement and utilities in one place.",
      caps: ["Moderation and auto-mod: filters, warnings, member controls","Welcome messages and role automation","Level, points and community engagement systems","Support ticket bots with private channels","Utility bots: polls, reminders, lookups and more"],
      code: ["// discord bot — sample plan","","platform : Discord","type     : community bot","features : [","  auto-mod,","  welcome + roles,","  levels,","  tickets","]","status   : ready to build"],
      cta: "Hi! I want a Discord bot for my server."
    },
    social: {
      title: "Messenger & Instagram Bots",
      desc: "When someone messages your Facebook page or Instagram, the first reply decides the sale. A bot makes that reply instant, every time.",
      caps: ["Instant auto-replies to page and profile DMs","Comment-to-DM flows that turn posts into conversations","FAQ bots that answer prices, hours and delivery questions","Lead capture: name, phone and need collected in chat","Human handover to you whenever a chat needs a person"],
      code: ["// social dm bot — sample plan","","platform : Messenger / IG","type     : DM automation","features : [","  instant-reply,","  comment-to-dm,","  faq-flow,","  lead-capture","]","status   : ready to build"],
      cta: "Hi! I want DM automation for my page."
    },
    ai: {
      title: "AI & Custom Bots",
      desc: "Need something smarter — or something nobody has built yet? AI assistants and fully custom bots are built around your exact idea.",
      caps: ["AI chatbots that answer in natural conversation","Support assistants trained on your business information","Booking and appointment bots with reminders","Lead qualification bots that ask the right questions first","A completely new idea, designed and built to order"],
      code: ["// ai / custom bot — sample plan","","platform : any","type     : AI assistant","features : [","  smart-chat,","  your-data,","  booking,","  lead-filter","]","status   : ready to build"],
      cta: "Hi! I have a custom bot idea I want built."
    }
  };
  var fTitle = document.getElementById("finderTitle");
  var fDesc = document.getElementById("finderDesc");
  var fList = document.getElementById("finderList");
  var fCode = document.getElementById("finderCode");
  var fCta = document.getElementById("finderCta");
  function renderFinder(key){
    var d = finderData[key];
    if (!d || !fTitle || !fDesc || !fList || !fCode || !fCta) return;
    fTitle.textContent = d.title;
    fDesc.textContent = d.desc;
    fList.innerHTML = d.caps.map(function(c){ return "<li>" + TICK + "<span>" + c + "</span></li>"; }).join("");
    fCode.innerHTML = d.code.map(function(line){
      var esc = line.replace(/&/g,"&amp;").replace(/</g,"&lt;");
      if (line.indexOf("//") === 0) return '<div><span class="cm">' + esc + "</span></div>";
      return "<div>" + (esc === "" ? "&nbsp;" : esc) + "</div>";
    }).join("");
    fCta.href = waLink(d.cta);
  }
  var pBtns = document.querySelectorAll(".platform-btn");
  pBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      pBtns.forEach(function(b){ b.classList.remove("active"); b.setAttribute("aria-selected","false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected","true");
      renderFinder(btn.getAttribute("data-platform"));
    });
  });
  renderFinder("whatsapp");

  /* ---------- chat demo ---------- */
  var demoBody = document.getElementById("demoBody");
  var demoForm = document.getElementById("demoForm");
  var demoInput = document.getElementById("demoInput");
  var demoPhone = document.querySelector(".demo-chat");
  var chips = document.querySelectorAll("#demoChips .chip");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var interacted = false;
  var busy = false;

  function scrollDemo(){ demoBody.scrollTop = demoBody.scrollHeight; }
  function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function addBubble(cls, html){
    var div = document.createElement("div");
    div.className = "bubble " + cls;
    div.innerHTML = html + '<span class="time">now</span>';
    demoBody.appendChild(div);
    scrollDemo();
    return div;
  }
  function showTyping(cb, ms){
    var t = document.createElement("div");
    t.className = "bubble bot typing";
    t.setAttribute("aria-hidden", "true");
    t.innerHTML = "<i></i><i></i><i></i>";
    demoBody.appendChild(t);
    scrollDemo();
    setTimeout(function(){ t.remove(); cb(); }, reducedMotion ? 60 : (ms || 1000));
  }

  /* WhatsApp-style menu data — mirrors a real command bot menu */
  var MENU = [
    { title: "BOT CORE",         cmds: ["menu", "ping", "alive", "help"] },
    { title: "BOT SERVICES",     cmds: ["whatsappbot", "telegrambot", "aibot", "discordbot", "messengerbot", "orderbot", "custombot"] },
    { title: "WEBSITE SERVICES", cmds: ["businessweb", "ecommerceweb", "portfolioweb", "landingpage", "webapp", "redesign"] },
    { title: "ORDER & SUPPORT",  cmds: ["price", "order", "support"] }
  ];
  function menuSectionHTML(sec){
    var lines = sec.cmds.map(function(c){
      return '<span class="mcmd" data-cmd="' + c + '" role="button" tabindex="0"><span class="mk">✦</span> <b>.' + c + '</b></span>';
    }).join("");
    return '<div class="msec"><div class="msec-title">╭─〔 ' + sec.title + ' 〕</div>' + lines + '<div class="msec-end">╰──────────────</div></div>';
  }
  function sendMenu(){
    showTyping(function(){
      var head = '<div class="msec"><div class="menu-head">╔══════════════╗<br><span class="menu-name">✦ BOTGO ✦</span><br>╚══════════════╝</div>' +
        '<div class="menu-hi">👋 Hi! I am <b>Botgo</b>, your demo bot.<br>⚡ Prefix : <b>.</b> — tap any command to try it.</div></div>';
      var foot = '<div class="msec menu-foot">👤 Owner : EMRAN, the Botgo developer<br>💬 Type <b>.order</b> to start your project</div>';
      var bubble = addBubble("bot menu-bubble", head + MENU.map(menuSectionHTML).join("") + foot);
      var secs = bubble.querySelectorAll(".msec");
      secs.forEach(function(s, i){
        setTimeout(function(){ s.classList.add("show"); scrollDemo(); }, reducedMotion ? 0 : 260 * (i + 1));
      });
      setTimeout(scrollDemo, reducedMotion ? 0 : 260 * secs.length + 120);
      busy = false;
    }, 900);
  }

  var REPLIES = {
    ping: "🏓 <b>Pong!</b> Botgo is online and replies instantly — exactly how your bot would feel to your customers.",
    alive: "✅ Yes, I am alive and ready to work. Type <b>.menu</b> to see everything I can do.",
    help: "Short version:<br>✦ <b>.menu</b> — the full command menu<br>✦ <b>.price</b> — how pricing works<br>✦ <b>.order</b> — how to start a project<br>✦ <b>.support</b> — talk to the owner<br>Or tap any command inside the menu.",
    price: "It depends on the features — a simple auto-reply bot and a full order system are very different builds. The honest way: tell the developer what you need and get an exact quote before anything starts. Type <b>.order</b> or use the WhatsApp button in the contact section below.",
    order: "Starting is simple: tap any WhatsApp order button on this page, describe your idea in a few lines, and you get a plan with an exact quote before any work begins. No payment for just asking.",
    support: "Support is direct with the developer who built your project — no ticket queue. Join the WhatsApp channel any time with the order buttons on this page.",
    whatsappbot: "📱 <b>WhatsApp Bot</b> — group admin tools, anti-link, welcome messages, auto-replies, command menus and order flows, running 24/7 on the app your customers already use. Type <b>.order</b> to build yours.",
    telegrambot: "✈️ <b>Telegram Bot</b> — controller bots, channel and group automation, broadcasts and scheduled posts. Fast, flexible and free to run. Type <b>.order</b> to build yours.",
    aibot: "🤖 <b>AI Chatbot</b> — a smart assistant that chats naturally and answers questions using your own business information, so customers get real answers at 3am too. Type <b>.order</b> to build yours.",
    discordbot: "🎮 <b>Discord Bot</b> — moderation, auto-mod, welcome messages, levels and ticket systems that keep your server active and under control. Type <b>.order</b> to build yours.",
    messengerbot: "💬 <b>Messenger &amp; Instagram Bot</b> — instant DM auto-replies, comment-to-DM flows and lead capture for your page, so no customer message waits. Type <b>.order</b> to build yours.",
    orderbot: "🛒 <b>Order Bot</b> — shows your catalog in chat, takes the order step by step (items, name, phone, address), confirms it and sends you the full order instantly. Type <b>.order</b> to build yours.",
    custombot: "🧩 <b>Custom Bot</b> — an idea that fits no category is the best kind of project. Any platform, built from scratch around exactly what you describe. Type <b>.order</b> to start.",
    businessweb: "🏢 <b>Business Website</b> — a complete online home for your company: services, story and contact details presented professionally. Type <b>.order</b> to start yours.",
    ecommerceweb: "🛍️ <b>E-commerce Website</b> — an online store with clean product pages, a smooth checkout path and order handling built in — often paired with a WhatsApp order bot. Type <b>.order</b> to start yours.",
    portfolioweb: "👤 <b>Portfolio Website</b> — a personal brand site that presents you and your work properly, the kind clients check before they hire. Type <b>.order</b> to start yours.",
    landingpage: "🎯 <b>Landing Page</b> — one focused page for a product, offer or campaign, built to turn visitors into enquiries. Type <b>.order</b> to start yours.",
    webapp: "🖥️ <b>Web App &amp; Dashboard</b> — custom tools and admin panels that run on the web: logins, data, reports and controls. Type <b>.order</b> to start yours.",
    redesign: "✨ <b>Redesign, Speed &amp; SEO</b> — your existing site rebuilt to look current, load faster and follow an SEO-friendly structure. Type <b>.order</b> to start yours."
  };
  var WEBSITE_REPLY = "That works well together. A website brings customers in through Google, and the bot answers them instantly in chat. Business sites, online stores, portfolios and landing pages can all be built alongside your bot as one project. Type <b>.menu</b> and look under WEBSITE SERVICES.";
  var ORDER_REPLY = "Yes. An order bot shows your catalog, lets the customer pick items and quantities, collects their name, phone and address, confirms the order — then sends you the full order instantly. This chat is a demo, but the real flow works exactly like that. Type <b>.orderbot</b> for more.";
  function keywordReply(t){
    if (t.indexOf("website") !== -1 || t.indexOf("web site") !== -1 || t.indexOf("site") !== -1) return WEBSITE_REPLY;
    if (t.indexOf("order") !== -1) return ORDER_REPLY;
    if (t.indexOf("price") !== -1 || t.indexOf("cost") !== -1 || t.indexOf("koto") !== -1) return REPLIES.price;
    if (t.indexOf("hi") === 0 || t.indexOf("hello") === 0 || t.indexOf("hey") === 0 || t.indexOf("salam") !== -1) return "Hello! Good to see you. Type <b>.menu</b> to see everything I can do — bot services, website services, prices and ordering.";
    return "I did not catch that one — I am only a demo, after all. Type <b>menu</b> to see everything I can do, or tap one of the chips below.";
  }
  function respond(text){
    busy = true;
    var t = text.trim().toLowerCase().replace(/\s+/g, " ");
    var cmd = t.replace(/^\./, "");
    if (cmd === "menu"){ sendMenu(); return; }
    var reply = REPLIES[cmd] || keywordReply(t);
    showTyping(function(){
      addBubble("bot", reply);
      busy = false;
    }, 850 + Math.random() * 400);
  }
  function userSays(text){
    if (busy || !text) return;
    interacted = true;
    addBubble("user", esc(text));
    respond(text);
  }

  /* chips */
  var chipText = {
    menucmd: ".menu",
    menu: "Show me a bot menu",
    order: "Can you take orders?",
    price: "How much does a bot cost?",
    website: "I need a website too"
  };
  chips.forEach(function(chip){
    chip.addEventListener("click", function(){
      var txt = chipText[chip.getAttribute("data-ask")];
      if (txt) userSays(txt);
    });
  });

  /* typed input */
  if (demoForm) demoForm.addEventListener("submit", function(e){
    e.preventDefault();
    var v = demoInput.value.trim();
    if (!v) return;
    demoInput.value = "";
    userSays(v);
  });
  if (demoInput) demoInput.addEventListener("focus", function(){ interacted = true; });

  /* tapping a command inside the menu sends it */
  if (demoBody) demoBody.addEventListener("click", function(e){
    var el = e.target.closest ? e.target.closest(".mcmd") : null;
    if (el) userSays("." + el.getAttribute("data-cmd"));
  });
  if (demoBody) demoBody.addEventListener("keydown", function(e){
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("mcmd")){
      e.preventDefault();
      userSays("." + e.target.getAttribute("data-cmd"));
    }
  });

  /* any direct interaction stops the autoplay so it never fights the visitor */
  if (demoPhone) demoPhone.addEventListener("pointerdown", function(){ interacted = true; });

  /* autoplay: a visitor message types itself, then the menu reveals */
  function autoplay(){
    if (interacted || busy) return;
    busy = true;
    var bubble = addBubble("user", "");
    var word = ".menu";
    var i = 0;
    function typeStep(){
      if (interacted){ bubble.remove(); busy = false; return; }
      i++;
      bubble.innerHTML = esc(word.slice(0, i)) + '<span class="caret">▌</span><span class="time">now</span>';
      scrollDemo();
      if (i < word.length){ setTimeout(typeStep, 140); return; }
      bubble.innerHTML = esc(word) + '<span class="time">now</span>';
      setTimeout(function(){
        if (interacted){ busy = false; return; }
        sendMenu();
      }, 480);
    }
    setTimeout(typeStep, 500);
  }
  if ("IntersectionObserver" in window && demoPhone){
    var dio = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ dio.disconnect(); setTimeout(autoplay, 700); }
      });
    }, { threshold: 0.35 });
    dio.observe(demoPhone);
  }

  /* ---------- 3D stage tilt ---------- */
  var stageSec = document.getElementById("why");
  var stageScene = document.getElementById("stageScene");
  var stageTilt = document.getElementById("stageTilt");
  if (stageSec && stageScene && stageTilt && !reducedMotion){
    stageSec.addEventListener("pointermove", function(e){
      var r = stageScene.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      stageTilt.style.setProperty("--ty", (dx * 10).toFixed(2) + "deg");
      stageTilt.style.setProperty("--tx", (-dy * 8).toFixed(2) + "deg");
    });
    stageSec.addEventListener("pointerleave", function(){
      stageTilt.style.setProperty("--tx", "0deg");
      stageTilt.style.setProperty("--ty", "0deg");
    });
  }

  /* ---------- how a bot is made: terminal walkthrough ---------- */
  var termBody = document.getElementById("termBody");
  var codeBody = document.getElementById("codeBody");
  var tcBody = document.getElementById("tcBody");
  var pauseBtn = document.getElementById("buildPause");
  var stepBtns = document.querySelectorAll(".bstep");

  var BUILD = [
    { lines: [
      { t: "cmd", x: "botgo new my-shop-bot" },
      { t: "out", x: "Planning features: menu, orders, support…" },
      { t: "ok",  x: "✔ Project plan ready — my-shop-bot" }
    ]},
    { lines: [
      { t: "cmd", x: "cd my-shop-bot" },
      { t: "cmd", x: "npm install" },
      { t: "out", x: "Installing chat engine + menu system…" },
      { t: "ok",  x: "✔ Dependencies installed" }
    ]},
    { code: true, after: "✔ commands/menu.js created — the bot now answers .menu", lines: [
      { t: "cmd", x: "botgo add menu" },
      { t: "out", x: "Writing the menu command…" }
    ]},
    { test: true, lines: [
      { t: "cmd", x: "botgo test" },
      { t: "out", x: "Sending .menu to the test bot…" },
      { t: "ok",  x: "✔ Menu replied in 0.2s — all commands pass" }
    ]},
    { lines: [
      { t: "cmd", x: "botgo start" },
      { t: "out", x: "Connecting the bot…" },
      { t: "ok",  x: "✔ Bot connected" },
      { t: "ok",  x: "✔ Menu command ready" },
      { t: "ok",  x: "✔ Bot is live — online 24/7" }
    ]}
  ];

  var CODE = [
    [["tk-c", "// commands/menu.js — the .menu command"]],
    [["tk-k", "bot.command"], ["", "(\"menu\", (chat) => {"]],
    [["", "  chat."], ["tk-f", "reply"], ["", "(`"]],
    [["tk-s", "    ╭─〔 MY SHOP BOT 〕"]],
    [["tk-s", "    ✦ .menu — see everything"]],
    [["tk-s", "    ✦ .order — place an order"]],
    [["tk-s", "    ✦ .support — talk to us"]],
    [["", "  `);"]],
    [["", "});"]],
    [["tk-c", "// ✔ menu command ready"]]
  ];
  var CODE_TOTAL = 0;
  CODE.forEach(function(line){ line.forEach(function(tok){ CODE_TOTAL += tok[1].length; }); CODE_TOTAL += 1; });

  function renderCode(upto){
    if (upto <= 0){
      codeBody.innerHTML = '<span class="tk-c">// the code wakes up in step 3…</span>';
      return;
    }
    var left = upto, html = "";
    for (var li = 0; li < CODE.length; li++){
      if (left <= 0) break;
      var line = CODE[li];
      for (var ti = 0; ti < line.length; ti++){
        if (left <= 0) break;
        var cls = line[ti][0], txt = line[ti][1];
        var take = Math.min(left, txt.length);
        var part = esc(txt.slice(0, take));
        html += cls ? '<span class="' + cls + '">' + part + "</span>" : part;
        left -= take;
      }
      if (left > 0){ html += "\n"; left -= 1; }
    }
    if (upto < CODE_TOTAL) html += '<span class="tcur"></span>';
    codeBody.innerHTML = html;
  }

  var buildGen = 0;
  var buildPaused = false;

  function bWait(ms, g){
    return new Promise(function(res){
      var left = ms;
      var iv = setInterval(function(){
        if (g !== buildGen){ clearInterval(iv); res(false); return; }
        if (!buildPaused){
          left -= 50;
          if (left <= 0){ clearInterval(iv); res(true); }
        }
      }, 50);
    });
  }
  function termScroll(){ termBody.scrollTop = termBody.scrollHeight; }
  function termLine(cls, html){
    var d = document.createElement("div");
    d.className = "tl " + cls;
    d.innerHTML = html;
    termBody.appendChild(d);
    termScroll();
    return d;
  }
  function printLineInstant(l){
    if (l.t === "cmd") termLine("tl-cmd", '<span class="prompt">$</span> ' + esc(l.x));
    else termLine(l.t === "ok" ? "tl-ok" : "tl-out", esc(l.x));
  }
  async function typeCmd(text, g){
    var d = termLine("tl-cmd", '<span class="prompt">$</span> <span class="cmd-t"></span><span class="tcur"></span>');
    var span = d.querySelector(".cmd-t");
    var cur = d.querySelector(".tcur");
    for (var i = 1; i <= text.length; i++){
      if (g !== buildGen) return false;
      span.textContent = text.slice(0, i);
      termScroll();
      var ok = await bWait(34, g);
      if (!ok) return false;
    }
    if (cur) cur.remove();
    return true;
  }
  async function typeCode(g){
    var upto = 0;
    while (upto < CODE_TOTAL){
      if (g !== buildGen) return false;
      upto = Math.min(CODE_TOTAL, upto + 4);
      renderCode(upto);
      var ok = await bWait(28, g);
      if (!ok) return false;
    }
    return true;
  }

  function setStepState(i, state){
    stepBtns.forEach(function(btn, bi){
      var n = btn.querySelector(".bs-n");
      btn.classList.remove("active", "done");
      var isDone = bi < i || state === "alldone" || (bi === i && state === "done");
      if (bi === i && state === "active") btn.classList.add("active");
      if (isDone) btn.classList.add("done");
      if (n) n.textContent = isDone ? "✓" : String(bi + 1);
    });
  }

  function tcTyping(){
    var t = document.createElement("div");
    t.className = "bubble bot typing";
    t.setAttribute("aria-hidden", "true");
    t.innerHTML = "<i></i><i></i><i></i>";
    tcBody.appendChild(t);
    return t;
  }
  function tcMenuBubble(){
    var secs = [{ title: "MY SHOP BOT", cmds: ["menu", "order", "support"] }];
    var head = '<div class="msec show"><div class="menu-hi">👋 Hi! I am your <b>Shop Bot</b>.<br>Tap a command:</div></div>';
    var foot = '<div class="msec menu-foot">✔ Test passed — the menu works</div>';
    var b = document.createElement("div");
    b.className = "bubble bot menu-bubble";
    b.innerHTML = head + secs.map(menuSectionHTML).join("") + foot + '<span class="time">now</span>';
    return b;
  }
  function fillTestChatInstant(){
    tcBody.innerHTML = "";
    var u = document.createElement("div");
    u.className = "bubble user";
    u.innerHTML = '<span class="cmd">.menu</span><span class="time">now</span>';
    tcBody.appendChild(u);
    var b = tcMenuBubble();
    b.querySelectorAll(".msec").forEach(function(s){ s.classList.add("show"); });
    tcBody.appendChild(b);
  }
  function resetTestChat(){
    tcBody.innerHTML = '<p class="tc-wait">Waiting for step 4 — the test runs here, in chat.</p>';
  }
  async function playTestChat(g){
    tcBody.innerHTML = "";
    var t1 = tcTyping();
    var ok = await bWait(650, g); if (!ok) return false;
    t1.remove();
    var u = document.createElement("div");
    u.className = "bubble user";
    u.innerHTML = '<span class="cmd">.menu</span><span class="time">now</span>';
    tcBody.appendChild(u);
    ok = await bWait(480, g); if (!ok) return false;
    var t2 = tcTyping();
    ok = await bWait(850, g); if (!ok) return false;
    t2.remove();
    var b = tcMenuBubble();
    tcBody.appendChild(b);
    var secs = b.querySelectorAll(".msec");
    for (var i = 0; i < secs.length; i++){
      secs[i].classList.add("show");
      ok = await bWait(240, g); if (!ok) return false;
    }
    return true;
  }

  async function playStep(i, g){
    setStepState(i, "active");
    var s = BUILD[i];
    for (var li = 0; li < s.lines.length; li++){
      var l = s.lines[li];
      if (l.t === "cmd"){
        var okc = await typeCmd(l.x, g);
        if (!okc) return false;
        var okw = await bWait(260, g);
        if (!okw) return false;
      } else {
        var okd = await bWait(l.t === "ok" ? 430 : 560, g);
        if (!okd) return false;
        printLineInstant(l);
      }
    }
    if (s.code){
      var okt = await typeCode(g);
      if (!okt) return false;
      var oka = await bWait(300, g);
      if (!oka) return false;
      termLine("tl-ok", esc(s.after));
    }
    if (s.test){
      var okp = await playTestChat(g);
      if (!okp) return false;
    }
    setStepState(i, "done");
    return true;
  }

  async function playBuild(from, g){
    termBody.innerHTML = "";
    renderCode(from > 2 ? CODE_TOTAL : 0);
    if (from > 3) fillTestChatInstant(); else resetTestChat();
    stepBtns.forEach(function(btn, bi){
      btn.classList.remove("active", "done");
      var n = btn.querySelector(".bs-n");
      if (n) n.textContent = String(bi + 1);
    });
    for (var p = 0; p < from; p++){
      BUILD[p].lines.forEach(printLineInstant);
      if (BUILD[p].after) termLine("tl-ok", esc(BUILD[p].after));
      var nb = stepBtns[p].querySelector(".bs-n");
      stepBtns[p].classList.add("done");
      if (nb) nb.textContent = "✓";
    }
    for (var i = from; i < BUILD.length; i++){
      var ok = await playStep(i, g);
      if (!ok || g !== buildGen) return;
      var okw = await bWait(680, g);
      if (!okw) return;
    }
    setStepState(BUILD.length - 1, "alldone");
    var okEnd = await bWait(5400, g);
    if (!okEnd || g !== buildGen) return;
    playBuild(0, g);
  }

  function renderBuildStatic(){
    termBody.innerHTML = "";
    BUILD.forEach(function(s){
      s.lines.forEach(printLineInstant);
      if (s.after) termLine("tl-ok", esc(s.after));
    });
    renderCode(CODE_TOTAL);
    fillTestChatInstant();
    setStepState(BUILD.length - 1, "alldone");
    if (pauseBtn) pauseBtn.style.display = "none";
  }

  if (termBody && codeBody && tcBody){
    if (reducedMotion){
      renderBuildStatic();
    } else {
      renderCode(0);
      if (pauseBtn){
        pauseBtn.addEventListener("click", function(){
          buildPaused = !buildPaused;
          pauseBtn.innerHTML = buildPaused ? "▶ Play" : "❚❚ Pause";
          pauseBtn.setAttribute("aria-pressed", buildPaused ? "true" : "false");
          pauseBtn.setAttribute("aria-label", buildPaused ? "Play the build walkthrough" : "Pause the build walkthrough");
        });
      }
      stepBtns.forEach(function(btn){
        btn.addEventListener("click", function(){
          var idx = parseInt(btn.getAttribute("data-step"), 10) || 0;
          buildGen++;
          buildPaused = false;
          if (pauseBtn){ pauseBtn.innerHTML = "❚❚ Pause"; pauseBtn.setAttribute("aria-pressed", "false"); }
          playBuild(idx, buildGen);
        });
      });
      var buildStarted = false;
      if ("IntersectionObserver" in window){
        var bio = new IntersectionObserver(function(entries){
          entries.forEach(function(en){
            if (en.isIntersecting && !buildStarted){
              buildStarted = true;
              bio.disconnect();
              buildGen++;
              playBuild(0, buildGen);
            }
          });
        }, { threshold: 0.22 });
        bio.observe(termBody);
      } else {
        buildGen++;
        playBuild(0, buildGen);
      }
    }
  }

  /* ---------- robot stage: break the bot open ---------- */
  var stageLayout = document.getElementById("stageLayout");
  var explodeBtn = document.getElementById("explodeBtn");
  var explodeLabel = document.getElementById("explodeBtnLabel");
  var explodeSub = document.getElementById("explodeSub");
  var botOpen = false;
  function setBotOpen(open){
    botOpen = open;
    if (stageLayout) stageLayout.classList.toggle("open", open);
    if (explodeBtn) explodeBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (explodeLabel) explodeLabel.textContent = open ? "Put It Back Together" : "See Inside the Bot";
    if (explodeSub) explodeSub.textContent = open
      ? "Brain, code, power and a friendly face — that is what is inside every Botgo bot. Tap the button to put the robot back together."
      : "Tap to break the robot open and see how a bot is made — then watch one being built, step by step.";
  }
  function watchBotBuild(){
    /* How a Bot Is Made lives on the Bot Services page now */
    if (window.__botgoGo) window.__botgoGo("howmade");
    else location.hash = "#howmade";
    if (!reducedMotion && termBody && codeBody && tcBody){
      setTimeout(function(){
        buildGen++;
        buildPaused = false;
        if (pauseBtn){ pauseBtn.innerHTML = "❚❚ Pause"; pauseBtn.setAttribute("aria-pressed", "false"); pauseBtn.setAttribute("aria-label", "Pause the build walkthrough"); }
        playBuild(0, buildGen);
      }, 900);
    }
  }
  function openBot(){
    if (botOpen) return;
    setBotOpen(true);
    setTimeout(watchBotBuild, reducedMotion ? 60 : 950);
  }
  if (explodeBtn && stageLayout){
    explodeBtn.addEventListener("click", function(){
      if (botOpen) setBotOpen(false);
      else openBot();
    });
  }
  if (stageTilt && stageLayout){
    stageTilt.style.cursor = "pointer";
    stageTilt.setAttribute("title", "Tap to see inside the bot");
    stageTilt.addEventListener("click", openBot);
  }

  /* ---------- behind Botgo: maker scene ---------- */
  var mkScene = document.getElementById("makerScene");
  if (mkScene){
    var mkStages = ["coding", "hosting", "testing", "delivery"];
    var mkCaps = {
      coding:   ["Coding — the bot takes shape", "Commands and menus are written for your idea — every feature coded by hand, around the way your business actually works."],
      hosting:  ["Hosting — online day and night", "The finished bot is put on a server, so it stays online day and night — answering customers even while everyone sleeps."],
      testing:  ["Testing — tried in a real chat", "Every command is tried in a real chat before handover. If a reply is not perfect, it gets fixed and tested again."],
      delivery: ["Delivery — ready to use, with support", "You receive the bot ready to use — and support stays available afterwards for fixes, guidance and new features."]
    };
    var mkChips = Array.prototype.slice.call(document.querySelectorAll(".mk-chip"));
    var mkCapBox = document.getElementById("mkCaption");
    var mkCapTitle = document.getElementById("mkCapTitle");
    var mkCapText = document.getElementById("mkCapText");
    var mkStageIdx = 0, mkHoldUntil = 0, mkSwapGen = 0;

    function mkSetStage(i, manual){
      mkStageIdx = ((i % mkStages.length) + mkStages.length) % mkStages.length;
      var key = mkStages[mkStageIdx];
      mkScene.setAttribute("data-active", key);
      mkChips.forEach(function(c, ci){
        var on = ci === mkStageIdx;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (manual) mkHoldUntil = Date.now() + 16000;
      if (!mkCapBox || !mkCapTitle || !mkCapText) return;
      var gen = ++mkSwapGen;
      if (reducedMotion){
        mkCapTitle.textContent = mkCaps[key][0];
        mkCapText.textContent = mkCaps[key][1];
        return;
      }
      mkCapBox.classList.add("swap");
      setTimeout(function(){
        if (gen !== mkSwapGen) return;
        mkCapTitle.textContent = mkCaps[key][0];
        mkCapText.textContent = mkCaps[key][1];
        mkCapBox.classList.remove("swap");
      }, 190);
    }
    mkChips.forEach(function(c, ci){
      c.addEventListener("click", function(){ mkSetStage(ci, true); });
    });

    /* SMIL packet flow: runs only while the scene is on screen */
    var mkFlow = document.getElementById("mkFlowSvg");
    function mkSetFlow(run){
      if (!mkFlow) return;
      try{
        if (run && !reducedMotion) mkFlow.unpauseAnimations();
        else mkFlow.pauseAnimations();
      }catch(e){}
    }
    mkSetFlow(false);

    var mkInView = false, mkStarted = false;
    function mkWait(ms){
      return new Promise(function(res){
        var left = ms;
        var iv = setInterval(function(){
          if (mkInView){
            left -= 100;
            if (left <= 0){ clearInterval(iv); res(); }
          }
        }, 100);
      });
    }

    /* --- code editor typing --- */
    var MK_CODE = [
      [["tk-k","const "],["","bot = "],["tk-k","new "],["tk-f","BotgoBot"],["","("],["tk-s","\"shop\""],["",");"]],
      [["tk-c","// commands, written for your idea"]],
      [["","bot."],["tk-f","command"],["","("],["tk-s","\"menu\""],["",", showMenu);"]],
      [["","bot."],["tk-f","command"],["","("],["tk-s","\"order\""],["",", takeOrder);"]],
      [["","bot."],["tk-f","command"],["","("],["tk-s","\"price\""],["",", sendPrices);"]],
      [["","bot."],["tk-f","on"],["","("],["tk-s","\"message\""],["",", autoReply);"]],
      [["","bot."],["tk-f","launch"],["","(); "],["tk-c","// live 24/7"]]
    ];
    var MK_CODE_TOTAL = 0;
    MK_CODE.forEach(function(line){ line.forEach(function(t){ MK_CODE_TOTAL += t[1].length; }); MK_CODE_TOTAL += 1; });
    var mkCodeEl = document.getElementById("mkCode");
    function mkTok(t){
      return t[0] ? '<span class="' + t[0] + '">' + esc(t[1]) + "</span>" : esc(t[1]);
    }
    function mkRenderCode(upto){
      if (!mkCodeEl) return;
      var html = "", used = 0;
      for (var li = 0; li < MK_CODE.length; li++){
        var line = MK_CODE[li], lineLen = 0;
        line.forEach(function(t){ lineLen += t[1].length; });
        if (used + lineLen <= upto){
          html += '<div class="mk-line">' + line.map(mkTok).join("") + "</div>";
          used += lineLen + 1;
        } else if (used < upto){
          var rem = upto - used, lh = '<div class="mk-line">';
          for (var ti = 0; ti < line.length && rem > 0; ti++){
            var take = Math.min(rem, line[ti][1].length);
            lh += mkTok([line[ti][0], line[ti][1].substring(0, take)]);
            rem -= take;
          }
          html += lh + '<span class="mk-caret"></span></div>';
          used = upto + 1;
        } else break;
      }
      mkCodeEl.innerHTML = html;
    }
    async function mkTypeLoop(){
      while (true){
        var upto = 0;
        while (upto < MK_CODE_TOTAL){
          upto += 1;
          mkRenderCode(upto);
          await mkWait(30);
        }
        await mkWait(3600);
        if (mkCodeEl) mkCodeEl.style.opacity = "0";
        await mkWait(450);
        if (mkCodeEl){ mkCodeEl.innerHTML = ""; mkCodeEl.style.opacity = "1"; }
        await mkWait(300);
      }
    }

    /* --- hosting dashboard: deploy cycle + live counters --- */
    var mkStatus = document.getElementById("mkStatus");
    var mkBarFill = document.getElementById("mkBarFill");
    var mkProc = document.getElementById("mkProc");
    var mkUptime = document.getElementById("mkUptime");
    var mkReq = document.getElementById("mkReq");
    var mkUptimeSec = 0, mkReqN = 128, mkOnline = false;
    async function mkDeployLoop(){
      while (true){
        mkOnline = false;
        if (mkStatus){ mkStatus.textContent = "● Deploying"; mkStatus.className = "mk-status deploy"; }
        if (mkProc) mkProc.textContent = "building…";
        for (var p = 0; p <= 100; p += 4){
          if (mkBarFill) mkBarFill.style.width = p + "%";
          await mkWait(70);
        }
        mkOnline = true;
        if (mkStatus){ mkStatus.textContent = "● Online"; mkStatus.className = "mk-status online"; }
        if (mkProc) mkProc.textContent = "running · 24/7";
        await mkWait(7000);
      }
    }
    setInterval(function(){
      if (!mkInView || reducedMotion || !mkOnline) return;
      mkUptimeSec++;
      var h = Math.floor(mkUptimeSec / 3600), m = Math.floor((mkUptimeSec % 3600) / 60), s = mkUptimeSec % 60;
      if (mkUptime) mkUptime.textContent = h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
      if (Math.random() < .7){
        mkReqN += 1 + Math.floor(Math.random() * 3);
        if (mkReq) mkReq.textContent = mkReqN;
      }
    }, 1000);

    /* --- phone test chat --- */
    var mkPhoneBody = document.getElementById("mkPhoneBody");
    function mkMsg(cls, html){
      var d = document.createElement("div");
      d.className = "mk-msg " + cls;
      d.innerHTML = html;
      return d;
    }
    function mkTypingEl(){
      var d = document.createElement("div");
      d.className = "mk-typing";
      d.innerHTML = "<i></i><i></i><i></i>";
      return d;
    }
    async function mkPhoneLoop(){
      while (true){
        if (!mkPhoneBody) return;
        mkPhoneBody.innerHTML = "";
        await mkWait(700);
        var t1 = mkTypingEl(); mkPhoneBody.appendChild(t1);
        await mkWait(900); t1.remove();
        mkPhoneBody.appendChild(mkMsg("user", ".menu"));
        await mkWait(600);
        var t2 = mkTypingEl(); mkPhoneBody.appendChild(t2);
        await mkWait(1000); t2.remove();
        mkPhoneBody.appendChild(mkMsg("bot", "👋 Hi! <b>Shop Bot</b> here.<span class=\"mm\">▸ .order — place an order<br>▸ .price — see prices</span>"));
        await mkWait(4600);
        mkPhoneBody.style.opacity = "0";
        await mkWait(400);
        mkPhoneBody.style.opacity = "1";
      }
    }

    if (!reducedMotion){
      setInterval(function(){
        if (mkInView && Date.now() > mkHoldUntil) mkSetStage(mkStageIdx + 1, false);
      }, 4600);
      function mkStartLoops(){
        if (mkStarted) return;
        mkStarted = true;
        mkTypeLoop();
        mkDeployLoop();
        mkPhoneLoop();
        mkScrLoop();
        mkDashLoop();
      }
      if ("IntersectionObserver" in window){
        var mkio = new IntersectionObserver(function(entries){
          entries.forEach(function(en){
            mkInView = en.isIntersecting;
            mkScene.classList.toggle("inview", en.isIntersecting);
            mkSetFlow(mkInView);
            if (en.isIntersecting) mkStartLoops();
          });
        }, { threshold: 0.18 });
        mkio.observe(mkScene);
      } else {
        mkInView = true;
        mkSetFlow(true);
        mkStartLoops();
      }
    }

    /* --- mini live code on the photo's left monitor --- */
    var mkScrLines = document.getElementById("mkScrLines");
    var MK_SCR = [
      '<span class="tk-k">const</span> bot = <span class="tk-k">new</span> <span class="tk-f">BotgoBot</span>(<span class="tk-s">"shop"</span>);',
      '<span class="tk-c">// commands, written for your idea</span>',
      'bot.<span class="tk-f">command</span>(<span class="tk-s">"menu"</span>, showMenu);',
      'bot.<span class="tk-f">command</span>(<span class="tk-s">"order"</span>, takeOrder);',
      'bot.<span class="tk-f">command</span>(<span class="tk-s">"price"</span>, sendPrices);',
      'bot.<span class="tk-f">on</span>(<span class="tk-s">"message"</span>, autoReply);',
      'bot.<span class="tk-f">launch</span>(); <span class="tk-c">// live 24/7</span>'
    ];
    async function mkScrLoop(){
      if (!mkScrLines) return;
      while (true){
        mkScrLines.innerHTML = "";
        for (var si = 0; si < MK_SCR.length; si++){
          var sd = document.createElement("div");
          sd.className = "nl";
          sd.innerHTML = MK_SCR[si];
          mkScrLines.appendChild(sd);
          await mkWait(620);
        }
        await mkWait(4200);
        mkScrLines.style.opacity = "0";
        await mkWait(400);
        mkScrLines.style.opacity = "1";
      }
    }

    /* --- mini live dashboard on the photo's right monitor --- */
    var mkDashCpu = document.getElementById("mkDashCpu");
    var mkDashRpm = document.getElementById("mkDashRpm");
    var mkDashLine = document.getElementById("mkDashLine");
    var mkDashPts = [50, 55, 48, 60, 57, 64, 52, 58, 62, 55, 60, 66, 59, 63];
    function mkDashDraw(){
      if (mkDashLine){
        var pts = mkDashPts.map(function(v, i){
          return (i * (100 / (mkDashPts.length - 1))).toFixed(1) + "," + (34 - v * 0.42).toFixed(1);
        }).join(" ");
        mkDashLine.setAttribute("points", pts);
      }
      var cur = mkDashPts[mkDashPts.length - 1];
      if (mkDashCpu) mkDashCpu.textContent = Math.round(cur) + "%";
      if (mkDashRpm) mkDashRpm.textContent = Math.round(cur * 0.7);
    }
    async function mkDashLoop(){
      mkDashDraw();
      while (true){
        await mkWait(1300);
        var last = mkDashPts[mkDashPts.length - 1];
        var next = Math.max(34, Math.min(78, last + (Math.random() * 16 - 8)));
        mkDashPts.push(next); mkDashPts.shift();
        mkDashDraw();
      }
    }

    /* --- pointer pan: the whole room moves with the mouse (look-around camera) --- */
    var mkCamEl = document.getElementById("mkCam");
    var mkHint = document.getElementById("mkHint");
    if (mkCamEl && !reducedMotion){
      var mkHudEl = mkScene.querySelector(".mk-hud");
      var mkTestEl = mkScene.querySelector(".mk-testcard");
      var mkPillEl = mkScene.querySelector(".mk-cloudpill");
      var mkGlowEls = mkScene.querySelectorAll(".mk-glow");
      var pTX = 0, pTY = 0, pCX = 0, pCY = 0, pRaf = null, pSeen = false;
      function pApply(){
        var w = mkScene.clientWidth || 1, h = mkScene.clientHeight || 1;
        var x = -pCX * w * 0.04, y = -pCY * h * 0.05;
        mkCamEl.style.transform = "scale(1.13) translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
        var fx = (x * 0.38).toFixed(1), fy = (y * 0.38).toFixed(1);
        if (mkHudEl) mkHudEl.style.transform = "translate(" + fx + "px," + fy + "px)";
        if (mkTestEl) mkTestEl.style.transform = "translate(" + fx + "px," + fy + "px)";
        if (mkPillEl) mkPillEl.style.transform = "translate(" + (x * 0.18).toFixed(1) + "px," + (y * 0.18).toFixed(1) + "px)";
        var gx = (x * 0.45).toFixed(1), gy = (y * 0.45).toFixed(1);
        mkGlowEls.forEach(function(g){ g.style.transform = "translate(" + gx + "px," + gy + "px)"; });
      }
      function pLoop(){
        pCX += (pTX - pCX) * 0.065;
        pCY += (pTY - pCY) * 0.065;
        if (Math.abs(pTX - pCX) < 0.0006) pCX = pTX;
        if (Math.abs(pTY - pCY) < 0.0006) pCY = pTY;
        pApply();
        if (pCX !== pTX || pCY !== pTY) pRaf = requestAnimationFrame(pLoop);
        else pRaf = null;
      }
      function pKick(){ if (!pRaf) pRaf = requestAnimationFrame(pLoop); }
      function pSetFromEvent(e){
        var r = mkScene.getBoundingClientRect();
        if (!r.width || !r.height) return;
        pTX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
        pTY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        pKick();
      }
      function pSeenIt(){
        if (pSeen) return;
        pSeen = true;
        if (mkHint) mkHint.classList.add("gone");
      }
      mkScene.addEventListener("pointermove", function(e){ pSetFromEvent(e); pSeenIt(); });
      mkScene.addEventListener("pointerdown", function(e){ mkScene.classList.add("panning"); pSetFromEvent(e); pSeenIt(); });
      window.addEventListener("pointerup", function(){ mkScene.classList.remove("panning"); });
      mkScene.addEventListener("pointercancel", function(){ mkScene.classList.remove("panning"); });
      mkScene.addEventListener("pointerleave", function(){ pTX = 0; pTY = 0; pKick(); });
      pApply();
    } else if (mkHint){
      mkHint.style.display = "none";
    }

    /* --- enlarged live screen: editor -> save -> terminal -> chat test -> live --- */
    var lvPanel = document.querySelector(".lv-panel");
    var lvCodeView = document.getElementById("lvCode");
    var lvCodeInner = document.getElementById("lvCodeInner");
    var lvTerm = document.getElementById("lvTerm");
    var lvChat = document.getElementById("lvChat");
    var lvSaved = document.getElementById("lvSaved");
    var lvStatus = document.getElementById("lvStatus");
    var lvLiveText = document.getElementById("lvLiveText");
    var lvTabFile = document.getElementById("lvTabFile");
    var lvTabTerm = document.getElementById("lvTabTerm");
    var lvFiles = Array.prototype.slice.call(document.querySelectorAll(".lv-file[data-f]"));
    var lvInView = false, lvStarted = false, lvGen = 0, lvJump = -1, lvCur = [[]];

    var LV_CODE = [
      [["tk-c", "// commands/menu.js — sends the bot menu"]],
      [["FIX", "cosnt|const"], ["", " config = "], ["tk-f", "require"], ["", "("], ["tk-s", "\"../lib/config\""], ["", ");"]],
      [],
      [["tk-k", "module"], ["", "."], ["tk-k", "exports"], ["", " = {"]],
      [["", "  name: "], ["tk-s", "\"menu\""], ["", ","]],
      [["", "  alias: ["], ["tk-s", "\"help\""], ["", ", "], ["tk-s", "\"allmenu\""], ["", "],"]],
      [["", "  category: "], ["tk-s", "\"general\""], ["", ","]],
      [],
      [["", "  "], ["tk-k", "async"], ["", " "], ["tk-f", "run"], ["", "(sock, msg) {"]],
      [["", "    "], ["tk-k", "const"], ["", " text ="]],
      [["", "      "], ["tk-s", "\"╭──〔 \""], ["", " + config.BOT_NAME + "], ["tk-s", "\" 〕──\\n\""], ["", " +"]],
      [["", "      "], ["tk-s", "\"│ .menu · .ping · .alive\\n\""], ["", " +"]],
      [["", "      "], ["tk-s", "\"│ .tagall · .gcstatus\\n\""], ["", " +"]],
      [["", "      "], ["tk-s", "\"╰──────────────\""], ["", ";"]],
      [["", "    "], ["tk-k", "await"], ["", " sock."], ["tk-f", "sendMessage"], ["", "(msg.chat, {"]],
      [["", "      text"]],
      [["", "    });"]],
      [["", "  }"]],
      [["", "};"]]
    ];
    var LV_ACTS = [];
    LV_CODE.forEach(function(line, li){
      if (li > 0) LV_ACTS.push({ t: "nl" });
      line.forEach(function(seg){
        if (seg[0] === "FIX"){
          var parts = seg[1].split("|");
          LV_ACTS.push({ t: "type", cls: "tk-k", txt: parts[0] });
          LV_ACTS.push({ t: "wait", ms: 480 });
          LV_ACTS.push({ t: "del", n: parts[0].length });
          LV_ACTS.push({ t: "type", cls: "tk-k", txt: parts[1] });
        } else {
          LV_ACTS.push({ t: "type", cls: seg[0], txt: seg[1] });
        }
      });
    });

    function lvSleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
    async function lvWaitSeg(ms, gen){
      var left = ms;
      while (left > 0){
        if (gen !== lvGen) return false;
        await lvSleep(Math.min(150, left));
        left -= 150;
      }
      return gen === lvGen;
    }
    async function lvGate(gen){
      while (!lvInView && gen === lvGen) await lvSleep(220);
    }
    function lvTypeChar(cls, ch){
      var line = lvCur[lvCur.length - 1];
      var last = line[line.length - 1];
      if (last && last[0] === cls) last[1] += ch;
      else line.push([cls, ch]);
    }
    function lvDelChar(){
      var line = lvCur[lvCur.length - 1];
      var last = line[line.length - 1];
      if (!last) return;
      last[1] = last[1].slice(0, -1);
      if (!last[1]) line.pop();
    }
    function lvRender(){
      if (!lvCodeInner) return;
      lvCodeInner.innerHTML = lvCur.map(function(line){
        return '<div class="lv-line">' + line.map(function(p){
          return p[0] ? '<span class="' + p[0] + '">' + esc(p[1]) + "</span>" : esc(p[1]);
        }).join("") + "</div>";
      }).join("");
      var lines = lvCodeInner.querySelectorAll(".lv-line");
      if (lines.length){
        var c = document.createElement("span");
        c.className = "lv-caret";
        lines[lines.length - 1].appendChild(c);
      }
    }
    function lvShow(which){
      if (lvCodeView) lvCodeView.hidden = which !== "code";
      if (lvTerm) lvTerm.hidden = which !== "term";
      if (lvChat) lvChat.hidden = which !== "chat";
      if (lvTabFile) lvTabFile.classList.toggle("active", which === "code");
      if (lvTabTerm) lvTabTerm.classList.toggle("active", which === "term");
    }
    function lvSetFile(f){
      lvFiles.forEach(function(el){ el.classList.toggle("on", el.getAttribute("data-f") === f); });
    }
    function lvTermAdd(html, cls){
      var d = document.createElement("div");
      if (cls) d.className = cls;
      d.innerHTML = html;
      lvTerm.appendChild(d);
      return d;
    }
    async function lvTermType(text, gen){
      var d = lvTermAdd("", "cmd");
      for (var i = 0; i < text.length; i++){
        if (gen !== lvGen) return;
        d.textContent += text[i];
        await lvSleep(30);
      }
      await lvSleep(240);
    }
    async function lvTermLine(html, delay, gen, cls){
      await lvSleep(delay);
      if (gen !== lvGen) return;
      lvTermAdd(html, cls || "");
    }

    async function lvPhaseCode(gen){
      mkSetStage(0, false); mkHoldUntil = Date.now() + 60000;
      lvShow("code"); lvSetFile("menu");
      if (lvLiveText) lvLiveText.textContent = "LIVE — WRITING CODE";
      if (lvStatus) lvStatus.textContent = "commands/menu.js — editing…";
      if (lvSaved) lvSaved.classList.remove("show");
      lvCur = [[]]; lvRender();
      await lvGate(gen);
      for (var a = 0; a < LV_ACTS.length; a++){
        if (gen !== lvGen) return;
        var act = LV_ACTS[a];
        if (act.t === "nl"){ lvCur.push([]); lvRender(); await lvSleep(110); }
        else if (act.t === "wait"){ if (!await lvWaitSeg(act.ms, gen)) return; }
        else if (act.t === "del"){
          for (var d = 0; d < act.n; d++){ lvDelChar(); lvRender(); await lvSleep(55); }
        } else {
          for (var c = 0; c < act.txt.length; c++){
            if (gen !== lvGen) return;
            lvTypeChar(act.cls, act.txt[c]);
            lvRender();
            if (c % 14 === 13) await lvGate(gen);
            await lvSleep(17);
          }
        }
      }
      if (lvSaved) lvSaved.classList.add("show");
      if (lvStatus) lvStatus.textContent = "commands/menu.js — saved ✓";
      await lvWaitSeg(1150, gen);
    }
    async function lvPhaseTerm(gen){
      mkSetStage(1, false); mkHoldUntil = Date.now() + 60000;
      lvShow("term"); lvSetFile("index");
      if (lvLiveText) lvLiveText.textContent = "LIVE — STARTING THE BOT";
      if (lvStatus) lvStatus.textContent = "Terminal — npm start";
      if (lvSaved) lvSaved.classList.remove("show");
      if (lvTerm) lvTerm.innerHTML = "";
      await lvGate(gen);
      if (gen !== lvGen) return;
      await lvTermType("$ npm start", gen);
      await lvTermLine("&gt; botgo-bot@1.0.0 start", 280, gen);
      await lvTermLine("&gt; node index.js", 220, gen);
      await lvTermLine("✓ session loaded — shop-bot pairing ok", 460, gen);
      await lvTermLine("✓ WhatsApp connected", 400, gen);
      await lvTermLine("● Shop Bot is live — listening for commands…", 320, gen, "ok");
      await lvWaitSeg(1500, gen);
    }
    async function lvPhaseChat(gen){
      mkSetStage(2, false); mkHoldUntil = Date.now() + 60000;
      lvShow("chat"); lvSetFile("menu");
      if (lvLiveText) lvLiveText.textContent = "LIVE — TESTING IN CHAT";
      if (lvStatus) lvStatus.textContent = "Testing — .menu in a real chat";
      if (lvChat) lvChat.innerHTML = "";
      await lvGate(gen);
      if (gen !== lvGen) return;
      await lvSleep(500);
      lvChat.appendChild(mkMsg("user", ".menu"));
      await lvSleep(650);
      var t = mkTypingEl(); lvChat.appendChild(t);
      await lvSleep(950);
      if (t.parentNode) t.remove();
      if (gen !== lvGen) return;
      lvChat.appendChild(mkMsg("bot", "👋 Hi! <b>Shop Bot</b> here.<span class=\"mm\">╭──〔 Shop Bot 〕──<br>│ .menu · .ping · .alive<br>│ .tagall · .gcstatus<br>╰──────────────</span>"));
      await lvWaitSeg(2800, gen);
    }
    async function lvPhaseLive(gen){
      mkSetStage(3, false); mkHoldUntil = Date.now() + 60000;
      lvShow("chat");
      if (lvLiveText) lvLiveText.textContent = "BOT LIVE — READY TO HAND OVER";
      if (lvStatus) lvStatus.textContent = "Shop Bot — live · running 24/7";
      await lvGate(gen);
      if (gen !== lvGen) return;
      if (lvChat && !lvChat.children.length){
        lvChat.appendChild(mkMsg("user", ".menu"));
        lvChat.appendChild(mkMsg("bot", "👋 Hi! <b>Shop Bot</b> here.<span class=\"mm\">╭──〔 Shop Bot 〕──<br>│ .menu · .ping · .alive<br>│ .tagall · .gcstatus<br>╰──────────────</span>"));
        await lvSleep(600);
      }
      var note = document.createElement("div");
      note.className = "mk-msg bot";
      note.innerHTML = "✓ <b>Bot live.</b> Tested, working, ready to hand over.";
      lvChat.appendChild(note);
      await lvWaitSeg(2600, gen);
    }
    async function lvRun(gen){
      while (gen === lvGen){
        var start = lvJump >= 0 ? lvJump : 0;
        lvJump = -1;
        for (var ph = start; ph < 4 && gen === lvGen; ph++){
          if (ph === 0) await lvPhaseCode(gen);
          else if (ph === 1) await lvPhaseTerm(gen);
          else if (ph === 2) await lvPhaseChat(gen);
          else await lvPhaseLive(gen);
          if (lvJump >= 0) break;
        }
        if (!await lvWaitSeg(300, gen)) return;
      }
    }
    function lvStart(){
      if (lvStarted) return;
      lvStarted = true;
      lvRun(lvGen);
    }
    mkChips.forEach(function(c, ci){
      c.addEventListener("click", function(){
        lvJump = ci;
        lvGen++;
        if (lvStarted) lvRun(lvGen);
      });
    });

    if (reducedMotion){
      /* static preview: the finished code, dashboard line drawn once, no typing */
      lvCur = [[]];
      LV_CODE.forEach(function(line, li){
        if (li > 0) lvCur.push([]);
        line.forEach(function(seg){
          if (seg[0] === "FIX") lvCur[lvCur.length - 1].push(["tk-k", seg[1].split("|")[1]]);
          else lvCur[lvCur.length - 1].push([seg[0], seg[1]]);
        });
      });
      lvRender();
      var lvCaretEl = lvCodeInner ? lvCodeInner.querySelector(".lv-caret") : null;
      if (lvCaretEl) lvCaretEl.remove();
      if (lvSaved) lvSaved.classList.add("show");
      if (lvStatus) lvStatus.textContent = "commands/menu.js — saved ✓ · bot live";
      if (lvLiveText) lvLiveText.textContent = "CODE PREVIEW";
      mkDashDraw();
    } else if (lvPanel && "IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        lvInView = en[0].isIntersecting;
        if (lvInView) lvStart();
      }, { threshold: 0.2 }).observe(lvPanel);
    } else {
      lvInView = true;
      lvStart();
    }
  }

  /* ---------- how the bot works: cycling card highlight ---------- */
  var hwCards = document.querySelectorAll(".hw-card");
  if (hwCards.length){
    var hwIdx = 0, hwInView = false;
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){ hwInView = en[0].isIntersecting; }, { threshold: 0.15 }).observe(hwCards[0].parentElement);
    } else hwInView = true;
    if (!reducedMotion){
      setInterval(function(){
        if (!hwInView || document.hidden) return;
        hwIdx = (hwIdx + 1) % hwCards.length;
        hwCards.forEach(function(c, i){ c.classList.toggle("active", i === hwIdx); });
      }, 3000);
    }
  }

  /* ---------- command playground ---------- */
  var pgStart = Date.now();
  function pgWait(ms){
    return new Promise(function(res){ setTimeout(res, reducedMotion ? Math.min(ms, 90) : ms); });
  }
  function pgTitle(s){ return s.replace(/\b\w/g, function(c){ return c.toUpperCase(); }); }
  function pgUptime(){
    var s = Math.floor((Date.now() - pgStart) / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60);
    s = s % 60; m = m % 60;
    return (h ? h + "h " : "") + (m ? m + "m " : "") + s + "s";
  }
  function pgNow(){
    var d = new Date(), h = d.getHours(), m = d.getMinutes(), ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + ("0" + m).slice(-2) + " " + ap;
  }
  function pgDayDivider(body){
    var d = document.createElement("div");
    d.className = "pg-day";
    d.textContent = "Today";
    body.appendChild(d);
  }
  var pgBotAnswerFn = null; /* set by the You panel; reused by the group panel */
  /* the three Botgo logos, as inline SVG (they recolour with the site themes) */
  var PG_BOT_FACE = '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M24 15.5v-4.2" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="7.8" r="3.6" fill="#fff"/><rect x="10" y="15" width="28" height="23" rx="8.5" stroke="#fff" stroke-width="3"/><rect x="4.6" y="24" width="4.4" height="9" rx="2.2" fill="#fff"/><rect x="39" y="24" width="4.4" height="9" rx="2.2" fill="#fff"/><circle cx="20.2" cy="26.4" r="2.5" fill="#fff"/><circle cx="27.8" cy="26.4" r="2.5" fill="#fff"/><path d="M19.5 33q4.5 3 9 0" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';
  var PG_GC_ICON = '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="8.5" cy="19" r="4.2" fill="#fff" opacity=".55"/><path d="M1.8 37.5c.7-4.6 3.1-7 6.7-7s6 2.4 6.7 7Z" fill="#fff" opacity=".55"/><circle cx="39.5" cy="19" r="4.2" fill="#fff" opacity=".55"/><path d="M32.8 37.5c.7-4.6 3.1-7 6.7-7s6 2.4 6.7 7Z" fill="#fff" opacity=".55"/><path d="M24 13.6v-3.2" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="8.2" r="1.9" fill="#fff"/><rect x="13.5" y="13.2" width="21" height="17" rx="6" fill="#fff"/><rect x="10.6" y="19.6" width="3" height="6.2" rx="1.5" fill="#fff"/><rect x="34.4" y="19.6" width="3" height="6.2" rx="1.5" fill="#fff"/><circle cx="20.6" cy="20.8" r="1.9" fill="var(--accent)"/><circle cx="27.4" cy="20.8" r="1.9" fill="var(--accent)"/><path d="M20.8 25.4q3.2 2 6.4 0" stroke="var(--accent)" stroke-width="1.9" stroke-linecap="round" fill="none"/></svg>';

  /* ----- panel 1: the YOU self chat ----- */
  var youBody = document.getElementById("pgYouBody");
  if (youBody){
    var youForm = document.getElementById("pgYouForm");
    var youInput = document.getElementById("pgYouInput");
    var youBusy = false, youQueue = [];
    function youScroll(){ youBody.scrollTop = youBody.scrollHeight; }
    function youAdd(cls, html){
      var d = document.createElement("div");
      d.className = "bubble " + cls;
      d.innerHTML = (cls.indexOf("bot") !== -1 ? '<span class="pg-msg-av" aria-hidden="true">' + PG_BOT_FACE + "</span>" : "") +
        html + '<span class="time">' + pgNow() + (cls === "user" ? '<span class="ticks">✓✓</span>' : "") + "</span>";
      youBody.appendChild(d);
      while (youBody.children.length > 60) youBody.removeChild(youBody.firstChild);
      youScroll();
      return d;
    }
    function youTypingEl(){
      var t = document.createElement("div");
      t.className = "bubble bot typing";
      t.setAttribute("aria-hidden", "true");
      t.innerHTML = "<i></i><i></i><i></i>";
      youBody.appendChild(t);
      youScroll();
      return t;
    }
    function youShowMenu(){
      var head = '<div class="msec"><div class="menu-head">╔══════════════╗<br><span class="menu-name">✦ BOTGO ✦</span><br>╚══════════════╝</div>' +
        '<div class="menu-hi">👋 Hi! I am <b>Botgo</b>, your demo bot.<br>⚡ Prefix : <b>.</b> — tap any command to try it.</div></div>';
      var foot = '<div class="msec menu-foot">👤 Owner : EMRAN, the Botgo developer<br>💬 Type <b>.order</b> to start your project</div>';
      var bubble = youAdd("bot menu-bubble", head + MENU.map(menuSectionHTML).join("") + foot);
      var secs = bubble.querySelectorAll(".msec");
      secs.forEach(function(s, i){
        setTimeout(function(){ s.classList.add("show"); youScroll(); }, reducedMotion ? 0 : 240 * (i + 1));
      });
      setTimeout(youScroll, reducedMotion ? 0 : 240 * secs.length + 120);
    }
    var PG_STICKER = '<svg width="92" height="92" viewBox="0 0 24 24" fill="none" stroke="#33402e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="4" fill="#ffffff"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1.1" fill="#33402e"/><circle cx="9" cy="13.5" r="1.1" fill="#33402e" stroke="none"/><circle cx="15" cy="13.5" r="1.1" fill="#33402e" stroke="none"/><path d="M9 17c1.2 1.1 4.8 1.1 6 0"/></svg>';
    function pgBotAnswer(qRaw){
      var q = qRaw.toLowerCase();
      if (!q) return "🤖 Ask me something after <b>.bot</b> — try <b>.bot what can you build for my shop?</b>";
      if (q.indexOf("price") !== -1 || q.indexOf("cost") !== -1 || q.indexOf("koto") !== -1) return "🤖 <b>AI answer:</b> Prices are quoted per project — a simple menu bot is a small build, a full order system is bigger. The fastest way to an exact number is <b>.order</b>: the owner replies with a plan and a quote.";
      if (q.indexOf("website") !== -1 || q.indexOf("site") !== -1) return "🤖 <b>AI answer:</b> Yes — websites are built alongside bots here: business sites, online stores, portfolios and landing pages. The site brings people in from Google, the bot answers them in chat. Look under WEBSITE SERVICES in <b>.menu</b>.";
      if (q.indexOf("order") !== -1 || q.indexOf("shop") !== -1 || q.indexOf("business") !== -1) return "🤖 <b>AI answer:</b> For a shop, the classic setup is an order bot: catalog in chat, items and quantities, name, phone and address collected step by step — then the confirmed order lands with you instantly. Type <b>.orderbot</b> for the full picture.";
      if (q.indexOf("who are you") !== -1 || q.indexOf("your name") !== -1) return "🤖 <b>AI answer:</b> I am the Botgo demo assistant, running inside this web page to show how the real bot chats. The real one gets trained on your business's own answers.";
      if (q.indexOf("hi") === 0 || q.indexOf("hello") === 0 || q.indexOf("hey") === 0 || q.indexOf("salam") !== -1) return "🤖 <b>AI answer:</b> Hello, good to meet you! Ask me about bots, websites, prices or ordering — or type <b>.menu</b> for the full command list.";
      if (q.indexOf("group") !== -1) return "🤖 <b>AI answer:</b> In groups I do the admin heavy lifting: welcomes, goodbyes, anti-link, tagall and status posts — watch the group panel next door, it plays those scenes live.";
      return "🤖 <b>AI answer:</b> Good question. In the real bot, I would answer that using the business info I was trained on — opening hours, prices, delivery areas, anything. In this demo, try asking about <b>prices</b>, <b>websites</b>, <b>orders</b> or <b>groups</b>.";
    }
    pgBotAnswerFn = pgBotAnswer;
    function youRespond(raw){
      var t0 = performance.now();
      var t = raw.trim().toLowerCase().replace(/\s+/g, " ");
      var noDot = t.replace(/^\./, "");
      var cmd = noDot.split(" ")[0];
      var arg = noDot.slice(cmd.length).trim();
      var typing = youTypingEl();
      var delay = reducedMotion ? 70 : 620 + Math.random() * 420;
      return new Promise(function(res){
        setTimeout(function(){
          typing.remove();
          if (cmd === "menu"){ youShowMenu(); res(); return; }
          if (cmd === "play"){
            if (!arg){ youAdd("bot", "🎵 Tell me a song name — try <b>.play perfect ed sheeran</b>"); res(); return; }
            youAdd("bot", "🔎 Searching for <b>" + esc(pgTitle(arg)) + "</b>…");
            var t2 = youTypingEl();
            setTimeout(function(){
              t2.remove();
              youAdd("bot", "🎵 <b>" + esc(pgTitle(arg)) + "</b><br>▶ Audio ready · MP3 · high quality<br><i>Demo preview — in the live bot, the song itself arrives here as an audio file, usually within half a minute.</i>");
              res();
            }, reducedMotion ? 70 : 850);
            return;
          }
          if (cmd === "sticker"){
            var st = document.createElement("div");
            st.className = "pg-sticker";
            st.innerHTML = PG_STICKER;
            youBody.appendChild(st);
            youScroll();
            res();
            return;
          }
          var html = null;
          switch (cmd){
            case "ping":
              html = "🏓 <b>Pong!</b><br>⚡ Speed: <b>" + Math.max(1, Math.round(performance.now() - t0)) + " ms</b> in this demo — the real bot answers commands the same way: in seconds, day and night.";
              break;
            case "alive":
              html = "✅ <b>Botgo is alive</b> and listening.<br>⏱ Session uptime: <b>" + pgUptime() + "</b><br>On its server, the real bot stays online 24/7 — this is the same check the owner runs.";
              break;
            case "help":
              html = "<b>Commands you can test here</b><br>✦ <b>.menu</b> — the full menu<br>✦ <b>.ping</b> — speed check<br>✦ <b>.alive</b> — is the bot up?<br>✦ <b>.bot</b> &lt;question&gt; — AI-style answer<br>✦ <b>.play</b> &lt;song&gt; — song search<br>✦ <b>.sticker</b> — send a sticker<br>✦ <b>.weather</b> &lt;city&gt; — weather reply<br>✦ <b>.price</b> · <b>.order</b> · <b>.owner</b> — the business basics<br>Plus every service inside <b>.menu</b>.";
              break;
            case "owner":
              html = "👤 <b>Owner</b> — the Botgo developer, Sylhet, Bangladesh<br>📱 WhatsApp: tap any order button on this page<br>One person plans, builds and supports your bot, so you always talk to the developer directly.";
              break;
            case "bot":
              html = pgBotAnswer(arg);
              break;
            case "weather":
              html = "🌦 <b>Weather — " + esc(pgTitle(arg || "sylhet")) + "</b><br>Partly cloudy · 29°C · feels like 33°<br>💧 Humidity 78% · light rain possible tonight<br><i>Sample format — the live bot fetches real weather for any city you name.</i>";
              break;
            case "price":
              html = REPLIES.price;
              break;
            case "order":
              html = "🛒 <b>Starting an order is easy</b><br>1️⃣ Tap any WhatsApp order button on this page<br>2️⃣ Describe your idea in a few lines<br>3️⃣ Get a plan + an exact quote before any work begins<br>No payment just for asking. Type <b>.owner</b> for the contact card.";
              break;
            case "support":
              html = REPLIES.support;
              break;
            default:
              if (REPLIES[cmd]) html = REPLIES[cmd];
              else if (cmd === "hi" || cmd === "hello" || cmd === "hey") html = "👋 Hello! Type <b>.menu</b> to see everything I can do — or tap a chip below.";
              else html = "❓ I don't have a <b>." + esc(cmd) + "</b> command in this demo. Type <b>.menu</b> to see everything I can do — or tap a command chip below.";
          }
          youAdd("bot", html);
          res();
        }, delay);
      });
    }
    function youPump(){
      if (youBusy) return;
      var text = youQueue.shift();
      if (text === undefined) return;
      youBusy = true;
      youAdd("user", esc(text));
      youRespond(text).then(function(){ youBusy = false; youPump(); });
    }
    function youSays(text){
      if (!text) return;
      youQueue.push(text);
      youPump();
    }
    youForm.addEventListener("submit", function(e){
      e.preventDefault();
      var v = youInput.value.trim();
      if (!v) return;
      youInput.value = "";
      youSays(v);
    });
    document.querySelectorAll("#pgYouChips .chip").forEach(function(chip){
      chip.addEventListener("click", function(){ youSays(chip.getAttribute("data-send")); });
    });
    youBody.addEventListener("click", function(e){
      var el = e.target.closest ? e.target.closest(".mcmd") : null;
      if (el) youSays("." + el.getAttribute("data-cmd"));
    });
    pgDayDivider(youBody);
    youAdd("bot", "👋 This is your <b>You</b> chat — the same self chat the owner uses to command the real bot. Type <b>.menu</b>, or tap any command chip, and watch me answer.");
  }

  /* ----- panel 2: the group chat — a living, fully typable WhatsApp-style group ----- */
  var grpBody = document.getElementById("pgGrpBody");
  if (grpBody){
    var grpMembersEl = document.getElementById("pgMembers");
    var grpForm = document.getElementById("pgGrpForm");
    var grpInput = document.getElementById("pgGrpInput");
    var grpHead = document.getElementById("pgGrpHead");
    var grpChatView = document.getElementById("pgChatView");
    var grpInfoView = document.getElementById("pgInfoView");
    var grpInfoList = document.getElementById("pgMembersList");
    var grpInfoCount = document.getElementById("pgInfoCount");
    var statusRing = document.getElementById("pgStatusRing");
    var statusLabel = document.getElementById("pgStatusLabel");
    var statusBtn = document.getElementById("pgStatusBtn");
    var statusViewer = document.getElementById("pgStatusViewer");
    var svTime = document.getElementById("pgSvTime");
    var svText = document.getElementById("pgSvText");
    var svGroup = document.getElementById("pgSvGroup");

    /* group state — roles and systems actually change behaviour */
    var grpState = { welcome: true, antilink: true, open: true, statusPosted: false };
    var grpYouRole = "Member";
    var grpPool = [
      { name: "Rahim", color: "#d6336c", role: "Member" },
      { name: "Tanvir", color: "#3b6fd4", role: "Member" },
      { name: "Nusrat", color: "#1f9d66", role: "Member" },
      { name: "Arif", color: "#dd6b20", role: "Member" }
    ];
    var grpJoinNames = ["Sabbir", "Mim", "Hasan", "Riya", "Imran", "Tania", "Farhan", "Lima"];
    var grpJoinColors = ["#805ad5", "#c2185b", "#2b6cb0", "#b7791f", "#276749", "#c53030", "#2c7a7b", "#9c4221"];
    var grpJoinIdx = 0;
    var grpBusy = false, grpInView = false, grpLastManual = 0, grpAutoStarted = false;

    function grpCount(){ return grpPool.length + 3; } /* Boss + Botgo Bot + You + demo members */
    function grpUpdateCount(){
      if (grpMembersEl) grpMembersEl.textContent = grpCount() + " members";
      if (grpInfoCount) grpInfoCount.textContent = "Group · " + grpCount() + " members";
    }
    function grpScroll(){ grpBody.scrollTop = grpBody.scrollHeight; }
    function grpTrim(){ while (grpBody.children.length > 48) grpBody.removeChild(grpBody.firstChild); }
    function grpAdd(cls, html, sender, color, av){
      var d = document.createElement("div");
      d.className = "bubble " + cls + (av ? " with-av" : "");
      d.innerHTML = (av ? '<span class="pg-msg-av gc" aria-hidden="true">' + PG_GC_ICON + "</span>" : "") +
        (sender ? '<span class="sender" style="color:' + (color || "var(--accent)") + '">' + sender + "</span>" : "") +
        html + '<span class="time">' + pgNow() + (cls === "user" ? '<span class="ticks">✓✓</span>' : "") + "</span>";
      grpBody.appendChild(d);
      grpTrim();
      grpScroll();
      return d;
    }
    function grpSys(text){
      var d = document.createElement("div");
      d.className = "bubble sys";
      d.textContent = text;
      grpBody.appendChild(d);
      grpTrim();
      grpScroll();
      return d;
    }
    function grpAdminEvent(text){
      var d = document.createElement("div");
      d.className = "bubble admin-ev";
      d.textContent = text;
      grpBody.appendChild(d);
      grpTrim();
      grpScroll();
      return d;
    }
    function grpTyping(ms){
      var t = document.createElement("div");
      t.className = "bubble bot typing";
      t.setAttribute("aria-hidden", "true");
      t.innerHTML = "<i></i><i></i><i></i>";
      grpBody.appendChild(t);
      grpScroll();
      return pgWait(ms).then(function(){ t.remove(); });
    }
    function grpBot(html){ return grpAdd("bot", html, "Botgo Bot · admin", "var(--accent)", true); }
    async function grpBotReply(html){ await grpTyping(reducedMotion ? 60 : 620); return grpBot(html); }
    function grpTag(name){ return '<span class="pg-tag">@' + name + "</span>"; }
    function grpReact(el, emoji){
      var r = document.createElement("span");
      r.className = "pg-react";
      r.textContent = emoji;
      el.appendChild(r);
      grpScroll();
    }

    /* ----- group info view ----- */
    function grpRenderInfo(){
      if (!grpInfoList) return;
      var rows = [
        { name: "Boss", sub: "The Boss — Botgo developer & group creator", role: "Owner", grad: true },
        { name: "Botgo Bot", sub: "Group assistant — anti-link, welcomes, status posts", role: "Group Admin", gc: true },
        { name: "You", sub: "That's you — testing every command live", role: grpYouRole, color: "#0e7490" }
      ].concat(grpPool.map(function(m){
        return { name: m.name, sub: "Demo member", role: m.role, color: m.color };
      }));
      grpInfoList.innerHTML = rows.map(function(r){
        var av = r.gc ? '<span class="pg-mi-av gc" aria-hidden="true">' + PG_GC_ICON + "</span>"
          : r.grad ? '<span class="pg-mi-av grad" aria-hidden="true">' + PG_BOT_FACE + "</span>"
          : '<span class="pg-mi-av" style="background:' + r.color + '">' + r.name.charAt(0) + "</span>";
        var chip = r.role === "Owner" ? '<span class="pg-role owner">Owner</span>'
          : r.role === "Group Admin" ? '<span class="pg-role admin">Group Admin</span>'
          : '<span class="pg-role">Member</span>';
        return '<div class="pg-mi">' + av + '<div class="pg-mi-meta"><b>' + r.name + "</b><span>" + r.sub + "</span></div>" + chip + "</div>";
      }).join("");
      grpUpdateCount();
    }
    function grpShowInfo(show){
      if (!grpChatView || !grpInfoView) return;
      grpChatView.hidden = show;
      grpInfoView.hidden = !show;
      if (show) grpRenderInfo();
    }
    if (grpHead){
      grpHead.addEventListener("click", function(){ grpShowInfo(true); });
      grpHead.addEventListener("keydown", function(e){
        if (e.key === "Enter" || e.key === " "){ e.preventDefault(); grpShowInfo(true); }
      });
    }
    var grpBack = document.getElementById("pgInfoBack");
    if (grpBack) grpBack.addEventListener("click", function(){ grpShowInfo(false); });

    /* ----- status: strip, posting and the full viewer ----- */
    function grpPostStatus(groupName, line){
      grpState.statusPosted = true;
      if (statusRing) statusRing.classList.add("lit");
      if (statusLabel) statusLabel.textContent = "tap to view · posted today " + pgNow();
      if (svText) svText.textContent = line;
      if (svGroup) svGroup.textContent = groupName;
      if (svTime) svTime.textContent = "today · " + pgNow();
    }
    function grpStatusCard(line){
      var wrap = document.createElement("div");
      wrap.className = "pg-status-wrap";
      wrap.innerHTML = '<div class="pg-status"><div class="pg-status-top"><span class="pg-status-av">' + PG_BOT_FACE + '</span><span>Botgo Bot · WhatsApp Status</span></div><div class="pg-status-txt">' + line + '</div><div class="pg-status-time">just now · posted from this group</div></div><div class="pg-status-cap">Status posted — tap the status strip at the top to view it</div>';
      grpBody.appendChild(wrap);
      grpTrim();
      grpScroll();
      return wrap;
    }
    var svTimer = null;
    function grpOpenStatus(){
      if (!statusViewer) return;
      statusViewer.hidden = false;
      statusViewer.classList.remove("open");
      void statusViewer.offsetWidth;
      statusViewer.classList.add("open");
      clearTimeout(svTimer);
      svTimer = setTimeout(grpCloseStatus, 5200);
    }
    function grpCloseStatus(){
      if (!statusViewer) return;
      statusViewer.hidden = true;
      statusViewer.classList.remove("open");
      clearTimeout(svTimer);
    }
    if (statusBtn) statusBtn.addEventListener("click", grpOpenStatus);
    var svCloseBtn = document.getElementById("pgSvClose");
    if (svCloseBtn) svCloseBtn.addEventListener("click", grpCloseStatus);

    async function grpDoGcStatus(all){
      await grpTyping(800);
      var line = "Active and growing — " + grpCount() + " members · anti-link " + (grpState.antilink ? "on" : "off") + " · welcomes " + (grpState.welcome ? "on" : "off") + ". Protected by Botgo Bot, day and night.";
      var msg = grpBot("📢 <b>GC Status — Botgo Test Group</b><br>" + line);
      grpReact(msg, "✅");
      await pgWait(750);
      grpStatusCard("Botgo Test Group is buzzing 🎉 — " + line);
      grpPostStatus("Botgo Test Group", "Botgo Test Group is buzzing 🎉 — " + line);
      if (all){
        await grpTyping(650);
        grpBot("📋 <b>Posted to Status for every demo group:</b><br>✓ <b>Botgo Test Group</b> — Posted<br>✓ <b>Botgo Shop Owners</b> — Posted<br>✓ <b>Botgo Family Group</b> — Posted");
      }
      await grpTyping(600);
      grpBot("✅ <b>.gcstatus" + (all ? " all" : "") + "</b> done — the status message landed in the group first, then the Status went live, with a tick react on the message. Exactly the order the real bot does it.");
    }

    /* ----- members: add / find / target ----- */
    function grpAddMember(name){
      name = name || grpJoinNames[grpJoinIdx % grpJoinNames.length];
      var color = grpJoinColors[grpJoinIdx % grpJoinColors.length];
      grpJoinIdx++;
      var m = { name: name, color: color, role: "Member" };
      grpPool.push(m);
      grpUpdateCount();
      grpRenderInfo();
      return m;
    }
    function grpFindMember(arg){
      var a = (arg || "").toLowerCase();
      for (var i = 0; i < grpPool.length; i++){
        if (grpPool[i].name.toLowerCase() === a) return grpPool[i];
      }
      return null;
    }
    function grpMemberNames(){
      return grpPool.map(function(m){ return m.name; }).join(", ");
    }

    /* ----- auto-play scenes (kept, now state-aware) ----- */
    var GRP_SCENES = {
      join: async function(){
        await pgWait(450);
        var m = grpAddMember();
        grpSys(m.name + " joined using the group's invite link");
        if (grpState.welcome){
          await grpTyping(850);
          grpBot("👋 Welcome " + grpTag(m.name) + " to <b>Botgo Test Group</b>!<br>House rules: no spam links, be kind. Type <b>.menu</b> to see what I can do around here.");
          await pgWait(1150);
          var hello = grpAdd("bot", "Hello everyone! 👋 New here — heard this group never sleeps.", m.name, m.color);
          await pgWait(650);
          grpReact(hello, "❤️");
          await grpTyping(650);
          grpBot("Hi " + grpTag(m.name) + "! Settle in — ask me anything with <b>.bot</b>, or try <b>.play</b> a song.");
        } else {
          await grpTyping(600);
          grpBot("➕ " + grpTag(m.name) + " is in. (Welcome messages are off right now — turn them on with <b>.welcome on</b>.)");
        }
      },
      link: async function(){
        var m = grpPool[Math.floor(Math.random() * grpPool.length)];
        if (!m) return;
        await pgWait(400);
        var msg = grpAdd("bot", "Guys!! 😍 Free followers for everyone, just sign up here 👉 https://free-followers-24.example/win", m.name, m.color);
        if (!grpState.antilink){
          await pgWait(900);
          await grpTyping(650);
          grpBot("👀 That link <b>stayed</b> — anti-link is OFF right now. Turn it back on with <b>.antilink on</b> and the next one vanishes on sight.");
          return;
        }
        await pgWait(1250);
        msg.classList.add("deleted");
        msg.innerHTML = "🚫 <i>This message was deleted</i>";
        grpScroll();
        await grpTyping(750);
        grpBot("⚠ <b>Anti-link</b> — " + grpTag(m.name) + ", links are not allowed in this group. Your message was removed automatically.");
      },
      tagall: async function(){
        var m = grpPool[0];
        if (!m) return;
        await pgWait(350);
        grpAdd("bot", '<span class="cmd">.tagall</span>', m.name, m.color);
        await grpTyping(850);
        var tags = grpTag("Boss") + " " + grpPool.map(function(p){ return grpTag(p.name); }).join(" ") + " " + grpTag("You");
        grpBot("📣 <b>Tagging everyone</b> — " + grpCount() + " members:<br>" + tags + "<br>Group meeting in 10 minutes, don't be late!");
      },
      gcstatus: async function(){
        await pgWait(350);
        grpAdd("bot", '<span class="cmd">.gcstatus all</span>', "Boss · owner", "#b7791f");
        await grpDoGcStatus(true);
      },
      leave: async function(){
        var m = grpPool[grpPool.length - 1];
        if (!m) return;
        await pgWait(400);
        grpSys(m.name + " left");
        grpPool.splice(grpPool.indexOf(m), 1);
        grpUpdateCount();
        grpRenderInfo();
        if (grpState.welcome){
          await grpTyping(800);
          grpBot("👋 Goodbye " + grpTag(m.name) + " — take care! The door stays open if you come back.");
        }
      }
    };
    var grpTriggerBtns = document.querySelectorAll("#pgTriggers .chip");
    function grpSetTriggers(on){
      grpTriggerBtns.forEach(function(b){ b.disabled = !on; });
    }
    async function grpRun(name){
      if (grpBusy || !GRP_SCENES[name]) return;
      grpBusy = true;
      grpSetTriggers(false);
      try { await GRP_SCENES[name](); } catch (e) {}
      grpBusy = false;
      grpSetTriggers(true);
      grpPump();
    }
    grpTriggerBtns.forEach(function(b){
      b.addEventListener("click", function(){
        grpLastManual = Date.now();
        grpRun(b.getAttribute("data-scene"));
      });
    });

    /* ----- typing commands IN the group ----- */
    function grpShowMenu(){
      return grpTyping(750).then(function(){
        var head = '<div class="msec"><div class="menu-head">╔══════════════╗<br><span class="menu-name">✦ BOTGO ✦</span><br>╚══════════════╝</div>' +
          '<div class="menu-hi">👋 Hi! I am <b>Botgo</b>, guarding this group.<br>⚡ Prefix : <b>.</b> — tap any command to try it here.</div></div>';
        var foot = '<div class="msec menu-foot">👑 Group owner (the Boss) : EMRAN, the Botgo developer<br>🛡 Group extras: <b>.tagall</b> <b>.promote</b> <b>.kick</b> <b>.gcstatus</b> — full list in <b>.help</b></div>';
        var bubble = grpAdd("bot menu-bubble", head + MENU.map(menuSectionHTML).join("") + foot, "Botgo Bot · admin", "var(--accent)", true);
        var secs = bubble.querySelectorAll(".msec");
        secs.forEach(function(s, i){
          setTimeout(function(){ s.classList.add("show"); grpScroll(); }, reducedMotion ? 0 : 240 * (i + 1));
        });
        setTimeout(grpScroll, reducedMotion ? 0 : 240 * secs.length + 120);
      });
    }

    async function grpHandle(raw){
      var text = raw.trim();
      if (!text) return;
      var low = text.toLowerCase().replace(/\s+/g, " ");
      var isCmd = low.charAt(0) === ".";
      var noDot = low.replace(/^\./, "");
      var cmd = noDot.split(" ")[0];
      var arg = noDot.slice(cmd.length).trim();
      var rawArg = text.replace(/^\.\S+\s*/, "").trim();

      /* a closed group blocks normal members — exactly like WhatsApp */
      if (!grpState.open){
        if (isCmd && cmd === "open"){
          grpState.open = true;
          grpSys("Boss (the owner) changed the group settings — all members can send messages now");
          await grpBotReply("🔓 <b>Group opened</b> by the Boss — everyone can talk again.");
        } else {
          grpSys("🔒 Only admins can send messages — this group is closed right now. The Boss reopens it with .open");
        }
        return;
      }

      var mine = grpAdd("user", esc(text));

      /* plain messages: links meet anti-link, anything else just lands */
      if (!isCmd){
        if (/(https?:\/\/|www\.)/i.test(text)){
          if (grpState.antilink){
            await pgWait(950);
            mine.classList.add("deleted");
            mine.innerHTML = "🚫 <i>This message was deleted</i>";
            grpScroll();
            await grpBotReply("⚠ <b>Anti-link</b> — " + grpTag("You") + ", links are not allowed in this group. Removed automatically — that's the bot doing its job.");
          }
        } else if (text.length > 3 && Math.random() < 0.45){
          var captured = mine;
          setTimeout(function(){ grpReact(captured, "❤️"); }, reducedMotion ? 60 : 700);
        }
        return;
      }

      switch (cmd){
        case "menu":
          await grpShowMenu();
          return;
        case "ping":
          await grpBotReply("🏓 <b>Pong!</b><br>⚡ Answered in a blink — in a real group the bot replies just as fast, day and night.");
          return;
        case "alive":
          await grpBotReply("✅ <b>Botgo Bot is alive</b> — guarding <b>Botgo Test Group</b>.<br>⏱ Uptime this session: <b>" + pgUptime() + "</b> · " + grpCount() + " members · anti-link " + (grpState.antilink ? "on" : "off") + " · welcomes " + (grpState.welcome ? "on" : "off") + ".");
          return;
        case "help":
          await grpBotReply("🛡 <b>Group commands — every one works right here</b><br>✦ <b>.menu</b> · <b>.ping</b> · <b>.alive</b> · <b>.bot</b> &lt;question&gt; · <b>.play</b> &lt;song&gt; · <b>.sticker</b><br>✦ <b>.tagall</b> — tag every member · <b>.hidetag</b> — tag everyone, quietly<br>✦ <b>.add</b> &lt;name&gt; — a new member joins · <b>.promote</b> / <b>.demote</b> &lt;name&gt; — admin in or out<br>✦ <b>.kick</b> &lt;name&gt; — remove a member · <b>.link</b> — the group invite link<br>✦ <b>.open</b> / <b>.close</b> — who can send messages<br>✦ <b>.welcome on</b> / <b>off</b> · <b>.antilink on</b> / <b>off</b> — the group systems<br>✦ <b>.gstatus</b> — post a group status · <b>.gcstatus</b> / <b>.gcstatus all</b> — GC status into the group + Status");
          return;
        case "owner":
          await grpBotReply("👑 <b>The Boss</b> — owner of this group and the developer behind Botgo.<br>📱 WhatsApp: tap any order button on this page<br>Every Botgo bot is planned, coded and hosted by the Boss himself — one person, start to finish.");
          return;
        case "bot":
          await grpBotReply(pgBotAnswerFn ? pgBotAnswerFn(arg) : "🤖 Ask me something after <b>.bot</b> — prices, websites, orders, groups.");
          return;
        case "play":
          if (!arg){ await grpBotReply("🎵 Tell me a song name — try <b>.play perfect ed sheeran</b>"); return; }
          grpBot("🔎 Searching for <b>" + esc(pgTitle(arg)) + "</b>…");
          await grpTyping(800);
          grpBot("🎵 <b>" + esc(pgTitle(arg)) + "</b><br>▶ Audio ready · MP3 · high quality<br><i>Demo preview — in the live bot, the song itself arrives here as an audio file.</i>");
          return;
        case "sticker":
          await grpTyping(500);
          var st = document.createElement("div");
          st.className = "pg-sticker";
          st.innerHTML = PG_STICKER;
          grpBody.appendChild(st);
          grpTrim();
          grpScroll();
          return;
        case "tagall": {
          var tags = grpTag("Boss") + " " + grpPool.map(function(p){ return grpTag(p.name); }).join(" ") + " " + grpTag("You");
          await grpBotReply("📣 <b>Tagging everyone</b> — " + grpCount() + " members:<br>" + tags + "<br>That is every single member mentioned in one message — nobody misses it.");
          return;
        }
        case "hidetag":
          await grpBotReply("📌 Quick reminder, everyone: group call tonight at 9 — cameras on, ideas ready.<span class=\"pg-quiet\">(hidetag — all " + grpCount() + " members were silently mentioned in this message; it just doesn't show)</span>");
          return;
        case "add": {
          var newName = rawArg ? pgTitle(rawArg.split(" ")[0]) : null;
          var added = grpAddMember(newName);
          grpSys(added.name + " was added to the group");
          if (grpState.welcome){
            await grpBotReply("👋 Welcome " + grpTag(added.name) + " to <b>Botgo Test Group</b>! You are member number " + grpCount() + ". Type <b>.menu</b> to see what I can do around here.");
          } else {
            await grpBotReply("➕ <b>" + esc(added.name) + "</b> added — member number " + grpCount() + ". (Welcome messages are off, so no greeting was sent.)");
          }
          return;
        }
        case "promote": {
          var target = arg ? grpFindMember(arg) : grpPool[grpPool.length - 1];
          if (arg && arg.toLowerCase() === "you"){
            if (grpYouRole === "Group Admin"){ await grpBotReply("👑 You are already a <b>Group Admin</b> here."); return; }
            grpYouRole = "Group Admin";
            grpAdminEvent("👑 You are now a Group Admin");
            grpRenderInfo();
            await grpBotReply("👑 Done — <b>You</b> are a Group Admin now. Check the group info (tap the group name above) — your role already changed.");
            return;
          }
          if (arg && /^(boss|bot|botgo)$/.test(arg.toLowerCase())){
            await grpBotReply("😅 The Boss owns this group and the bot runs it — their roles are not up for promotion.");
            return;
          }
          if (!target){
            await grpBotReply(arg ? "🤔 I could not find a member named <b>" + esc(pgTitle(arg)) + "</b>. Current members: " + grpMemberNames() + "." : "🤔 No demo members to promote right now — add one first with <b>.add</b>.");
            return;
          }
          if (target.role === "Group Admin"){
            await grpBotReply("👑 " + grpTag(target.name) + " is already a <b>Group Admin</b>.");
            return;
          }
          target.role = "Group Admin";
          grpAdminEvent("👑 " + target.name + " is now a Group Admin");
          grpRenderInfo();
          await grpBotReply("👑 Congrats " + grpTag(target.name) + " — you are a <b>Group Admin</b> now. The role already shows in the group info, and admin tools are yours.");
          return;
        }
        case "demote": {
          var dTarget = arg ? grpFindMember(arg) : null;
          if (!dTarget && !arg){
            for (var di = grpPool.length - 1; di >= 0; di--){ if (grpPool[di].role === "Group Admin"){ dTarget = grpPool[di]; break; } }
          }
          if (arg && arg.toLowerCase() === "you"){
            if (grpYouRole !== "Group Admin"){ await grpBotReply("You are not an admin right now — nothing to demote."); return; }
            grpYouRole = "Member";
            grpAdminEvent("You are no longer a Group Admin");
            grpRenderInfo();
            await grpBotReply("Done — <b>You</b> are back to a regular member. The group info already shows it.");
            return;
          }
          if (!dTarget){
            await grpBotReply(arg ? "🤔 I could not find a member named <b>" + esc(pgTitle(arg)) + "</b>." : "Nobody to demote — no demo member is an admin right now. Promote someone first with <b>.promote</b>.");
            return;
          }
          if (dTarget.role !== "Group Admin"){
            await grpBotReply(grpTag(dTarget.name) + " is not an admin — nothing to demote.");
            return;
          }
          dTarget.role = "Member";
          grpAdminEvent(dTarget.name + " is no longer a Group Admin");
          grpRenderInfo();
          await grpBotReply("Done — " + grpTag(dTarget.name) + " is back to a regular member, and the group info already shows the change.");
          return;
        }
        case "kick": {
          var kTarget = arg ? grpFindMember(arg) : grpPool[grpPool.length - 1];
          if (arg && /^(boss|bot|botgo|you)$/.test(arg.toLowerCase())){
            await grpBotReply("😅 Nice try — the Boss, the bot and our guest of honour (you) cannot be removed from this demo group.");
            return;
          }
          if (!kTarget){
            await grpBotReply(arg ? "🤔 I could not find a member named <b>" + esc(pgTitle(arg)) + "</b>. Current members: " + grpMemberNames() + "." : "🤔 No demo members left to remove — add one first with <b>.add</b>.");
            return;
          }
          grpPool.splice(grpPool.indexOf(kTarget), 1);
          grpUpdateCount();
          grpRenderInfo();
          grpSys(kTarget.name + " was removed by Botgo Bot");
          await grpBotReply("👋 <b>" + esc(kTarget.name) + "</b> has been removed from the group — " + grpCount() + " members remain. In a real group, that is the whole job: one command, member gone.");
          return;
        }
        case "link":
          await grpBotReply("🔗 <b>Group invite link</b><br>https://chat.whatsapp.demo/invite/BotgoTestGroup<br><i>Demo link — it leads nowhere on purpose. In a real Botgo group, the live WhatsApp invite link appears here.</i>");
          return;
        case "open":
          await grpBotReply("🔓 The group is already <b>open</b> — every member can send messages.");
          return;
        case "close":
          grpState.open = false;
          grpSys("Boss (the owner) changed the group settings — only admins can send messages now");
          await grpBotReply("🔒 <b>Group closed.</b> Only admins can send messages now. Try typing something yourself and watch the admin-only note appear — the Boss reopens the group with <b>.open</b>.");
          return;
        case "welcome":
          if (arg === "off"){
            grpState.welcome = false;
            await grpBotReply("🔕 <b>Welcome &amp; goodbye messages: OFF.</b> New members will now join quietly — try the <b>Add Member</b> button below and see the difference.");
          } else if (arg === "on"){
            grpState.welcome = true;
            await grpBotReply("🔔 <b>Welcome &amp; goodbye messages: ON.</b> Every new member gets a proper hello from me again.");
          } else {
            await grpBotReply("Welcome &amp; goodbye messages are currently <b>" + (grpState.welcome ? "ON" : "OFF") + "</b>. Change it with <b>.welcome on</b> or <b>.welcome off</b>.");
          }
          return;
        case "antilink":
          if (arg === "off"){
            grpState.antilink = false;
            await grpBotReply("⚠ <b>Anti-link: OFF.</b> Links will stay in the group now — try the <b>Send a Link</b> button below and watch one survive.");
          } else if (arg === "on"){
            grpState.antilink = true;
            await grpBotReply("🛡 <b>Anti-link: ON.</b> The next link a member drops gets deleted on sight, with a warning.");
          } else {
            await grpBotReply("Anti-link is currently <b>" + (grpState.antilink ? "ON" : "OFF") + "</b>. Change it with <b>.antilink on</b> or <b>.antilink off</b>.");
          }
          return;
        case "gstatus": {
          var gLine = "Botgo Test Group is buzzing 🎉 — " + grpCount() + " members strong, anti-link " + (grpState.antilink ? "on" : "off") + ", welcomes " + (grpState.welcome ? "on" : "off") + ", zero spam today.";
          await grpTyping(700);
          grpStatusCard(gLine);
          grpPostStatus("Botgo Test Group", gLine);
          grpBot("📸 <b>Status posted</b> for Botgo Test Group — the ring on the status strip at the top of this panel just lit up. Tap it to view the status full-screen, exactly like real WhatsApp.");
          return;
        }
        case "gcstatus":
          await grpDoGcStatus(arg.indexOf("all") !== -1);
          return;
        default:
          if (REPLIES[cmd]){ await grpBotReply(REPLIES[cmd]); return; }
          if (cmd === "hi" || cmd === "hello" || cmd === "hey"){ await grpBotReply("👋 Hello! Type <b>.menu</b> to see everything I can do in this group — or <b>.help</b> for the group command list."); return; }
          await grpBotReply("❓ I don't have a <b>." + esc(cmd) + "</b> command in this demo. Type <b>.help</b> for everything that works in this group.");
          return;
      }
    }

    var grpQueue = [], grpCmdBusy = false, grpPumpTimer = null;
    async function grpPump(){
      if (grpCmdBusy) return;
      if (grpBusy){
        if (grpQueue.length && !grpPumpTimer){
          grpPumpTimer = setTimeout(function(){ grpPumpTimer = null; grpPump(); }, 700);
        }
        return;
      }
      var text = grpQueue.shift();
      if (text === undefined) return;
      grpCmdBusy = true;
      try { await grpHandle(text); } catch (e) {}
      grpCmdBusy = false;
      grpPump();
    }
    function grpSays(text){
      if (!text) return;
      grpQueue.push(text);
      grpPump();
    }
    if (grpForm){
      grpForm.addEventListener("submit", function(e){
        e.preventDefault();
        var v = grpInput.value.trim();
        if (!v) return;
        grpInput.value = "";
        grpLastManual = Date.now();
        grpSays(v);
      });
    }
    grpBody.addEventListener("click", function(e){
      var el = e.target.closest ? e.target.closest(".mcmd") : null;
      if (el){ grpLastManual = Date.now(); grpSays("." + el.getAttribute("data-cmd")); }
    });

    /* ----- first paint + the auto-play loop ----- */
    grpUpdateCount();
    grpRenderInfo();
    pgDayDivider(grpBody);
    grpBot("🤖 Botgo Bot is guarding this group — anti-link on, welcomes on. The scenes play on their own here; tap a button below to fire one yourself — or type any command in the box: .tagall, .promote, .kick, .gcstatus, all of it works.");
    grpAdd("bot", "Morning all! Match tonight, don't forget 🏏", "Tanvir", "#3b6fd4");
    var grpOrder = ["join", "link", "tagall", "gcstatus", "leave"];
    var grpOrderIdx = 0;
    async function grpAutoLoop(){
      while (true){
        await pgWait(2800);
        if (!grpInView || document.hidden || grpBusy || grpCmdBusy || grpQueue.length || reducedMotion) continue;
        if (Date.now() - grpLastManual < 22000) continue;
        var name = grpOrder[grpOrderIdx % grpOrder.length];
        grpOrderIdx++;
        await grpRun(name);
      }
    }
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        grpInView = en[0].isIntersecting;
        if (grpInView && !grpAutoStarted){ grpAutoStarted = true; grpAutoLoop(); }
      }, { threshold: 0.12 }).observe(grpBody);
    } else { grpInView = true; grpAutoLoop(); }
  }

  /* ---------- playground: platform tabs ---------- */
  var pgTabBtns = document.querySelectorAll(".pg-tab");
  var pgViews = {
    whatsapp: document.getElementById("pgViewWA"),
    telegram: document.getElementById("pgViewTG"),
    discord: document.getElementById("pgViewDC")
  };
  pgTabBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      var key = btn.getAttribute("data-pg-tab");
      pgTabBtns.forEach(function(b){
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      Object.keys(pgViews).forEach(function(k){ if (pgViews[k]) pgViews[k].hidden = k !== key; });
    });
  });

  /* ---------- playground: Telegram demo ---------- */
  var tgBody = document.getElementById("tgBody");
  if (tgBody){
    var tgForm = document.getElementById("tgForm");
    var tgInput = document.getElementById("tgInput");
    var tgBusy = false, tgQueue = [];
    function tgScroll(){ tgBody.scrollTop = tgBody.scrollHeight; }
    function tgTrim(){ while (tgBody.children.length > 60) tgBody.removeChild(tgBody.firstChild); }
    function tgAdd(cls, html){
      var d = document.createElement("div");
      d.className = "tg-msg " + cls;
      d.innerHTML = html + '<span class="time">' + pgNow() + "</span>";
      tgBody.appendChild(d); tgTrim(); tgScroll();
      return d;
    }
    function tgSys(text){
      var d = document.createElement("div");
      d.className = "tg-sys";
      d.textContent = text;
      tgBody.appendChild(d); tgTrim(); tgScroll();
      return d;
    }
    function tgTyping(){
      var t = document.createElement("div");
      t.className = "tg-msg bot typing";
      t.setAttribute("aria-hidden", "true");
      t.innerHTML = "<i></i><i></i><i></i>";
      tgBody.appendChild(t); tgScroll();
      return t;
    }
    function tgAnswer(raw, t0){
      var t = raw.trim().toLowerCase();
      if (t === "/start") return { html: "\u{1F44B} <b>Welcome to Botgo!</b><br>I am the Botgo bot on Telegram. Tap a button below, or type any command \u2014 it all works like the real thing.", inline: true };
      if (t === "/menu") return { html: "\u{1F4CB} <b>Botgo \u00B7 Telegram menu</b><br>\u2726 /start \u2014 welcome + buttons<br>\u2726 /menu \u2014 this menu<br>\u2726 /ping \u2014 speed check<br>\u2726 /help \u2014 every command<br><br>In your group I also welcome new members, remove spam links and post channel announcements for you." };
      if (t === "/ping") return { html: "\u{1F3D3} <b>Pong!</b> \u26A1 " + Math.max(1, Math.round(performance.now() - t0)) + " ms in this demo \u2014 Telegram bots answer in well under a second, day and night." };
      if (t === "/help") return { html: "<b>Telegram commands</b><br>\u2726 /start \u2014 open the bot<br>\u2726 /menu \u2014 command menu<br>\u2726 /ping \u2014 is it fast?<br>\u2726 /help \u2014 this list<br>Plus group tools: welcomes, anti-link and admin notes \u2014 try the two group chips below." };
      if (t === "hi" || t === "hello" || t === "/hi") return { html: "\u{1F44B} Hello! Type /menu to see everything I can do on Telegram." };
      return { html: "\u{1F916} On Telegram I speak in slash commands \u2014 try <b>/menu</b>, <b>/ping</b> or <b>/help</b>. The two group chips below show my welcome and anti-link powers." };
    }
    function tgRespond(raw){
      var t0 = performance.now();
      var typing = tgTyping();
      return pgWait(reducedMotion ? 80 : 550 + Math.random() * 350).then(function(){
        typing.remove();
        var ans = tgAnswer(raw, t0);
        var html = ans.html;
        if (ans.inline) html += '<span class="tg-inline"><button type="button" data-tgact="/menu">\u{1F4CB} Menu</button><button type="button" data-tgact="/help">\u2753 Help</button></span>';
        tgAdd("bot", html);
      });
    }
    async function tgScene(kind){
      tgSys("Botgo Fans \u00B7 Telegram group");
      await pgWait(550);
      if (kind === "join"){
        tgSys("Rafi joined the group");
        await pgWait(500);
        var ty = tgTyping();
        await pgWait(700);
        ty.remove();
        tgAdd("bot", '<span class="sender" style="color:var(--accent)">Botgo Bot</span>\u{1F44B} Welcome to <b>Botgo Fans</b>, Rafi!<br>Type /menu to see what I can do here \u2014 and please keep links out unless an admin approves them first.');
      } else {
        var m = tgAdd("member", '<span class="sender" style="color:#e8912d">Rafi</span>guys join fast, best deal ever \u2014 bit.ly/free-money-now');
        await pgWait(900);
        m.innerHTML = '<span class="sender" style="color:#e8912d">Rafi</span><span class="tg-deleted">\u{1F6AB} This message was deleted by Botgo Bot</span><span class="time">' + pgNow() + "</span>";
        tgScroll();
        await pgWait(450);
        var ty2 = tgTyping();
        await pgWait(600);
        ty2.remove();
        tgAdd("bot", '<span class="sender" style="color:var(--accent)">Botgo Bot</span>\u{1F6E1} <b>Admin note:</b> that link was removed automatically. Links stay off in this group \u2014 ask an admin before posting one.');
      }
    }
    function tgPump(){
      if (tgBusy) return;
      var item = tgQueue.shift();
      if (item === undefined) return;
      tgBusy = true;
      var done = function(){ tgBusy = false; tgPump(); };
      if (item.scene){ tgScene(item.scene).then(done); return; }
      tgAdd("me", esc(item.text));
      tgRespond(item.text).then(done);
    }
    function tgSays(text){ if (text){ tgQueue.push({ text: text }); tgPump(); } }
    tgForm.addEventListener("submit", function(e){
      e.preventDefault();
      var v = tgInput.value.trim();
      if (!v) return;
      tgInput.value = "";
      tgSays(v);
    });
    document.querySelectorAll("#tgChips .chip").forEach(function(chip){
      chip.addEventListener("click", function(){
        var s = chip.getAttribute("data-tgsend");
        if (s) tgSays(s);
        var sc = chip.getAttribute("data-tgscene");
        if (sc){ tgQueue.push({ scene: sc }); tgPump(); }
      });
    });
    tgBody.addEventListener("click", function(e){
      var el = e.target.closest ? e.target.closest("[data-tgact]") : null;
      if (el) tgSays(el.getAttribute("data-tgact"));
    });
    tgSys("Today");
    tgAdd("bot", "\u{1F44B} This is the <b>Botgo Bot</b> Telegram demo. Type <b>/start</b> \u2014 or tap a chip \u2014 and watch the buttons and menus work. The last two chips show what I do inside a group.");
  }

  /* ---------- Discord embed cards (shared by both Discord demos) ---------- */
  function dcEmbed(o){
    var f = "";
    if (o.fields){
      f = '<div class="e-fields">' + o.fields.map(function(p){
        return '<div class="e-field"><b>' + p[0] + "</b><span>" + p[1] + "</span></div>";
      }).join("") + "</div>";
    }
    return '<div class="dc-embed ' + (o.cls || "") + '"><div class="e-title">' + o.title + "</div>" +
      (o.desc ? '<div class="e-desc">' + o.desc + "</div>" : "") + f +
      (o.foot ? '<div class="e-foot">' + o.foot + "</div>" : "") + "</div>";
  }
  function dcMenuEmbed(){
    return dcEmbed({
      title: "\u{1F4CB} Botgo \u00B7 server menu",
      desc: "Everything Botgo does in this server \u2014 run a command and watch it work.",
      fields: [["/menu", "This menu"], ["/ping", "Latency check"], ["/announce", "Post an announcement"], ["/moderate", "Watch automod work"]],
      foot: "Botgo \u00B7 online 24/7"
    });
  }
  function dcWarnEmbed(){
    return dcEmbed({
      cls: "warn",
      title: "\u{1F6E1} Automod \u00B7 warning",
      desc: "@Rafi, that link was removed \u2014 links from new members are blocked in this server. First warning; an admin has been notified.",
      foot: "Botgo automod \u00B7 no admin lifted a finger"
    });
  }
  function dcAnnounceEmbed(){
    return dcEmbed({
      cls: "ann",
      title: "\u{1F4E3} Announcement",
      desc: "Botgo now builds Discord bots too \u2014 slash commands, automod, welcome messages and announcements, all set up for your server. Run /menu to explore.",
      foot: "Botgo \u00B7 #announcements"
    });
  }

  /* ---------- playground: Discord demo ---------- */
  var dcBody = document.getElementById("dcBody");
  if (dcBody){
    var dcForm = document.getElementById("dcForm");
    var dcInput = document.getElementById("dcInput");
    var dcBusy = false, dcQueue = [];
    function dcScroll(){ dcBody.scrollTop = dcBody.scrollHeight; }
    function dcTrim(){ while (dcBody.children.length > 50) dcBody.removeChild(dcBody.firstChild); }
    function dcAdd(o){
      var wrap = document.createElement("div");
      wrap.className = "dc-msg";
      var av = o.bot
        ? '<span class="dc-av bot" aria-hidden="true">' + PG_BOT_FACE + "</span>"
        : '<span class="dc-av" style="background:' + (o.color || "#5865f2") + '" aria-hidden="true">' + esc(o.name.charAt(0)) + "</span>";
      var nameHtml = o.bot ? esc(o.name) : '<span style="color:' + (o.color || "#fff") + '">' + esc(o.name) + "</span>";
      wrap.innerHTML = av + '<div class="dc-content"><div class="dc-author"><b>' + nameHtml + "</b>" +
        (o.bot ? '<span class="dc-bottag">BOT</span>' : "") +
        '<span class="dc-time">Today at ' + pgNow() + "</span></div>" +
        '<div class="dc-text">' + o.html + "</div></div>";
      dcBody.appendChild(wrap); dcTrim(); dcScroll();
      return wrap;
    }
    function dcSys(html){
      var d = document.createElement("div");
      d.className = "dc-sys";
      d.innerHTML = html;
      dcBody.appendChild(d); dcTrim(); dcScroll();
      return d;
    }
    function dcBot(html){ return dcAdd({ bot: true, name: "Botgo", html: html }); }
    async function dcModerate(){
      var m = dcAdd({ name: "Rafi", color: "#e8912d", html: "yo everyone grab this \u2014 free-nitro-claims.example/login" });
      await pgWait(950);
      var txt = m.querySelector(".dc-text");
      if (txt) txt.innerHTML = '<span class="dc-removed">\u{1F6AB} Message removed by automod \u2014 links from new members are blocked in this server.</span>';
      dcScroll();
      await pgWait(500);
      dcBot(dcWarnEmbed());
    }
    async function dcJoin(){
      dcSys("\u2014 #welcome \u2014");
      await pgWait(450);
      dcBot("\u{1F44B} Welcome to <b>Botgo HQ</b>, @Rafi! You are member #128. Say hi in #general and type /menu anywhere to see what I can do.");
    }
    function dcRespond(raw){
      var t = raw.trim().toLowerCase();
      if (t === "/moderate") return dcModerate();
      return pgWait(reducedMotion ? 80 : 550 + Math.random() * 350).then(function(){
        if (t === "/menu") dcBot(dcMenuEmbed());
        else if (t === "/ping") dcBot("\u{1F3D3} <b>Pong!</b> Gateway latency \u2248 " + (34 + Math.floor(Math.random() * 20)) + " ms in this demo \u2014 Discord bots react the moment a message lands.");
        else if (t === "/announce") dcBot(dcAnnounceEmbed());
        else if (t === "hi" || t === "hello") dcBot("\u{1F44B} Hey! Type /menu to see the server commands.");
        else dcBot("\u{1F916} I answer to slash commands here \u2014 try <b>/menu</b>, <b>/ping</b>, <b>/announce</b> or <b>/moderate</b>.");
      });
    }
    function dcPump(){
      if (dcBusy) return;
      var item = dcQueue.shift();
      if (item === undefined) return;
      dcBusy = true;
      var done = function(){ dcBusy = false; dcPump(); };
      if (item.scene === "join"){ dcJoin().then(done); return; }
      if (item.scene === "moderate"){ dcModerate().then(done); return; }
      dcAdd({ name: "You", color: "#2f9e6e", html: esc(item.text) });
      dcRespond(item.text).then(done);
    }
    function dcSays(text){ if (text){ dcQueue.push({ text: text }); dcPump(); } }
    dcForm.addEventListener("submit", function(e){
      e.preventDefault();
      var v = dcInput.value.trim();
      if (!v) return;
      dcInput.value = "";
      dcSays(v);
    });
    document.querySelectorAll("#dcChips .chip").forEach(function(chip){
      chip.addEventListener("click", function(){
        var s = chip.getAttribute("data-dcsend");
        if (s === "/moderate"){ dcQueue.push({ scene: "moderate" }); dcPump(); return; }
        if (s) dcSays(s);
        var sc = chip.getAttribute("data-dcscene");
        if (sc){ dcQueue.push({ scene: sc }); dcPump(); }
      });
    });
    dcSys("\u2014 #general \u00B7 today \u2014");
    dcBot("\u{1F44B} Botgo is online in this server. Type <b>/menu</b> or tap a chip \u2014 and try /moderate to watch automod catch a bad link.");
  }

  /* ---------- all bots in action: Telegram demo (standalone, auto-playing) ---------- */
  var abaTgBody = document.getElementById("abaTgBody");
  if (abaTgBody){
    var abaTgForm = document.getElementById("abaTgForm");
    var abaTgInput = document.getElementById("abaTgInput");
    var abaTgBusy = false, abaTgQueue = [], abaTgInView = false, abaTgStarted = false, abaTgLastManual = 0;
    function abaTgScroll(){ abaTgBody.scrollTop = abaTgBody.scrollHeight; }
    function abaTgTrim(){ while (abaTgBody.children.length > 60) abaTgBody.removeChild(abaTgBody.firstChild); }
    function abaTgAdd(cls, html){
      var d = document.createElement("div");
      d.className = "tg-msg " + cls;
      d.innerHTML = html + '<span class="time">' + pgNow() + "</span>";
      abaTgBody.appendChild(d); abaTgTrim(); abaTgScroll();
      return d;
    }
    function abaTgSys(text){
      var d = document.createElement("div");
      d.className = "tg-sys";
      d.textContent = text;
      abaTgBody.appendChild(d); abaTgTrim(); abaTgScroll();
      return d;
    }
    function abaTgTyping(){
      var t = document.createElement("div");
      t.className = "tg-msg bot typing";
      t.setAttribute("aria-hidden", "true");
      t.innerHTML = "<i></i><i></i><i></i>";
      abaTgBody.appendChild(t); abaTgScroll();
      return t;
    }
    var ABA_TG_MENU = "\u{1F4CB} <b>Botgo \u00B7 Telegram menu</b><br>\u2726 /start \u2014 welcome + buttons<br>\u2726 /menu \u2014 this menu<br>\u2726 /ping \u2014 speed check<br>\u2726 /help \u2014 every command<br>\u2726 /order \u2014 get a bot like this<br><br>In groups I also welcome new members, delete spam links and post broadcasts for the admins.";
    var ABA_TG_WELCOME = "\u{1F44B} <b>Welcome to Botgo!</b><br>I am the Botgo bot on Telegram \u2014 menus, buttons, group guarding and broadcasts, all running from one bot. Tap a button below, or type any command.";
    var ABA_TG_INLINE = '<span class="tg-inline"><button type="button" data-abaact="/menu">\u{1F4CB} Menu</button><button type="button" data-abaact="/order">\u{1F6D2} Order a Bot</button></span>';
    function abaTgAnswer(raw, t0){
      var t = raw.trim().toLowerCase();
      if (t === "/start") return ABA_TG_WELCOME + ABA_TG_INLINE;
      if (t === "/menu") return ABA_TG_MENU;
      if (t === "/ping") return "\u{1F3D3} <b>Pong!</b> \u26A1 " + Math.max(1, Math.round(performance.now() - t0)) + " ms in this demo \u2014 Telegram bots reply in well under a second, day and night.";
      if (t === "/help") return "<b>Telegram commands</b><br>\u2726 /start \u2014 open the bot<br>\u2726 /menu \u2014 command menu<br>\u2726 /ping \u2014 is it fast?<br>\u2726 /help \u2014 this list<br>\u2726 /order \u2014 get a bot like this<br>Plus group tools: welcomes, anti-link and admin notes \u2014 the story that plays here shows them all.";
      if (t === "/order") return "\u{1F6D2} <b>Getting a bot like this is simple:</b> tap <b>Order on WhatsApp</b> just under the playground, tell the Boss what your bot should do, and you get an exact quote before any work starts.";
      if (t === "hi" || t === "hello" || t === "/hi") return "\u{1F44B} Hello! Type /menu to see everything I can do on Telegram.";
      return "\u{1F916} On Telegram I speak in slash commands \u2014 try <b>/menu</b>, <b>/ping</b>, <b>/help</b> or <b>/order</b>.";
    }
    function abaTgRespond(raw, asAct){
      var t0 = performance.now();
      if (!asAct) abaTgAdd("me", esc(raw));
      var typing = abaTgTyping();
      return pgWait(reducedMotion ? 80 : 520 + Math.random() * 320).then(function(){
        typing.remove();
        abaTgAdd("bot", abaTgAnswer(raw, t0));
      });
    }
    function abaTgPump(){
      if (abaTgBusy) return;
      var item = abaTgQueue.shift();
      if (item === undefined) return;
      abaTgBusy = true;
      abaTgRespond(item.text, item.act).then(function(){ abaTgBusy = false; abaTgPump(); });
    }
    function abaTgSays(text, act){
      if (!text) return;
      abaTgLastManual = Date.now();
      abaTgQueue.push({ text: text, act: !!act });
      abaTgPump();
    }
    async function abaTgCycle(){
      var t0 = Date.now();
      function alive(){ return abaTgLastManual <= t0; }
      abaTgSys("Private chat \u00B7 Botgo Bot");
      await pgWait(600); if (!alive()) return;
      abaTgAdd("me", "/start");
      await pgWait(450); if (!alive()) return;
      var ty = abaTgTyping();
      await pgWait(650); ty.remove(); if (!alive()) return;
      abaTgAdd("bot", ABA_TG_WELCOME + ABA_TG_INLINE);
      await pgWait(1800); if (!alive()) return;
      abaTgSys("You tapped \u{1F4CB} Menu");
      await pgWait(500); if (!alive()) return;
      var ty2 = abaTgTyping();
      await pgWait(600); ty2.remove(); if (!alive()) return;
      abaTgAdd("bot", ABA_TG_MENU);
      await pgWait(1600); if (!alive()) return;
      abaTgAdd("me", "/ping");
      await pgWait(400); if (!alive()) return;
      var ty3 = abaTgTyping();
      await pgWait(420); ty3.remove(); if (!alive()) return;
      abaTgAdd("bot", "\u{1F3D3} <b>Pong!</b> \u26A1 38 ms \u2014 answered the moment it landed. That instant reply is the whole point of a bot.");
      await pgWait(1500); if (!alive()) return;
      abaTgSys("Botgo Fans \u00B7 Telegram group");
      await pgWait(500); if (!alive()) return;
      abaTgSys("Sabbir joined the group");
      await pgWait(550); if (!alive()) return;
      var ty4 = abaTgTyping();
      await pgWait(650); ty4.remove(); if (!alive()) return;
      abaTgAdd("bot", '<span class="sender" style="color:var(--accent)">Botgo Bot</span>\u{1F44B} Welcome to <b>Botgo Fans</b>, Sabbir!<br>Type /menu to see what I can do here \u2014 and please keep links out unless an admin approves them first.');
      await pgWait(1600); if (!alive()) return;
      var spam = abaTgAdd("member", '<span class="sender" style="color:#e8912d">Sabbir</span>guys join fast, best deal ever \u2014 bit.ly/free-money-now');
      await pgWait(950); if (!alive()) return;
      spam.innerHTML = '<span class="sender" style="color:#e8912d">Sabbir</span><span class="tg-deleted">\u{1F6AB} This message was deleted by Botgo Bot</span><span class="time">' + pgNow() + "</span>";
      abaTgScroll();
      await pgWait(500); if (!alive()) return;
      abaTgAdd("bot", '<span class="sender" style="color:var(--accent)">Botgo Bot</span>\u{1F6E1} <b>Admin note:</b> that link was removed automatically. Links stay off in this group \u2014 ask an admin before posting one.');
      await pgWait(1600); if (!alive()) return;
      abaTgSys("Botgo Channel \u00B7 broadcast");
      await pgWait(500); if (!alive()) return;
      abaTgAdd("bot", '<span class="sender" style="color:var(--accent)">Botgo Bot</span>\u{1F4E3} <b>Broadcast:</b> new Telegram bots now ship with group guarding built in \u2014 welcomes, anti-link and admin notes from day one. Type /menu here to see one working.');
    }
    async function abaTgStoryLoop(){
      while (true){
        await pgWait(2600);
        if (!abaTgInView || document.hidden || abaTgBusy || abaTgQueue.length || reducedMotion) continue;
        if (Date.now() - abaTgLastManual < 22000) continue;
        abaTgBusy = true;
        try { await abaTgCycle(); } catch(e){}
        abaTgBusy = false;
        abaTgPump();
        await pgWait(5000);
      }
    }
    abaTgForm.addEventListener("submit", function(e){
      e.preventDefault();
      var v = abaTgInput.value.trim();
      if (!v) return;
      abaTgInput.value = "";
      abaTgSays(v, false);
    });
    document.querySelectorAll("#abaTgChips .chip").forEach(function(chip){
      chip.addEventListener("click", function(){ abaTgSays(chip.getAttribute("data-abatg"), false); });
    });
    abaTgBody.addEventListener("click", function(e){
      var el = e.target.closest ? e.target.closest("[data-abaact]") : null;
      if (el) abaTgSays(el.getAttribute("data-abaact"), true);
    });
    abaTgSys("Today");
    abaTgAdd("bot", "\u{1F44B} This is the <b>Botgo Bot</b> Telegram demo, out in the open \u2014 the story plays on its own below, or type <b>/start</b> and drive it yourself.");
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        abaTgInView = en[0].isIntersecting;
        if (abaTgInView && !abaTgStarted){ abaTgStarted = true; abaTgStoryLoop(); }
      }, { threshold: 0.12 }).observe(abaTgBody);
    } else { abaTgInView = true; abaTgStoryLoop(); }
  }

  /* ---------- all bots in action: Discord demo (standalone, auto-playing) ---------- */
  var abaDcBody = document.getElementById("abaDcBody");
  if (abaDcBody){
    var abaDcForm = document.getElementById("abaDcForm");
    var abaDcInput = document.getElementById("abaDcInput");
    var abaDcBusy = false, abaDcQueue = [], abaDcInView = false, abaDcStarted = false, abaDcLastManual = 0;
    function abaDcScroll(){ abaDcBody.scrollTop = abaDcBody.scrollHeight; }
    function abaDcTrim(){ while (abaDcBody.children.length > 50) abaDcBody.removeChild(abaDcBody.firstChild); }
    function abaDcAdd(o){
      var wrap = document.createElement("div");
      wrap.className = "dc-msg";
      var av = o.bot
        ? '<span class="dc-av bot" aria-hidden="true">' + PG_BOT_FACE + "</span>"
        : '<span class="dc-av" style="background:' + (o.color || "#5865f2") + '" aria-hidden="true">' + esc(o.name.charAt(0)) + "</span>";
      var nameHtml = o.bot ? esc(o.name) : '<span style="color:' + (o.color || "#fff") + '">' + esc(o.name) + "</span>";
      wrap.innerHTML = av + '<div class="dc-content"><div class="dc-author"><b>' + nameHtml + "</b>" +
        (o.bot ? '<span class="dc-bottag">BOT</span>' : "") +
        '<span class="dc-time">Today at ' + pgNow() + "</span></div>" +
        '<div class="dc-text">' + o.html + "</div></div>";
      abaDcBody.appendChild(wrap); abaDcTrim(); abaDcScroll();
      return wrap;
    }
    function abaDcSys(html){
      var d = document.createElement("div");
      d.className = "dc-sys";
      d.innerHTML = html;
      abaDcBody.appendChild(d); abaDcTrim(); abaDcScroll();
      return d;
    }
    function abaDcBot(html){ return abaDcAdd({ bot: true, name: "Botgo", html: html }); }
    async function abaDcModerate(){
      var m = abaDcAdd({ name: "Rafi", color: "#e8912d", html: "yo everyone grab this \u2014 free-nitro-claims.example/login" });
      await pgWait(950);
      var txt = m.querySelector(".dc-text");
      if (txt) txt.innerHTML = '<span class="dc-removed">\u{1F6AB} Message removed by automod \u2014 links from new members are blocked in this server.</span>';
      abaDcScroll();
      await pgWait(500);
      abaDcBot(dcWarnEmbed());
    }
    function abaDcRespond(raw){
      var t = raw.trim().toLowerCase();
      if (t === "/moderate") return abaDcModerate();
      return pgWait(reducedMotion ? 80 : 550 + Math.random() * 350).then(function(){
        if (t === "/menu") abaDcBot(dcMenuEmbed());
        else if (t === "/ping") abaDcBot("\u{1F3D3} <b>Pong!</b> Gateway latency \u2248 " + (34 + Math.floor(Math.random() * 20)) + " ms in this demo \u2014 Discord bots react the moment a message lands.");
        else if (t === "/announce") abaDcBot(dcAnnounceEmbed());
        else if (t === "hi" || t === "hello") abaDcBot("\u{1F44B} Hey! Run /menu to see the server commands.");
        else abaDcBot("\u{1F916} I answer to slash commands here \u2014 try <b>/menu</b>, <b>/ping</b>, <b>/announce</b> or <b>/moderate</b>.");
      });
    }
    function abaDcPump(){
      if (abaDcBusy) return;
      var item = abaDcQueue.shift();
      if (item === undefined) return;
      abaDcBusy = true;
      var done = function(){ abaDcBusy = false; abaDcPump(); };
      if (item.scene === "moderate"){ abaDcModerate().then(done); return; }
      abaDcAdd({ name: "You", color: "#2f9e6e", html: esc(item.text) });
      abaDcRespond(item.text).then(done);
    }
    function abaDcSays(text){
      if (!text) return;
      abaDcLastManual = Date.now();
      if (text.trim().toLowerCase() === "/moderate"){ abaDcQueue.push({ scene: "moderate" }); }
      else abaDcQueue.push({ text: text });
      abaDcPump();
    }
    async function abaDcCycle(){
      var t0 = Date.now();
      function alive(){ return abaDcLastManual <= t0; }
      abaDcSys("\u2014 #welcome \u2014");
      await pgWait(500); if (!alive()) return;
      abaDcBot("\u{1F44B} Welcome to <b>Botgo HQ</b>, @Nusrat! You are member #129. Say hi in #general and run /menu anywhere to see what I can do.");
      await pgWait(1600); if (!alive()) return;
      abaDcSys("\u2014 #general \u2014");
      await pgWait(450); if (!alive()) return;
      abaDcAdd({ name: "Rafi", color: "#e8912d", html: "/menu" });
      await pgWait(550); if (!alive()) return;
      abaDcBot(dcMenuEmbed());
      await pgWait(1600); if (!alive()) return;
      abaDcAdd({ name: "Nusrat", color: "#2f9e6e", html: "/ping" });
      await pgWait(450); if (!alive()) return;
      abaDcBot("\u{1F3D3} <b>Pong!</b> Gateway latency \u2248 41 ms \u2014 Discord bots react the moment a message lands.");
      await pgWait(1500); if (!alive()) return;
      var m = abaDcAdd({ name: "Rafi", color: "#e8912d", html: "yo everyone grab this \u2014 free-nitro-claims.example/login" });
      await pgWait(950); if (!alive()) return;
      var txt = m.querySelector(".dc-text");
      if (txt) txt.innerHTML = '<span class="dc-removed">\u{1F6AB} Message removed by automod \u2014 links from new members are blocked in this server.</span>';
      abaDcScroll();
      await pgWait(550); if (!alive()) return;
      abaDcBot(dcWarnEmbed());
      await pgWait(1600); if (!alive()) return;
      abaDcAdd({ name: "Boss", color: "#d6455b", html: "/announce" });
      await pgWait(550); if (!alive()) return;
      abaDcBot(dcAnnounceEmbed());
    }
    async function abaDcStoryLoop(){
      while (true){
        await pgWait(3000);
        if (!abaDcInView || document.hidden || abaDcBusy || abaDcQueue.length || reducedMotion) continue;
        if (Date.now() - abaDcLastManual < 22000) continue;
        abaDcBusy = true;
        try { await abaDcCycle(); } catch(e){}
        abaDcBusy = false;
        abaDcPump();
        await pgWait(5000);
      }
    }
    abaDcForm.addEventListener("submit", function(e){
      e.preventDefault();
      var v = abaDcInput.value.trim();
      if (!v) return;
      abaDcInput.value = "";
      abaDcSays(v);
    });
    document.querySelectorAll("#abaDcChips .chip").forEach(function(chip){
      chip.addEventListener("click", function(){ abaDcSays(chip.getAttribute("data-abadc")); });
    });
    abaDcSys("\u2014 #general \u00B7 today \u2014");
    abaDcBot("\u{1F44B} Botgo is online in this server. The story plays on its own below \u2014 or run <b>/menu</b>, <b>/announce</b> and <b>/moderate</b> yourself and watch the embed cards land.");
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        abaDcInView = en[0].isIntersecting;
        if (abaDcInView && !abaDcStarted){ abaDcStarted = true; abaDcStoryLoop(); }
      }, { threshold: 0.12 }).observe(abaDcBody);
    } else { abaDcInView = true; abaDcStoryLoop(); }
  }

  /* ---------- FAQ ---------- */
  document.querySelectorAll(".faq-item").forEach(function(item){
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    q.addEventListener("click", function(){
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function(other){
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = "0px";
        other.querySelector(".faq-q").setAttribute("aria-expanded","false");
      });
      if (!isOpen){
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded","true");
      }
    });
  });
})();

}catch(e){ if(window.console) console.warn("botgo script 2", e); }
/* ===== source script 3 ===== */
try{

/* ---------- SEO checker demo (sample data, labelled as such) ---------- */
(function(){
  "use strict";
  var form = document.getElementById("seoForm");
  if (!form) return;
  var input = document.getElementById("seoInput");
  var btn = document.getElementById("seoCheckBtn");
  var rows = Array.prototype.slice.call(document.querySelectorAll("#seoChecks .seo-row"));
  var ringFg = document.getElementById("seoRingFg");
  var scoreNum = document.getElementById("seoScoreNum");
  var clicksEl = document.getElementById("seoClicks");
  var imprEl = document.getElementById("seoImpr");
  var posNowEl = document.getElementById("seoPosNow");
  var kwLabel = document.getElementById("seoKwLabel");
  var lineEl = document.getElementById("seoLine");
  var dotEl = document.getElementById("seoDot");
  var posStartEl = document.getElementById("seoPosStart");
  var posEndEl = document.getElementById("seoPosEnd");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CIRC = 326.7;
  var running = false;

  var CHECKS = [
    { state: "ok",   note: "Title and description found, with room for a stronger keyword", tag: "Good" },
    { state: "ok",   note: "Clear buying intent in the words people search", tag: "Good" },
    { state: "ok",   note: "Loads quickly on a mid-range phone", tag: "Good" },
    { state: "warn", note: "A few pages are thin — content can grow", tag: "Needs work" },
    { state: "warn", note: "Only a handful of quality links so far", tag: "Needs work" },
    { state: "ok",   note: "Profile is live — photos and posts would lift it", tag: "Good" }
  ];

  function hashStr(s){ var h = 0; for (var i = 0; i < s.length; i++){ h = (h * 31 + s.charCodeAt(i)) | 0; } return Math.abs(h); }
  function fmt(n){ return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function setRow(i, state, note, tag){
    var r = rows[i]; if (!r) return;
    r.setAttribute("data-state", state);
    var small = r.querySelector("small"); if (small) small.textContent = note;
    var tg = r.querySelector(".seo-row-tag"); if (tg) tg.textContent = tag || "";
  }
  function posToY(p){ return 14 + (Math.min(Math.max(p, 1), 30) - 1) * (114 / 29); }
  function chartPoints(startPos, endPos){
    var pts = [], N = 8;
    for (var i = 0; i < N; i++){
      var t = i / (N - 1);
      var p = startPos + (endPos - startPos) * (t * t * (3 - 2 * t));
      if (i > 0 && i < N - 1) p += Math.sin(i * 1.7) * 0.7 * (1 - t);
      pts.push([14 + t * 292, posToY(p)]);
    }
    return pts;
  }
  function animateNumbers(score, clicks, impr, dur){
    var t0 = null;
    function step(ts){
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      scoreNum.textContent = Math.round(score * e);
      ringFg.style.strokeDashoffset = (CIRC * (1 - (score / 100) * e)).toFixed(1);
      clicksEl.textContent = fmt(clicks * e);
      imprEl.textContent = fmt(impr * e);
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function drawChart(pts, animate){
    function show(n){
      var s = "";
      for (var i = 0; i < n; i++) s += pts[i][0].toFixed(1) + "," + pts[i][1].toFixed(1) + " ";
      lineEl.setAttribute("points", s.trim());
      var last = pts[Math.max(0, n - 1)];
      dotEl.setAttribute("cx", last[0]); dotEl.setAttribute("cy", last[1]);
    }
    if (!animate){ show(pts.length); return; }
    var i = 1;
    show(1);
    var iv = setInterval(function(){
      i++;
      show(i);
      if (i >= pts.length) clearInterval(iv);
    }, 150);
  }

  function run(){
    if (running) return;
    running = true;
    btn.disabled = true;
    btn.textContent = "Scanning…";
    var q = (input.value || "").trim() || "your website";
    kwLabel.textContent = "“" + q.toLowerCase() + "”";
    var h = hashStr(q.toLowerCase());
    var score = 72 + (h % 17);
    var clicks = 640 + (h % 900);
    var impr = clicks * (14 + (h % 9));
    var startPos = 16 + (h % 12);
    var endPos = 3 + (h % 4);

    rows.forEach(function(r, i){ setRow(i, "idle", "Waiting to scan…", ""); });
    scoreNum.textContent = "–";
    ringFg.style.strokeDashoffset = CIRC;
    clicksEl.textContent = "0"; imprEl.textContent = "0"; posNowEl.textContent = "–";
    lineEl.setAttribute("points", "");
    dotEl.setAttribute("cx", -10); dotEl.setAttribute("cy", -10);
    posStartEl.textContent = "#–"; posEndEl.textContent = "#–";

    var stepMs = reduced ? 60 : 430;
    rows.forEach(function(r, i){
      setTimeout(function(){ setRow(i, "scan", "Scanning…", ""); }, 200 + i * stepMs);
      setTimeout(function(){
        var c = CHECKS[i];
        setRow(i, c.state, c.note, c.tag);
        if (i === rows.length - 1){
          setTimeout(function(){
            posStartEl.textContent = "#" + startPos;
            posEndEl.textContent = "#" + endPos;
            posNowEl.textContent = "#" + endPos;
            if (reduced){
              scoreNum.textContent = score;
              ringFg.style.strokeDashoffset = (CIRC * (1 - score / 100)).toFixed(1);
              clicksEl.textContent = fmt(clicks);
              imprEl.textContent = fmt(impr);
            } else {
              animateNumbers(score, clicks, impr, 1100);
            }
            drawChart(chartPoints(startPos, endPos), !reduced);
            btn.disabled = false;
            btn.textContent = "Check again";
            running = false;
          }, reduced ? 60 : 350);
        }
      }, 200 + i * stepMs + (reduced ? 40 : 460));
    });
  }
  form.addEventListener("submit", function(e){ e.preventDefault(); run(); });
})();

/* ---------- Behind Botgo: real-time 3D room (Three.js), photo fallback stays if anything fails.
   Three.js itself lazy-loads only when this section nears the viewport. ---------- */
window.initBotgoRoom = function(){
  "use strict";
  var wrap = document.getElementById("mk3d");
  var canvas = document.getElementById("mk3dCanvas");
  var sceneEl = document.getElementById("makerScene");
  var hint = document.getElementById("mk3dHint");
  if (!wrap || !canvas || !sceneEl) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;                 /* reduced motion: photo version stays */
  if (!window.THREE) return;           /* CDN failed: photo version stays */

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: "low-power" });
  } catch (e) { return; }              /* no WebGL: photo version stays */
  if (!renderer) return;

  try { buildScene(); } catch (e) {
    try { renderer.dispose(); } catch (e2) {}
    return;                            /* any build error: photo version stays */
  }

  function cssColor(name, fallback){
    var v = "";
    try { v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); } catch (e) {}
    return v || fallback;
  }

  function buildScene(){
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 820 ? 1.15 : 1.5));
    if (renderer.outputEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x17120d);
    scene.fog = new THREE.Fog(0x17120d, 10, 18);

    var camera = new THREE.PerspectiveCamera(40, 3 / 2, 0.1, 40);

    /* ----- lights ----- */
    scene.add(new THREE.HemisphereLight(0x93a7cc, 0x201409, 0.38));
    var dir = new THREE.DirectionalLight(0xfff2df, 0.28);
    dir.position.set(2.5, 3.4, 3.5);
    scene.add(dir);
    var lampLight = new THREE.PointLight(0xffb066, 1.2, 7, 2);
    lampLight.position.set(-1.18, 1.34, -0.98);
    scene.add(lampLight);
    var screenLight = new THREE.PointLight(0xa3e635, 0.55, 4.5, 2);
    screenLight.position.set(0, 1.25, 0.3);
    scene.add(screenLight);

    function std(color, rough, metal){
      return new THREE.MeshStandardMaterial({ color: color, roughness: rough == null ? 0.85 : rough, metalness: metal || 0 });
    }
    function box(w, h, d, material, x, y, z){
      var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
      m.position.set(x, y, z);
      return m;
    }

    /* ----- room ----- */
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 11), std(0x201812, 0.95));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 1.5);
    scene.add(floor);
    var rug = box(3.6, 0.015, 2.3, std(0x33241a, 1), 0.1, 0.008, 0.75);
    scene.add(rug);
    var backWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 4.8), std(0x2b211b, 0.95));
    backWall.position.set(0, 2.4, -1.7);
    scene.add(backWall);
    var leftWall = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.8), std(0x251d17, 0.95));
    leftWall.rotation.y = Math.PI / 2; leftWall.position.set(-3.4, 2.4, 1.5);
    scene.add(leftWall);

    /* poster with the Botgo name on the back wall */
    (function(){
      var pc = document.createElement("canvas"); pc.width = 256; pc.height = 330;
      var g = pc.getContext("2d");
      g.fillStyle = "#12100d"; g.fillRect(0, 0, 256, 330);
      g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 4; g.strokeRect(8, 8, 240, 314);
      g.fillStyle = "#e8f3da"; g.font = "700 44px Sora, sans-serif"; g.textAlign = "center";
      g.fillText("BOTGO", 128, 120);
      g.font = "500 19px 'JetBrains Mono', monospace"; g.fillStyle = "rgba(232,243,218,.65)";
      g.fillText("BOTS · WEBSITES", 128, 158);
      g.fillText("· SEO ·", 128, 186);
      g.strokeStyle = "#e8f3da"; g.lineWidth = 5;
      g.beginPath(); g.moveTo(128, 235); g.lineTo(128, 218); g.stroke();
      g.beginPath(); g.arc(128, 210, 6, 0, 7); g.fillStyle = "#e8f3da"; g.fill();
      g.strokeRect(88, 235, 80, 58);
      g.beginPath(); g.arc(114, 262, 5, 0, 7); g.fill();
      g.beginPath(); g.arc(142, 262, 5, 0, 7); g.fill();
      var tex = new THREE.CanvasTexture(pc);
      var poster = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.8), new THREE.MeshBasicMaterial({ map: tex }));
      poster.position.set(-2.05, 2.05, -1.685);
      scene.add(poster);
    })();

    /* ----- desk ----- */
    var desk = new THREE.Group();
    var wood = std(0x4a3421, 0.7);
    desk.add(box(3.3, 0.08, 1.0, wood, 0, 0.76, -1.08));
    [[-1.55, -1.45], [1.55, -1.45], [-1.55, -0.72], [1.55, -0.72]].forEach(function(p){
      desk.add(box(0.07, 0.72, 0.07, std(0x17181c, 0.6, 0.4), p[0], 0.38, p[1]));
    });
    desk.add(box(1.5, 0.012, 0.55, std(0x14161a, 0.9), 0, 0.806, -0.84));
    scene.add(desk);

    /* ----- live monitor canvases ----- */
    function makeScreenCanvas(){
      var c = document.createElement("canvas");
      c.width = 512; c.height = 288;
      return c;
    }
    var codeCv = makeScreenCanvas(), codeCtx = codeCv.getContext("2d");
    var dashCv = makeScreenCanvas(), dashCtx = dashCv.getContext("2d");
    var codeTex = new THREE.CanvasTexture(codeCv);
    var dashTex = new THREE.CanvasTexture(dashCv);
    if (codeTex.encoding !== undefined) codeTex.encoding = THREE.sRGBEncoding;
    if (dashTex.encoding !== undefined) dashTex.encoding = THREE.sRGBEncoding;

    function makeMonitor(x, rotY, tex){
      var grp = new THREE.Group();
      grp.position.set(x, 0, -1.2);
      grp.rotation.y = rotY;
      var dark = std(0x0a0c0b, 0.5, 0.3);
      grp.add(box(0.07, 0.36, 0.05, dark, 0, 0.99, -0.03));
      grp.add(box(0.46, 0.03, 0.26, dark, 0, 0.815, 0));
      grp.add(box(1.08, 0.64, 0.05, dark, 0, 1.24, 0));
      var face = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.56), new THREE.MeshBasicMaterial({ map: tex }));
      face.position.set(0, 1.24, 0.028);
      grp.add(face);
      scene.add(grp);
      return grp;
    }
    makeMonitor(-0.58, 0.13, codeTex);
    makeMonitor(0.58, -0.13, dashTex);

    /* keyboard + mouse */
    var kbGlowMat = new THREE.MeshBasicMaterial({ color: 0xa3e635, transparent: true, opacity: 0.16 });
    var kb = box(0.92, 0.03, 0.3, std(0x15181d, 0.6), 0.02, 0.82, -0.66);
    scene.add(kb);
    var kbGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.24), kbGlowMat);
    kbGlow.rotation.x = -Math.PI / 2; kbGlow.position.set(0.02, 0.837, -0.66);
    scene.add(kbGlow);
    scene.add(box(0.11, 0.035, 0.17, std(0x15181d, 0.6), 0.64, 0.825, -0.66));

    /* phone on the desk with a tiny chat */
    (function(){
      var pcv = document.createElement("canvas"); pcv.width = 128; pcv.height = 256;
      var g = pcv.getContext("2d");
      g.fillStyle = "#0b141a"; g.fillRect(0, 0, 128, 256);
      g.fillStyle = "#1f2c34"; g.fillRect(0, 0, 128, 30);
      g.fillStyle = "#e9edef"; g.font = "700 13px sans-serif"; g.fillText("Shop Bot", 10, 20);
      g.fillStyle = "#ffffff"; g.fillRect(10, 52, 74, 30);
      g.fillStyle = "#005c4b"; g.fillRect(46, 96, 72, 30);
      g.fillStyle = "#ffffff"; g.fillRect(10, 140, 96, 52);
      g.fillStyle = "#8696a0"; g.font = "10px monospace";
      g.fillText(".menu", 54, 116); g.fillText("Hi! Shop Bot here", 16, 158); g.fillText(".order  .price", 16, 176);
      var tex = new THREE.CanvasTexture(pcv);
      var ph = new THREE.Group();
      ph.position.set(-0.95, 0.808, -0.8); ph.rotation.y = 0.5;
      ph.add(box(0.15, 0.014, 0.3, std(0x0c0e10, 0.4, 0.3), 0, 0, 0));
      var scr = new THREE.Mesh(new THREE.PlaneGeometry(0.135, 0.28), new THREE.MeshBasicMaterial({ map: tex }));
      scr.rotation.x = -Math.PI / 2; scr.position.y = 0.009;
      ph.add(scr);
      scene.add(ph);
    })();

    /* lamp */
    var lampMat = std(0x1c1f24, 0.45, 0.5);
    scene.add(box(0.001, 0.001, 0.001, lampMat, 0, -1, 0)); /* keep material warm */
    var lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.03, 20), lampMat);
    lampBase.position.set(-1.42, 0.815, -1.05); scene.add(lampBase);
    var lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.52, 10), lampMat);
    lampPole.position.set(-1.36, 1.08, -1.03); lampPole.rotation.z = 0.32; scene.add(lampPole);
    var lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.17, 22, 1, true), new THREE.MeshStandardMaterial({ color: 0x23262c, roughness: 0.5, metalness: 0.4, side: THREE.DoubleSide }));
    lampShade.position.set(-1.2, 1.33, -1.0); lampShade.rotation.z = 0.5; scene.add(lampShade);
    var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffcf9e }));
    bulb.position.set(-1.18, 1.29, -0.99); scene.add(bulb);

    /* headphones on a stand */
    var hpMat = std(0x14161a, 0.55);
    var hpStand = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.3, 10), hpMat);
    hpStand.position.set(-1.08, 0.95, -1.22); scene.add(hpStand);
    scene.add(box(0.16, 0.02, 0.16, hpMat, -1.08, 0.81, -1.22));
    var hpBand = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.02, 10, 22, Math.PI), hpMat);
    hpBand.position.set(-1.08, 1.1, -1.22); scene.add(hpBand);
    scene.add(box(0.045, 0.11, 0.09, hpMat, -1.185, 1.06, -1.22));
    scene.add(box(0.045, 0.11, 0.09, hpMat, -0.975, 1.06, -1.22));

    /* PC tower with three rotating fan rings */
    var tower = new THREE.Group();
    tower.position.set(1.68, 0, -0.7);
    tower.add(box(0.44, 0.88, 0.86, std(0x111419, 0.5, 0.3), 0, 0.44, 0));
    var fanRingMat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xa3e635, emissiveIntensity: 1.5, roughness: 0.4 });
    var fanBladeMat = std(0x232830, 0.5, 0.3);
    var fans = [];
    for (var fi = 0; fi < 3; fi++){
      var fg = new THREE.Group();
      fg.position.set(0, 0.2 + fi * 0.24, 0.445);
      var ring = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.017, 10, 30), fanRingMat);
      fg.add(ring);
      var blades = new THREE.Group();
      for (var bi = 0; bi < 3; bi++){
        var bl = box(0.032, 0.175, 0.012, fanBladeMat, 0, 0, 0);
        bl.rotation.z = bi * (Math.PI * 2 / 3);
        var holder = new THREE.Group();
        holder.add(bl);
        bl.position.y = 0.045;
        holder.rotation.z = bi * (Math.PI * 2 / 3);
        blades.add(holder);
      }
      var hub = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.03, 14), fanBladeMat);
      hub.rotation.x = Math.PI / 2;
      blades.add(hub);
      fg.add(blades);
      tower.add(fg);
      fans.push(blades);
    }
    var towerStripMat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xa3e635, emissiveIntensity: 1.2 });
    tower.add(box(0.4, 0.02, 0.02, towerStripMat, 0, 0.9, 0.43));
    scene.add(tower);

    /* hexagon wall panels */
    var hexMats = [];
    var hexPos = [[0.92, 2.32], [1.28, 2.53], [1.28, 2.11], [1.64, 2.32], [2.0, 2.53], [2.0, 2.11], [1.64, 1.9]];
    hexPos.forEach(function(p, i){
      var hm = new THREE.MeshStandardMaterial({ color: 0x14161c, emissive: 0xa3e635, emissiveIntensity: 0.9, roughness: 0.5 });
      var hex = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.045, 6), hm);
      hex.rotation.x = Math.PI / 2;
      hex.position.set(p[0], p[1], -1.66);
      scene.add(hex);
      hexMats.push({ mat: hm, phase: i * 0.9 });
    });

    /* ----- gaming chair + the Boss (EMRAN), seen from behind ----- */
    var rig = new THREE.Group();
    rig.position.set(0.14, 0, -0.16);
    scene.add(rig);
    var chairMat = std(0x1b2029, 0.6);
    var chairDark = std(0x10131a, 0.55, 0.3);
    rig.add(box(0.54, 0.08, 0.52, chairMat, 0, 0.57, 0.06));
    var backrest = box(0.52, 0.68, 0.09, chairMat, 0, 1.0, 0.36);
    backrest.rotation.x = 0.1; rig.add(backrest);
    var headrest = box(0.3, 0.17, 0.08, chairMat, 0, 1.47, 0.4);
    headrest.rotation.x = 0.1; rig.add(headrest);
    rig.add(box(0.05, 0.2, 0.05, chairDark, -0.31, 0.68, 0.08));
    rig.add(box(0.05, 0.2, 0.05, chairDark, 0.31, 0.68, 0.08));
    rig.add(box(0.07, 0.045, 0.44, chairMat, -0.31, 0.8, 0.04));
    rig.add(box(0.07, 0.045, 0.44, chairMat, 0.31, 0.8, 0.04));
    var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.36, 12), chairDark);
    stem.position.set(0, 0.35, 0.06); rig.add(stem);
    var base = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.37, 0.04, 24), chairDark);
    base.position.set(0, 0.045, 0.06); rig.add(base);

    var skin = std(0xb97f56, 0.65);
    var shirt = std(0x27324a, 0.8);
    var pants = std(0x23262e, 0.85);
    rig.add(box(0.4, 0.2, 0.27, pants, 0, 0.7, 0.02));                    /* hips */
    rig.add(box(0.13, 0.13, 0.44, pants, -0.11, 0.63, -0.2));              /* thighs */
    rig.add(box(0.13, 0.13, 0.44, pants, 0.11, 0.63, -0.2));
    rig.add(box(0.11, 0.48, 0.11, pants, -0.11, 0.32, -0.4));              /* shins */
    rig.add(box(0.11, 0.48, 0.11, pants, 0.11, 0.32, -0.4));
    rig.add(box(0.11, 0.06, 0.25, std(0x0d0d10, 0.6), -0.11, 0.04, -0.46)); /* shoes */
    rig.add(box(0.11, 0.06, 0.25, std(0x0d0d10, 0.6), 0.11, 0.04, -0.46));

    var torsoG = new THREE.Group();
    torsoG.position.set(0, 0.74, 0);
    torsoG.rotation.x = -0.07;
    rig.add(torsoG);
    torsoG.add(box(0.44, 0.54, 0.25, shirt, 0, 0.27, 0));                  /* torso */

    var headG = new THREE.Group();
    headG.position.set(0, 0.64, 0);
    torsoG.add(headG);
    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.09, 12), skin);
    neck.position.y = -0.02; headG.add(neck);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 18), skin);
    head.position.y = 0.1; headG.add(head);
    var hair = new THREE.Mesh(new THREE.SphereGeometry(0.142, 24, 18), std(0x17110c, 0.9));
    hair.scale.set(1.02, 0.85, 1.02);
    hair.position.set(0, 0.135, 0.014);
    headG.add(hair);

    function makeArm(side){
      var shoulder = new THREE.Group();
      shoulder.position.set(0.255 * side, 0.42, 0);
      shoulder.rotation.x = 0.55;
      torsoG.add(shoulder);
      shoulder.add(box(0.095, 0.3, 0.095, shirt, 0, -0.15, 0));            /* upper arm (sleeve) */
      var elbow = new THREE.Group();
      elbow.position.set(0, -0.3, 0);
      elbow.rotation.x = 1.02;
      shoulder.add(elbow);
      elbow.add(box(0.082, 0.32, 0.082, skin, 0, -0.16, 0));               /* forearm */
      var hand = box(0.085, 0.04, 0.15, skin, 0, -0.36, -0.02);            /* hand */
      elbow.add(hand);
      return { shoulder: shoulder, elbow: elbow, hand: hand };
    }
    var armL = makeArm(-1), armR = makeArm(1);

    /* ----- monitor canvas painting ----- */
    var PL = "#d6deeb", KW = "#82aaff", FN = "#ffcb6b", ST = "#c3e88d", CM = "#5b6b7f";
    var CODE = [
      [[ "const ", KW ], [ "bot = ", PL ], [ "new ", KW ], [ "BotgoBot", FN ], [ "(\"shop\");", ST ]],
      [[ "// commands, written for your idea", CM ]],
      [[ "bot.", PL ], [ "command", FN ], [ "(\"menu\", showMenu);", ST ]],
      [[ "bot.", PL ], [ "command", FN ], [ "(\"order\", takeOrder);", ST ]],
      [[ "bot.", PL ], [ "command", FN ], [ "(\"price\", sendPrices);", ST ]],
      [[ "bot.", PL ], [ "on", FN ], [ "(\"message\", autoReply);", ST ]],
      [[ "bot.", PL ], [ "launch", FN ], [ "(); ", PL ], [ "// live 24/7", CM ]]
    ];
    var CODE_TOTAL = 0;
    CODE.forEach(function(l){ l.forEach(function(s){ CODE_TOTAL += s[0].length; }); CODE_TOTAL += 1; });
    var codeShown = 0;
    function drawCode(){
      var g = codeCtx;
      g.fillStyle = "#0a0f0d"; g.fillRect(0, 0, 512, 288);
      g.fillStyle = "#12181d"; g.fillRect(0, 0, 512, 30);
      [ "#f87171", "#fbbf24", "#4ade80" ].forEach(function(c, i){
        g.fillStyle = c; g.beginPath(); g.arc(18 + i * 20, 15, 5, 0, 7); g.fill();
      });
      g.fillStyle = "rgba(255,255,255,.55)"; g.font = "12px 'JetBrains Mono', monospace"; g.textAlign = "left";
      g.fillText("menu.js — Botgo editor", 76, 19);
      g.font = "16px 'JetBrains Mono', monospace";
      var charW = 9.6, budget = codeShown, y = 58;
      for (var li = 0; li < CODE.length; li++){
        var x = 18;
        for (var si = 0; si < CODE[li].length; si++){
          var txt = CODE[li][si][0], col = CODE[li][si][1];
          if (budget <= 0) break;
          var take = Math.min(budget, txt.length);
          g.fillStyle = col;
          g.fillText(txt.substring(0, take), x, y);
          x += take * charW;
          budget -= take;
        }
        budget -= 1;
        if (budget < 0 && li < CODE.length - 1) { /* caret on partial line */ }
        y += 30;
        if (budget < 0) break;
      }
      /* caret */
      g.fillStyle = "#e8f3da";
      var fullLines = 0, b2 = codeShown;
      for (var k = 0; k < CODE.length; k++){
        var len = 0; CODE[k].forEach(function(s){ len += s[0].length; });
        if (b2 > len) { b2 -= len + 1; fullLines++; } else break;
      }
      var cx = 18 + Math.max(0, b2) * charW, cy = 58 + fullLines * 30;
      if (fullLines < CODE.length) g.fillRect(cx + 2, cy - 13, 8, 17);
      codeTex.needsUpdate = true;
    }
    var dashPts = [50, 55, 48, 60, 57, 64, 52, 58, 62, 55, 60, 66];
    var themeHex = "#a3e635";
    function drawDash(){
      var g = dashCtx;
      g.fillStyle = "#0a0f0c"; g.fillRect(0, 0, 512, 288);
      g.fillStyle = "#12181d"; g.fillRect(0, 0, 512, 30);
      [ "#f87171", "#fbbf24", "#4ade80" ].forEach(function(c, i){
        g.fillStyle = c; g.beginPath(); g.arc(18 + i * 20, 15, 5, 0, 7); g.fill();
      });
      g.fillStyle = "rgba(255,255,255,.55)"; g.font = "12px 'JetBrains Mono', monospace"; g.textAlign = "left";
      g.fillText("Hosting — live", 76, 19);
      var cur = dashPts[dashPts.length - 1];
      g.fillStyle = "#e8f3da"; g.font = "700 21px 'JetBrains Mono', monospace";
      g.fillText("CPU " + Math.round(cur) + "%", 20, 66);
      g.textAlign = "right";
      g.fillText("req/min " + Math.round(cur * 0.7), 492, 66);
      g.textAlign = "left";
      g.strokeStyle = themeHex; g.lineWidth = 3; g.beginPath();
      dashPts.forEach(function(v, i){
        var x = 20 + i * (472 / (dashPts.length - 1)), yy = 190 - v * 1.5;
        if (i === 0) g.moveTo(x, yy); else g.lineTo(x, yy);
      });
      g.stroke();
      g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 1;
      [90, 130, 170].forEach(function(yy){ g.beginPath(); g.moveTo(20, yy); g.lineTo(492, yy); g.stroke(); });
      g.fillStyle = "#4ade80"; g.font = "14px 'JetBrains Mono', monospace";
      g.fillText("● bot process — running 24/7", 20, 226);
      g.fillStyle = "rgba(255,255,255,.5)";
      g.fillText("uptime counting · requests served", 20, 254);
      dashTex.needsUpdate = true;
    }
    drawCode(); drawDash();

    /* ----- theme colours ----- */
    function applyTheme(){
      themeHex = cssColor("--accent-bright", "#a3e635");
      var c = new THREE.Color(themeHex);
      fanRingMat.emissive.copy(c);
      towerStripMat.emissive.copy(c);
      hexMats.forEach(function(h){ h.mat.emissive.copy(c); });
      screenLight.color.copy(c);
      kbGlowMat.color.copy(c);
      drawDash();
    }
    applyTheme();
    if (window.MutationObserver){
      new MutationObserver(function(){ applyTheme(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    /* ----- stage sync: focus follows the stage chips ----- */
    var focus = { fan: 2.4, hex: 1.0, screen: 0.55 };
    var focusT = { fan: 2.4, hex: 1.0, screen: 0.55 };
    function stageFocus(key){
      if (key === "hosting") { focusT.fan = 7; focusT.screen = 0.5; focusT.hex = 1.25; }
      else if (key === "testing") { focusT.fan = 2.4; focusT.screen = 0.95; focusT.hex = 1.0; }
      else if (key === "delivery") { focusT.fan = 3.2; focusT.screen = 0.6; focusT.hex = 1.8; }
      else { focusT.fan = 2.4; focusT.screen = 0.9; focusT.hex = 1.0; }
    }
    stageFocus(sceneEl.getAttribute("data-active") || "coding");
    if (window.MutationObserver){
      new MutationObserver(function(){ stageFocus(sceneEl.getAttribute("data-active") || "coding"); })
        .observe(sceneEl, { attributes: true, attributeFilter: ["data-active"] });
    }

    /* ----- camera orbit ----- */
    var target = new THREE.Vector3(0, 1.02, -0.55);
    var theta = 0.5, phi = 1.3, radius = 4.5;
    var thetaT = theta, phiT = phi, radiusT = radius;
    var lastInteract = 0, dragging = false;
    var pointers = new Map();
    var pinchDist = 0;
    function markInteract(){
      lastInteract = performance.now();
      if (hint && !hint.classList.contains("gone")) hint.classList.add("gone");
    }
    canvas.addEventListener("pointerdown", function(e){
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      dragging = true;
      if (pointers.size === 2){
        var p = Array.from(pointers.values());
        pinchDist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      }
      markInteract();
    });
    canvas.addEventListener("pointermove", function(e){
      if (!pointers.has(e.pointerId)) return;
      var prev = pointers.get(e.pointerId);
      var dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1){
        thetaT -= dx * 0.0052;
        phiT -= dy * 0.0042;
        thetaT = Math.max(-0.5, Math.min(1.35, thetaT));
        phiT = Math.max(1.02, Math.min(1.45, phiT));
      } else if (pointers.size === 2){
        var p = Array.from(pointers.values());
        var d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
        if (pinchDist > 0) radiusT = Math.max(3.1, Math.min(6.2, radiusT - (d - pinchDist) * 0.012));
        pinchDist = d;
      }
      markInteract();
    });
    function endPointer(e){
      pointers.delete(e.pointerId);
      if (pointers.size === 0) dragging = false;
      pinchDist = 0;
    }
    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", endPointer);
    canvas.addEventListener("wheel", function(e){
      e.preventDefault();
      radiusT = Math.max(3.1, Math.min(6.2, radiusT + e.deltaY * 0.0035));
      markInteract();
    }, { passive: false });

    /* ----- sizing ----- */
    function fit(){
      var w = wrap.clientWidth || 1, h = wrap.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", fit);

    /* ----- run only while on screen ----- */
    var inView = false;
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(entries){
        entries.forEach(function(en){ inView = en.isIntersecting; });
      }, { threshold: 0.1 }).observe(sceneEl);
    } else inView = true;

    var lastT = 0, codeTimer = 0, dashTimer = 0;
    function animate(t){
      requestAnimationFrame(animate);
      if (!inView || document.hidden || window.__perfGame) { lastT = t; return; }
      if (t - lastT < 33) return;
      var dt = Math.min(0.05, lastT ? (t - lastT) / 1000 : 0.016);
      lastT = t;
      var time = t / 1000;

      /* idle auto-rotate */
      if (!dragging && t - lastInteract > 4000) thetaT += dt * 0.05;
      theta += (thetaT - theta) * 0.07;
      phi += (phiT - phi) * 0.07;
      radius += (radiusT - radius) * 0.08;
      var sp = Math.sin(phi);
      camera.position.set(
        target.x + radius * sp * Math.sin(theta),
        target.y + radius * Math.cos(phi),
        target.z + radius * sp * Math.cos(theta)
      );
      camera.lookAt(target);

      /* focus easing */
      focus.fan += (focusT.fan - focus.fan) * 0.04;
      focus.hex += (focusT.hex - focus.hex) * 0.04;
      focus.screen += (focusT.screen - focus.screen) * 0.04;
      screenLight.intensity = focus.screen;

      /* typing arms + head */
      var ty = time * 8.4;
      armL.elbow.rotation.x = 1.02 + Math.sin(ty) * 0.065;
      armR.elbow.rotation.x = 1.02 + Math.sin(ty + 2.2) * 0.065;
      armL.hand.position.y = -0.36 + Math.sin(ty) * 0.009;
      armR.hand.position.y = -0.36 + Math.sin(ty + 2.2) * 0.009;
      armL.shoulder.rotation.x = 0.55 + Math.sin(ty) * 0.02;
      armR.shoulder.rotation.x = 0.55 + Math.sin(ty + 2.2) * 0.02;
      headG.rotation.y = Math.sin(time * 0.45) * 0.3;
      headG.rotation.x = 0.05 + Math.sin(time * 1.1) * 0.025;
      torsoG.position.y = 0.74 + Math.sin(time * 1.6) * 0.004;

      /* fans + hex pulse */
      fans.forEach(function(f, i){ f.rotation.z -= dt * focus.fan * (1 + i * 0.13); });
      hexMats.forEach(function(h){ h.mat.emissiveIntensity = focus.hex * (0.75 + 0.35 * Math.sin(time * 2 + h.phase)); });
      lampLight.intensity = 1.2 + Math.sin(time * 7.3) * 0.03;

      /* monitor canvases */
      codeTimer += dt;
      if (codeTimer > 0.075){
        codeTimer = 0;
        codeShown += 2;
        if (codeShown > CODE_TOTAL + 130) codeShown = 0;
        drawCode();
      }
      dashTimer += dt;
      if (dashTimer > 0.7){
        dashTimer = 0;
        var last = dashPts[dashPts.length - 1];
        dashPts.push(Math.max(34, Math.min(78, last + (Math.random() * 14 - 7))));
        dashPts.shift();
        drawDash();
      }

      renderer.render(scene, camera);
    }

    fit();
    wrap.hidden = false;
    sceneEl.classList.add("has3d");
    window.BOTGO_3D_ACTIVE = true;
    requestAnimationFrame(animate);
    setTimeout(fit, 300);
  }
}

}catch(e){ if(window.console) console.warn("botgo script 3", e); }
/* ===== source script 4 ===== */
try{

(function(){
  "use strict";

  /* ---------- scroll progress ---------- */
  var bar = document.getElementById("scrollProgress");
  var progMax = 1, progQueued = false;
  function measureProgress(){ progMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
  function paintProgress(){
    progQueued = false;
    if (!bar) return;
    if (window.scrollY > progMax - 2) measureProgress();
    var p = Math.max(0, Math.min(1, window.scrollY / progMax));
    bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  }
  function queueProgress(){ if (!progQueued){ progQueued = true; requestAnimationFrame(paintProgress); } }
  window.addEventListener("scroll", queueProgress, {passive:true});
  window.addEventListener("resize", function(){ measureProgress(); queueProgress(); });
  window.addEventListener("load", function(){ measureProgress(); queueProgress(); });
  measureProgress(); paintProgress();

  /* ---------- Bot Builder Studio ---------- */
  var nameInput = document.getElementById("builderName");
  var body = document.getElementById("builderBody");
  if (!nameInput || !body) return;
  var title = document.getElementById("builderTitle");
  var sub = document.getElementById("builderSub");
  var avatar = document.getElementById("builderAvatar");
  var scope = document.getElementById("builderScope");
  var count = document.getElementById("builderCount");
  var power = document.getElementById("builderPower");
  var summary = document.getElementById("builderSummary");
  var send = document.getElementById("builderSend");
  var copyBtn = document.getElementById("builderCopy");
  var platformBtns = document.querySelectorAll("[data-build-platform]");
  var typeBtns = document.querySelectorAll("[data-build-type]");
  var featBtns = document.querySelectorAll("[data-feature]");
  var DESC = {
    menu:"guided menu for every visitor", order:"order step by step, confirmed in chat",
    ai:"AI answers questions instantly", guard:"anti-link and admin protection",
    booking:"book a time without calling", broadcast:"offers sent to your whole list",
    payment:"payment steps handled in chat", website:"matching website, ready for Google"
  };

  function esc(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function activeOf(btns, attr){
    var found = null;
    btns.forEach(function(b){ if (b.classList.contains("active")) found = b; });
    return found ? found.getAttribute(attr) : "";
  }
  function setGroup(btns, match){
    btns.forEach(function(b){
      var on = match(b);
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function article(type){ return /^[aeiou]/i.test(type) ? "an" : "a"; }
  function planText(name, platform, type, feats, prefix){
    var lines = ["Hi EMRAN! I designed my bot in the Botgo Bot Builder Studio:", "",
      "Bot name: " + name, "Platform: " + platform, "For: " + article(type) + " " + type, "", "Features I want:"];
    if (feats.length){
      feats.forEach(function(f){ lines.push("- " + f.label + " (" + prefix + f.cmd + ")"); });
    } else {
      lines.push("- Help me choose the right features");
    }
    lines.push("", "Please send me the next steps and an exact quote.");
    return lines.join("\n");
  }

  function render(){
    var name = nameInput.value.trim() || "My Bot";
    var platform = activeOf(platformBtns, "data-build-platform") || "WhatsApp";
    var prefix = activeOf(platformBtns, "data-prefix") || ".";
    var type = activeOf(typeBtns, "data-build-type") || "online shop";
    var feats = [];
    featBtns.forEach(function(b){
      if (b.classList.contains("active")){
        feats.push({key:b.getAttribute("data-feature"), cmd:b.getAttribute("data-cmd"), label:b.getAttribute("data-label")});
      }
    });

    title.textContent = name;
    sub.textContent = platform + " · online · your design";
    var words = name.split(/\s+/).filter(Boolean);
    avatar.textContent = ((words[0] || "B").charAt(0) + (words[1] ? words[1].charAt(0) : "")).toUpperCase();

    var html = '<div class="bubble user"><span class="cmd">' + esc(prefix) + 'menu</span><span class="time">now</span></div>';
    if (feats.length){
      html += '<div class="bubble bot builder-menu">Welcome to <b>' + esc(name) + '</b> — your ' + esc(type) +
        ' assistant on ' + esc(platform) + '. Here is what I can do for you:<ul>';
      feats.forEach(function(f){
        html += '<li><span class="cmd">' + esc(prefix + f.cmd) + '</span> · ' + esc(DESC[f.key] || f.label) + '</li>';
      });
      html += '</ul><span class="time">now</span></div>';
      html += '<div class="bubble bot">Built by <b>Botgo EMRAN</b> — replying instantly, day and night.<span class="time">now</span></div>';
    } else {
      html += '<div class="bubble bot">Switch on at least one feature on the left and watch my menu build itself here.<span class="time">now</span></div>';
    }
    body.innerHTML = html;

    var n = feats.length;
    scope.textContent = n === 0 ? "Pick a feature to begin" : n <= 2 ? "Starter bot" : n <= 5 ? "Growth bot" : "Pro system";
    count.textContent = n + " of 8 features";
    power.style.width = (n / 8 * 100) + "%";
    summary.textContent = n
      ? name + " for " + article(type) + " " + type + " on " + platform + ", with " + feats.map(function(f){ return f.label; }).join(", ") + "."
      : "Your plan is empty for now — switch on a feature and this summary writes itself.";
    send.href = "https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E";
    send.setAttribute("data-plan", planText(name, platform, type, feats, prefix));
    copyBtn.setAttribute("data-plan", planText(name, platform, type, feats, prefix));
  }

  platformBtns.forEach(function(b){
    b.addEventListener("click", function(){
      setGroup(platformBtns, function(x){ return x === b; });
      render();
    });
  });
  typeBtns.forEach(function(b){
    b.addEventListener("click", function(){
      setGroup(typeBtns, function(x){ return x === b; });
      render();
    });
  });
  featBtns.forEach(function(b){
    b.addEventListener("click", function(){
      var on = !b.classList.contains("active");
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      render();
    });
  });
  nameInput.addEventListener("input", render);

  var PRESETS = {
    cake:  {platform:"WhatsApp", type:"cake and food business", name:"Sweet Cake Bot", feats:["menu","order","booking","payment"]},
    store: {platform:"WhatsApp", type:"online shop", name:"My Store Bot", feats:["menu","order","ai","broadcast","payment","website"]},
    group: {platform:"WhatsApp", type:"community group", name:"Group Guard Bot", feats:["menu","ai","guard","broadcast"]}
  };
  document.querySelectorAll("[data-preset]").forEach(function(b){
    b.addEventListener("click", function(){
      var p = PRESETS[b.getAttribute("data-preset")];
      if (!p) return;
      setGroup(platformBtns, function(x){ return x.getAttribute("data-build-platform") === p.platform; });
      setGroup(typeBtns, function(x){ return x.getAttribute("data-build-type") === p.type; });
      nameInput.value = p.name;
      featBtns.forEach(function(f){
        var on = p.feats.indexOf(f.getAttribute("data-feature")) !== -1;
        f.classList.toggle("active", on);
        f.setAttribute("aria-pressed", on ? "true" : "false");
      });
      render();
    });
  });

  copyBtn.addEventListener("click", function(){
    var text = copyBtn.getAttribute("data-plan") || "";
    function done(ok){
      copyBtn.textContent = ok ? "Copied ✓" : "Copy failed — use WhatsApp";
      setTimeout(function(){ copyBtn.textContent = "Copy My Plan"; }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ done(true); }, function(){ done(false); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try{ ok = document.execCommand("copy"); }catch(e){}
      document.body.removeChild(ta);
      done(ok);
    }
  });

  render();
})();

}catch(e){ if(window.console) console.warn("botgo script 4", e); }
/* ===== source script 5 ===== */
try{

(function(){
  "use strict";
  var root = document.documentElement;
  var bot = document.getElementById("deckBot");
  var bubble = document.getElementById("deckBubble");
  var canvas = document.getElementById("starCanvas");
  if (!bot || !bubble || !canvas) return;
  var ctx = canvas.getContext("2d");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var state = { glow:65, speed:40, stars:55, starsOn:true, cometOn:true, motionOn:!reduced };
  var speedFactor = 1;
  var pointer = { x:-9999, y:-9999 };
  var particles = [], bursts = [], rafId = null, lastT = 0;
  var W = 0, H = 0, DPR = 1;
  var colA = [116,186,255], colB = [167,139,250];

  function hexRgb(hex, fallback){
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return fallback;
    var n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function readColours(){
    var cs = getComputedStyle(root);
    colA = hexRgb(cs.getPropertyValue("--accent-bright"), colA);
    colB = hexRgb(cs.getPropertyValue("--teal-bright"), colB);
  }
  function rgba(c, a){ return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }

  /* ---------- starfield ---------- */
  function sizeCanvas(){
    DPR = Math.min(window.innerWidth < 820 || root.classList.contains("low-power") ? 1 : 1.25, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildStars();
    draw(0);
  }
  function buildStars(){
    var cap = W < 820 ? 56 : 118;
    if (root.classList.contains("low-power")) cap = Math.round(cap / 2);
    var max = Math.min(cap, Math.round(W * H / 15000));
    var count = Math.round(max * state.stars / 100);
    particles = [];
    for (var i = 0; i < count; i++){
      particles.push({
        x: Math.random() * W, y: Math.random() * H,
        r: .7 + Math.random() * 1.9,
        vx: (Math.random() - .5) * .12, vy: -(.05 + Math.random() * .22),
        tw: Math.random() * Math.PI * 2, ts: .6 + Math.random() * 1.6,
        c: Math.random() < .68 ? 0 : 1
      });
    }
  }
  function draw(t){
    ctx.clearRect(0, 0, W, H);
    if (!state.starsOn && !bursts.length) return;
    var i, p;
    if (state.starsOn){
      var glowK = state.glow / 65;
      for (i = 0; i < particles.length; i++){
        p = particles[i];
        var a = .32 + .5 * (0.5 + 0.5 * Math.sin(p.tw + t * .001 * p.ts));
        var col = p.c ? colB : colA;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.1 * glowK, 0, Math.PI * 2);
        ctx.fillStyle = rgba(col, a * .13);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(col, a);
        ctx.fill();
      }
    }
    for (i = 0; i < bursts.length; i++){
      p = bursts[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(.4, p.r * p.life) * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = rgba(p.c ? colB : colA, Math.max(0, p.life) * .22);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(.4, p.r * p.life), 0, Math.PI * 2);
      ctx.fillStyle = rgba(p.c ? colB : colA, Math.max(0, p.life));
      ctx.fill();
    }
  }
  var lastDraw = 0;
  function step(t){
    rafId = null;
    if (window.__perfGame){ rafId = requestAnimationFrame(step); return; }
    if (!state.motionOn || document.hidden) { draw(t); return; }
    if (t - lastDraw < 33){ rafId = requestAnimationFrame(step); return; }
    lastDraw = t;
    var dt = Math.min(50, t - (lastT || t)) / 16.7;
    lastT = t;
    var i, p, dx, dy, d2, d, f;
    for (i = 0; i < particles.length; i++){
      p = particles[i];
      dx = p.x - pointer.x; dy = p.y - pointer.y;
      d2 = dx * dx + dy * dy;
      if (d2 < 19600 && d2 > 1){
        d = Math.sqrt(d2);
        f = (140 - d) / 140 * .045 * speedFactor;
        p.vx += (-dy / d) * f - (dx / d) * f * .35;
        p.vy += (dx / d) * f - (dy / d) * f * .35;
      }
      p.vx *= .985; p.vy = p.vy * .985 - .0016 * speedFactor;
      p.x += p.vx * dt * speedFactor;
      p.y += p.vy * dt * speedFactor;
      if (p.y < -6){ p.y = H + 6; p.x = Math.random() * W; }
      if (p.x < -6) p.x = W + 6;
      if (p.x > W + 6) p.x = -6;
      if (p.y > H + 8) p.y = -6;
    }
    for (i = bursts.length - 1; i >= 0; i--){
      p = bursts[i];
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vy += .045 * dt; p.vx *= .985;
      p.life -= .016 * dt;
      if (p.life <= 0) bursts.splice(i, 1);
    }
    draw(t);
    if (state.starsOn || bursts.length) rafId = requestAnimationFrame(step);
  }
  function kick(){
    if (rafId === null && state.motionOn && !document.hidden){
      lastT = 0;
      rafId = requestAnimationFrame(step);
    } else if (!state.motionOn){
      draw(0);
    }
  }
  window.__perfStars = function(){ sizeCanvas(); kick(); };
  function burst(x, y, n){
    if (!state.motionOn) return;
    for (var i = 0; i < n; i++){
      var ang = Math.random() * Math.PI * 2;
      var sp = 1 + Math.random() * 4.2;
      bursts.push({
        x:x, y:y, vx:Math.cos(ang) * sp, vy:Math.sin(ang) * sp - 1.4,
        r:1.4 + Math.random() * 2.6, life:1, c:Math.random() < .5 ? 0 : 1
      });
    }
    if (bursts.length > 140) bursts.splice(0, bursts.length - 140);
    kick();
  }

  /* ---------- bot face, eyes, drag ---------- */
  var FACES = [
    { id:"happy", msg:".menu — at your service. Drag me, tap me, command me." },
    { id:"wow",   msg:"Wow. You found the Control Deck. Now move a slider." },
    { id:"wink",  msg:".wink — yes, I control this whole page. Try .surprise" },
    { id:"star",  msg:"Star mode. This is what your customers will feel." },
    { id:"sleep", msg:"Zzz… a bot never sleeps, but I can pretend. Tap again." }
  ];
  var faceIdx = 0;
  function say(msg, face){
    if (face) bot.setAttribute("data-face", face);
    bubble.textContent = msg;
    bubble.classList.remove("pop");
    void bubble.offsetWidth;
    bubble.classList.add("pop");
  }
  function botCentre(){
    var r = bot.getBoundingClientRect();
    return { x:r.left + r.width / 2, y:r.top + r.height / 2 };
  }
  function tapBot(){
    faceIdx = (faceIdx + 1) % FACES.length;
    say(FACES[faceIdx].msg, FACES[faceIdx].id);
    var c = botCentre();
    burst(c.x, c.y, 34);
  }
  var rotX = 0, rotY = 0, dragging = false, dragMoved = 0, dragSX = 0, dragSY = 0;
  function paintBot(){
    bot.style.transform = "rotateX(" + rotX.toFixed(2) + "deg) rotateY(" + rotY.toFixed(2) + "deg)";
  }
  bot.addEventListener("pointerdown", function(e){
    dragging = true; dragMoved = 0; dragSX = e.clientX; dragSY = e.clientY;
    bot.classList.remove("spring");
    try{ bot.setPointerCapture(e.pointerId); }catch(err){}
  });
  bot.addEventListener("pointermove", function(e){
    if (!dragging) return;
    var dx = e.clientX - dragSX, dy = e.clientY - dragSY;
    dragMoved = Math.max(dragMoved, Math.abs(dx) + Math.abs(dy));
    rotY = Math.max(-42, Math.min(42, dx * .45));
    rotX = Math.max(-26, Math.min(26, -dy * .32));
    paintBot();
  });
  function endDrag(){
    if (!dragging) return;
    dragging = false;
    if (dragMoved < 7){
      tapBot();
    } else {
      say("You turned my head. A Botgo bot turns heads for your business too.");
      var c = botCentre();
      burst(c.x, c.y, 18);
    }
    bot.classList.add("spring");
    rotX = 0; rotY = 0;
    paintBot();
  }
  bot.addEventListener("pointerup", endDrag);
  bot.addEventListener("pointercancel", endDrag);
  bot.addEventListener("keydown", function(e){
    if (e.key === "Enter" || e.key === " "){
      e.preventDefault();
      tapBot();
    } else if (e.key.indexOf("Arrow") === 0){
      e.preventDefault();
      bot.classList.remove("spring");
      if (e.key === "ArrowLeft") rotY = -30;
      if (e.key === "ArrowRight") rotY = 30;
      if (e.key === "ArrowUp") rotX = 20;
      if (e.key === "ArrowDown") rotX = -20;
      paintBot();
      setTimeout(function(){
        bot.classList.add("spring");
        rotX = 0; rotY = 0; paintBot();
      }, 420);
    }
  });

  /* eyes follow the pointer, head leans a little, comet trail */
  var lookQueued = false, lastComet = 0, cometCount = 0;
  window.addEventListener("pointermove", function(e){
    pointer.x = e.clientX; pointer.y = e.clientY;
    if (state.cometOn && state.motionOn && cometCount < 16 && !window.__perfGame && !root.classList.contains("low-power")){
      var now = performance.now();
      if (now - lastComet > 46){
        lastComet = now;
        var dot = document.createElement("span");
        dot.className = "comet";
        var s = 7 + Math.random() * 9;
        dot.style.width = s + "px"; dot.style.height = s + "px";
        dot.style.left = e.clientX + "px"; dot.style.top = e.clientY + "px";
        document.body.appendChild(dot);
        cometCount++;
        setTimeout(function(){
          if (dot.parentNode) dot.parentNode.removeChild(dot);
          cometCount--;
        }, 880);
      }
    }
    if (!lookQueued){
      lookQueued = true;
      requestAnimationFrame(function(){
        lookQueued = false;
        var c = botCentre();
        var dx = pointer.x - c.x, dy = pointer.y - c.y;
        var lx = Math.max(-8, Math.min(8, dx / 42));
        var ly = Math.max(-5, Math.min(6, dy / 52));
        bot.style.setProperty("--look-x", lx.toFixed(1) + "px");
        bot.style.setProperty("--look-y", ly.toFixed(1) + "px");
        if (!dragging && state.motionOn){
          rotY = lx * 1.15; rotX = -ly * 1.1;
          paintBot();
        }
      });
    }
  }, { passive:true });

  /* card spotlight follows the pointer */
  var spotQueued = false, spotEvent = null;
  document.addEventListener("pointermove", function(e){
    spotEvent = e;
    if (spotQueued) return;
    spotQueued = true;
    requestAnimationFrame(function(){
      spotQueued = false;
      var ev = spotEvent;
      var card = ev && ev.target && ev.target.closest ? ev.target.closest(".card,.work-card,.step") : null;
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((ev.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--my", ((ev.clientY - r.top) / r.height * 100) + "%");
    });
  }, { passive:true });

  /* ---------- controls ---------- */
  var glowEl = document.getElementById("ctlGlow");
  var speedEl = document.getElementById("ctlSpeed");
  var starsEl = document.getElementById("ctlStars");
  var glowVal = document.getElementById("ctlGlowVal");
  var speedVal = document.getElementById("ctlSpeedVal");
  var starsVal = document.getElementById("ctlStarsVal");
  var TIMED = [
    [".bg-blobs .b1", 26], [".bg-blobs .b2", 32], [".bg-blobs .b3", 38], [".bg-blobs .b4", 30],
    [".cmd-track", 34], [".deck-orbit.o1", 34], [".deck-orbit.o2", 24]
  ];
  function fill(el){ el.style.setProperty("--fill", el.value + "%"); }
  function applyGlow(){
    root.style.setProperty("--deck-glow", (0.18 + state.glow / 100 * 1.5).toFixed(3));
    glowVal.textContent = state.glow + "%";
    fill(glowEl);
    if (!state.motionOn) draw(0);
  }
  function applySpeed(){
    speedFactor = 0.35 + state.speed / 100 * 2.4;
    speedVal.textContent = state.speed + "%";
    fill(speedEl);
    root.style.setProperty("--ring-dur", (26 / speedFactor).toFixed(2) + "s");
    TIMED.forEach(function(pair){
      document.querySelectorAll(pair[0]).forEach(function(el){
        el.style.animationDuration = (pair[1] / speedFactor).toFixed(2) + "s";
      });
    });
    document.querySelectorAll(".orbit-chip").forEach(function(el){
      el.style.animationDuration = (5.2 / speedFactor).toFixed(2) + "s";
    });
  }
  function applyStars(){
    starsVal.textContent = state.stars + "%";
    fill(starsEl);
    buildStars();
    if (state.motionOn) kick(); else draw(0);
  }
  glowEl.addEventListener("input", function(){ state.glow = +glowEl.value; applyGlow(); });
  speedEl.addEventListener("input", function(){ state.speed = +speedEl.value; applySpeed(); });
  starsEl.addEventListener("input", function(){ state.stars = +starsEl.value; applyStars(); });

  function wireSwitch(id, key, after){
    var el = document.getElementById(id);
    function paint(){ el.setAttribute("aria-checked", state[key] ? "true" : "false"); }
    el.addEventListener("click", function(){
      state[key] = !state[key];
      paint();
      if (after) after();
    });
    paint();
    return { el:el, paint:paint };
  }
  var swStars = wireSwitch("swStars", "starsOn", function(){
    say(state.starsOn ? "Starfield on. Move your pointer through the stars." : "Starfield off. Clean and calm.");
    if (state.motionOn) kick(); else draw(0);
  });
  var swComet = wireSwitch("swComet", "cometOn", function(){
    say(state.cometOn ? "Cursor comet on. Wave your finger or mouse." : "Cursor comet off.");
  });
  var swMotion = wireSwitch("swMotion", "motionOn", function(){
    root.classList.toggle("deck-still", !state.motionOn);
    say(state.motionOn ? "Motion on. The site is alive again." : "Motion paused. Everything holds still for you.");
    if (state.motionOn) kick(); else draw(0);
  });

  var THEMES = ["midnight", "neon-pink", "lime", "ocean", "purple", "sunset"];
  function setTheme(name){
    var btn = document.querySelector('[data-theme-set="' + name + '"]');
    if (btn) btn.click();
    setTimeout(function(){ readColours(); if (!state.motionOn) draw(0); }, 60);
  }
  function setSliders(g, s, st){
    state.glow = g; state.speed = s; state.stars = st;
    glowEl.value = g; speedEl.value = s; starsEl.value = st;
    applyGlow(); applySpeed(); applyStars();
  }
  function surprise(){
    var g = 55 + Math.round(Math.random() * 45);
    var s = 25 + Math.round(Math.random() * 70);
    var st = 45 + Math.round(Math.random() * 55);
    var theme = THEMES[Math.floor(Math.random() * THEMES.length)];
    setTheme(theme);
    setSliders(g, s, st);
    if (!state.starsOn){ state.starsOn = true; swStars.paint(); }
    if (!state.cometOn){ state.cometOn = true; swComet.paint(); }
    faceIdx = 3;
    say("Surprise mode: " + theme.replace("-", " ") + " theme, glow " + g + "%, stars " + st + "%. The whole site just changed for you.", "star");
    var c = botCentre();
    burst(c.x, c.y, 90);
    kick();
  }
  function resetSite(){
    setTheme("midnight");
    setSliders(65, 40, 55);
    state.starsOn = true; state.cometOn = true;
    swStars.paint(); swComet.paint();
    faceIdx = 0;
    say("Reset done. Midnight Blue, calm glow, gentle stars — home again.", "happy");
    kick();
  }
  document.getElementById("deckSurprise").addEventListener("click", surprise);
  document.getElementById("deckReset").addEventListener("click", resetSite);

  /* ---------- command console ---------- */
  function clampNum(v, fallback){
    var n = parseInt(v, 10);
    if (isNaN(n)) return fallback;
    return Math.max(0, Math.min(100, n));
  }
  function runCommand(raw){
    var text = String(raw || "").trim().toLowerCase();
    if (!text) return;
    var parts = text.replace(/^\./, "").split(/\s+/);
    var cmd = parts[0], arg = parts[1] || "";
    var c = botCentre();
    if (cmd === "menu" || cmd === "help"){
      faceIdx = 0;
      say(".glow 0-100 · .speed 0-100 · .stars 0-100 · .theme pink/lime/ocean/purple/sunset/midnight · .surprise · .reset · .order", "happy");
    } else if (cmd === "glow"){
      state.glow = clampNum(arg, 100); glowEl.value = state.glow; applyGlow();
      say("Glow set to " + state.glow + "%. The whole page is shining.", "wow");
      burst(c.x, c.y, 26);
    } else if (cmd === "speed"){
      state.speed = clampNum(arg, 80); speedEl.value = state.speed; applySpeed();
      say("Speed set to " + state.speed + "%. Watch the aurora and the ribbon.", "wow");
    } else if (cmd === "stars"){
      state.stars = clampNum(arg, 100); starsEl.value = state.stars;
      state.starsOn = true; swStars.paint(); applyStars();
      say("Stars set to " + state.stars + "%. Move through them — they swirl around you.", "star");
      burst(c.x, c.y, 40);
    } else if (cmd === "theme" || cmd === "colour" || cmd === "color"){
      var map = { pink:"neon-pink", neon:"neon-pink", lime:"lime", green:"lime", ocean:"ocean", blue:"ocean", purple:"purple", sunset:"sunset", amber:"sunset", midnight:"midnight" };
      var name = map[arg];
      if (name){
        setTheme(name);
        say("Theme changed to " + name.replace("-", " ") + ". Every section obeyed.", "wink");
        burst(c.x, c.y, 44);
      } else {
        say("Try .theme pink, .theme lime, .theme ocean, .theme purple, .theme sunset or .theme midnight", "wink");
      }
    } else if (cmd === "surprise" || cmd === "wow"){
      surprise();
    } else if (cmd === "reset"){
      resetSite();
    } else if (cmd === "hello" || cmd === "hi"){
      faceIdx = 2;
      say("Hello. I am the Botgo bot — EMRAN builds bots like me for WhatsApp, Telegram and Discord.", "wink");
      burst(c.x, c.y, 24);
    } else if (cmd === "order" || cmd === "buy" || cmd === "contact"){
      say("Taking you to the order section. One message is all it takes.", "star");
      setTimeout(function(){
        var target = document.getElementById("contact");
        if (target) target.scrollIntoView({ behavior: state.motionOn ? "smooth" : "auto" });
      }, 650);
    } else {
      say("I do not know ." + cmd + " yet. Type .menu and I will show you my powers.", "wow");
    }
  }
  var form = document.getElementById("deckForm");
  var input = document.getElementById("deckInput");
  form.addEventListener("submit", function(e){
    e.preventDefault();
    runCommand(input.value);
    input.value = "";
  });
  document.querySelectorAll(".deck-chip").forEach(function(chip){
    chip.addEventListener("click", function(){ runCommand(chip.getAttribute("data-cmd")); });
  });

  /* floating shortcut hides while the deck itself is on screen */
  var fab = document.getElementById("deckFab");
  var deckSection = document.getElementById("control");
  if (fab && deckSection && "IntersectionObserver" in window){
    new IntersectionObserver(function(entries){
      entries.forEach(function(en){ fab.classList.toggle("hide", en.isIntersecting); });
    }, { threshold:.18 }).observe(deckSection);
  }

  /* theme switcher recolours the stars too */
  if ("MutationObserver" in window){
    new MutationObserver(function(){
      readColours();
      if (!state.motionOn) draw(0);
    }).observe(root, { attributes:true, attributeFilter:["data-theme"] });
  }
  document.addEventListener("visibilitychange", function(){
    if (!document.hidden) kick();
  });
  window.addEventListener("resize", sizeCanvas);

  /* init */
  readColours();
  root.classList.toggle("deck-still", !state.motionOn);
  swMotion.paint();
  applyGlow();
  applySpeed();
  sizeCanvas();
  applyStars();
  kick();
})();

}catch(e){ if(window.console) console.warn("botgo script 5", e); }
/* ===== source script 6 ===== */
try{

(function(){
  "use strict";
  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  function motionOK(){ return !reduced && !root.classList.contains("deck-still"); }

  /* ---------- preloader lifts ---------- */
  var preloader = document.getElementById("preloader");
  if (preloader){
    if (reduced){
      if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
    } else {
      setTimeout(function(){
        preloader.classList.add("done");
        setTimeout(function(){ if (preloader.parentNode) preloader.parentNode.removeChild(preloader); }, 600);
      }, 980);
    }
  }

  /* ---------- headline letters assemble ---------- */
  var headline = document.querySelector(".hero h1");
  if (headline && !reduced){
    headline.setAttribute("aria-label", headline.textContent.replace(/\s+/g, " ").trim());
    var letterIndex = 0;
    (function splitLetters(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(child){
        if (child.nodeType === 3){
          var frag = document.createDocumentFragment();
          child.textContent.split("").forEach(function(ch){
            if (ch === " "){
              frag.appendChild(document.createTextNode(" "));
            } else {
              var s = document.createElement("span");
              s.className = "h-letter";
              s.setAttribute("aria-hidden", "true");
              s.style.setProperty("--li", letterIndex++);
              s.textContent = ch;
              frag.appendChild(s);
            }
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1){
          splitLetters(child);
        }
      });
    })(headline);
  }

  /* ---------- scroll: aurora hue + companion travel ---------- */
  var companionWrap = document.getElementById("companionWrap");
  if (reduced && companionWrap) companionWrap.classList.add("static");
  var auroraEl = document.querySelector(".aurora-mesh");
  var scrollQueued = false, scrollMax = 1, lastCompY = -1;
  function measureScroll(){ scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
  function paintScroll(){
    scrollQueued = false;
    if (window.scrollY > scrollMax - 2) measureScroll();
    var progress = Math.max(0, Math.min(1, window.scrollY / scrollMax));
    if (companionWrap && !companionWrap.classList.contains("static") && window.innerWidth > 900){
      var y = Math.round(progress * Math.max(0, window.innerHeight - 210));
      if (y !== lastCompY){ lastCompY = y; companionWrap.style.transform = "translate3d(0," + y + "px,0)"; }
    }
    if (auroraEl) auroraEl.style.transform = "translate3d(0," + Math.round(progress * -46) + "px,0)";
  }
  window.addEventListener("scroll", function(){
    if (!scrollQueued){ scrollQueued = true; requestAnimationFrame(paintScroll); }
  }, { passive:true });
  window.addEventListener("resize", function(){ measureScroll(); lastCompY = -1; paintScroll(); });
  window.addEventListener("load", function(){ measureScroll(); paintScroll(); });
  measureScroll(); paintScroll();

  /* ---------- Botgo Universe orbit ---------- */
  var SERVICES = {
    whatsapp: {
      kicker:"Planet 01 · Chat commerce", title:"WhatsApp Bots",
      desc:"Your customers already live on WhatsApp. A Botgo bot answers them instantly, takes orders in the chat and guards your groups while you sleep.",
      items:["Instant menus, orders and booking flows in chat","Group admin: anti-link, welcome messages, member controls","AI smart replies trained around your business"],
      cta:"Order a WhatsApp Bot",
      href:"https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E"
    },
    telegram: {
      kicker:"Planet 02 · Community engine", title:"Telegram Bots",
      desc:"Fast, powerful Telegram bots for channels, groups and businesses — commands, inline buttons and automation that feel native to the platform.",
      items:["Channel and group automation with admin controls","Inline menus, payments and member management","Broadcasts, welcome flows and smart command systems"],
      cta:"Order a Telegram Bot",
      href:"https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E"
    },
    discord: {
      kicker:"Planet 03 · Server guardian", title:"Discord Bots",
      desc:"A Discord bot that welcomes members, moderates the server and keeps the community active with commands, roles and announcements.",
      items:["Welcome, roles and auto-moderation for your server","Slash commands, announcements and community tools","Custom features built around your community"],
      cta:"Order a Discord Bot",
      href:"https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E"
    },
    websites: {
      kicker:"Planet 04 · Your home on the web", title:"Websites & Online Stores",
      desc:"Fast, modern websites and online stores that look premium on every phone — designed to turn visitors into calls, orders and customers.",
      items:["Business websites and landing pages that load fast","Online stores with product pages and easy ordering","Connected to your bot, so chat and web work as one"],
      cta:"Get My Website",
      href:"https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E"
    },
    seo: {
      kicker:"Planet 05 · Found on Google", title:"SEO & Google Visibility",
      desc:"SEO that helps the right people find you on Google and in AI answers — technical fixes, local presence and content built around real searches.",
      items:["SEO audit, keyword research and on-page optimisation","Local SEO and Google Business Profile setup","AI search and GEO optimisation for modern answers"],
      cta:"Start My SEO",
      href:"https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E"
    }
  };
  var stage = document.getElementById("orbitStage");
  var detail = document.getElementById("universeDetail");
  if (stage && detail){
    var orbs = Array.prototype.slice.call(stage.querySelectorAll(".orb"));
    var pills = Array.prototype.slice.call(detail.querySelectorAll(".ud-pill"));
    var udKicker = document.getElementById("udKicker");
    var udTitle = document.getElementById("udTitle");
    var udDesc = document.getElementById("udDesc");
    var udList = document.getElementById("udList");
    var udCta = document.getElementById("udCta");
    var TICK = '<span class="tick"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>';
    var currentService = "whatsapp";

    function selectService(key){
      var svc = SERVICES[key];
      if (!svc) return;
      currentService = key;
      orbs.forEach(function(orb){
        var on = orb.getAttribute("data-service") === key;
        orb.classList.toggle("active", on);
        orb.setAttribute("aria-pressed", on ? "true" : "false");
      });
      pills.forEach(function(pill){
        var on = pill.getAttribute("data-service") === key;
        pill.classList.toggle("active", on);
        pill.setAttribute("aria-pressed", on ? "true" : "false");
      });
      udKicker.textContent = svc.kicker;
      udTitle.textContent = svc.title;
      udDesc.textContent = svc.desc;
      udList.innerHTML = svc.items.map(function(item){ return "<li>" + TICK + item + "</li>"; }).join("");
      udCta.textContent = svc.cta;
      udCta.setAttribute("href", svc.href);
      detail.classList.remove("swap");
      void detail.offsetWidth;
      detail.classList.add("swap");
    }

    var angle = -Math.PI / 2;
    var velocity = 0.12;
    var dragging = false, dragMoved = 0, dragLastX = 0, suppressClickUntil = 0;
    var hovering = false, stageInView = false, orbitRaf = null, orbitLastT = 0;

    function renderOrbit(){
      var w = stage.clientWidth, h = stage.clientHeight;
      var rx = w * 0.395, ry = h * 0.315;
      orbs.forEach(function(orb, i){
        var a = angle + i * (Math.PI * 2 / orbs.length);
        var sin = Math.sin(a), cos = Math.cos(a);
        var depth = (sin + 1) / 2;
        var scale = 0.76 + depth * 0.38;
        orb.style.transform = "translate(-50%,-50%) translate(" + (cos * rx).toFixed(1) + "px," + (sin * ry).toFixed(1) + "px) scale(" + scale.toFixed(3) + ")";
        orb.style.opacity = (0.66 + depth * 0.34).toFixed(3);
        orb.style.zIndex = sin > 0.12 ? 8 : 3;
      });
    }
    function orbitStep(t){
      orbitRaf = null;
      if (!stageInView || document.hidden || !motionOK()){ renderOrbit(); return; }
      var dt = Math.min(50, t - (orbitLastT || t)) / 1000;
      orbitLastT = t;
      if (!dragging && !hovering){
        angle += velocity * dt;
        velocity += (0.12 - velocity) * Math.min(1, dt * 0.7);
        renderOrbit();
      }
      orbitRaf = requestAnimationFrame(orbitStep);
    }
    function kickOrbit(){
      renderOrbit();
      if (orbitRaf === null && stageInView && motionOK() && !document.hidden){
        orbitLastT = 0;
        orbitRaf = requestAnimationFrame(orbitStep);
      }
    }
    if ("IntersectionObserver" in window){
      new IntersectionObserver(function(entries){
        entries.forEach(function(en){ stageInView = en.isIntersecting; });
        kickOrbit();
      }, { threshold:0.12 }).observe(stage);
    } else {
      stageInView = true;
    }
    document.addEventListener("visibilitychange", kickOrbit);
    window.addEventListener("resize", renderOrbit);
    if ("MutationObserver" in window){
      new MutationObserver(kickOrbit).observe(root, { attributes:true, attributeFilter:["class"] });
    }

    stage.addEventListener("pointerdown", function(e){
      dragging = true; dragMoved = 0; dragLastX = e.clientX;
    });
    window.addEventListener("pointermove", function(e){
      if (!dragging) return;
      var dx = e.clientX - dragLastX;
      dragLastX = e.clientX;
      dragMoved += Math.abs(dx);
      if (dragMoved > 4){
        angle += dx * 0.006;
        velocity = Math.max(-2.4, Math.min(2.4, dx * 0.045));
        renderOrbit();
      }
    }, { passive:true });
    function endOrbitDrag(){
      if (!dragging) return;
      dragging = false;
      if (dragMoved > 8) suppressClickUntil = performance.now() + 260;
      kickOrbit();
    }
    window.addEventListener("pointerup", endOrbitDrag);
    window.addEventListener("pointercancel", endOrbitDrag);
    stage.addEventListener("pointerenter", function(){ hovering = true; });
    stage.addEventListener("pointerleave", function(){ hovering = false; kickOrbit(); });
    stage.addEventListener("focusin", function(){ hovering = true; });
    stage.addEventListener("focusout", function(){ hovering = false; kickOrbit(); });
    stage.addEventListener("keydown", function(e){
      if (e.key === "ArrowLeft" || e.key === "ArrowRight"){
        e.preventDefault();
        angle += e.key === "ArrowRight" ? 0.38 : -0.38;
        renderOrbit();
      }
    });
    orbs.forEach(function(orb){
      orb.addEventListener("click", function(){
        if (performance.now() < suppressClickUntil) return;
        selectService(orb.getAttribute("data-service"));
      });
    });
    pills.forEach(function(pill){
      pill.addEventListener("click", function(){ selectService(pill.getAttribute("data-service")); });
    });
    renderOrbit();
    kickOrbit();
  }

  /* ---------- travelling companion ---------- */
  var companion = document.getElementById("companion");
  var companionBubble = document.getElementById("companionBubble");
  if (companion && companionBubble){
    var bubbleTimer = null;
    function companionSay(text, face, holdMs){
      if (face) companion.setAttribute("data-face", face);
      companionBubble.textContent = text;
      companionBubble.classList.add("show");
      if (bubbleTimer) clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(function(){ companionBubble.classList.remove("show"); }, holdMs || 4600);
    }
    var STOPS = [
      ["top", "happy", "Hi, I am your Botgo companion. Scroll — I will travel with you."],
      ["universe", "wow", "Welcome to the Botgo Universe. Drag it, then tap a planet."],
      ["control", "star", "This is the Control Deck. You can drive the whole website here."],
      ["why", "happy", "Meet the robot team. One developer, tireless helpers."],
      ["bots", "wink", "Bots for every platform your customers already use."],
      ["websites", "happy", "Websites that look premium and load fast on any phone."],
      ["more-services", "wow", "More than bots — stores, SEO, automation and support."],
      ["finder", "wink", "Not sure where to start? The Service Finder will guide you."],
      ["builder", "star", "Build your own bot here in about thirty seconds. Try it."],
      ["demo", "happy", "This demo bot really replies. Type menu and see."],
      ["playground", "wow", "WhatsApp, Telegram and Discord demos, all playable."],
      ["howworks", "happy", "Here is how a command travels and comes back in seconds."],
      ["howmade", "wink", "Watch a bot being built, step by step."],
      ["maker", "star", "That is EMRAN at work — every project built by hand."],
      ["work", "happy", "The flagship NEXUS bot lives here, with its website link."],
      ["process", "happy", "Idea, plan, build, test, launch, support. Simple."],
      ["faq", "wink", "Questions? The honest answers are right here."],
      ["seo", "wow", "SEO by EMRAN — so Google and AI answers can find you."],
      ["contact", "star", "Ready when you are. One WhatsApp message starts everything."]
    ];
    var stopEls = STOPS.map(function(stop){
      return { el:document.getElementById(stop[0]), face:stop[1], text:stop[2] };
    }).filter(function(stop){ return stop.el; });
    var lastStopText = "";
    if ("IntersectionObserver" in window){
      var stopObserver = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if (!en.isIntersecting) return;
          var stop = stopEls.filter(function(s){ return s.el === en.target; })[0];
          if (stop && stop.text !== lastStopText){
            lastStopText = stop.text;
            if (window.innerWidth <= 640 && window.scrollY < 70) return;
            companionSay(stop.text, stop.face);
          }
        });
      }, { rootMargin:"-38% 0px -52% 0px" });
      stopEls.forEach(function(stop){ stopObserver.observe(stop.el); });
    }
    if (window.innerWidth > 640){
      setTimeout(function(){ companionSay(STOPS[0][2], STOPS[0][1]); }, reduced ? 60 : 1250);
    } else {
      var greetedOnScroll = false;
      window.addEventListener("scroll", function(){
        if (!greetedOnScroll && window.scrollY > 90){
          greetedOnScroll = true;
          companionSay("Hi, I am your Botgo companion. I travel with you as you scroll.", "happy", 3800);
        }
      }, { passive:true });
    }

    var SURPRISES = [
      ["star", "Surprise. A Botgo bot can greet your customers like this, day and night."],
      ["wink", ".menu — that one word can open your whole business to a customer."],
      ["wow", "You found me. Now imagine your customers finding your bot this easily."],
      ["happy", "Tap the Control Deck sliders next. I dare you to try .surprise there."],
      ["sleep", "Zzz… only pretending. Your Botgo bot never actually sleeps."]
    ];
    var surpriseIdx = 0;
    companion.addEventListener("click", function(){
      var surprise = SURPRISES[surpriseIdx % SURPRISES.length];
      surpriseIdx++;
      lastStopText = surprise[1];
      companionSay(surprise[1], surprise[0], 5200);
      if (!motionOK()) return;
      companion.classList.remove("wiggle");
      void companion.offsetWidth;
      companion.classList.add("wiggle");
      var r = companion.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      for (var i = 0; i < 16; i++){
        var spark = document.createElement("span");
        spark.className = "comp-spark";
        var size = 6 + Math.random() * 9;
        spark.style.width = size + "px";
        spark.style.height = size + "px";
        spark.style.left = cx + "px";
        spark.style.top = cy + "px";
        var ang = Math.random() * Math.PI * 2;
        var dist = 42 + Math.random() * 58;
        spark.style.setProperty("--sx", (Math.cos(ang) * dist).toFixed(0) + "px");
        spark.style.setProperty("--sy", (Math.sin(ang) * dist - 26).toFixed(0) + "px");
        document.body.appendChild(spark);
        (function(el){ setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 820); })(spark);
      }
    });
    companion.addEventListener("pointerenter", function(){ companionBubble.classList.add("show"); });
    companion.addEventListener("focus", function(){ companionBubble.classList.add("show"); });
  }

  /* ---------- holographic tilt + magnetic buttons ---------- */
  if (finePointer && !reduced){
    var tiltQueued = false, lastMove = null;
    document.addEventListener("pointermove", function(e){
      lastMove = e;
      if (tiltQueued) return;
      tiltQueued = true;
      requestAnimationFrame(function(){
        tiltQueued = false;
        var ev = lastMove;
        if (!ev || !ev.target || !ev.target.closest) return;
        var card = ev.target.closest(".card,.work-card,.step");
        if (card && motionOK()){
          var r = card.getBoundingClientRect();
          var px = (ev.clientX - r.left) / r.width;
          var py = (ev.clientY - r.top) / r.height;
          card.style.setProperty("--ry", ((px - 0.5) * 11).toFixed(2) + "deg");
          card.style.setProperty("--rx", ((0.5 - py) * 9).toFixed(2) + "deg");
          card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
          card.style.setProperty("--holo-x", (120 - px * 140).toFixed(1) + "%");
        }
        var btn = ev.target.closest(".btn");
        if (btn && motionOK()){
          var br = btn.getBoundingClientRect();
          var bx = Math.max(-7, Math.min(7, (ev.clientX - (br.left + br.width / 2)) * 0.18));
          var by = Math.max(-5, Math.min(5, (ev.clientY - (br.top + br.height / 2)) * 0.22));
          btn.style.setProperty("--mag-x", bx.toFixed(1) + "px");
          btn.style.setProperty("--mag-y", by.toFixed(1) + "px");
        }
      });
    }, { passive:true });
    document.addEventListener("pointerout", function(e){
      if (!e.target || !e.target.closest) return;
      var card = e.target.closest(".card,.work-card,.step");
      if (card && !(e.relatedTarget && card.contains(e.relatedTarget))){
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
      var btn = e.target.closest(".btn");
      if (btn && !(e.relatedTarget && btn.contains(e.relatedTarget))){
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      }
    }, { passive:true });
  }

  /* ---------- ripple taps ---------- */
  if (!reduced){
    document.addEventListener("pointerdown", function(e){
      if (!e.target || !e.target.closest || !motionOK()) return;
      var host = e.target.closest(".btn,.platform-btn,.pick-btn,.chip,.deck-chip,.preset-btn,.ud-pill");
      if (!host) return;
      var r = host.getBoundingClientRect();
      var ripple = document.createElement("span");
      ripple.className = "ripple";
      var size = Math.max(r.width, r.height) * 2.2;
      ripple.style.width = size + "px";
      ripple.style.height = size + "px";
      ripple.style.left = (e.clientX - r.left) + "px";
      ripple.style.top = (e.clientY - r.top) + "px";
      host.appendChild(ripple);
      setTimeout(function(){ if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 680);
    }, { passive:true });
  }
})();

}catch(e){ if(window.console) console.warn("botgo script 6", e); }
/* ===== source script 7 ===== */
try{

/* ============================================================
   SIGNATURE SET 2 — game, city, journey, secret, cursor trail.
   Performance rules: transform/opacity only, capped particles,
   fixed-timestep game loop, off-screen scenes paused.
   ============================================================ */
(function(){
  "use strict";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var WA_CHANNEL = "https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E";
  function $(id){ return document.getElementById(id); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }

  /* pause decorative scenes while off screen */
  if ("IntersectionObserver" in window){
    var pauseIO = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ en.target.classList.toggle("sig-paused", !en.isIntersecting); });
    }, { rootMargin:"80px" });
    ["cityShell","gameShell"].forEach(function(id){ var el=$(id); if(el) pauseIO.observe(el); });
    document.querySelectorAll(".liquid-divider").forEach(function(el){ pauseIO.observe(el); });
  }

  /* ================= Catch the Commands ================= */
  var arena=$("gameArena"), bot=$("gameBot"), overlay=$("gameOverlay");
  if (arena && bot){
    var hudScore=$("hudScore"), hudTime=$("hudTime"), hudCombo=$("hudCombo"), hudTimePill=$("hudTimePill");
    var scoreNow=$("scoreNow"), scoreBest=$("scoreBest"), scoreCaught=$("scoreCaught"), scoreCombo=$("scoreCombo");
    var startBtn=$("gameStart"), againBtn=$("gameAgain"), shareBtn=$("gameShare");
    var ovTitle=$("gameOverlayTitle"), ovText=$("gameOverlayText");
    var COMMANDS=[".menu",".tagall",".antilink","/start",".ai",".order",".welcome","/announce",".book",".pay",".gstatus",".alive",".ping",".shop"];
    var COLORS=["#4da3ff","#38bdf8","#8b7cf6","#2dd4bf","#60a5fa","#a78bfa"];
    var G={playing:false,score:0,best:0,caught:0,combo:1,bestCombo:1,timeLeft:45,elapsed:0,
           botX:0,targetX:0,arenaW:0,arenaH:0,chips:[],spawnIn:0,raf:0,last:0,acc:0,visible:true,faceTimer:0,lastSecond:-1};
    var STEP=1/60;

    function measure(){
      var r=arena.getBoundingClientRect();
      G.arenaW=r.width; G.arenaH=r.height;
      if(!G.playing){ G.botX=G.targetX=G.arenaW/2; placeBot(); }
      else { G.botX=clamp(G.botX,52,G.arenaW-52); G.targetX=clamp(G.targetX,52,G.arenaW-52); }
    }
    function placeBot(){
      bot.style.transform="translate3d("+(G.botX-44)+"px,0,0)";
    }
    function setFace(face,ms){
      bot.setAttribute("data-face",face);
      clearTimeout(G.faceTimer);
      G.faceTimer=setTimeout(function(){ bot.setAttribute("data-face","happy"); },ms||420);
    }
    function updateHUD(){
      hudScore.textContent=G.score; scoreNow.textContent=G.score;
      scoreBest.textContent=G.best; scoreCaught.textContent=G.caught;
      hudCombo.textContent="×"+G.combo; scoreCombo.textContent="×"+G.bestCombo;
      var sec=Math.max(0,Math.ceil(G.timeLeft));
      if(sec!==G.lastSecond){ G.lastSecond=sec; hudTime.textContent=sec; hudTimePill.classList.toggle("time-low",sec<=10&&G.playing); }
    }
    function updateShare(){
      var text="Hi EMRAN! I scored "+G.score+" points in Catch the Commands on the Botgo website — caught "+G.caught+" commands with a best combo of ×"+G.bestCombo+". Can you beat it? https://botgo-emran-pearl.vercel.app/#game";
      shareBtn.href=WA_CHANNEL;
      shareBtn.setAttribute("data-share",text);
    }
    function spawnChip(){
      if(G.chips.length>=14) return;
      var roll=Math.random();
      var type=roll<0.14?"gold":(roll<0.30?"bug":"cmd");
      var el=document.createElement("span");
      el.className="fall-chip"+(type==="gold"?" gold":type==="bug"?" bug":"");
      el.textContent=type==="gold"?".gold":type==="bug"?".bug":COMMANDS[(Math.random()*COMMANDS.length)|0];
      if(type==="cmd") el.style.setProperty("--chip",COLORS[(Math.random()*COLORS.length)|0]);
      arena.appendChild(el);
      var w=el.offsetWidth||84;
      var speedBase=reduced?105:150;
      var chip={el:el,type:type,w:w,
        x:12+Math.random()*Math.max(20,G.arenaW-w-24), y:-46,
        vy:speedBase+Math.random()*90+G.elapsed*(reduced?1.6:3.2),
        sway:Math.random()*Math.PI*2, swayAmp:reduced?0:(8+Math.random()*16)};
      if(type==="gold") chip.vy*=1.28;
      G.chips.push(chip);
    }
    function pop(x,y,text,bad){
      if(reduced) return;
      var p=document.createElement("span");
      p.className="catch-pop"+(bad?" bad":""); p.textContent=text;
      p.style.left=x+"px"; p.style.top=y+"px";
      arena.appendChild(p);
      setTimeout(function(){ if(p.parentNode)p.parentNode.removeChild(p); },720);
    }
    function removeChip(i){
      var c=G.chips[i];
      if(c.el.parentNode)c.el.parentNode.removeChild(c.el);
      G.chips.splice(i,1);
    }
    function stepGame(dt){
      G.elapsed+=dt; G.timeLeft-=dt;
      if(G.timeLeft<=0){ G.timeLeft=0; updateHUD(); endGame(); return; }
      /* bot eases toward the pointer — smooth, no jitter */
      G.botX+=(G.targetX-G.botX)*Math.min(1,dt*14);
      placeBot();
      G.spawnIn-=dt;
      if(G.spawnIn<=0){
        spawnChip();
        var base=reduced?0.95:0.78;
        G.spawnIn=Math.max(0.34,base-G.elapsed*0.011)*(0.75+Math.random()*0.5);
      }
      var catchTop=G.arenaH-104, catchBottom=G.arenaH-8;
      for(var i=G.chips.length-1;i>=0;i--){
        var c=G.chips[i];
        c.y+=c.vy*dt; c.sway+=dt*2.4;
        var cx=c.x+Math.sin(c.sway)*c.swayAmp;
        c.el.style.transform="translate3d("+cx+"px,"+c.y+"px,0)";
        var chipCx=cx+c.w/2, chipBottom=c.y+36;
        if(chipBottom>=catchTop&&chipBottom<=catchBottom+30&&Math.abs(chipCx-G.botX)<=58){
          if(c.type==="bug"){
            G.score=Math.max(0,G.score-15); G.combo=1; setFace("ouch",520);
            pop(chipCx,catchTop-8,"-15 .bug!",true);
          }else{
            var pts=(c.type==="gold"?30:10)*G.combo;
            G.score+=pts; G.caught++;
            pop(chipCx,catchTop-8,"+"+pts,false);
            setFace(c.type==="gold"?"wow":"happy",380);
            G.combo=Math.min(8,G.combo+1);
            if(G.combo>G.bestCombo)G.bestCombo=G.combo;
          }
          removeChip(i); updateHUD(); continue;
        }
        if(c.y>G.arenaH+10){
          if(c.type!=="bug"&&G.combo>1){ G.combo=1; updateHUD(); }
          removeChip(i);
        }
      }
      updateHUD();
    }
    function loop(now){
      if(!G.playing)return;
      if(!G.visible||document.hidden){ G.last=now; G.raf=requestAnimationFrame(loop); return; }
      if(!G.last)G.last=now;
      var frame=Math.min(0.1,(now-G.last)/1000); G.last=now;
      G.acc+=frame;
      var guard=0;
      while(G.acc>=STEP&&guard<6){ stepGame(STEP); G.acc-=STEP; guard++; if(!G.playing)break; }
      if(G.acc>=STEP)G.acc=0;
      if(G.playing)G.raf=requestAnimationFrame(loop);
    }
    function clearChips(){ while(G.chips.length)removeChip(0); }
    function startGame(){
      measure(); clearChips();
      G.score=0;G.caught=0;G.combo=1;G.bestCombo=1;G.timeLeft=45;G.elapsed=0;
      G.spawnIn=0.15;G.acc=0;G.last=0;G.lastSecond=-1;G.playing=true;
      G.botX=G.targetX=G.arenaW/2; placeBot(); setFace("happy",10);
      overlay.classList.add("hide"); arena.classList.add("playing");
      window.__perfGame=true; document.documentElement.classList.add("game-on");
      updateHUD(); updateShare();
      cancelAnimationFrame(G.raf); G.raf=requestAnimationFrame(loop);
    }
    function endGame(){
      G.playing=false; cancelAnimationFrame(G.raf);
      window.__perfGame=false; document.documentElement.classList.remove("game-on");
      arena.classList.remove("playing");
      if(G.score>G.best)G.best=G.score;
      clearChips(); updateHUD(); updateShare();
      ovTitle.textContent=G.score>0?("Time! You scored "+G.score):"Time up!";
      ovText.textContent="You caught "+G.caught+" commands with a best combo of ×"+G.bestCombo+". Best score this visit: "+G.best+". Share it on WhatsApp or play again and beat it.";
      startBtn.textContent="Play Again";
      overlay.classList.remove("hide");
      setFace(G.score>=300?"wow":"happy",900);
    }
    function pointerToBot(clientX){
      var r=arena.getBoundingClientRect();
      G.targetX=clamp(clientX-r.left,52,r.width-52);
      if(!G.playing){ G.botX=G.targetX; placeBot(); }
    }
    arena.addEventListener("pointermove",function(e){ pointerToBot(e.clientX); },{passive:true});
    arena.addEventListener("pointerdown",function(e){ pointerToBot(e.clientX); },{passive:true});
    arena.addEventListener("keydown",function(e){
      if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
        e.preventDefault();
        G.targetX=clamp(G.targetX+(e.key==="ArrowLeft"?-56:56),52,G.arenaW-52);
        if(!G.playing){ G.botX=G.targetX; placeBot(); }
      }
      if((e.key===" "||e.key==="Enter")&&!G.playing&&document.activeElement===arena){ e.preventDefault(); startGame(); }
    });
    startBtn.addEventListener("click",startGame);
    againBtn.addEventListener("click",function(){ startGame(); arena.focus({preventScroll:true}); });
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(en){ G.visible=en[0].isIntersecting; G.last=0; },{threshold:0.12}).observe(arena);
    }
    var resizeTimer=0;
    window.addEventListener("resize",function(){ clearTimeout(resizeTimer); resizeTimer=setTimeout(measure,140); },{passive:true});
    measure(); updateHUD(); updateShare();
  }

  /* ================= Botgo City ================= */
  var cityScene=$("cityScene"), cityBuildings=$("cityBuildings"), cityToggle=$("cityToggle");
  if(cityScene&&cityBuildings){
    var small=window.innerWidth<640;
    var towers=small?[
      {h:52,cols:3,sign:"WhatsApp"},{h:78,cols:3,sign:"Botgo",ant:true},{h:44,cols:2},
      {h:66,cols:3,sign:"Telegram"},{h:86,cols:3,sign:"EMRAN",ant:true},{h:48,cols:2,sign:"SEO"},
      {h:60,cols:3,sign:"Web"}
    ]:[
      {h:46,cols:3},{h:64,cols:3,sign:"WhatsApp"},{h:40,cols:2},
      {h:80,cols:3,sign:"Botgo",ant:true},{h:54,cols:3,sign:"Telegram"},
      {h:90,cols:3,sign:"EMRAN",ant:true},{h:48,cols:2,sign:"Discord"},
      {h:70,cols:3,sign:"Websites"},{h:42,cols:2,sign:"SEO"},{h:58,cols:3}
    ];
    var frag=document.createDocumentFragment();
    towers.forEach(function(t){
      var b=document.createElement("div"); b.className="city-bldg";
      b.style.height=t.h+"%"; b.style.setProperty("--cols",t.cols);
      if(t.sign){ var s=document.createElement("span"); s.className="roof-sign"; s.textContent=t.sign; b.appendChild(s); }
      if(t.ant){ var a=document.createElement("span"); a.className="antenna"; b.appendChild(a); }
      var wins=document.createElement("div"); wins.className="city-wins";
      var rows=Math.max(4,Math.round(t.h/7));
      for(var i=0;i<rows*t.cols;i++){
        var w=document.createElement("span"); w.className="city-win";
        if(Math.random()<0.58){
          w.classList.add("lit");
          if(Math.random()<0.3)w.classList.add("blue");
          w.style.animationDelay=(Math.random()*4.5).toFixed(2)+"s";
        }
        wins.appendChild(w);
      }
      b.appendChild(wins); frag.appendChild(b);
    });
    cityBuildings.appendChild(frag);
    var starFrag=document.createDocumentFragment();
    for(var si=0;si<42;si++){
      var st=document.createElement("span"); st.className="city-star";
      st.style.left=(Math.random()*98)+"%"; st.style.top=(Math.random()*46)+"%";
      st.style.animationDelay=(Math.random()*2.8).toFixed(2)+"s";
      starFrag.appendChild(st);
    }
    cityScene.insertBefore(starFrag,cityScene.children[2]);
    if(cityToggle){
      var cityTitle=$("cityTitle"), citySub=$("citySub"), cityLabel=$("cityToggleLabel");
      cityToggle.addEventListener("click",function(){
        var day=cityScene.classList.toggle("is-day");
        cityToggle.setAttribute("aria-checked",day?"true":"false");
        cityLabel.textContent=day?"Make it night":"Make it day";
        cityTitle.textContent=day?"Day shift — orders flying in":"Night shift — every bot awake";
        citySub.textContent=day
          ?"Sun up, customers awake, and your Botgo system is already answering, selling and booking for you."
          :"While the city sleeps, Botgo bots answer customers, guard groups and take orders. That is the whole point of a bot.";
      });
    }
  }

  /* ================= Journey map ================= */
  var jShell=$("journeyShell"), jTrack=$("journeyTrack"), jFill=$("journeyFill"), jWalker=$("journeyWalker");
  if(jShell&&jTrack&&jFill&&jWalker){
    var nodes=jShell.querySelectorAll(".j-node"), cards=jShell.querySelectorAll(".j-card");
    var jTicking=false, lastP=-1;
    function journeyUpdate(){
      jTicking=false;
      var r=jShell.getBoundingClientRect(), vh=window.innerHeight||800;
      var start=vh*0.82, end=vh*0.34;
      var p=clamp((start-r.top)/Math.max(1,(r.height+(start-end)*0.55)),0,1);
      if(Math.abs(p-lastP)<0.0015)return;
      lastP=p;
      var mobile=window.innerWidth<=640;
      if(mobile){
        jFill.style.transform="scaleY("+p+")";
        var th=jTrack.offsetHeight;
        jWalker.style.transform="translate3d(0,"+(p*Math.max(0,th-56))+"px,0)";
      }else{
        jFill.style.transform="scaleX("+p+")";
        var tw=jTrack.offsetWidth;
        var x=tw*(0.03+p*0.94)-27;
        var bob=reduced?0:-Math.abs(Math.sin(p*44))*6;
        jWalker.style.transform="translate3d("+x+"px,"+bob+"px,0)";
      }
      for(var i=0;i<nodes.length;i++){
        var on=p>=(i+0.3)/nodes.length||p>=0.985;
        nodes[i].classList.toggle("on",on);
        if(cards[i])cards[i].classList.toggle("on",on);
      }
    }
    function journeyQueue(){
      if(!jTicking){ jTicking=true; requestAnimationFrame(journeyUpdate); }
    }
    window.addEventListener("scroll",journeyQueue,{passive:true});
    window.addEventListener("resize",function(){ lastP=-1; journeyQueue(); },{passive:true});
    journeyUpdate();
  }

  /* ================= Secret celebration ================= */
  var toast=document.createElement("div");
  toast.className="secret-toast"; toast.setAttribute("role","status");
  toast.innerHTML="You found the Botgo secret!<small>EMRAN built this whole site by hand — imagine what he can build for you.</small>";
  document.body.appendChild(toast);
  var toastTimer=0, lastCelebrate=0;
  function celebrate(){
    var now=Date.now();
    if(now-lastCelebrate<3500)return;
    lastCelebrate=now;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){ toast.classList.remove("show"); },3600);
    if(reduced)return;
    var words=[".menu","EMRAN","Botgo",".ai",".order","/start",".welcome",".gold","24/7",".tagall","SEO",".alive"];
    var colors=["#4da3ff","#8b7cf6","#2dd4bf","#f59e0b","#38bdf8","#a78bfa"];
    var count=window.innerWidth<640?22:36;
    for(var i=0;i<count;i++){
      var chip=document.createElement("span");
      chip.className="confetti-chip";
      chip.textContent=words[(Math.random()*words.length)|0];
      chip.style.setProperty("--chip",colors[(Math.random()*colors.length)|0]);
      chip.style.left=(2+Math.random()*92)+"vw";
      chip.style.setProperty("--drift",((Math.random()*160)-80)+"px");
      chip.style.setProperty("--spin",((Math.random()*560)-280)+"deg");
      chip.style.setProperty("--fall",(2.2+Math.random()*1.5)+"s");
      chip.style.animationDelay=(Math.random()*0.55)+"s";
      document.body.appendChild(chip);
      (function(el){ setTimeout(function(){ if(el.parentNode)el.parentNode.removeChild(el); },4600); })(chip);
    }
  }
  var typed="";
  document.addEventListener("keydown",function(e){
    if(!e.key||e.key.length!==1)return;
    typed=(typed+e.key.toLowerCase()).slice(-12);
    if(typed.indexOf("emran")!==-1){ typed=""; celebrate(); }
  },{passive:true});
  var logoTaps=0, logoTimer=0;
  document.querySelectorAll("header .brand").forEach(function(logo){
    logo.addEventListener("click",function(e){
      logoTaps++;
      clearTimeout(logoTimer);
      logoTimer=setTimeout(function(){ logoTaps=0; },2600);
      if(logoTaps>=5){ e.preventDefault(); logoTaps=0; celebrate(); }
    });
  });

  /* ================= Cursor bot trail (desktop) ================= */
  var finePointer=window.matchMedia&&window.matchMedia("(pointer:fine)").matches;
  if(finePointer&&!reduced&&window.innerWidth>900){
    var BOT_SVG='<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M24 15.5v-4.2" stroke="rgba(255,255,255,.9)" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="7.8" r="3.6" fill="#7dd3fc"/><rect x="10" y="15" width="28" height="23" rx="8.5" fill="rgba(16,36,66,.9)" stroke="#4da3ff" stroke-width="2.6"/><circle cx="20" cy="26.5" r="2.6" fill="#7dd3fc"/><circle cx="28" cy="26.5" r="2.6" fill="#7dd3fc"/><path d="M19.5 33q4.5 3 9 0" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';
    var activeTrail=0, lastTrail=0, lastTX=0, lastTY=0;
    document.addEventListener("pointermove",function(e){
      if(document.documentElement.classList.contains("deck-still")||document.documentElement.classList.contains("low-power")||window.__perfGame)return;
      var now=performance.now();
      if(now-lastTrail<140||activeTrail>=7)return;
      var dx=e.clientX-lastTX, dy=e.clientY-lastTY;
      if(dx*dx+dy*dy<900)return;
      lastTrail=now; lastTX=e.clientX; lastTY=e.clientY;
      var t=document.createElement("span");
      t.className="trail-bot"; t.innerHTML=BOT_SVG;
      t.style.left=e.clientX+"px"; t.style.top=e.clientY+"px";
      document.body.appendChild(t); activeTrail++;
      setTimeout(function(){ if(t.parentNode)t.parentNode.removeChild(t); activeTrail--; },820);
    },{passive:true});
  }
})();

}catch(e){ if(window.console) console.warn("botgo script 7", e); }
/* ===== source script 8 ===== */
try{

/* ---------- performance: off-screen pause, lazy 3D, quality scaler ---------- */
(function(){
  "use strict";
  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* freeze animations in sections away from the viewport */
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        en.target.classList.toggle("perf-off", !en.isIntersecting);
      });
    }, { rootMargin: "140px 0px" });
    document.querySelectorAll("main > section, .cmd-ribbon").forEach(function(el){ io.observe(el); });
  }

  /* builder plan + game score: copy the text, button opens the channel */
  [["builderSend","data-plan"],["gameShare","data-share"]].forEach(function(pair){
    var el = document.getElementById(pair[0]);
    if (!el) return;
    el.addEventListener("click", function(){
      var text = el.getAttribute(pair[1]) || "";
      if (text && navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).catch(function(){});
      }
    });
  });

  /* load Three.js only when the maker room nears the viewport */
  var roomStarted = false;
  function startRoom(){
    if (roomStarted || reduced) return;
    roomStarted = true;
    var sc = document.createElement("script");
    sc.src = "assets/three.min.js";
    sc.onload = function(){ if (window.initBotgoRoom) window.initBotgoRoom(); };
    document.body.appendChild(sc);
  }
  var sceneEl = document.getElementById("makerScene");
  if (sceneEl && "IntersectionObserver" in window){
    var rio = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ rio.disconnect(); startRoom(); }
      });
    }, { rootMargin: "700px 0px" });
    rio.observe(sceneEl);
  } else if (sceneEl) {
    startRoom();
  }

  /* automatic quality scaler: slow device or sustained low fps
     turns down glow, stars, trail and glass blur */
  var lowPower = false;
  function enableLowPower(){
    if (lowPower) return;
    lowPower = true;
    root.classList.add("low-power");
    if (window.__perfStars) window.__perfStars();
  }
  window.__perfLowPower = enableLowPower;
  var conn = navigator.connection || {};
  if (conn.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 2)){
    enableLowPower();
  } else if (!reduced){
    var frames = 0, slowWindows = 0, windowStart = 0, lastT = 0, started = 0;
    function sample(t){
      if (!started) started = t;
      if (t - started < 2200){ lastT = t; requestAnimationFrame(sample); return; }
      if (!windowStart) windowStart = t;
      frames++;
      if (t - windowStart >= 1600){
        var avg = (t - windowStart) / Math.max(1, frames);
        if (avg > 27) slowWindows++; else slowWindows = 0;
        frames = 0; windowStart = t;
        if (slowWindows >= 2){ enableLowPower(); return; }
        if (t - started > 14000) return;
      }
      lastT = t;
      requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  }
})();

}catch(e){ if(window.console) console.warn("botgo script 8", e); }
/* ===== source script 9 ===== */
try{

/* ============================================================
   BOT DNA LAB
   Choices + name + a salt are hashed into a seed, and the seed
   grows the bot: face, colours, DNA code, rarity, stats and
   command pack. Same genes, same bot — change one gene and a
   different bot hatches. The passport downloads as a PNG card.
   ============================================================ */
(function(){
  "use strict";
  var shell = document.getElementById("dnaShell");
  if (!shell) return;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var BIZ = {
    shop:       { label:"Online Shop",   cmds:["order","price","delivery","pay"],     hustle:14,
                  traits:["Takes orders in the chat and never lets a customer wait.","Knows every price by heart and sells while you sleep.","Turns 'price please?' into a confirmed order."] },
    restaurant: { label:"Restaurant",    cmds:["menu","book","order","location"],     hustle:12,
                  traits:["Shows the menu, books the table, sends the location.","Takes the order before the customer changes their mind.","Your busiest waiter, and it never takes a day off."] },
    group:      { label:"Group Guard",   cmds:["tagall","antilink","welcome","warn"], hustle:4,
                  traits:["Greets every newcomer and stops spam at the door.","Keeps the group clean, calm and on topic.","Watches the group all night so you do not have to."] },
    creator:    { label:"Creator",       cmds:["post","link","fan","live"],           hustle:10,
                  traits:["Answers fans instantly and shares every new post.","Turns followers into a community that stays.","Never misses a fan message, even at 3am."] },
    service:    { label:"Local Service", cmds:["book","quote","slot","review"],       hustle:11,
                  traits:["Books jobs, sends quotes and collects reviews.","Fills your calendar while you are out on the job.","Every missed call becomes a booked customer."] },
    school:     { label:"School",        cmds:["notice","result","routine","fee"],    hustle:6,
                  traits:["Sends notices, results and routines on time, every time.","Parents ask it, not the office — and get answers fast.","Keeps every class, fee and exam date in order."] }
  };
  var PLATFORM = {
    whatsapp:{ label:"WhatsApp", prefix:"." },
    telegram:{ label:"Telegram", prefix:"/" },
    discord: { label:"Discord",  prefix:"/" },
    website: { label:"Website",  prefix:"" }
  };
  var VIBE = {
    friendly:{ label:"Friendly",     speed:4,  charm:14, guard:2,  line:"Warm, patient and always happy to help." },
    pro:     { label:"Professional", speed:10, charm:6,  guard:6,  line:"Sharp, polite and straight to the point." },
    funny:   { label:"Funny",        speed:7,  charm:16, guard:0,  line:"Helpful first, hilarious second — customers remember it." },
    guard:   { label:"Strict Guard", speed:6,  charm:1,  guard:18, line:"Firm rules, zero spam, no nonsense tolerated." }
  };
  var PALETTES = [
    ["#a3e635","#2dd4bf"],["#38bdf8","#818cf8"],["#f472b6","#e879f9"],
    ["#fbbf24","#fb923c"],["#34d399","#38bdf8"],["#a78bfa","#f472b6"],
    ["#f87171","#fbbf24"],["#2dd4bf","#a3e635"],["#60a5fa","#34d399"],
    ["#e879f9","#818cf8"]
  ];
  var NAME_A = ["Nova","Pixel","Momo","Ziggy","Bolt","Lumo","Kiki","Rocco","Tara","Bibo","Nilo","Pepper","Orbit","Mango","Echo","Pico"];
  var NAME_B = ["Bot","Buddy","Helper","Guard","Mate","Assistant","Pal","Hero"];

  var state = { biz:"shop", platform:"whatsapp", vibe:"friendly", salt:7 };
  var hatched = 0, current = null;

  function hash(str){
    var h = 2166136261;
    for (var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed){
    var a = seed >>> 0;
    return function(){
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, arr){ return arr[Math.floor(r() * arr.length)]; }
  function esc(s){ return s.replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

  function faceSVG(g){
    var c1 = g.c1, c2 = g.c2, s = "";
    s += '<svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">';
    s += '<defs><linearGradient id="dnaGrad" x1="0" y1="0" x2="1" y2="1">' +
         '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
         '<linearGradient id="dnaHead" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0" stop-color="#2b425f"/><stop offset="1" stop-color="#101f36"/></linearGradient></defs>';
    /* antenna variants */
    if (g.antenna === 0){
      s += '<path d="M100 52V30" stroke="url(#dnaGrad)" stroke-width="5" stroke-linecap="round"/>' +
           '<circle cx="100" cy="22" r="10" fill="url(#dnaGrad)"/><circle cx="96" cy="18" r="3.4" fill="#fff" opacity=".85"/>';
    } else if (g.antenna === 1){
      s += '<path d="M76 54 64 32M124 54l12-22" stroke="url(#dnaGrad)" stroke-width="5" stroke-linecap="round"/>' +
           '<circle cx="62" cy="27" r="8.5" fill="url(#dnaGrad)"/><circle cx="138" cy="27" r="8.5" fill="url(#dnaGrad)"/>';
    } else if (g.antenna === 2){
      s += '<ellipse cx="100" cy="30" rx="34" ry="10" fill="none" stroke="url(#dnaGrad)" stroke-width="5"/>';
    } else {
      s += '<path d="M106 12 88 38h13l-7 20 24-30h-14z" fill="url(#dnaGrad)"/>';
    }
    /* ears + head */
    s += '<rect x="24" y="96" width="14" height="' + g.earH + '" rx="7" fill="url(#dnaGrad)"/>' +
         '<rect x="162" y="96" width="14" height="' + g.earH + '" rx="7" fill="url(#dnaGrad)"/>' +
         '<rect x="36" y="52" width="128" height="112" rx="36" fill="url(#dnaHead)" stroke="url(#dnaGrad)" stroke-width="2.5"/>' +
         '<rect x="52" y="68" width="96" height="80" rx="24" fill="#060f1e"/>';
    /* eyes */
    if (g.eyes === 0){
      s += '<circle cx="80" cy="102" r="9" fill="url(#dnaGrad)"/><circle cx="120" cy="102" r="9" fill="url(#dnaGrad)"/>' +
           '<circle cx="83" cy="99" r="3" fill="#fff"/><circle cx="123" cy="99" r="3" fill="#fff"/>';
    } else if (g.eyes === 1){
      s += '<path d="M68 106q12-14 24 0M108 106q12-14 24 0" fill="none" stroke="url(#dnaGrad)" stroke-width="6" stroke-linecap="round"/>';
    } else if (g.eyes === 2){
      s += '<rect x="64" y="94" width="72" height="15" rx="7.5" fill="url(#dnaGrad)"/>' +
           '<rect x="70" y="98" width="26" height="4" rx="2" fill="#fff" opacity=".75"/>';
    } else if (g.eyes === 3){
      s += '<path d="M80 90l3.6 7.6 8.4 1-6.2 5.8 1.7 8.2-7.5-4.2-7.5 4.2 1.7-8.2-6.2-5.8 8.4-1z" fill="url(#dnaGrad)"/>' +
           '<path d="M120 90l3.6 7.6 8.4 1-6.2 5.8 1.7 8.2-7.5-4.2-7.5 4.2 1.7-8.2-6.2-5.8 8.4-1z" fill="url(#dnaGrad)"/>';
    } else {
      s += '<path d="M69 100h22M109 100h22" stroke="url(#dnaGrad)" stroke-width="6" stroke-linecap="round"/>' +
           '<circle cx="80" cy="110" r="4" fill="url(#dnaGrad)"/><circle cx="120" cy="110" r="4" fill="url(#dnaGrad)"/>';
    }
    /* mouth */
    if (g.mouth === 0){
      s += '<path d="M86 128q14 11 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
    } else if (g.mouth === 1){
      s += '<path d="M84 124h32q-2 16-16 16t-16-16z" fill="#fff"/><path d="M84 124h32" stroke="url(#dnaGrad)" stroke-width="4" stroke-linecap="round"/>';
    } else if (g.mouth === 2){
      s += '<path d="M84 126q8 8 16 0q8 8 16 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
    } else if (g.mouth === 3){
      s += '<path d="M88 130h24" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
    } else {
      s += '<circle cx="100" cy="130" r="6.5" fill="none" stroke="#fff" stroke-width="4.5"/>';
    }
    if (g.cheeks){
      s += '<circle cx="64" cy="122" r="6" fill="' + c1 + '" opacity=".55"/><circle cx="136" cy="122" r="6" fill="' + c2 + '" opacity=".55"/>';
    }
    /* collar + chest light */
    s += '<path d="M74 168h52l10 20H64z" fill="url(#dnaHead)" stroke="url(#dnaGrad)" stroke-width="2"/>' +
         '<circle cx="100" cy="179" r="5.5" fill="url(#dnaGrad)"/>';
    s += "</svg>";
    return s;
  }

  var passport = document.getElementById("passport");
  var nameInput = document.getElementById("dnaName");

  function generate(celebrate){
    var typed = nameInput.value.trim();
    var seed = hash(state.biz + "|" + state.platform + "|" + state.vibe + "|" + typed.toLowerCase() + "|" + state.salt);
    var r = rng(seed);
    var biz = BIZ[state.biz], plat = PLATFORM[state.platform], vibe = VIBE[state.vibe];

    var roll = r();
    var rarity = roll < 0.06 ? "LEGENDARY" : roll < 0.23 ? "EPIC" : roll < 0.55 ? "RARE" : "STARTER";
    var palette = rarity === "LEGENDARY" ? ["#fcd34d", "#f59e0b"] : pick(r, PALETTES);

    var name = typed || (pick(r, NAME_A) + " " + pick(r, NAME_B) + (r() < 0.3 ? " " + (2 + Math.floor(r() * 8)) : ""));
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", code = "BG-";
    for (var i = 0; i < 8; i++){ if (i === 4) code += "-"; code += chars[Math.floor(r() * chars.length)]; }

    function stat(base){ return Math.min(99, Math.round(base + r() * 22)); }
    var stats = [
      ["SPEED", stat(58 + vibe.speed)],
      ["CHARM", stat(52 + vibe.charm)],
      ["GUARD", stat(50 + vibe.guard + (state.biz === "group" ? 14 : 0))],
      ["HUSTLE", stat(54 + biz.hustle)]
    ];
    var cmds = biz.cmds.map(function(c){ return plat.prefix + c; });
    var trait = pick(r, biz.traits) + " " + vibe.line;

    current = {
      name:name, code:code, rarity:rarity, c1:palette[0], c2:palette[1],
      biz:biz.label, platform:plat.label, vibe:vibe.label,
      stats:stats, cmds:cmds, trait:trait,
      genes:{ c1:palette[0], c2:palette[1],
        antenna:Math.floor(r() * 4), eyes:Math.floor(r() * 5),
        mouth:Math.floor(r() * 5), earH:26 + Math.floor(r() * 22), cheeks:r() < 0.55 }
    };

    passport.style.setProperty("--dna1", palette[0]);
    passport.style.setProperty("--dna2", palette[1]);
    document.getElementById("ppRarity").textContent = rarity + " DNA";
    document.getElementById("ppBot").innerHTML = faceSVG(current.genes);
    document.getElementById("ppBot").setAttribute("aria-label", name + ", your generated " + biz.label + " bot for " + plat.label);
    document.getElementById("ppName").textContent = name;
    document.getElementById("ppSub").textContent = biz.label + " · " + plat.label + " · " + vibe.label;
    document.getElementById("ppCode").textContent = code;
    document.getElementById("ppTrait").textContent = trait;
    document.getElementById("ppStats").innerHTML = stats.map(function(st){
      return '<div class="pp-stat"><span>' + st[0] + "<b>" + st[1] + '</b></span>' +
             '<div class="pp-track"><div class="pp-fill" data-w="' + st[1] + '"></div></div></div>';
    }).join("");
    document.getElementById("ppCmds").innerHTML = cmds.map(function(c){
      return "<span>" + esc(c) + "</span>";
    }).join("");

    requestAnimationFrame(function(){
      passport.querySelectorAll(".pp-fill").forEach(function(f){ f.style.width = f.getAttribute("data-w") + "%"; });
    });

    hatched++;
    document.getElementById("dnaCount").textContent = hatched + (hatched === 1 ? " bot" : " bots");

    if (celebrate && !reduced){
      passport.classList.remove("scanning", "pop");
      void passport.offsetWidth;
      passport.classList.add("scanning", "pop");
      var burst = document.getElementById("dnaBurst");
      burst.innerHTML = "";
      var labels = cmds.concat([rarity + " ✦"]);
      labels.forEach(function(label, idx){
        var chip = document.createElement("i");
        var angle = (idx / labels.length) * Math.PI * 2 + r() * 0.6;
        var dist = 130 + r() * 70;
        chip.textContent = label;
        chip.style.setProperty("--bx", Math.cos(angle) * dist + "px");
        chip.style.setProperty("--by", Math.sin(angle) * dist * 0.72 - 30 + "px");
        chip.style.setProperty("--br", (r() * 24 - 12) + "deg");
        burst.appendChild(chip);
      });
      setTimeout(function(){ burst.innerHTML = ""; }, 1100);
    }
  }

  function wireChips(id, key){
    var box = document.getElementById(id);
    box.addEventListener("click", function(e){
      var btn = e.target.closest ? e.target.closest(".dna-chip") : null;
      if (!btn || state[key] === btn.getAttribute("data-v")) return;
      state[key] = btn.getAttribute("data-v");
      box.querySelectorAll(".dna-chip").forEach(function(b){
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      generate(true);
    });
  }
  wireChips("dnaBiz", "biz");
  wireChips("dnaPlatform", "platform");
  wireChips("dnaVibe", "vibe");

  var nameTimer = null;
  nameInput.addEventListener("input", function(){
    clearTimeout(nameTimer);
    nameTimer = setTimeout(function(){ generate(false); }, 380);
  });

  document.getElementById("dnaGrow").addEventListener("click", function(){
    state.salt = Math.floor(Math.random() * 1000000);
    generate(true);
  });
  document.getElementById("dnaSurprise").addEventListener("click", function(){
    function randomize(id, key){
      var btns = Array.prototype.slice.call(document.querySelectorAll("#" + id + " .dna-chip"));
      var btn = btns[Math.floor(Math.random() * btns.length)];
      state[key] = btn.getAttribute("data-v");
      btns.forEach(function(b){
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
    randomize("dnaBiz", "biz");
    randomize("dnaPlatform", "platform");
    randomize("dnaVibe", "vibe");
    nameInput.value = "";
    state.salt = Math.floor(Math.random() * 1000000);
    generate(true);
  });

  /* passport tilt follows the pointer */
  if (!reduced && window.matchMedia("(hover: hover)").matches){
    passport.addEventListener("pointermove", function(e){
      var rect = passport.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      passport.style.transform = "perspective(900px) rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 8) + "deg)";
    });
    passport.addEventListener("pointerleave", function(){ passport.style.transform = ""; });
  }

  function planText(){
    if (!current) return "";
    return "My Bot DNA — grown in the Botgo DNA Lab\n" +
      "Name: " + current.name + "\n" +
      "DNA code: " + current.code + " (" + current.rarity + ")\n" +
      "For: " + current.biz + " · Lives on: " + current.platform + " · Personality: " + current.vibe + "\n" +
      "Starter commands: " + current.cmds.join("  ") + "\n" +
      current.trait + "\n" +
      "Make it real: https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E";
  }
  var copyBtn = document.getElementById("dnaCopy");
  copyBtn.addEventListener("click", function(){
    var text = planText();
    function done(){
      copyBtn.textContent = "Copied ✓";
      setTimeout(function(){ copyBtn.textContent = "Copy This Plan"; }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch(e){}
      document.body.removeChild(ta);
    }
  });

  /* download the passport as a PNG card, drawn on canvas */
  document.getElementById("dnaDownload").addEventListener("click", function(){
    if (!current) return;
    var W = 1080, H = 1350, cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    var x = cv.getContext("2d");
    function rr(a, b, w, h, rad){
      x.beginPath();
      x.moveTo(a + rad, b);
      x.arcTo(a + w, b, a + w, b + h, rad);
      x.arcTo(a + w, b + h, a, b + h, rad);
      x.arcTo(a, b + h, a, b, rad);
      x.arcTo(a, b, a + w, b, rad);
      x.closePath();
    }
    var bg = x.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#12283f"); bg.addColorStop(0.55, "#081426"); bg.addColorStop(1, "#0d1b33");
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    [[880, 60, current.c2], [90, 1290, current.c1]].forEach(function(glow){
      var g = x.createRadialGradient(glow[0], glow[1], 0, glow[0], glow[1], 520);
      g.addColorStop(0, glow[2] + "66"); g.addColorStop(1, "transparent");
      x.fillStyle = g; x.fillRect(0, 0, W, H);
    });
    var grad = x.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, current.c1); grad.addColorStop(1, current.c2);
    x.strokeStyle = grad; x.lineWidth = 4; rr(36, 36, W - 72, H - 72, 56); x.stroke();

    x.textAlign = "left"; x.fillStyle = "#a9c2e2";
    x.font = "700 30px 'JetBrains Mono', monospace";
    x.fillText("BOTGO · BOT PASSPORT", 84, 118);
    x.textAlign = "right"; x.fillStyle = "#ffffff";
    x.fillText(current.rarity + " DNA", W - 84, 118);

    /* bot face */
    var cx = W / 2, cy = 430;
    var halo = x.createRadialGradient(cx, cy, 0, cx, cy, 280);
    halo.addColorStop(0, current.c1 + "55"); halo.addColorStop(1, "transparent");
    x.fillStyle = halo; x.beginPath(); x.arc(cx, cy, 280, 0, 7); x.fill();
    x.strokeStyle = grad; x.lineWidth = 11; x.lineCap = "round";
    x.beginPath(); x.moveTo(cx, cy - 150); x.lineTo(cx, cy - 205); x.stroke();
    x.fillStyle = grad; x.beginPath(); x.arc(cx, cy - 228, 27, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.beginPath(); x.arc(cx - 9, cy - 238, 9, 0, 7); x.fill();
    rr(cx - 212, cy - 62, 34, 96, 17); x.fillStyle = grad; x.fill();
    rr(cx + 178, cy - 62, 34, 96, 17); x.fill();
    var head = x.createLinearGradient(0, cy - 150, 0, cy + 160);
    head.addColorStop(0, "#2b425f"); head.addColorStop(1, "#101f36");
    rr(cx - 178, cy - 150, 356, 310, 92); x.fillStyle = head; x.fill();
    x.strokeStyle = grad; x.lineWidth = 6; x.stroke();
    rr(cx - 132, cy - 104, 264, 218, 62); x.fillStyle = "#060f1e"; x.fill();
    x.fillStyle = grad;
    x.beginPath(); x.arc(cx - 56, cy - 8, 25, 0, 7); x.fill();
    x.beginPath(); x.arc(cx + 56, cy - 8, 25, 0, 7); x.fill();
    x.fillStyle = "#fff";
    x.beginPath(); x.arc(cx - 47, cy - 17, 8, 0, 7); x.fill();
    x.beginPath(); x.arc(cx + 65, cy - 17, 8, 0, 7); x.fill();
    x.strokeStyle = "#fff"; x.lineWidth = 13;
    x.beginPath(); x.arc(cx, cy + 38, 42, 0.25, Math.PI - 0.25); x.stroke();

    x.textAlign = "center"; x.fillStyle = "#ffffff";
    var nameSize = current.name.length > 18 ? 56 : 72;
    x.font = "800 " + nameSize + "px Sora, sans-serif";
    x.fillText(current.name, cx, 742);
    x.font = "500 36px Manrope, sans-serif"; x.fillStyle = "#a9c2e2";
    x.fillText(current.biz + " · " + current.platform + " · " + current.vibe, cx, 798);

    x.strokeStyle = current.c1; x.lineWidth = 3; x.setLineDash([10, 8]);
    rr(cx - 250, 838, 500, 92, 26); x.stroke(); x.setLineDash([]);
    x.font = "700 24px 'JetBrains Mono', monospace"; x.fillStyle = "#8fa8c9";
    x.fillText("B O T   D N A   C O D E", cx, 876);
    x.font = "700 46px 'JetBrains Mono', monospace"; x.fillStyle = "#ffffff";
    x.fillText(current.code, cx, 922);

    current.stats.forEach(function(st, i){
      var col = i % 2, row = Math.floor(i / 2);
      var sx = 120 + col * 460, sy = 1010 + row * 92;
      x.textAlign = "left"; x.font = "700 27px 'JetBrains Mono', monospace"; x.fillStyle = "#a9c2e2";
      x.fillText(st[0], sx, sy);
      x.textAlign = "right"; x.fillStyle = "#fff"; x.fillText(String(st[1]), sx + 380, sy);
      rr(sx, sy + 16, 380, 16, 8); x.fillStyle = "rgba(148,184,255,.20)"; x.fill();
      rr(sx, sy + 16, Math.max(16, 380 * st[1] / 100), 16, 8); x.fillStyle = grad; x.fill();
    });

    x.textAlign = "center"; x.font = "700 32px 'JetBrains Mono', monospace"; x.fillStyle = "#eaf3ff";
    x.fillText(current.cmds.join("   "), cx, 1232);
    x.font = "700 26px 'JetBrains Mono', monospace"; x.fillStyle = "#8fa8c9";
    x.fillText("ISSUED BY BOTGO EMRAN · SYLHET → WORLDWIDE", cx, 1296);

    var a = document.createElement("a");
    a.download = "botgo-bot-passport-" + current.code.toLowerCase() + ".png";
    a.href = cv.toDataURL("image/png");
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  });

  generate(false);
})();

}catch(e){ if(window.console) console.warn("botgo script 9", e); }
/* ===== source script 10 ===== */
try{

/* ============================================================
   ASK BOTGO AI — the website's own A to Z guide.
   Tell it about this website, or about your business, in
   Bangla, Banglish or English. It knows every Botgo service,
   platform and page, and builds a work plan for your business:
   which bot, which website, which SEO — and what each one does.
   ============================================================ */
(function(){
  "use strict";
  var shell = document.getElementById("aiShell");
  if (!shell) return;
  var msgs = document.getElementById("aiMsgs");
  var form = document.getElementById("aiForm");
  var input = document.getElementById("aiInput");
  var WA = "https://whatsapp.com/channel/0029VbDtxORElagmyazewN0E";
  var TG = "https://t.me/nusu1x3md2imran4bot";
  var langMode = "auto", lastLang = "bn", lastAnswerText = "", busy = false;
  /* voice conversation state */
  var mic = document.getElementById("aiMic");
  var talkBtn = document.getElementById("aiTalk");
  var voiceBar = document.getElementById("aiVoiceBar");
  var voiceStatus = document.getElementById("aiVoiceStatus");
  var voiceHeard = document.getElementById("aiVoiceHeard");
  var voiceStopBtn = document.getElementById("aiVoiceStop");
  var voiceToggle = document.getElementById("aiVoiceToggle");
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = ("speechSynthesis" in window) ? window.speechSynthesis : null;
  var voiceReply = true, voiceSession = false;
  var speaking = false, listening = false, rec = null;
  var intentionalStop = false, gotFinal = false, noSpeechCount = 0;
  var speakDoneCb = null, currentListenBtn = null, resumeTimer = null, unsupportedShown = false;

  function norm(s){
    return " " + String(s || "").toLowerCase()
      .replace(/[^\u0980-\u09ffa-z0-9\s]/g, " ")
      .replace(/\s+/g, " ") + " ";
  }
  function detectLang(raw){
    if (/[\u0980-\u09ff]/.test(raw)) return "bn";
    var q = norm(raw);
    var marks = [" amar "," ami "," tumi "," bolo "," bolen "," ki "," kora "," jay "," chai ",
      " ache "," hobe "," diye "," jonno "," koto "," dam "," ta "," er "," ar "," kivabe ",
      " kotodin "," labh "," shuru "," banate "," baniye "," dekhi "," shob "," sob "," ekta ",
      " lagbe "," parba "," paro "," holo "," mane "," tahole "," ekhon "," bhalo "," valo "];
    var hits = 0;
    marks.forEach(function(m){ if (q.indexOf(m) > -1) hits++; });
    return hits >= 2 ? "bn" : "en";
  }

  /* ---------- business work plans ---------- */
  var BUSINESSES = [
    { keys:["cake","কেক","bakery","pastry","sweet","misty","mithai"],
      bn:{name:"Cake / Bakery shop", bot:["Customer chat ei cake er design, size ar flavour dekhe order korte parbe","Delivery date ar time bot nijei jiggesh kore confirm korbe","Birthday reminder ar offer message pathano jabe"],
          web:"Cake gallery, price list ar online order form shoho sundor website — customer Google theke eshe direct order korbe",
          seo:"\"cake shop Sylhet\" type search e Google Map ar search result e upore asha"},
      en:{name:"Cake / Bakery shop", bot:["Customers browse designs, sizes and flavours and order inside the chat","The bot asks for delivery date and time and confirms the order itself","Birthday reminders and offer messages to past customers"],
          web:"A beautiful website with a cake gallery, price list and online order form, so Google visitors order directly",
          seo:"Ranking on Google Maps and search for \"cake shop near me\" style searches"},
      cmds:".menu .order .price .delivery" },
    { keys:["restaurant","রেস্টুরেন্ট","food","cafe","coffee","biryani","burger","pizza","hotel khabar","khabar"],
      bn:{name:"Restaurant / Cafe", bot:["Full menu chat e, customer item beche order confirm korte parbe","Table booking ar home delivery order bot nibe","Offer ar new item er broadcast message pathano jabe"],
          web:"Menu, photo gallery ar online ordering shoho website — Google theke customer ashle direct order",
          seo:"\"restaurant near me\" ar food delivery search e upore asha, Google Map e rating barano"},
      en:{name:"Restaurant / Cafe", bot:["The full menu inside chat — customers pick items and confirm orders","Table booking and home delivery orders taken by the bot","Broadcast offers and new dishes to your customer list"],
          web:"A website with menu, photo gallery and online ordering, so Google visitors become orders",
          seo:"Ranking for \"restaurant near me\" and food searches, with a stronger Google Maps presence"},
      cmds:".menu .order .book .offer" },
    { keys:["shop","দোকান","শপ","store","ecommerce","e commerce","sell","selling","product","online shop","dokkan","dokan","bikri"],
      bn:{name:"Online Shop", bot:["Product catalog chat e — customer dekhe, beche, order confirm korbe","Dam, delivery charge ar payment er hishab bot nijei bole dibe","Order status ar offer er message auto jabe customer er kache"],
          web:"Full e-commerce website — product page, cart, checkout, jate Google ar Facebook theke sale ashe",
          seo:"Product page gula Google e rank korano, jate free te customer ashe protidin"},
      en:{name:"Online Shop", bot:["Product catalog inside chat — customers browse, pick and confirm orders","Price, delivery charge and payment details answered automatically","Order status updates and offer messages sent on their own"],
          web:"A full e-commerce website with product pages, cart and checkout, turning Google and Facebook traffic into sales",
          seo:"Ranking product pages on Google so customers arrive free, every day"},
      cmds:".menu .order .price .track" },
    { keys:["clothing","পোশাক","cloth","fashion","dress","saree","panjabi","boutique","garment","kapor"],
      bn:{name:"Clothing / Fashion brand", bot:["New collection er chobi ar dam chat ei dekha jabe, size shoho order neya jabe","Customer er size ar pochondo mone rekhe next offer pathano jabe","Cash on delivery order confirm bot nijei korbe"],
          web:"Brand er nijer online store — collection page, lookbook ar checkout shoho",
          seo:"\"saree shop\", \"panjabi online\" type search e Google theke customer ana"},
      en:{name:"Clothing / Fashion brand", bot:["New collections with photos, prices and sizes inside chat, with ordering built in","The bot remembers sizes and taste, then sends the right offers later","Cash on delivery orders confirmed automatically"],
          web:"Your own online store with collection pages, a lookbook and checkout",
          seo:"Bringing Google customers for searches like \"saree shop\" and \"buy panjabi online\""},
      cmds:".collection .order .size .offer" },
    { keys:["salon","সেলুন","beauty","parlour","parlor","spa","makeup","barber","hair"],
      bn:{name:"Salon / Beauty parlour", bot:["Service list ar dam chat e, appointment booking bot nibe","Booking er age reminder message auto jabe, no-show kombe","Offer ar package er broadcast pathano jabe"],
          web:"Service, price ar online booking shoho website — Google theke direct appointment",
          seo:"\"salon near me\" search ar Google Map e upore asha"},
      en:{name:"Salon / Beauty parlour", bot:["Service list and prices in chat, with appointment booking built in","Automatic reminder messages before bookings, so no-shows drop","Broadcast offers and packages to your client list"],
          web:"A website with services, prices and online booking, turning Google searches into appointments",
          seo:"Ranking for \"salon near me\" on Google Search and Maps"},
      cmds:".services .book .price .offer" },
    { keys:["clinic","ডাক্তার","doctor","hospital","dental","dentist","health","patient","chamber"],
      bn:{name:"Clinic / Doctor chamber", bot:["Patient chat ei serial / appointment nite parbe","Doctor er time, fee ar location bot bole dibe","Report ready hole ba follow-up er reminder pathano jabe"],
          web:"Doctor profile, service ar appointment form shoho professional website",
          seo:"\"doctor in Sylhet\" type search e patient der kache pouchano"},
      en:{name:"Clinic / Doctor chamber", bot:["Patients book serials and appointments inside the chat","Doctor timings, fees and location answered instantly","Report-ready and follow-up reminders sent automatically"],
          web:"A professional website with doctor profiles, services and an appointment form",
          seo:"Reaching patients searching things like \"doctor in Sylhet\""},
      cmds:".serial .time .fee .location" },
    { keys:["school","কোচিং","স্কুল","coaching","course","student","education","tutor","madrasa","academy","class"],
      bn:{name:"School / Coaching / Course", bot:["Admission info, fee ar class routine chat ei pawa jabe","Student ar guardian der notice ar result er message auto jabe","Free class ba demo booking bot nibe"],
          web:"Course page, teacher profile ar admission form shoho website",
          seo:"\"coaching in Sylhet\" ba course er name diye search korle upore asha"},
      en:{name:"School / Coaching / Course", bot:["Admission info, fees and class routines answered in chat","Notices and results sent to students and guardians automatically","Free class and demo bookings taken by the bot"],
          web:"A website with course pages, teacher profiles and an admission form",
          seo:"Ranking when people search your course or \"coaching in Sylhet\""},
      cmds:".admission .fee .routine .demo" },
    { keys:["real estate","ফ্ল্যাট","flat","property","land","apartment","bari","jomi"],
      bn:{name:"Real Estate", bot:["Flat / plot er list, chobi ar dam chat ei dekha jabe","Site visit booking ar location bot pathiye dibe","Notun property ashle interested buyer der message jabe"],
          web:"Property listing, photo gallery ar enquiry form shoho website",
          seo:"\"flat for sale Sylhet\" type search e buyer ana"},
      en:{name:"Real Estate", bot:["Flat and plot listings with photos and prices inside chat","Site visit booking and location sharing handled by the bot","New property alerts sent to interested buyers"],
          web:"A website with property listings, galleries and an enquiry form",
          seo:"Bringing buyers from searches like \"flat for sale in Sylhet\""},
      cmds:".listings .visit .price .location" },
    { keys:["travel","tour","hotel","resort","ticket","visa","agency tour"],
      bn:{name:"Travel / Tour business", bot:["Package list, dam ar date chat ei dekha jabe, booking neya jabe","Customer er question er answer AI bot 24 ghonta dibe","Booking confirm ar reminder message auto jabe"],
          web:"Package page, gallery ar booking form shoho website",
          seo:"Tour package search e Google theke customer ana"},
      en:{name:"Travel / Tour business", bot:["Packages, prices and dates in chat, with booking built in","An AI bot answers customer questions 24 hours a day","Booking confirmations and reminders sent automatically"],
          web:"A website with package pages, galleries and a booking form",
          seo:"Bringing customers from tour package searches on Google"},
      cmds:".packages .book .price .date" },
    { keys:["electrician","ইলেকট্রিশিয়ান","plumber","ac service","repair","mechanic","service center","mistri","technician"],
      bn:{name:"Local Service (electrician, plumber, repair)", bot:["Customer chat ei service book korte parbe, address shoho","Dam er idea ar time bot agei bole dibe, call kombe","Kaj shesh hole review chaoya message auto jabe"],
          web:"Service page ar call / booking button shoho website — Google e khujlei pawa jabe",
          seo:"\"electrician Sylhet\" type local search ar Google Map e number 1 howa"},
      en:{name:"Local Service (electrician, plumber, repair)", bot:["Customers book a service in chat, with their address included","Price ideas and timings answered upfront, so calls drop","A review request message goes out automatically after each job"],
          web:"A website with service pages and call / booking buttons, easy to find on Google",
          seo:"Ranking number one for local searches like \"electrician in Sylhet\" and on Google Maps"},
      cmds:".book .price .area .review" },
    { keys:["creator","youtube","youtuber","influencer","channel","streamer","gamer","content"],
      bn:{name:"Creator / YouTuber", bot:["Fan der jonno community bot — new video alert, quiz, giveaway","Group guard bot spam ar link bondho rakhbe","Sponsor ar business enquiry bot alada kore nibe"],
          web:"Nijer portfolio / fan website — video, link ar sponsor page shoho",
          seo:"Nijer name search korle Google e shobar upore nijer website asha"},
      en:{name:"Creator / YouTuber", bot:["A community bot for fans — new video alerts, quizzes, giveaways","A group guard bot that stops spam and unwanted links","Sponsor and business enquiries collected separately by the bot"],
          web:"Your own portfolio and fan website with videos, links and a sponsor page",
          seo:"Your own website ranking first when people search your name"},
      cmds:".videos .giveaway .sponsor .links" },
    { keys:["group","community","admin","member"],
      bn:{name:"Group / Community", bot:["Anti-link, anti-spam ar welcome message auto cholbe",".tagall diye shobaike mention, member control admin der hate","AI reply, song download, sticker — 600+ command er moto pack banano jabe"],
          web:"Community er nijer page — rules, join link ar announcement shoho",
          seo:"Group er name search korle Google e pawa jabe emon page"},
      en:{name:"Group / Community", bot:["Anti-link, anti-spam and welcome messages running automatically","Mention everyone with .tagall, with full member controls for admins","AI replies, song downloads, stickers — a 600+ command style pack"],
          web:"A home page for the community with rules, join links and announcements",
          seo:"A page Google can find when people search the group name"},
      cmds:".menu .tagall .antilink .welcome" }
  ];

  function findBusiness(q){
    for (var i = 0; i < BUSINESSES.length; i++){
      var b = BUSINESSES[i];
      for (var j = 0; j < b.keys.length; j++){
        if (q.indexOf(" " + b.keys[j]) > -1 || q.indexOf(b.keys[j] + " ") > -1) return b;
      }
    }
    return null;
  }

  /* ---------- the A to Z brain ---------- */
  function answer(raw, lang){
    var q = norm(raw);
    var bn = lang === "bn";
    function t(b, e){ return bn ? b : e; }
    function has(){ for (var i = 0; i < arguments.length; i++){ if (q.indexOf(arguments[i]) > -1) return true; } return false; }
    var order = [t("WhatsApp e order koro","Order on WhatsApp"), WA];
    var dna = [t("Bot DNA Lab e bot banao","Grow a bot in the DNA Lab"), "#dna", 1];
    var builder = [t("Bot Builder e design koro","Design it in the Bot Builder"), "#builder", 1];

    if (q.trim().length <= 14 && has("hi","hello","hey","assalamu","salam","hola")){
      return { h:t("Assalamu alaikum! Ami Botgo AI Guide","Hello! I am the Botgo AI Guide"),
        p:t("Amake bolo tomar business ki, ba ei website niye jekono question koro. Ami A to Z bole dibo ki ki kaj kora jay.",
            "Tell me what your business is, or ask anything about this website. I will explain A to Z what can be done."),
        list:[t("<b>\"Amar shop ache\"</b> bollei tomar jonno full plan baniye dibo","Say <b>\"I have a shop\"</b> and I will build your full plan"),
              t("<b>\"Website ta A to Z bolo\"</b> bolle Botgo er shob kaj bujhiye dibo","Say <b>\"Explain this website A to Z\"</b> for everything Botgo does"),
              t("Dam, time, order — jekono question cholbe","Price, timeline, ordering — any question works")],
        actions:[dna, builder],
        follow:[t("Website ta A to Z bolo","Explain this website A to Z"), t("Amar online shop ache","I have an online shop")] };
    }

    if (has("dna","passport")){
      return { h:t("Bot DNA Lab — tomar bot er nijer identity","Bot DNA Lab — your bot's own identity"),
        p:t("Ei website er shobcheye unique jinis. Business, platform ar personality beche nile Lab ekta ekdom alada bot toiri kore dey.",
            "The most unique thing on this website. Pick a business, platform and personality, and the Lab grows a one-of-one bot."),
        list:[t("Bot er <b>nijer mukh, rong ar DNA code</b> — duniyay ar karo moto na","Its <b>own face, colours and DNA code</b> — like no other bot in the world"),
              t("<b>Rarity</b> (Common theke Legendary) ar <b>power stats</b>","<b>Rarity</b> (Common to Legendary) and <b>power stats</b>"),
              t("Tomar business er jonno <b>starter command pack</b>","A <b>starter command pack</b> for your business"),
              t("<b>Bot Passport</b> card download kore share kora jay","Download and share its <b>Bot Passport</b> card"),
              t("Pochondo hole sei plan diyei <b>real bot</b> banano jabe","Like the plan? That exact bot can then be <b>built for real</b>")],
        actions:[dna, order],
        follow:[t("Amar shop er jonno ki bot hobe?","What bot fits my shop?"), t("Dam koto lagbe?","How much does it cost?")] };
    }

    if (has("builder","build my bot","design","banabo kivabe","studio")){
      return { h:t("Bot Builder Studio — 30 second e bot design","Bot Builder Studio — design a bot in 30 seconds"),
        p:t("Code na likhei nijer bot sajano jay ekhane.",
            "Design your own bot here, no code needed."),
        list:[t("Bot er <b>name, platform ar feature</b> beche nao","Pick the bot's <b>name, platform and features</b>"),
              t("Bot ta <b>live</b> chokher shamne toiri hote dekho","Watch it <b>appear live</b> in front of you"),
              t("Plan ta copy kore <b>EMRAN ke pathiye</b> dilei sei bot banano shuru","Copy the plan and <b>send it to EMRAN</b> to get that bot built")],
        actions:[builder, dna],
        follow:[t("WhatsApp bot diye ki ki hoy?","What can a WhatsApp bot do?"), t("Order kivabe korbo?","How do I order?")] };
    }

    if (has("playground","demo","try","test","command try","khel")){
      return { h:t("Playground — bot command nije try koro","Playground — try bot commands yourself"),
        p:t("Order korar agei bot kivabe kaj kore seta haate kolome dekha jay.",
            "See how a bot works with your own hands before ordering."),
        list:[t("WhatsApp, Telegram ar Discord — <b>3 ta live demo</b>","WhatsApp, Telegram and Discord — <b>3 live demos</b>"),
              t("Chat e <span class=\"cmd\">.menu</span> type korei reply dekho","Type <span class=\"cmd\">.menu</span> in the chat and watch it reply"),
              t("Catch the Commands <b>game</b> o ache home page e","There is even a Catch the Commands <b>game</b> on the home page")],
        actions:[[t("Playground kholo","Open the Playground"), "#playground"], dna],
        follow:[t("Amar business er jonno plan dao","Give me a plan for my business"), t("Website ta A to Z bolo","Explain this website A to Z")] };
    }

    if (has("nexus","600","flagship","example bot","sample")){
      return { h:t("NEXUS-xMD — Botgo er flagship bot","NEXUS-xMD — the Botgo flagship bot"),
        p:t("EMRAN er banano boro WhatsApp bot, jeta diye bujha jay Botgo kotota powerful bot banate pare.",
            "EMRAN's big WhatsApp bot — proof of how powerful a Botgo bot can be."),
        list:[t("<b>600+ command</b> ek bot ei","<b>600+ commands</b> in one bot"),
              t("Group admin, anti-link, welcome, AI chat, media download","Group admin, anti-link, welcome messages, AI chat, media downloads"),
              t("Tomar group ba business er jonno <b>emoni bot</b> banano jabe, tomar dorkar moto sajiye","A bot <b>like this</b> can be built for your group or business, shaped to your needs")],
        actions:[[t("Telegram bot ta dekho","See the Telegram bot"), TG], order],
        follow:[t("Group er jonno bot chai","I want a bot for my group"), t("Dam koto?","How much does it cost?")] };
    }

    if (has("dam","দাম","কত টাকা","price","cost","koto taka","koto lagbe","charge","budget","quote","rate")){
      return { h:t("Dam — kaj onujayi, agei clear kore bola hoy","Price — depends on the work, always clear upfront"),
        p:t("Botgo te fixed package er cheye tomar dorkar onujayi dam hoy, jate ojotha feature er jonno taka na jay.",
            "Botgo prices by what you actually need, not fixed packages — so you never pay for features you will not use."),
        list:[t("<b>Choto bot</b> (menu, order, auto reply) — shobcheye kom khoroch","<b>Small bot</b> (menu, orders, auto replies) — the lowest cost"),
              t("<b>Boro bot</b> (AI chat, payment, group guard, 600+ command type) — feature onujayi","<b>Big bot</b> (AI chat, payments, group guard, 600+ command style) — priced by features"),
              t("<b>Website</b> — ek page er site theke full online store porjonto","<b>Website</b> — from a one-page site to a full online store"),
              t("<b>SEO</b> — ekbar er audit theke mashik growth plan porjonto","<b>SEO</b> — from a one-time audit to a monthly growth plan"),
              t("Age <b>free te plan ar quote</b> paba, tarpor decision tomar","You get a <b>free plan and quote</b> first, then the decision is yours")],
        actions:[order, dna],
        follow:[t("Kotodin lagbe banate?","How long does it take?"), t("Order kivabe korbo?","How do I order?")] };
    }

    if (has("kotodin","কতদিন","how long","timeline","time lagbe","delivery time","kobe pabo","deadline")){
      return { h:t("Kotodin lagbe?","How long does it take?"),
        p:t("Kaj er size onujayi time lage, kintu choto kaj khub druto hoy.",
            "It depends on the size of the work, but small jobs move fast."),
        list:[t("<b>Choto bot ba ek page website</b> — koyek din ei ready","<b>Small bot or one-page website</b> — ready within a few days"),
              t("<b>Boro bot / online store</b> — feature onujayi 1 theke koyek soptaho","<b>Big bot / online store</b> — one to a few weeks, by features"),
              t("Majhe majhe <b>progress dekhano</b> hoy, shesh e test kore delivery","You see <b>progress along the way</b>, and it is tested before delivery"),
              t("Delivery er poreo <b>support</b> thake, choto change kore deya hoy","<b>Support continues</b> after delivery, including small changes")],
        actions:[order, builder],
        follow:[t("Dam koto lagbe?","How much does it cost?"), t("Amar shop ache, plan dao","I have a shop, give me a plan")] };
    }

    if (has("order","অর্ডার","কিভাবে","kivabe kinbo","kivabe pabo","shuru korbo","start","hire","contact","jogajog","whatsapp number","phone")){
      return { h:t("Order kora khub shohoj — 3 step","Ordering is easy — 3 steps"),
        p:t("Kono form ba account lagbe na. Shudhu kotha bolo, baki ta EMRAN sajiye dibe.",
            "No forms, no accounts. Just say what you need and EMRAN shapes the rest."),
        list:[t("<b>Step 1:</b> WhatsApp channel e giye bolo tomar business ki ar ki chai","<b>Step 1:</b> Open the WhatsApp channel and say your business and what you want"),
              t("<b>Step 2:</b> Free plan ar dam bujhiye deya hobe, pochondo hole kaj shuru","<b>Step 2:</b> You get a free plan and price; if you like it, work begins"),
              t("<b>Step 3:</b> Bot / website test kore delivery, sathe support","<b>Step 3:</b> Your bot or website is tested, delivered, and supported"),
              t("Chaile age <b>DNA Lab</b> ba <b>Bot Builder</b> e nijer plan baniye pathate paro","Or first build your plan in the <b>DNA Lab</b> or <b>Bot Builder</b> and send that")],
        actions:[order, dna, builder],
        follow:[t("Website ta A to Z bolo","Explain this website A to Z"), t("Dam koto?","How much does it cost?")] };
    }

    if (has("emran","ke banay","who made","who is","owner","maker","developer ke")){
      return { h:t("EMRAN — Botgo er maker","EMRAN — the maker behind Botgo"),
        p:t("Botgo EMRAN holo EMRAN er nijer bot, website ar SEO service. Sylhet, Bangladesh theke duniyar jekono jaygar client er jonno kaj kore.",
            "Botgo EMRAN is EMRAN's own bot, website and SEO service, working from Sylhet, Bangladesh for clients worldwide."),
        list:[t("<b>Bot developer</b> — WhatsApp, Telegram, Discord, Messenger, Instagram","<b>Bot developer</b> — WhatsApp, Telegram, Discord, Messenger, Instagram"),
              t("<b>Website developer</b> — fast, modern business website ar online store","<b>Website developer</b> — fast, modern business websites and online stores"),
              t("<b>SEO specialist</b> — Google e website ke upore ana","<b>SEO specialist</b> — getting websites found on Google"),
              t("Protekta project <b>EMRAN nije</b> plan kore, banay ar check kore","Every project is planned, built and checked by <b>EMRAN personally</b>")],
        actions:[order, [t("Work dekho","See the work"), "#work", 1]],
        follow:[t("Ki ki kaj kora jay A to Z bolo","What work can be done, A to Z?"), t("Order kivabe korbo?","How do I order?")] };
    }

    var biz = findBusiness(q);
    if (biz){
      var b = bn ? biz.bn : biz.en;
      var list = [t("<b>Bot diye:</b>","<b>With a bot:</b>")];
      b.bot.forEach(function(x){ list.push(x); });
      list.push(t("<b>Website diye:</b> ","<b>With a website:</b> ") + b.web);
      list.push(t("<b>Google / SEO diye:</b> ","<b>With Google / SEO:</b> ") + b.seo);
      list.push(t("Starter command: ","Starter commands: ") + "<span class=\"cmd\">" + biz.cmds + "</span>");
      return { h:t(b.name + " er jonno Botgo plan", "The Botgo plan for your " + b.name),
        p:t("Tomar business er jonno ja ja banano jabe, A to Z sajiye dilam:",
            "Here is everything that can be built for your business, A to Z:"),
        list:list,
        actions:[dna, order, builder],
        follow:[t("Dam koto lagbe?","How much would this cost?"), t("Kotodin lagbe?","How long would it take?"), t("Order kivabe korbo?","How do I order?")] };
    }

    if (has("whatsapp","হোয়াটসঅ্যাপ")){
      return { h:t("WhatsApp Bot — customer jekhane, bot shekhane","WhatsApp Bot — where your customers already are"),
        p:t("Bangladesh shoho duniyar beshir bhag customer WhatsApp ei thake, tai ekhane bot manei 24 ghonta dokan khola.",
            "Most customers already live on WhatsApp, so a bot there means your shop is open 24 hours."),
        list:[t("<span class=\"cmd\">.menu</span> dile <b>full menu / catalog</b> chole ashe","<span class=\"cmd\">.menu</span> shows the <b>full menu / catalog</b>"),
              t("<b>Order neya</b> — item, dam, delivery, shob chat ei confirm","<b>Taking orders</b> — items, price and delivery confirmed in chat"),
              t("<b>AI auto reply</b> — rate 3 tayo customer answer pay","<b>AI auto replies</b> — customers get answers even at 3am"),
              t("<b>Group guard</b> — anti-link, welcome, .tagall, member control","<b>Group guard</b> — anti-link, welcome messages, .tagall, member controls"),
              t("<b>Broadcast offer</b> — purono customer der kache notun offer","<b>Broadcast offers</b> — new deals sent to past customers"),
              t("Flagship example: <b>NEXUS-xMD</b>, 600+ command","Flagship example: <b>NEXUS-xMD</b>, with 600+ commands")],
        actions:[dna, order],
        follow:[t("Amar shop er jonno plan dao","Plan for my shop"), t("Telegram bot e ki hoy?","What about a Telegram bot?")] };
    }

    if (has("telegram")){
      return { h:t("Telegram Bot — fast, powerful, community friendly","Telegram Bot — fast, powerful, community friendly"),
        p:t("Boro community, channel ar automation er jonno Telegram bot sera.",
            "Telegram bots are perfect for big communities, channels and automation."),
        list:[t("<span class=\"cmd\">/start</span> dile <b>welcome menu</b> ar button","<span class=\"cmd\">/start</span> opens a <b>welcome menu</b> with buttons"),
              t("<b>Channel post, announcement</b> auto pathano","<b>Channel posts and announcements</b> sent automatically"),
              t("<b>Group guard</b> — spam, link ar bot attack bondho","<b>Group guard</b> — stops spam, links and bot attacks"),
              t("<b>AI chat, download, quiz, giveaway</b> — ja chao tai","<b>AI chat, downloads, quizzes, giveaways</b> — whatever you want"),
              t("Botgo er nijer Telegram bot ache, chaile ekhoni dekha jabe","Botgo runs its own Telegram bot you can open right now")],
        actions:[[t("Telegram bot kholo","Open the Telegram bot"), TG], dna],
        follow:[t("WhatsApp bot e ki hoy?","What about WhatsApp?"), t("Dam koto?","How much does it cost?")] };
    }

    if (has("discord")){
      return { h:t("Discord Bot — server er pran","Discord Bot — the life of your server"),
        p:t("Gaming, creator ar community server er jonno Discord bot server ke nije nije chalabe.",
            "For gaming, creator and community servers, a Discord bot runs the server by itself."),
        list:[t("<b>Welcome, role ar level system</b> auto","<b>Welcome messages, roles and levelling</b>, automatically"),
              t("<b>Moderation</b> — spam, link ar kharap kotha bondho","<b>Moderation</b> — stops spam, links and bad language"),
              t("<span class=\"cmd\">/announce</span> diye <b>broadcast</b>, event ar giveaway","<span class=\"cmd\">/announce</span> for <b>broadcasts</b>, events and giveaways"),
              t("<b>Music, game, AI chat</b> — member der moja barbe","<b>Music, games and AI chat</b> to keep members engaged")],
        actions:[dna, order],
        follow:[t("Group er jonno plan dao","Plan for my community"), t("Order kivabe korbo?","How do I order?")] };
    }

    if (has("messenger","instagram","facebook","insta","fb page","page er")){
      return { h:t("Messenger / Instagram Bot — page er auto salesman","Messenger / Instagram Bot — your page's auto salesman"),
        p:t("Facebook page ar Instagram e message ashle deri na kore bot answer dibe, sale miss hobe na.",
            "When messages hit your Facebook page or Instagram, the bot answers instantly so no sale is missed."),
        list:[t("<b>Dam ar product er answer</b> sathe sathe, 24 ghonta","<b>Price and product answers</b> instantly, 24 hours"),
              t("<b>Order neya</b> — name, address, phone chat ei collect","<b>Taking orders</b> — name, address and phone collected in chat"),
              t("<b>Comment theke inbox</b> — post e comment korlei message jabe","<b>Comment to inbox</b> — commenters get a message automatically"),
              t("Kothin question hole <b>tomar kache</b> pathiye dibe","Hard questions are <b>handed over to you</b>")],
        actions:[order, dna],
        follow:[t("Amar shop ache, plan dao","I have a shop, give me a plan"), t("Website lagbe ki?","Do I need a website too?")] };
    }

    if (has("seo","google","গুগল","rank","search e","upore ash","traffic")){
      return { h:t("SEO — Google theke free customer ana","SEO — free customers from Google"),
        p:t("Website thaklei hobe na, manush khuje na pele sale ashe na. SEO website ke Google er prothom page e ane.",
            "A website alone is not enough if nobody finds it. SEO brings your site to Google's first page."),
        list:[t("<b>SEO audit</b> — website er durbol jayga gula ber kora","<b>SEO audit</b> — finding every weak spot on your site"),
              t("<b>Keyword research</b> — customer ja likhe search kore seta jana","<b>Keyword research</b> — knowing exactly what customers type"),
              t("<b>On-page SEO</b> — prottek page ke rank korar moto sajano","<b>On-page SEO</b> — shaping every page to rank"),
              t("<b>Local SEO</b> — Google Map e \"near me\" search e upore asha","<b>Local SEO</b> — showing up on Google Maps for \"near me\" searches"),
              t("<b>E-commerce SEO</b> — product page theke sale ana","<b>E-commerce SEO</b> — sales straight from product pages"),
              t("<b>AI search / GEO</b> — ChatGPT type AI answer eo tomar name asha","<b>AI search / GEO</b> — getting named in AI answers too")],
        actions:[[t("SEO page dekho","See the SEO page"), "#seo"], order],
        follow:[t("Website banate ki lagbe?","What does a website need?"), t("Dam koto?","How much does it cost?")] };
    }

    if (has("ai chatbot","ai bot","chatbot","artificial","smart reply","auto reply")){
      return { h:t("AI Chatbot — tomar business er kotha bola assistant","AI Chatbot — an assistant that speaks for your business"),
        p:t("Normal bot shudhu command bujhe, AI bot manush er moto kotha bujhe answer dey.",
            "A normal bot only understands commands. An AI bot understands natural conversation and answers like a person."),
        list:[t("Customer <b>jekono vabe question</b> korlei bujhe answer dibe","Understands questions <b>asked any way</b> and answers properly"),
              t("Tomar <b>product, dam ar niyom</b> shikhiye deya hoy, vul bolbe na","Trained on your <b>products, prices and rules</b>, so it stays accurate"),
              t("Bangla, Banglish, English — <b>customer er language ei</b> kotha bole","Bangla, Banglish or English — it speaks <b>the customer's language</b>"),
              t("Website, WhatsApp, Messenger — <b>shob jaygay</b> bosano jay","Works on your <b>website, WhatsApp and Messenger</b>"),
              t("Ei page er AI Guide tao ekta choto example — amakei jiggesh kore dekho","This AI Guide is a small example — you are talking to it right now")],
        actions:[order, dna],
        follow:[t("Amar business er jonno plan dao","Plan for my business"), t("Dam koto lagbe?","How much does it cost?")] };
    }

    if (!has("a to z","a two z","এ টু জেড") && has("website","ওয়েবসাইট","site ban","web design","landing","portfolio","online store ban")){
      return { h:t("Website — tomar business er nijer thikana","Website — your business's own address"),
        p:t("Facebook page holo vara basha, website holo nijer basha. Google theke customer, ar biswas — dutai website dey.",
            "A Facebook page is a rented house; a website is your own. It brings Google customers and trust, both."),
        list:[t("<b>Business website</b> — service, dam, chobi, call button shoho","<b>Business website</b> — services, prices, photos and call buttons"),
              t("<b>E-commerce store</b> — product, cart, checkout, online payment","<b>E-commerce store</b> — products, cart, checkout and online payment"),
              t("<b>Landing page</b> — ekta offer er jonno fast page, ad er jonno sera","<b>Landing page</b> — one fast page for one offer, perfect for ads"),
              t("<b>Portfolio</b> — nijer kaj sundor kore dekhano","<b>Portfolio</b> — showing your work beautifully"),
              t("Shob website <b>mobile friendly, fast</b> ar Google er jonno sajano","Every site is <b>mobile friendly, fast</b> and shaped for Google"),
              t("Website er sathe <b>bot ar SEO</b> jog korle full system hoye jay","Add a <b>bot and SEO</b> and it becomes a full system")],
        actions:[[t("Website page dekho","See the Websites page"), "#websites"], order],
        follow:[t("SEO diye ki labh?","What does SEO do?"), t("Amar shop er jonno plan dao","Plan for my shop")] };
    }

    if (has("automation","auto kaj","system","workflow")){
      return { h:t("Automation — kaj nije nije hobe","Automation — work that does itself"),
        p:t("Bot, website ar message mile emon system banano jay jekhane protidin er kaj auto hoy.",
            "Bots, websites and messages can be joined into a system where daily work happens on its own."),
        list:[t("Order ashle <b>confirm message</b> auto jabe","<b>Confirmation messages</b> sent automatically on every order"),
              t("Booking er age <b>reminder</b>, kaj er pore <b>review chaoya</b>","<b>Reminders</b> before bookings, <b>review requests</b> after jobs"),
              t("Notun customer ashle <b>welcome offer</b> auto","<b>Welcome offers</b> for new customers, automatically"),
              t("Tumi ghumaleo <b>business cholte thakbe</b>","Your <b>business keeps running</b> while you sleep")],
        actions:[order, builder],
        follow:[t("Amar business er plan dao","Plan for my business"), t("Dam koto?","How much does it cost?")] };
    }

    if (has("a to z","a two z","এ টু জেড","সবকিছু","sob","shob","everything","ki ki","services","service ki","kaj ki","what do you do","botgo ki","website ta","ei website","this website","about","bolo","explain","details","full")){
      return { h:t("Botgo A to Z — ki kaj, ki kora jay","Botgo A to Z — the work, and what can be done"),
        p:t("Botgo EMRAN holo EMRAN er bot, website ar SEO service — Sylhet theke duniya jure. Ja ja banano jay:",
            "Botgo EMRAN is EMRAN's bot, website and SEO service — from Sylhet to the world. Here is everything that can be built:"),
        list:[t("<b>WhatsApp Bot</b> — menu, order, AI reply, group guard, broadcast","<b>WhatsApp Bot</b> — menus, orders, AI replies, group guard, broadcasts"),
              t("<b>Telegram Bot</b> — community, channel, automation, AI chat","<b>Telegram Bot</b> — communities, channels, automation, AI chat"),
              t("<b>Discord Bot</b> — server guard, role, level, announcement","<b>Discord Bot</b> — server guard, roles, levels, announcements"),
              t("<b>Messenger / Instagram Bot</b> — page er auto salesman","<b>Messenger / Instagram Bot</b> — your page's auto salesman"),
              t("<b>AI Chatbot</b> — Bangla / English e manush er moto kotha bola assistant","<b>AI Chatbot</b> — an assistant that talks like a person, in Bangla or English"),
              t("<b>Website</b> — business site, online store, landing page, portfolio","<b>Websites</b> — business sites, online stores, landing pages, portfolios"),
              t("<b>SEO</b> — Google search ar Map e upore asha, AI search shoho","<b>SEO</b> — ranking on Google Search, Maps and AI answers"),
              t("<b>Automation</b> — order confirm, reminder, review — kaj auto","<b>Automation</b> — confirmations, reminders and reviews on autopilot"),
              t("Ei website ei try kora jay: <b>Bot DNA Lab</b>, <b>Bot Builder</b>, <b>Playground</b>, <b>Service Finder</b>","Try it on this site: <b>Bot DNA Lab</b>, <b>Bot Builder</b>, <b>Playground</b>, <b>Service Finder</b>"),
              t("Flagship proof: <b>NEXUS-xMD</b> bot, 600+ command","Flagship proof: the <b>NEXUS-xMD</b> bot, 600+ commands"),
              t("Ekhon bolo <b>tomar business ki</b> — tomar jonno exact plan baniye dicchi","Now tell me <b>your business</b> and I will build your exact plan")],
        actions:[dna, builder, order],
        follow:[t("Amar online shop ache","I have an online shop"), t("Amar restaurant ache","I have a restaurant"), t("Dam koto lagbe?","How much does it cost?")] };
    }

    if (has("thank","dhonnobad","valo","bhalo","nice","great","awesome","shundor")){
      return { h:t("Dhonnobad! Khushi holam","Thank you! Glad to help"),
        p:t("Ar kichu jante chao? Tomar business ta bollei full plan baniye dibo.",
            "Want to know more? Tell me your business and I will build the full plan."),
        list:[], actions:[dna, order],
        follow:[t("Website ta A to Z bolo","Explain this website A to Z"), t("Order kivabe korbo?","How do I order?")] };
    }

    return { h:t("Bujhlam! Ektu details bolo, plan baniye dicchi","Got it! Give me one detail and I will build your plan"),
      p:t("Tumi ja bolle seta niye kaj kora jabe. Shudhu bolo tomar business ta ki type er — tahole bot, website ar SEO mile exact plan ta sajiye dibo.",
          "What you described can be built. Just tell me your business type and I will shape the exact bot, website and SEO plan."),
      list:[t("Jemon: <b>shop, restaurant, cake shop, salon, coaching, clothing</b>","For example: <b>shop, restaurant, cake shop, salon, coaching, clothing</b>"),
            t("Ba jiggesh koro: <b>dam koto, kotodin lagbe, WhatsApp bot e ki hoy</b>","Or ask: <b>price, timeline, what a WhatsApp bot does</b>"),
            t("Ba bolo <b>\"A to Z bolo\"</b> — Botgo er shob kaj bujhiye dibo","Or say <b>\"A to Z\"</b> and I will explain everything Botgo does")],
      actions:[dna, order],
      follow:[t("Amar online shop ache","I have an online shop"), t("Website ta A to Z bolo","Explain this website A to Z"), t("Dam koto?","How much does it cost?")] };
  }

  /* ---------- chat rendering ---------- */
  function scrollDown(){ msgs.scrollTop = msgs.scrollHeight; }
  function botRow(el){
    var row = document.createElement("div");
    row.className = "ai-msg-row";
    var av = document.createElement("img");
    av.className = "ai-msg-avatar";
    av.src = "assets/botgo-profile.png";
    av.alt = "";
    av.width = 64; av.height = 64;
    row.appendChild(av);
    row.appendChild(el);
    return row;
  }

  function addUser(text){
    var d = document.createElement("div");
    d.className = "ai-msg user";
    d.textContent = text;
    msgs.appendChild(d);
    scrollDown();
  }
  function plainText(html){
    var tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }
  function addBot(ans, lang){
    var d = document.createElement("div");
    d.className = "ai-msg bot";
    var html = "";
    if (ans.h) html += "<h4>" + ans.h + "</h4>";
    if (ans.p) html += "<p>" + ans.p + "</p>";
    if (ans.list && ans.list.length){
      html += "<ul>" + ans.list.map(function(x){ return "<li>" + x + "</li>"; }).join("") + "</ul>";
    }
    /* the words the voice speaks: heading, paragraph and list only */
    var speakText = [plainText(ans.h), plainText(ans.p)]
      .concat((ans.list || []).map(plainText))
      .filter(function(x){ return x; }).join(". ");
    if (ans.actions && ans.actions.length){
      html += "<div class=\"ai-actions\">" + ans.actions.map(function(a){
        var ext = a[1].indexOf("http") === 0;
        return "<a href=\"" + a[1] + "\"" + (a[2] ? " class=\"ghost\"" : "") +
          (ext ? " target=\"_blank\" rel=\"noopener\"" : "") + ">" + a[0] + "</a>";
      }).join("") + "</div>";
    }
    if (ans.follow && ans.follow.length){
      html += "<div class=\"ai-follow\">" + ans.follow.map(function(f){
        return "<button type=\"button\" data-ai-follow=\"" + f.replace(/"/g, "&quot;") + "\">" + f + "</button>";
      }).join("") + "</div>";
    }
    d.innerHTML = html;
    if (synth && speakText){
      var lb = document.createElement("button");
      lb.type = "button";
      lb.className = "ai-listen";
      lb.setAttribute("aria-label", "Listen to this answer in voice");
      lb.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg><span>Listen</span>';
      lb.addEventListener("click", function(){
        if (speaking && currentListenBtn === lb){ stopSpeaking(); afterVoiceTurn(); return; }
        speakAnswer(speakText, lang || lastLang, lb, function(){ afterVoiceTurn(); });
      });
      d.appendChild(lb);
    }
    msgs.appendChild(botRow(d));
    lastAnswerText = plainText(html);
    scrollDown();
    return speakText;
  }
  function welcome(){
    addBot({
      h:"Hello! I am the Botgo AI Guide",
      p:"Ask me about this website, or tell me about your own business — I will explain A to Z what can be built for you: which bot, which website, and which SEO work fits you. Type your question, or tap the mic and ask by voice in Bangla or English. I reply in text and out loud.",
      list:["<b>\"Explain this website A to Z\"</b> — everything Botgo does, in one answer",
            "<b>\"I run a cake shop\"</b> — a full work plan for your business",
            "<b>\"How much does it cost, and how long?\"</b> — price and timeline"],
      actions:[["Bot DNA Lab", "#dna", 1]],
      follow:["Explain this website A to Z", "I have an online shop", "What can a WhatsApp bot do?"]
    }, "en");
  }

  function ask(text, viaVoice){
    text = String(text || "").trim();
    if (!text || busy) return;
    busy = true;
    stopSpeaking();
    lastLang = langMode === "auto" ? detectLang(text) : langMode;
    addUser(text);
    input.value = "";
    if (voiceSession) setVoiceBar("thinking", "Thinking…", "");
    var typing = document.createElement("div");
    typing.className = "ai-msg bot ai-typing";
    typing.setAttribute("aria-label", "Botgo AI is typing");
    typing.innerHTML = "<i></i><i></i><i></i>";
    msgs.appendChild(botRow(typing));
    scrollDown();
    var ans = answer(text, lastLang);
    var lang = lastLang;
    setTimeout(function(){
      if (typing.parentNode && typing.parentNode.parentNode) typing.parentNode.parentNode.removeChild(typing.parentNode);
      var speakText = addBot(ans, lang);
      busy = false;
      if (voiceReply && synth && speakText){
        speakAnswer(speakText, lang, null, function(){ afterVoiceTurn(); });
      } else {
        afterVoiceTurn();
      }
    }, 650 + Math.min(700, text.length * 8));
  }

  form.addEventListener("submit", function(e){
    e.preventDefault();
    ask(input.value);
  });
  shell.addEventListener("click", function(e){
    var p = e.target.closest ? e.target.closest("[data-ai-ask]") : null;
    if (p){ ask(p.getAttribute("data-ai-ask")); return; }
    var f = e.target.closest ? e.target.closest("[data-ai-follow]") : null;
    if (f){ ask(f.getAttribute("data-ai-follow")); return; }
    var l = e.target.closest ? e.target.closest("[data-ai-lang]") : null;
    if (l){
      langMode = l.getAttribute("data-ai-lang");
      shell.querySelectorAll("[data-ai-lang]").forEach(function(b){
        var on = b === l;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
  });
  document.getElementById("aiClear").addEventListener("click", function(){
    endVoiceSession();
    msgs.innerHTML = "";
    welcome();
  });
  var copyBtn = document.getElementById("aiCopy");
  copyBtn.addEventListener("click", function(){
    if (!lastAnswerText) return;
    function done(){
      copyBtn.textContent = lastLang === "bn" ? "Copy hoise" : "Copied";
      setTimeout(function(){ copyBtn.textContent = "Copy"; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(lastAnswerText).then(done, done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = lastAnswerText;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch(e){}
      document.body.removeChild(ta);
      done();
    }
  });

  /* ============================================================
     VOICE CONVERSATION — ask by voice, hear the reply, then the
     AI listens again. Bangla or English. Uses the browser's own
     speech recognition and speech synthesis, so it runs fully
     inside this page.
     ============================================================ */
  function setVoiceBar(state, status, heard){
    if (!voiceBar) return;
    if (!state){ voiceBar.hidden = true; voiceBar.className = "ai-voice-bar"; return; }
    voiceBar.hidden = false;
    voiceBar.className = "ai-voice-bar on " + state;
    if (voiceStatus) voiceStatus.textContent = status;
    if (voiceHeard) voiceHeard.textContent = heard || "";
  }
  function syncVoiceButtons(){
    if (mic){
      mic.classList.toggle("listening", listening);
      mic.classList.toggle("speaking", speaking && !listening);
      mic.setAttribute("aria-pressed", voiceSession ? "true" : "false");
      mic.setAttribute("aria-label", listening ? "Listening. Tap to stop the voice chat"
        : speaking ? "The AI is speaking. Tap to interrupt and speak"
        : "Speak your question by voice");
    }
    if (talkBtn){
      talkBtn.classList.toggle("live", voiceSession);
      talkBtn.setAttribute("aria-pressed", voiceSession ? "true" : "false");
      var title = document.getElementById("aiTalkTitle");
      var sub = document.getElementById("aiTalkSub");
      if (title) title.textContent = voiceSession ? "Voice chat is on — tap to stop" : "Talk to the AI by voice";
      if (sub) sub.textContent = voiceSession
        ? (listening ? "Listening… ask anything, in Bangla or English."
          : speaking ? "The AI is replying in voice. Tap the mic to interrupt."
          : "Thinking… your voice answer is coming.")
        : "Ask anything out loud. The AI listens, replies in voice, then listens again.";
    }
    if (voiceToggle){
      voiceToggle.setAttribute("aria-pressed", voiceReply ? "true" : "false");
      voiceToggle.setAttribute("aria-label", voiceReply
        ? "Voice reply on. Tap to turn the spoken reply off"
        : "Voice reply off. Tap to turn the spoken reply on");
    }
  }

  /* ---------- speaking the reply ---------- */
  function pickVoice(lang, text){
    if (!synth) return null;
    var voices = synth.getVoices() || [];
    if (!voices.length) return null;
    function find(codes){
      for (var i = 0; i < codes.length; i++){
        for (var j = 0; j < voices.length; j++){
          if ((voices[j].lang || "").toLowerCase().indexOf(codes[i]) === 0) return voices[j];
        }
      }
      return null;
    }
    if (/[\u0980-\u09ff]/.test(text)) return find(["bn-bd", "bn-in", "bn"]);
    /* Roman Bangla reads most clearly in an Indian English voice */
    if (lang === "bn") return find(["en-in", "bn-bd", "bn-in", "en-gb", "en-us", "en"]);
    return find(["en-us", "en-gb", "en-in", "en"]);
  }
  function speakable(text){
    return String(text || "")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, " ")
      .replace(/\.([a-zA-Z]+)/g, "$1")
      .replace(/\+/g, " plus ")
      .replace(/&/g, " and ")
      .replace(/\s*\/\s*/g, " or ")
      .replace(/[—–·•|"]/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function chunksOf(text){
    var parts = text.match(/[^.!?।]+[.!?।]?/g) || [text];
    var out = [], cur = "";
    parts.forEach(function(p){
      p = p.trim();
      if (!p) return;
      if ((cur + " " + p).length > 170 && cur){ out.push(cur); cur = p; }
      else cur = cur ? cur + " " + p : p;
    });
    if (cur) out.push(cur);
    return out;
  }
  function stopSpeaking(){
    speakDoneCb = null;
    if (resumeTimer){ clearInterval(resumeTimer); resumeTimer = null; }
    if (synth && (speaking || synth.speaking || synth.pending)) synth.cancel();
    speaking = false;
    if (currentListenBtn){
      currentListenBtn.classList.remove("speaking");
      var s = currentListenBtn.querySelector("span");
      if (s) s.textContent = "Listen";
      currentListenBtn = null;
    }
    if (!voiceSession) setVoiceBar(null);
    syncVoiceButtons();
  }
  function speakAnswer(text, lang, listenBtn, done){
    if (!synth){ if (done) done(); return; }
    stopSpeaking();
    var clean = speakable(text);
    if (!clean){ if (done) done(); return; }
    speaking = true;
    speakDoneCb = done || null;
    currentListenBtn = listenBtn || null;
    if (currentListenBtn){
      currentListenBtn.classList.add("speaking");
      var s = currentListenBtn.querySelector("span");
      if (s) s.textContent = "Stop";
    }
    setVoiceBar("speaking", "Speaking… tap the mic to interrupt", "");
    syncVoiceButtons();
    var voice = pickVoice(lang, clean);
    var chunks = chunksOf(clean);
    chunks.forEach(function(chunk, i){
      var u = new SpeechSynthesisUtterance(chunk);
      if (voice){ u.voice = voice; u.lang = voice.lang; }
      else u.lang = lang === "bn" ? "bn-BD" : "en-US";
      u.rate = lang === "bn" ? 0.98 : 1.0;
      u.pitch = 1.05;
      if (i === chunks.length - 1){
        u.onend = u.onerror = function(){
          if (!speaking) return;
          var cb = speakDoneCb;
          stopSpeaking();
          if (cb) cb();
        };
      }
      synth.speak(u);
    });
    /* Chrome pauses long speech; nudge it awake while speaking */
    resumeTimer = setInterval(function(){
      if (synth && speaking && synth.paused) synth.resume();
      if (!speaking && resumeTimer){ clearInterval(resumeTimer); resumeTimer = null; }
    }, 5000);
  }
  /* after a reply finishes: keep the conversation going */
  function afterVoiceTurn(){
    if (voiceSession && !listening && !busy){
      setTimeout(function(){ if (voiceSession && !listening && !speaking) startListening(); }, 350);
    } else if (!voiceSession && !speaking) {
      setVoiceBar(null);
      syncVoiceButtons();
    }
  }

  /* ---------- listening to the question ---------- */
  function recLang(){
    if (langMode === "bn") return "bn-BD";
    if (langMode === "en") return "en-US";
    return lastLang === "en" ? "en-US" : "bn-BD";
  }
  function voiceProblem(title, body){
    addBot({ h:title, p:body, list:[], actions:[], follow:["Explain this website A to Z", "I have an online shop"] }, "en");
  }
  function startListening(){
    if (listening || busy) return;
    if (!SR){
      endVoiceSession();
      if (!unsupportedShown){
        unsupportedShown = true;
        voiceProblem("Voice questions need Chrome",
          "This browser cannot listen to voice questions. Open this page in Chrome to talk to the AI, or type your question here — the AI still replies out loud, and every answer has a Listen button.");
      }
      return;
    }
    stopSpeaking();
    intentionalStop = false;
    gotFinal = false;
    rec = new SR();
    rec.lang = recLang();
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function(ev){
      var interim = "", finalText = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++){
        var t = ev.results[i][0].transcript;
        if (ev.results[i].isFinal) finalText += t; else interim += t;
      }
      var heard = (finalText || interim).trim();
      if (heard){
        input.value = heard;
        setVoiceBar("listening", "Listening…", "“" + heard + "”");
      }
      if (finalText.trim()){
        gotFinal = true;
        noSpeechCount = 0;
        listening = false;
        syncVoiceButtons();
        ask(finalText.trim(), true);
      }
    };
    rec.onerror = function(ev){
      listening = false;
      if (ev.error === "not-allowed" || ev.error === "service-not-allowed"){
        endVoiceSession();
        voiceProblem("Microphone is blocked",
          "The browser did not allow the microphone, so the AI cannot hear you here. Allow microphone permission for this site and tap the mic again — or type your question, and the AI will still reply in voice.");
        return;
      }
      if (voiceSession && !intentionalStop && ev.error !== "aborted"){
        noSpeechCount++;
        if (noSpeechCount >= 3){
          var silent = ev.error === "no-speech";
          endVoiceSession();
          setVoiceBar(null);
          voiceProblem(silent ? "I did not hear anything" : "Voice listening stopped",
            silent
              ? "Tap the mic and speak your question out loud, in Bangla or English. You can also type it below."
              : "The voice service could not keep listening. Check your connection, tap the mic to try again, or type your question below — the AI still replies in voice.");
          return;
        }
      }
      syncVoiceButtons();
    };
    rec.onend = function(){
      var wasListening = listening;
      listening = false;
      rec = null;
      syncVoiceButtons();
      if (voiceSession && !intentionalStop && !gotFinal && !busy && !speaking){
        setTimeout(function(){ if (voiceSession && !listening && !speaking && !busy) startListening(); }, 300);
      } else if (!voiceSession && wasListening && !speaking) {
        setVoiceBar(null);
      }
    };
    try {
      rec.start();
      listening = true;
      setVoiceBar("listening", "Listening… speak now", rec.lang === "bn-BD" ? "Listening in Bangla — switch the language above for English" : "Listening in English — ask anything");
      syncVoiceButtons();
    } catch(e){
      listening = false;
      rec = null;
      syncVoiceButtons();
    }
  }
  function stopListening(){
    intentionalStop = true;
    if (rec){ try { rec.stop(); } catch(e){} rec = null; }
    listening = false;
  }
  function startVoiceSession(){
    voiceSession = true;
    voiceReply = true;
    noSpeechCount = 0;
    syncVoiceButtons();
    /* bring the chat into view so the status and reply are visible */
    var chat = shell.querySelector(".ai-chat");
    if (chat && chat.scrollIntoView) chat.scrollIntoView({ behavior:"smooth", block:"nearest" });
    startListening();
  }
  function endVoiceSession(){
    voiceSession = false;
    stopListening();
    stopSpeaking();
    setVoiceBar(null);
    syncVoiceButtons();
  }
  function toggleVoice(){
    if (speaking && voiceSession){ stopSpeaking(); startListening(); return; }
    if (voiceSession){ endVoiceSession(); return; }
    if (speaking){ stopSpeaking(); }
    startVoiceSession();
  }
  if (mic) mic.addEventListener("click", toggleVoice);
  if (talkBtn) talkBtn.addEventListener("click", toggleVoice);
  if (voiceStopBtn) voiceStopBtn.addEventListener("click", endVoiceSession);
  if (voiceToggle){
    if (!synth) voiceToggle.style.display = "none";
    voiceToggle.addEventListener("click", function(){
      voiceReply = !voiceReply;
      if (!voiceReply && speaking){ stopSpeaking(); afterVoiceTurn(); }
      syncVoiceButtons();
    });
  }
  if (synth && synth.onvoiceschanged !== undefined){
    synth.onvoiceschanged = function(){ synth.getVoices(); };
    synth.getVoices();
  }
  /* leaving the page stops the conversation */
  window.addEventListener("hashchange", function(){ if (voiceSession || speaking) endVoiceSession(); });
  syncVoiceButtons();

  welcome();
})();

}catch(e){ if(window.console) console.warn("botgo script 10", e); }