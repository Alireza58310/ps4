/* AFTERGLOW Unified Command Center Controller */
var BASE_TARGET = {
  hen: "afterglow=run&payload=hen.bin",
  goldhen: "afterglow=run&mode=goldhen"
};

var STORE_KEY = "afterglow.unified.v3";
var SWAP_KEY = "afterglow.swapped";
var CACHE_WAIT_MS = 4000;
var AUTO_SECONDS = 5;

var form = document.getElementById("pick");
var startBtn = document.getElementById("startBtn");
var countEl = document.getElementById("count");
var cacheEl = document.getElementById("cache");
var cacheTopStateEl = document.getElementById("cacheTopState");
var showLogEl = document.getElementById("showLog");
var autoStartEl = document.getElementById("autoStart");
var fwBadgeEl = document.getElementById("fwBadge");
var deviceTypeEl = document.getElementById("deviceType");
var ps4IpInput = document.getElementById("ps4IpInput");
var scanBtn = document.getElementById("scanBtn");
var loaderStatusText = document.getElementById("loaderStatusText");
var portDot = document.getElementById("portDot");
var payloadSendLog = document.getElementById("payloadSendLog");
var payloadItemsGrid = document.getElementById("payloadItemsGrid");
var payloadSearch = document.getElementById("payloadSearch");
var payloadTotalBadge = document.getElementById("payloadTotalBadge");

var waitingForCache = false;
var cacheTimer = null;
var autoInterval = null;
var remainingSec = AUTO_SECONDS;
var gone = false;
var activeCategory = "all";

var appCache = (function () {
  try { return window.applicationCache || null; } catch (e) { return null; }
})();

/* --- 1. Device & Firmware Detection --- */
function isPS4() {
  return /PlayStation 4/i.test(navigator.userAgent || "");
}

function initDeviceInfo() {
  var ua = navigator.userAgent || "";
  var m = ua.match(/PlayStation 4\/([0-9]+\.[0-9]+)/i) || ua.match(/PLAYSTATION 4 ([0-9]+\.[0-9]+)/i);
  if (m && m[1]) {
    var fw = m[1];
    var num = parseFloat(fw);
    if (fwBadgeEl) fwBadgeEl.textContent = "PS4 FW " + fw;
    if (deviceTypeEl) {
      deviceTypeEl.textContent = (num >= 12.0 && num <= 14.02)
        ? "PS4 (" + fw + ") • سازگار با Afterglow"
        : "PS4 (" + fw + ") • استفاده از تب 03";
    }
    if (ps4IpInput) ps4IpInput.value = "127.0.0.1";
  } else {
    if (fwBadgeEl) fwBadgeEl.textContent = "حالت کنترل از راه دور (PC/Mobile)";
    if (deviceTypeEl) deviceTypeEl.textContent = "مرورگر استاندارد (Remote Sender)";
    var h = window.location.hostname;
    if (ps4IpInput && /^(192\.168\.|10\.|172\.)/.test(h)) {
      ps4IpInput.value = h;
    }
  }
}

/* --- 2. Theme Switcher --- */
function applyTheme(themeName) {
  document.documentElement.setAttribute("data-theme", themeName);
  var btns = document.querySelectorAll(".theme-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.toggle("active", btns[i].getAttribute("data-set-theme") === themeName);
  }
  try { localStorage.setItem("afterglow.theme", themeName); } catch (e) {}
}

(function initThemes() {
  var savedTheme = "afterglow";
  try { savedTheme = localStorage.getItem("afterglow.theme") || "afterglow"; } catch (e) {}
  applyTheme(savedTheme);
  var btns = document.querySelectorAll(".theme-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      applyTheme(this.getAttribute("data-set-theme"));
    });
  }
})();

/* --- 3. Tab Navigation --- */
(function initTabs() {
  var tabBtns = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".tab-panel");
  for (var i = 0; i < tabBtns.length; i++) {
    tabBtns[i].addEventListener("click", function () {
      var targetId = this.getAttribute("data-tab");
      for (var j = 0; j < tabBtns.length; j++) {
        var active = tabBtns[j] === this;
        tabBtns[j].classList.toggle("active", active);
        tabBtns[j].setAttribute("aria-selected", active ? "true" : "false");
      }
      for (var k = 0; k < panels.length; k++) {
        panels[k].classList.toggle("active", panels[k].id === targetId);
      }
    });
  }
})();

/* --- 4. Jailbreak Selection & Countdown --- */
function offline() {
  try { return navigator.onLine === false; } catch (e) { return false; }
}

function cacheBusy() {
  if (!appCache) return false;
  try {
    return appCache.status === appCache.CHECKING ||
           appCache.status === appCache.DOWNLOADING;
  } catch (e) { return false; }
}

function picked() {
  var r = form.querySelector('input[name="payload"]:checked');
  return r && BASE_TARGET[r.value] ? r.value : "goldhen";
}

function buildTargetUrl() {
  var choice = picked();
  var qs = BASE_TARGET[choice];
  if (!showLogEl || showLogEl.checked) qs = "log=1&" + qs;
  return "jb.html?" + qs;
}

function syncCards() {
  var cards = form.querySelectorAll(".payload-card");
  for (var i = 0; i < cards.length; i++) {
    var input = cards[i].querySelector('input[name="payload"]');
    cards[i].classList.toggle("selected", !!input && input.checked);
  }
}

function remember() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      payload: picked(),
      log: !showLogEl || !!showLogEl.checked,
      auto: !!(autoStartEl && autoStartEl.checked),
      ip: ps4IpInput ? ps4IpInput.value : "127.0.0.1"
    }));
  } catch (e) {}
}

function stopAutoCountdown() {
  if (autoInterval !== null) {
    clearInterval(autoInterval);
    autoInterval = null;
  }
  remainingSec = AUTO_SECONDS;
}

function updateStatusText() {
  if (gone || !countEl) return;
  var label = picked().toUpperCase();
  if (autoStartEl && autoStartEl.checked && autoInterval !== null) {
    countEl.textContent = "شروع خودکار " + label + " در " + remainingSec + " ثانیه…";
  } else {
    countEl.textContent = "انتخاب فعلی: " + label + " — آماده شروع";
  }
}

function startAutoCountdown() {
  stopAutoCountdown();
  if (!autoStartEl || !autoStartEl.checked || gone) {
    updateStatusText();
    return;
  }
  remainingSec = AUTO_SECONDS;
  updateStatusText();
  autoInterval = setInterval(function () {
    if (gone || !autoStartEl.checked) { stopAutoCountdown(); return; }
    remainingSec -= 1;
    if (remainingSec <= 0) {
      stopAutoCountdown();
      start();
    } else {
      updateStatusText();
    }
  }, 1000);
}

function restore() {
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) {}
  if (saved) {
    if (saved.payload && BASE_TARGET[saved.payload]) {
      var radio = form.querySelector('input[name="payload"][value="' + saved.payload + '"]');
      if (radio) radio.checked = true;
    }
    if (showLogEl && typeof saved.log === "boolean") showLogEl.checked = saved.log;
    if (autoStartEl && typeof saved.auto === "boolean") autoStartEl.checked = saved.auto;
    if (ps4IpInput && saved.ip && !isPS4()) ps4IpInput.value = saved.ip;
  }
  syncCards();
  if (autoStartEl && autoStartEl.checked) startAutoCountdown();
  else updateStatusText();
}

function swapAndReload() {
  var last = 0;
  try { last = parseInt(sessionStorage.getItem(SWAP_KEY) || "0", 10) || 0; } catch (e) {}
  if (Date.now() - last < 10000) return false;
  try { sessionStorage.setItem(SWAP_KEY, String(Date.now())); } catch (e) {}
  try { appCache.swapCache(); } catch (e) {}
  location.reload();
  return true;
}

function cacheNote() {
  var t = "فعال";
  if (appCache) {
    try {
      if (appCache.status === appCache.CHECKING) t = "در حال بررسی آپدیت کش…";
      else if (appCache.status === appCache.DOWNLOADING) t = "در حال دریافت فایل‌های آفلاین…";
      else if (appCache.status === appCache.UPDATEREADY) t = "نسخه جدید آماده است — بروزرسانی…";
      else if (appCache.status === appCache.IDLE) t = "کش آفلاین آماده است ✓";
      else if (appCache.status === appCache.UNCACHED) t = "کش هنوز ذخیره نشده";
    } catch (e) {}
  }
  if (cacheEl) cacheEl.textContent = t;
  if (cacheTopStateEl) cacheTopStateEl.textContent = t;
}

function go() {
  if (gone) return;
  gone = true;
  stopAutoCountdown();
  if (cacheTimer !== null) { clearTimeout(cacheTimer); cacheTimer = null; }
  var choice = picked();
  if (countEl) countEl.textContent = "در حال انتقال و شروع " + choice.toUpperCase() + "…";
  location.href = buildTargetUrl();
}

function start() {
  if (gone) return;
  stopAutoCountdown();
  if (startBtn) startBtn.disabled = true;
  try {
    if (appCache && appCache.status === appCache.UPDATEREADY) {
      if (swapAndReload()) return;
    }
  } catch (e) {}

  if (!offline() && cacheBusy()) {
    waitingForCache = true;
    if (countEl) countEl.textContent = "در انتظار آماده‌شدن کش آفلاین…";
    cacheNote();
    if (cacheTimer === null) {
      cacheTimer = setTimeout(function () {
        cacheTimer = null;
        if (!gone) go();
      }, CACHE_WAIT_MS);
    }
    return;
  }
  go();
}

if (appCache) {
  ["checking", "downloading", "progress", "cached", "noupdate", "updateready", "error", "obsolete"].forEach(function (ev) {
    try {
      appCache.addEventListener(ev, function () {
        cacheNote();
        try {
          if (appCache.status === appCache.UPDATEREADY && swapAndReload()) return;
        } catch (e) {}
        if (waitingForCache && !cacheBusy()) {
          waitingForCache = false;
          go();
        }
      }, false);
    } catch (e) {}
  });
}

var forceCacheBtn = document.getElementById("forceCacheCheckBtn");
if (forceCacheBtn) {
  forceCacheBtn.addEventListener("click", function () {
    if (!appCache) { alert("مرورگر شما از ApplicationCache پشتیبانی نمی‌کند."); return; }
    try { appCache.update(); cacheNote(); } catch (e) { alert("خطا در بروزرسانی کش: " + e.message); }
  });
}

form.addEventListener("submit", function (ev) {
  ev.preventDefault();
  start();
});

form.addEventListener("change", function (ev) {
  syncCards();
  remember();
  if (ev && ev.target === autoStartEl) {
    if (autoStartEl.checked) startAutoCountdown();
    else stopAutoCountdown();
  }
  updateStatusText();
});

document.addEventListener("keydown", function (ev) {
  if (!ev || ev.target.tagName === "INPUT") return;
  if (ev.key === "1") {
    var r1 = form.querySelector('input[name="payload"][value="hen"]');
    if (r1) { r1.checked = true; r1.dispatchEvent(new Event("change", { bubbles: true })); }
  } else if (ev.key === "2") {
    var r2 = form.querySelector('input[name="payload"][value="goldhen"]');
    if (r2) { r2.checked = true; r2.dispatchEvent(new Event("change", { bubbles: true })); }
  }
});

/* --- 5. Direct Payload Sender (BinLoader 9090/9020 & ElfLoader 9021) + Network Scanner --- */
function setSendLog(msg, tone) {
  if (!payloadSendLog) return;
  payloadSendLog.textContent = msg;
  payloadSendLog.className = "send-console" + (tone ? " " + tone : "");
}

function getTargetIp() {
  var val = ps4IpInput ? ps4IpInput.value.trim() : "";
  return val || "127.0.0.1";
}

function checkLoaderOnIp(ip, cb) {
  var xhr = new XMLHttpRequest();
  xhr.open("POST", "http://" + ip + ":9090/status", true);
  xhr.timeout = 1200;
  xhr.onload = function () {
    if (xhr.status === 200) cb(true, 9090);
    else cb(false, 0);
  };
  xhr.onerror = xhr.ontimeout = function () {
    cb(false, 0);
  };
  try { xhr.send(); } catch (e) { cb(false, 0); }
}

function updateLoaderBadge(online, ip, port) {
  if (!loaderStatusText || !portDot) return;
  if (online) {
    portDot.classList.add("online");
    loaderStatusText.textContent = "متصل: " + ip + ":" + port;
  } else {
    portDot.classList.remove("online");
    loaderStatusText.textContent = "BinLoader آفلاین (" + ip + ")";
  }
}

if (scanBtn) {
  scanBtn.addEventListener("click", function () {
    remember();
    var ip = getTargetIp();
    if (loaderStatusText) loaderStatusText.textContent = "در حال تست اتصال...";
    checkLoaderOnIp(ip, function (ok, port) {
      if (ok) {
        updateLoaderBadge(true, ip, port);
        setSendLog("اتصال به GoldHEN BinLoader روی " + ip + ":" + port + " برقرار است ✓", "ok");
        return;
      }
      // If not PS4 and IP looks like a subnet, scan 1..254
      var parts = ip.split(".");
      if (!isPS4() && parts.length === 4 && ip !== "127.0.0.1") {
        var base = parts[0] + "." + parts[1] + "." + parts[2];
        setSendLog("در حال اسکن شبکه " + base + ".1 تا 254 برای یافتن PS4...", "warn");
        var found = false;
        var done = 0;
        for (var i = 1; i <= 254; i++) {
          (function (hostIp) {
            checkLoaderOnIp(hostIp, function (isOk, p) {
              done++;
              if (isOk && !found) {
                found = true;
                if (ps4IpInput) ps4IpInput.value = hostIp;
                remember();
                updateLoaderBadge(true, hostIp, p);
                setSendLog("کنسول PS4 پیدا شد: " + hostIp + ":" + p + " ✓", "ok");
              } else if (done === 254 && !found) {
                updateLoaderBadge(false, ip, 9090);
                setSendLog("هیچ کنسول فعالی روی پورت 9090 پیدا نشد. مطمئن شوید GoldHEN و BinLoader فعال است.", "bad");
              }
            });
          })(base + "." + i);
        }
      } else {
        updateLoaderBadge(false, ip, 9090);
        setSendLog("پاسخی از " + ip + ":9090 دریافت نشد. ابتدا جیلبریک GoldHEN را اجرا و BinLoader Server را روشن کنید.", "bad");
      }
    });
  });
}

function postRawPayload(ip, fileName, arrayBuffer) {
  var isElf = /\.elf$/i.test(fileName);
  var url = isElf
    ? "http://" + ip + ":9021/" + encodeURIComponent(fileName) + "?pipe=0"
    : "http://" + ip + ":9090";

  setSendLog("در حال ارسال " + fileName + " به " + url + " ...", "warn");

  var xhr = new XMLHttpRequest();
  xhr.open("POST", url, true);
  if (isElf) xhr.setRequestHeader("Content-Type", "text/plain");
  xhr.timeout = 10000;

  xhr.onload = function () {
    if (xhr.status === 200 || xhr.status === 202 || xhr.status === 0) {
      updateLoaderBadge(true, ip, isElf ? 9021 : 9090);
      setSendLog("پیلود " + fileName + " با موفقیت به کنسول ارسال شد ✓", "ok");
    } else {
      setSendLog("خطا در ارسال (" + xhr.status + "): " + (xhr.responseText || "پاسخ نامعتبر"), "bad");
    }
  };
  xhr.onerror = xhr.ontimeout = function () {
    // Fallback to raw port 9020 if 9090 failed for .bin
    if (!isElf) {
      var xhr2 = new XMLHttpRequest();
      xhr2.open("POST", "http://" + ip + ":9020", true);
      xhr2.timeout = 8000;
      xhr2.onload = function () {
        setSendLog("پیلود " + fileName + " از طریق پورت 9020 ارسال شد ✓", "ok");
      };
      xhr2.onerror = xhr2.ontimeout = function () {
        setSendLog("ارسال ناموفق بود. مطمئن شوید BinLoader (پورت 9090/9020) یا ElfLoader (9021) در PS4 روشن است.", "bad");
      };
      xhr2.send(new Uint8Array(arrayBuffer));
    } else {
      setSendLog("ارسال ELF ناموفق بود. ابتدا Elf Loader (پورت 9021) را روی کنسول اجرا کنید.", "bad");
    }
  };
  xhr.send(new Uint8Array(arrayBuffer));
}

function sendCatalogPayload(item) {
  var ip = getTargetIp();
  setSendLog("در حال بارگذاری فایل " + item.name + " از هاست...", "warn");
  var req = new XMLHttpRequest();
  req.open("GET", item.file, true);
  req.responseType = "arraybuffer";
  req.onload = function () {
    if (req.status === 200 || req.status === 304) {
      var fname = item.file.split("/").pop();
      postRawPayload(ip, fname, req.response);
    } else {
      setSendLog("خطا در دریافت فایل از هاست (" + req.status + "): " + item.file, "bad");
    }
  };
  req.onerror = function () {
    setSendLog("خطای شبکه هنگام دریافت فایل: " + item.file, "bad");
  };
  req.send();
}

function renderPayloads() {
  if (!payloadItemsGrid || typeof PAYLOADS_CATALOG === "undefined") return;
  if (payloadTotalBadge) payloadTotalBadge.textContent = String(PAYLOADS_CATALOG.length);

  var q = payloadSearch ? payloadSearch.value.trim().toLowerCase() : "";
  payloadItemsGrid.innerHTML = "";

  var filtered = PAYLOADS_CATALOG.filter(function (item) {
    var catMatch = (activeCategory === "all") || (item.category === activeCategory);
    var textMatch = !q ||
      item.name.toLowerCase().indexOf(q) !== -1 ||
      item.desc.toLowerCase().indexOf(q) !== -1 ||
      item.file.toLowerCase().indexOf(q) !== -1;
    return catMatch && textMatch;
  });

  if (filtered.length === 0) {
    payloadItemsGrid.innerHTML = '<div class="empty-state">موردی مطابق جستجوی شما پیدا نشد.</div>';
    return;
  }

  filtered.forEach(function (item) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "item-card";
    var isElf = /\.elf$/i.test(item.file);
    card.innerHTML =
      '<div class="item-top">' +
        '<span class="item-cat">' + item.category.toUpperCase() + (isElf ? ' • ELF' : ' • BIN') + '</span>' +
        '<span class="item-fw">' + item.fw + '</span>' +
      '</div>' +
      '<b class="item-title">' + item.name + '</b>' +
      '<span class="item-desc">' + item.desc + '</span>' +
      '<span class="item-send">ارسال به کنسول ←</span>';
    card.addEventListener("click", function () {
      sendCatalogPayload(item);
    });
    payloadItemsGrid.appendChild(card);
  });
}

(function initPayloadControls() {
  var filterBtns = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
      activeCategory = this.getAttribute("data-cat");
      for (var j = 0; j < filterBtns.length; j++) {
        filterBtns[j].classList.toggle("active", filterBtns[j] === this);
      }
      renderPayloads();
    });
  }
  if (payloadSearch) {
    payloadSearch.addEventListener("input", renderPayloads);
  }
  var sendCustomBtn = document.getElementById("sendCustomBtn");
  var customFileEl = document.getElementById("customPayloadFile");
  if (sendCustomBtn && customFileEl) {
    sendCustomBtn.addEventListener("click", function () {
      if (!customFileEl.files || !customFileEl.files[0]) {
        setSendLog("ابتدا یک فایل .bin یا .elf از دستگاه خود انتخاب کنید.", "warn");
        return;
      }
      var f = customFileEl.files[0];
      var reader = new FileReader();
      reader.onload = function (e) {
        postRawPayload(getTargetIp(), f.name, e.target.result);
      };
      reader.readAsArrayBuffer(f);
    });
  }
  renderPayloads();
})();

initDeviceInfo();
restore();
cacheNote();
if (isPS4()) {
  checkLoaderOnIp("127.0.0.1", function (ok, port) {
    updateLoaderBadge(ok, "127.0.0.1", port || 9090);
  });
}
