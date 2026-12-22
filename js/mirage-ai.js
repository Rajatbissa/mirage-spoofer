(function () {
  var KB = window.MIRAGE_AI_KB;
  if (!KB) return;

  function asset(name) {
    var path = (location.pathname || "").replace(/\\/g, "/");
    return /\/(legal|admin|docs|blog)(\/|$)/.test(path) ? "../" + name : name;
  }

  function prefersHi(text) {
    if (/[\u0900-\u097F]/.test(text)) return true;
    var t = (text || "").toLowerCase();
    var hints = ["kaise", "kya", "hai", "hain", "mat", "nahi", "setup", "price", "kitne", "karo", "karna", "madad", "samjha", "batao", "bata", "mujhe", "phone", "app"];
    for (var i = 0; i < hints.length; i++) {
      if (t.indexOf(hints[i]) !== -1) return true;
    }
    return false;
  }

  function norm(s) {
    return (s || "").toLowerCase().replace(/[^\w\s\u0900-\u097F]/g, " ").replace(/\s+/g, " ").trim();
  }

  function scoreIntent(intent, query) {
    var q = norm(query);
    if (!q) return 0;
    var score = 0;
    (intent.keys || []).forEach(function (key) {
      var k = norm(key);
      if (!k) return;
      if (q.indexOf(k) !== -1) score += k.length > 6 ? 12 : 8;
      k.split(" ").forEach(function (w) {
        if (w.length > 2 && q.indexOf(w) !== -1) score += 2;
      });
    });
    if (intent.id === q || q.indexOf(intent.id.replace(/_/g, " ")) !== -1) score += 15;
    return score;
  }

  function resolveIntent(query, forcedId) {
    if (forcedId) {
      for (var i = 0; i < KB.intents.length; i++) {
        if (KB.intents[i].id === forcedId) return KB.intents[i];
      }
    }
    var best = null;
    var bestScore = 0;
    KB.intents.forEach(function (intent) {
      var s = scoreIntent(intent, query);
      if (s > bestScore) {
        bestScore = s;
        best = intent;
      }
    });
    return bestScore >= 4 ? best : null;
  }

  function answerFor(intent, query, langHint) {
    var hi = langHint === "hi" || (langHint !== "en" && prefersHi(query));
    if (!intent) {
      return hi ? KB.fallback.hi : KB.fallback.en;
    }
    return hi ? intent.answer.hi : intent.answer.en;
  }

  function fixLinks(html) {
    return html.replace(/href="(?!https?:|#|mailto:)([^"]+)"/g, function (_, rel) {
      if (rel.indexOf("/") === 0 || rel.indexOf("http") === 0) return 'href="' + rel + '"';
      return 'href="' + asset(rel) + '"';
    });
  }

  var fab = document.createElement("button");
  fab.type = "button";
  fab.className = "mirage-ai-fab";
  fab.setAttribute("aria-label", "Open Mirage AI assistant");
  fab.setAttribute("aria-expanded", "false");
  fab.textContent = "AI";

  var panel = document.createElement("section");
  panel.className = "mirage-ai-panel";
  panel.setAttribute("aria-label", "Mirage AI chat");
  panel.hidden = true;
  panel.innerHTML =
    '<header class="mirage-ai-head">' +
    '<img src="' + asset("logo-mark.png") + '" width="32" height="32" alt="">' +
    "<div><strong>Mirage AI</strong><small>Setup &amp; usage help · official site</small></div>" +
    '<button type="button" class="mirage-ai-close" aria-label="Close chat">×</button>' +
    "</header>" +
    '<div class="mirage-ai-msgs" role="log" aria-live="polite"></div>' +
    '<div class="mirage-ai-chips"></div>' +
    '<form class="mirage-ai-form">' +
    '<input type="text" name="q" placeholder="Ask: setup kaise kare…" autocomplete="off" maxlength="500" aria-label="Message Mirage AI">' +
    '<button type="submit">Send</button>' +
    "</form>";

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var msgs = panel.querySelector(".mirage-ai-msgs");
  var chipsEl = panel.querySelector(".mirage-ai-chips");
  var form = panel.querySelector(".mirage-ai-form");
  var input = form.querySelector("input");
  var closeBtn = panel.querySelector(".mirage-ai-close");

  function appendMsg(role, html) {
    var div = document.createElement("div");
    div.className = "mirage-ai-msg " + role;
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function openPanel() {
    panel.hidden = false;
    panel.classList.add("is-open");
    fab.setAttribute("aria-expanded", "true");
    input.focus();
  }

  function closePanel() {
    panel.classList.remove("is-open");
    fab.setAttribute("aria-expanded", "false");
    setTimeout(function () {
      if (!panel.classList.contains("is-open")) panel.hidden = true;
    }, 200);
  }

  function reply(query, opts) {
    opts = opts || {};
    var intent = resolveIntent(query, opts.intentId);
    var text = answerFor(intent, query, opts.lang);
    appendMsg("bot", fixLinks(text));
  }

  function handleUserSubmit(raw, opts) {
    var q = (raw || "").trim();
    if (!q) return;
    appendMsg("user", q.replace(/</g, "&lt;"));
    reply(q, opts || {});
  }

  KB.quickChips.forEach(function (chip) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = chip.label;
    btn.addEventListener("click", function () {
      handleUserSubmit(chip.label, { intentId: chip.intent, lang: chip.lang });
    });
    chipsEl.appendChild(btn);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    input.value = "";
    handleUserSubmit(q, {});
  });

  fab.addEventListener("click", function () {
    if (panel.classList.contains("is-open")) closePanel();
    else {
      openPanel();
      if (!msgs.dataset.welcomed) {
        msgs.dataset.welcomed = "1";
        appendMsg(
          "bot",
          fixLinks(
            "Namaste / Hi — I can walk you through <strong>Helper zip → LSPosed → APK → profiles → widget</strong>, plus pricing and Telegram. Tap a chip or type your question."
          )
        );
      }
    }
  });
  closeBtn.addEventListener("click", closePanel);
})();