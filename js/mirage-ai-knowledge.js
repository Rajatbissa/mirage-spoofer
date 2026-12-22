/**
 * Mirage AI — official setup / usage knowledge (miragespoof.in).
 * Answers are static + intent-matched; no server API key required.
 */
window.MIRAGE_AI_KB = {
  version: "21.38",
  site: "https://www.miragespoof.in/",
  telegramGroup: "https://t.me/miragespoofer_root",
  telegramAdmin: "https://t.me/Miragespoofer",
  quickChips: [
    { label: "Full setup", intent: "setup_full" },
    { label: "Setup (Hindi)", intent: "setup_full", lang: "hi" },
    { label: "LSPosed scope", intent: "lsposed" },
    { label: "Widget use", intent: "widget" },
    { label: "Pricing", intent: "pricing" },
    { label: "License / device", intent: "device_lock" },
    { label: "Download links", intent: "download" }
  ],
  intents: [
    {
      id: "greeting",
      keys: ["hello", "hi", "hey", "start", "namaste", "namaskar", "help", "madad", "shuru"],
      answer: {
        en: "Hi — I’m Mirage AI on the official site. Ask about setup (root, Helper zip, APK, LSPosed), profiles, the floating widget, pricing, or Telegram support. Try “full setup” or “setup kaise kare”.",
        hi: "Namaste — main Mirage AI hoon (official site). Setup, profiles, widget, price, ya Telegram help poochho. “Full setup” ya “setup kaise kare” likh sakte ho."
      }
    },
    {
      id: "setup_full",
      keys: [
        "setup", "install", "configure", "getting started", "kaise kare", "kaise karu", "kaise install",
        "setup kaise", "purā setup", "full setup", "shuru", "begin", "root module", "helper"
      ],
      answer: {
        en: "<strong>Mirage Spoofer — full setup (rooted Android)</strong><ol><li><strong>Root</strong> — Magisk or KernelSU on your phone. Deny nothing Mirage needs when Magisk asks.</li><li><strong>Helper module (mandatory)</strong> — Flash the official <em>Mirage Helper</em> zip in Magisk/KernelSU, then <strong>reboot</strong>. APK alone is only UI; restore/proxy/ADB jobs need Helper. Zip: <a href=\"download.html\">download page</a> · details: <a href=\"root-module.html\">root module</a>.</li><li><strong>LSPosed</strong> — Install Zygisk LSPosed. In LSPosed Manager: enable <strong>Mirage Spoofer</strong>, open <strong>Scope</strong>, tick <strong>each target app</strong> (avoid blind “select all”), reboot.</li><li><strong>APK</strong> — Install official <strong>v21.38</strong> from miragespoof.in only. Allow overlay + root when prompted.</li><li><strong>Login</strong> — Register or log in. One account = one device (see license question).</li><li><strong>Use</strong> — Bulk-create profiles, assign a target app, enable the <strong>floating widget</strong>, switch profile from Home or inside the app.</li></ol>Step-by-step with screenshots: <a href=\"guide.html\">guide</a> · <a href=\"setup.html\">setup</a> · <a href=\"docs/setup.html\">docs</a>. Stuck? Group <a href=\"https://t.me/miragespoofer_root\">@miragespoofer_root</a> (setup), admin <a href=\"https://t.me/Miragespoofer\">@Miragespoofer</a> (license).",
        hi: "<strong>Mirage Spoofer — poora setup (rooted phone)</strong><ol><li><strong>Root</strong> — Magisk ya KernelSU chahiye.</li><li><strong>Helper zip (zaroori)</strong> — Official Mirage Helper Magisk/KernelSU me flash karo, <strong>reboot</strong>. Sirf APK se engine nahi chalega. Link: <a href=\"download.html\">download</a> · <a href=\"root-module.html\">root module</a>.</li><li><strong>LSPosed</strong> — Mirage module ON, <strong>Scope</strong> me har target app tick karo, reboot.</li><li><strong>APK</strong> — Official v21.38 miragespoof.in se install. Root + overlay allow.</li><li><strong>Login</strong> — Account banao. 1 account = 1 phone.</li><li><strong>Use</strong> — Bulk profiles banao, target app choose karo, <strong>floating widget</strong> ON, profile switch karo.</li></ol>Detail: <a href=\"guide.html\">guide</a> · <a href=\"setup.html\">setup</a>. Group: <a href=\"https://t.me/miragespoofer_root\">@miragespoofer_root</a>."
      }
    },
    {
      id: "lsposed",
      keys: ["lsposed", "scope", "module not working", "hooks", "target app", "xposed", "tick app", "enable module"],
      answer: {
        en: "<strong>LSPosed scope</strong><ol><li>Open LSPosed Manager → Mirage Spoofer → enable module.</li><li>Tap <strong>Scope</strong> → tick only apps that must read spoofed IDs/GPS.</li><li>Reboot. Open target app <strong>after</strong> switching profile in Mirage or widget.</li><li>If old ID sticks: force-stop target app once, switch profile again, reopen.</li></ol>Do not rely on “select all”. Read: <a href=\"lsposed.html\">LSPosed page</a> · <a href=\"blog/enable-lsposed-module.html\">blog</a>.",
        hi: "<strong>LSPosed scope</strong><ol><li>LSPosed → Mirage ON karo.</li><li><strong>Scope</strong> me sirf woh apps tick karo jinme spoof chahiye.</li><li>Reboot. Profile switch ke baad target app kholo.</li><li>Purana ID dikhe to app force-stop karke dubara try karo.</li></ol><a href=\"lsposed.html\">LSPosed guide</a>"
      }
    },
    {
      id: "widget",
      keys: ["widget", "floating", "overlay", "switch profile", "target app", "use mirage", "kaise use"],
      answer: {
        en: "<strong>Floating widget</strong><ol><li>In Mirage: turn on floating widget + grant <strong>Display over other apps</strong>.</li><li>Open your target app (must be in LSPosed scope).</li><li>Tap widget → pick profile → IDs/GPS for that profile apply to hooked APIs in that app.</li><li>For location: keep RTC/timezone in sync with map pin (<a href=\"location-timezone.html\">location + timezone</a>).</li></ol>More: <a href=\"features.html#widget\">features</a> · <a href=\"guide.html#use\">guide — use</a>.",
        hi: "<strong>Floating widget</strong><ol><li>Mirage me widget ON + overlay permission.</li><li>Target app kholo (LSPosed scope me honi chahiye).</li><li>Widget se profile switch — bina app band kiye.</li></ol><a href=\"features.html#widget\">widget detail</a>"
      }
    },
    {
      id: "profiles",
      keys: ["profile", "bulk", "creator", "backup", "restore", "imei", "android id", "identity"],
      answer: {
        en: "<strong>Profiles &amp; bulk creator</strong><ul><li>Each profile = saved identity (Android ID, IMEI-style fields, MAC, Ad-ID, model/build, etc.).</li><li><strong>Bulk Creator</strong> makes many profiles in one pass; group them and assign a target app.</li><li><strong>Restore</strong> brings deleted profile data back (needs Helper + root).</li></ul>Docs: <a href=\"docs/profiles.html\">profiles</a> · <a href=\"features.html#bulk\">bulk</a> · <a href=\"identity-spoofer.html\">identity spoofer</a>.",
        hi: "<strong>Profiles</strong> — ek profile = poori identity. Bulk se kai profiles banao, group me rakho, widget se switch. Restore se backup wapas. <a href=\"docs/profiles.html\">profiles doc</a>"
      }
    },
    {
      id: "download",
      keys: ["download", "apk", "zip", "helper zip", "link", "github", "file", "v21"],
      answer: {
        en: "Official files only from <a href=\"download.html\">download.html</a>: <strong>Mirage Spoofer v21.38 APK</strong> + <strong>Mirage Helper</strong> zip for Magisk/KernelSU. Do not install APKs strangers send on Telegram. APK page: <a href=\"apk.html\">apk.html</a>.",
        hi: "Sirf official <a href=\"download.html\">download page</a> se APK v21.38 aur Helper zip lo. Telegram pe random APK mat lagana."
      }
    },
    {
      id: "pricing",
      keys: ["price", "pricing", "cost", "license", "plan", "rupees", "rs", "kitne", "paise", "2000", "1599", "1049", "lifetime", "recharge"],
      answer: {
        en: "<strong>Official license prices</strong> (pay admin <a href=\"https://t.me/Miragespoofer\">@Miragespoofer</a>):<ul><li>15 days — ₹1049</li><li>30 days — <strong>₹2000</strong></li><li>90 days — ₹4599 or $50</li><li>Lifetime — $1050 (limited seats; see pricing page)</li></ul>Promo/Diwali pages may show lower rates; regular 30-day rate is ₹2000 on <a href=\"pricing.html\">pricing.html</a>. Public group <a href=\"https://t.me/miragespoofer_root\">@miragespoofer_root</a> is for setup, not payment.",
        hi: "<strong>License price</strong> (payment sirf admin <a href=\"https://t.me/Miragespoofer\">@Miragespoofer</a>): 15 din ₹1049, <strong>30 din ₹2000</strong>, 90 din ₹4599 / $50, Lifetime $1050 (limited). Poori list: <a href=\"pricing.html\">pricing</a>."
      }
    },
    {
      id: "device_lock",
      keys: ["device limit", "one device", "android id", "login other phone", "kicked", "device limit reached", "second phone", "share account"],
      answer: {
        en: "<strong>1 account = 1 device</strong> — Your license binds to one phone (device check at login and for root/restore operations). Logging in on another device kicks the first session. Do not share accounts. License help: admin <a href=\"https://t.me/Miragespoofer\">@Miragespoofer</a>.",
        hi: "<strong>1 account = 1 phone</strong> — Doosre phone pe login karoge to pehla logout ho sakta hai. Account share mat karo. License: <a href=\"https://t.me/Miragespoofer\">@Miragespoofer</a>."
      }
    },
    {
      id: "telegram",
      keys: ["telegram", "group", "admin", "support", "contact", "t.me"],
      answer: {
        en: "<ul><li><strong>Setup &amp; updates:</strong> <a href=\"https://t.me/miragespoofer_root\">@miragespoofer_root</a> · <a href=\"telegram.html\">telegram page</a></li><li><strong>License / recharge:</strong> <a href=\"https://t.me/Miragespoofer\">@Miragespoofer</a> only — never pay a random group member.</li></ul>",
        hi: "Setup ke liye group <a href=\"https://t.me/miragespoofer_root\">@miragespoofer_root</a>. License/recharge sirf admin <a href=\"https://t.me/Miragespoofer\">@Miragespoofer</a>."
      }
    },
    {
      id: "location_rtc",
      keys: ["gps", "location", "timezone", "rtc", "map", "spoof location", "clock"],
      answer: {
        en: "Pick map location in the profile and keep <strong>RTC/timezone</strong> aligned with that region so clock and GPS look consistent. GPS spoof does <em>not</em> change your public IP — use <a href=\"proxy.html\">proxy connect</a> / <a href=\"vpn.html\">VPN</a> if you need IP change. Read: <a href=\"location-timezone.html\">location + timezone</a> · <a href=\"docs/rtc.html\">RTC doc</a>.",
        hi: "Map pe location set karo aur timezone/clock us region ke saath match rakho. Public IP alag cheez hai — proxy/VPN page dekho. <a href=\"location-timezone.html\">location guide</a>"
      }
    },
    {
      id: "proxy_ip",
      keys: ["proxy", "vpn", "ip", "network", "tunnel"],
      answer: {
        en: "Per-profile proxy host/port and optional VPN tunnel are in Mirage network tools. Identity spoof ≠ IP spoof: <a href=\"proxy.html\">proxy</a> · <a href=\"spoof-ip.html\">spoof IP</a> · <a href=\"vpn.html\">VPN</a>.",
        hi: "Proxy/VPN alag feature hai identity se. <a href=\"proxy.html\">proxy page</a> dekho."
      }
    },
    {
      id: "crash_no_root",
      keys: ["crash", "not working", "error", "helper missing", "no root", "magisk deny"],
      answer: {
        en: "Common fixes:<ul><li>Install <strong>Helper zip</strong> and reboot before using restore/heavy features.</li><li>Grant root to Mirage + LSPosed in Magisk/KernelSU.</li><li>Confirm LSPosed scope includes your target app.</li><li>Use official APK from download page only.</li></ul>Still stuck? Ask in <a href=\"https://t.me/miragespoofer_root\">the official group</a> with your Android version + Magisk/KernelSU version.",
        hi: "Helper zip lagaya? Reboot? Root allow? LSPosed scope me app tick? Official APK? Phir bhi issue ho to group me version bata ke poochho: <a href=\"https://t.me/miragespoofer_root\">@miragespoofer_root</a>"
      }
    }
  ],
  fallback: {
    en: "I’m not sure on that — try asking about <em>full setup</em>, <em>LSPosed scope</em>, <em>widget</em>, or <em>pricing</em>. You can also search the site or join <a href=\"https://t.me/miragespoofer_root\">Telegram</a>.",
    hi: "Samajh nahi aaya — “full setup”, “LSPosed”, “widget”, ya “price” poochho. Ya <a href=\"https://t.me/miragespoofer_root\">Telegram group</a> me poochho."
  }
};