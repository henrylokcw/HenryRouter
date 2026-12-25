/* HenryRouter v2.0 — Material Design 3 SPA with Unified Material Symbols SVGs */
const API = "/cgi-bin/api";
const UPLOAD_API = "/cgi-bin/upload";
const GH_REPO = "henrylokcw/HenryRouter";

/* Crisp 24x24 Material Symbols SVG paths (zero OS emojis!) */
const ICONS = {
  dashboard: '<svg viewBox="0 0 24 24"><path d="M4 13h6c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1zm0 8h6c.55 0 1-.45 1-1v-4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1zm10 0h6c.55 0 1-.45 1-1v-8c0-.55-.45-1-1-1h-6c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1zM13 4v4c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1h-6c-.55 0-1 .45-1 1z"/></svg>',
  origin: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>',
  wifi: '<svg viewBox="0 0 24 24"><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>',
  vpn: '<svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>',
  blocker: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM4 12c0-4.42 3.58-8 8-8 1.85 0 3.55.63 4.9 1.69L5.69 16.9C4.63 15.55 4 13.85 4 12zm8 8c-1.85 0-3.55-.63-4.9-1.69L18.31 7.1C19.37 8.45 20 10.15 20 12c0 4.42-3.58 8-8 8z"/></svg>',
  nas: '<svg viewBox="0 0 24 24"><path d="M2 20h20v-4H2v4zm2-3h2v2H4v-2zM2 4v4h20V4H2zm4 3H4V5h2v2zm-4 7h20v-4H2v4zm2-3h2v2H4v-2z"/></svg>',
  devices: '<svg viewBox="0 0 24 24"><path d="M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z"/></svg>',
  parental: '<svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>',
  system: '<svg viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91l1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z"/></svg>',
  logout: '<svg viewBox="0 0 24 24"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>',
};

const PAGES = [
  { id: "dashboard", label: "Dashboard", sub: "System overview & live status" },
  { id: "origin",    label: "Internet Origin", sub: "Router (WAN), Wireless Extender, Enterprise & Saved WiFi" },
  { id: "wifi",      label: "WiFi", sub: "Broadcast SSIDs, security & hidden networks" },
  { id: "vpn",       label: "VPN", sub: "Saved WireGuard / OpenVPN profiles & per-device routing" },
  { id: "blocker",   label: "Content Blocker", sub: "AdBlock, custom blocklists, domains & IPs" },
  { id: "nas",       label: "Mini NAS", sub: "USB storage & Samba (SMB) file sharing" },
  { id: "devices",   label: "Devices", sub: "Connected clients, internet pause & per-device VPN" },
  { id: "parental",  label: "Parental Controls", sub: "Bedtime schedules & per-device access windows" },
  { id: "system",    label: "System", sub: "Firmware updates, hardware switch, LEDs & auto-restart" },
];

let state = {
  token: localStorage.getItem("hr_token") || "",
  page: "dashboard",
  data: null,
  wizStep: 1,
  wiz: { password: "", mode: "wisp", ssid: "", security: "psk2", identity: "", key: "", captive: true, ssid24: "HenryRouter", key24: "", hidden24: false, ssid5: "HenryRouter-5G", key5: "", hidden5: false, vpnName: "", vpnProto: "wireguard", vpnConfig: "" },
};

const $ = (s, r = document) => r.querySelector(s);

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function toast(msg, ms = 3000) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, ms);
}

async function api(action, body = null, method = body ? "POST" : "GET") {
  const headers = { "Content-Type": "application/json" };
  if (state.token) headers["Authorization"] = `Bearer ${state.token}`;
  const res = await fetch(`${API}?action=${encodeURIComponent(action)}`, {
    method, headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401 && action !== "login") {
    logout();
    throw new Error("Session expired");
  }
  const data = await res.json().catch(() => ({ ok: false, error: "Invalid server response" }));
  if (!res.ok || data.ok === false) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

/* Init static icons */
$("#logout-icon").innerHTML = ICONS.logout;
$("#refresh-btn").innerHTML = ICONS.refresh;
$("#menu-btn").innerHTML = ICONS.menu;

/* Theme */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("hr_theme", theme);
  $("#theme-icon").innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
  $("#theme-label").textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
applyTheme(localStorage.getItem("hr_theme") || "dark");

/* Mobile menu */
function toggleMenu(open) {
  $(".nav-rail").classList.toggle("open", open);
  $("#scrim").hidden = !open;
}
$("#menu-btn").onclick = () => toggleMenu(!$(".nav-rail").classList.contains("open"));
$("#scrim").onclick = () => toggleMenu(false);

/* Auth */
function showLogin() {
  $("#login-view").hidden = false;
  $("#wizard-view").hidden = true;
  $("#app-shell").hidden = true;
}
function logout() {
  state.token = "";
  localStorage.removeItem("hr_token");
  showLogin();
}

async function enterApp() {
  try {
    const s = await api("status");
    state.data = s;
    $("#rail-ver").textContent = s.version || "v2.0.0";
    if (!s.setup_done) {
      $("#login-view").hidden = true;
      $("#app-shell").hidden = true;
      $("#wizard-view").hidden = false;
      state.wizStep = 1;
      renderWizard();
      return;
    }
    $("#login-view").hidden = true;
    $("#wizard-view").hidden = true;
    $("#app-shell").hidden = false;
    renderNav();
    loadPage(state.page);
  } catch (ex) {
    showLogin();
  }
}

$("#login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $("#login-error");
  err.hidden = true;
  try {
    const r = await api("login", {
      username: $("#login-user").value.trim(),
      password: $("#login-pass").value,
    });
    state.token = r.token;
    localStorage.setItem("hr_token", r.token);
    await enterApp();
  } catch (ex) {
    err.textContent = ex.message || "Invalid credentials";
    err.hidden = false;
  }
});

$("#logout-btn").onclick = logout;
$("#theme-toggle").onclick = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
$("#refresh-btn").onclick = () => loadPage(state.page);

/* ==================== FIRST-TIME SETUP WIZARD ==================== */
function renderWizard() {
  const step = state.wizStep;
  $("#wiz-step-badge").textContent = `Step ${step} of 4`;
  $("#wiz-bar").style.width = `${step * 25}%`;
  $("#wiz-back").hidden = step === 1;
  $("#wiz-next").textContent = step === 4 ? "Finish & Apply" : "Continue";
  const body = $("#wiz-body");

  if (step === 1) {
    $("#wiz-title").textContent = "Welcome to HenryRouter";
    $("#wiz-sub").textContent = "Set a new admin password (optional — leave blank to keep current)";
    body.innerHTML = `
      <label class="m3-field">
        <span>New Admin Password</span>
        <input id="w-pass" type="password" placeholder="Leave blank to keep 'admin'" value="${esc(state.wiz.password)}" />
      </label>
      <p class="card-sub">You can change your password, LED behavior, and hardware toggle switch anytime in <strong>System</strong>.</p>
    `;
  } else if (step === 2) {
    $("#wiz-title").textContent = "Internet Origin";
    $("#wiz-sub").textContent = "How should HenryRouter connect to the internet?";
    const w = state.wiz;
    body.innerHTML = `
      <div class="grid grid-2" style="margin-bottom:14px">
        <div class="mode-card ${w.mode === "router" ? "active" : ""}" id="wm-router">
          <strong>Router Mode (WAN)</strong>
          <div class="card-sub">Ethernet cable plugged into WAN port</div>
        </div>
        <div class="mode-card ${w.mode === "wisp" ? "active" : ""}" id="wm-wisp">
          <strong>Wireless Extender (WISP)</strong>
          <div class="card-sub">Connect to Home, School, or Hotel WiFi</div>
        </div>
      </div>
      <div id="wiz-wisp-box" ${w.mode === "wisp" ? "" : "hidden"}>
        <div style="display:flex;justify-content:flex-end;margin-bottom:8px">
          <button type="button" class="btn btn-tonal btn-sm" id="wiz-scan">Scan WiFi</button>
        </div>
        <div id="wiz-scan-out" style="margin-bottom:10px"></div>
        <div class="form-row">
          <label class="m3-field"><span>Upstream SSID (supports hidden)</span><input id="w-ssid" value="${esc(w.ssid)}" placeholder="WiFi name" /></label>
          <label class="m3-field"><span>Security</span>
            <select id="w-sec">
              <option value="psk2" ${w.security === "psk2" ? "selected" : ""}>WPA2 / WPA3 Personal</option>
              <option value="wpa2-eap" ${w.security === "wpa2-eap" ? "selected" : ""}>WPA2-Enterprise (School WiFi)</option>
              <option value="none" ${w.security === "none" ? "selected" : ""}>Open / Captive Portal</option>
            </select>
          </label>
        </div>
        <div class="form-row" style="margin-top:10px">
          <label class="m3-field" id="w-ident-wrap" ${w.security === "wpa2-eap" ? "" : "hidden"}><span>Username / Identity</span><input id="w-ident" value="${esc(w.identity)}" /></label>
          <label class="m3-field" id="w-key-wrap" ${w.security === "none" ? "hidden" : ""}><span>Password</span>
            <div class="pw-wrap"><input id="w-key" type="password" value="${esc(w.key)}" /><button type="button" class="pw-eye" id="w-key-eye">${ICONS.eye}</button></div>
          </label>
        </div>
        <div style="display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap">
          <button type="button" class="btn btn-tonal btn-sm" id="wiz-test-btn">Test Connection</button>
          <span id="wiz-test-status" class="card-sub"></span>
        </div>
      </div>
    `;
    $("#wm-router").onclick = () => { state.wiz.mode = "router"; renderWizard(); };
    $("#wm-wisp").onclick = () => { state.wiz.mode = "wisp"; renderWizard(); };
    if ($("#w-key-eye")) $("#w-key-eye").onclick = () => { const k = $("#w-key"); k.type = k.type === "password" ? "text" : "password"; };
    if ($("#wiz-test-btn")) $("#wiz-test-btn").onclick = async () => {
      captureWizardStep();
      if (!state.wiz.ssid) { $("#wiz-test-status").textContent = "Enter an SSID first."; return; }
      const btn = $("#wiz-test-btn"), st = $("#wiz-test-status");
      btn.disabled = true; btn.textContent = "Testing…";
      st.textContent = "Connecting to upstream WiFi (up to 16s)…";
      try {
        const r = await api("wisp_test", {
          ssid: state.wiz.ssid, security: state.wiz.security,
          identity: state.wiz.identity, key: state.wiz.key,
        });
        if (r.connected) {
          st.innerHTML = `<span class="chip chip-online">Connected! IP: ${esc(r.ip)}</span>`;
          state.wiz.tested = true;
        } else {
          st.innerHTML = `<span class="chip chip-error">${esc(r.error || "Connection failed")}</span>`;
        }
      } catch (ex) {
        st.innerHTML = `<span class="chip chip-error">${esc(ex.message)}</span>`;
      } finally {
        btn.disabled = false; btn.textContent = "Test Connection";
      }
    };
    const secSel = $("#w-sec");
    if (secSel) secSel.onchange = () => {
      state.wiz.security = secSel.value;
      $("#w-ident-wrap").hidden = secSel.value !== "wpa2-eap";
      $("#w-key-wrap").hidden = secSel.value === "none";
    };
    const scanBtn = $("#wiz-scan");
    if (scanBtn) scanBtn.onclick = async () => {
      $("#wiz-scan-out").innerHTML = `<p class="card-sub">Scanning…</p>`;
      try {
        const r = await api("wifi_scan");
        $("#wiz-scan-out").innerHTML = (r.networks || []).slice(0, 8).map((n) =>
          `<button type="button" class="btn btn-outlined btn-sm wiz-pick" data-ssid="${esc(n.ssid)}" style="margin:3px">${esc(n.ssid)} (${esc(n.signal)} dBm)</button>`
        ).join("") || `<p class="card-sub">No networks found.</p>`;
        $("#wiz-scan-out").querySelectorAll(".wiz-pick").forEach((b) => {
          b.onclick = () => { $("#w-ssid").value = b.dataset.ssid; };
        });
      } catch (ex) { $("#wiz-scan-out").innerHTML = `<p class="form-error">${esc(ex.message)}</p>`; }
    };
  } else if (step === 3) {
    $("#wiz-title").textContent = "Your WiFi Networks";
    $("#wiz-sub").textContent = "Customize your router's broadcast SSID and password";
    const w = state.wiz;
    body.innerHTML = `
      <div class="form-row">
        <label class="m3-field"><span>2.4 GHz SSID</span><input id="w-s24" value="${esc(w.ssid24)}" /></label>
        <label class="m3-field"><span>2.4 GHz Password</span><input id="w-k24" type="password" value="${esc(w.key24)}" placeholder="Min 8 chars (blank = open)" /></label>
      </div>
      <div class="form-row" style="margin-top:12px">
        <label class="m3-field"><span>5 GHz SSID</span><input id="w-s5" value="${esc(w.ssid5)}" /></label>
        <label class="m3-field"><span>5 GHz Password</span><input id="w-k5" type="password" value="${esc(w.key5)}" placeholder="Min 8 chars (blank = open)" /></label>
      </div>
      <div class="switch-row" style="margin-top:10px">
        <div><strong>Hide broadcast SSIDs</strong><div class="card-sub">Hidden WiFi won't appear in nearby scans</div></div>
        <label class="switch"><input id="w-hid" type="checkbox" ${w.hidden24 ? "checked" : ""}><span class="slider"></span></label>
      </div>
    `;
  } else if (step === 4) {
    $("#wiz-title").textContent = "Optional VPN Setup";
    $("#wiz-sub").textContent = "Import a WireGuard (.conf) or OpenVPN (.ovpn) config now, or skip";
    const w = state.wiz;
    body.innerHTML = `
      <div class="form-row">
        <label class="m3-field"><span>Profile Name</span><input id="w-vname" value="${esc(w.vpnName)}" placeholder="e.g. HomeVPN" /></label>
        <label class="m3-field"><span>Protocol</span>
          <select id="w-vproto">
            <option value="wireguard" ${w.vpnProto === "wireguard" ? "selected" : ""}>WireGuard (.conf)</option>
            <option value="openvpn" ${w.vpnProto === "openvpn" ? "selected" : ""}>OpenVPN (.ovpn)</option>
          </select>
        </label>
      </div>
      <label class="m3-field" style="margin-top:12px">
        <span>Config (optional)</span>
        <textarea id="w-vcfg" rows="5" placeholder="Leave blank to skip VPN setup">${esc(w.vpnConfig)}</textarea>
      </label>
    `;
  }
}

function captureWizardStep() {
  const s = state.wizStep;
  if (s === 1) state.wiz.password = $("#w-pass")?.value || "";
  else if (s === 2 && state.wiz.mode === "wisp") {
    state.wiz.ssid = $("#w-ssid")?.value.trim() || "";
    state.wiz.security = $("#w-sec")?.value || "psk2";
    state.wiz.identity = $("#w-ident")?.value.trim() || "";
    state.wiz.key = $("#w-key")?.value || "";
  } else if (s === 3) {
    state.wiz.ssid24 = $("#w-s24")?.value.trim() || "HenryRouter";
    state.wiz.key24 = $("#w-k24")?.value || "";
    state.wiz.ssid5 = $("#w-s5")?.value.trim() || "HenryRouter-5G";
    state.wiz.key5 = $("#w-k5")?.value || "";
    state.wiz.hidden24 = !!$("#w-hid")?.checked;
    state.wiz.hidden5 = state.wiz.hidden24;
  } else if (s === 4) {
    state.wiz.vpnName = $("#w-vname")?.value.trim() || "";
    state.wiz.vpnProto = $("#w-vproto")?.value || "wireguard";
    state.wiz.vpnConfig = $("#w-vcfg")?.value.trim() || "";
  }
}

$("#wiz-back").onclick = () => { captureWizardStep(); state.wizStep = Math.max(1, state.wizStep - 1); renderWizard(); };
$("#wiz-skip").onclick = async () => {
  await api("setup_complete");
  toast("Setup skipped — you can run the wizard again in System.");
  await enterApp();
};
$("#wiz-next").onclick = async () => {
  captureWizardStep();
  if (state.wizStep < 4) { state.wizStep++; renderWizard(); return; }
  const btn = $("#wiz-next");
  btn.disabled = true; btn.textContent = "Applying…";
  try {
    const w = state.wiz;
    if (w.password) await api("change_password", { password: w.password });
    if (w.mode === "wisp" && w.ssid) {
      await api("set_mode", { mode: "wisp", ssid: w.ssid, security: w.security, identity: w.identity, key: w.key, captive_helper: true });
    } else if (w.mode === "router") {
      await api("set_mode", { mode: "router" });
    }
    if (w.ssid24) {
      await api("set_wifi", {
        ssid_24: w.ssid24, key_24: w.key24, open_24: !w.key24, hidden_24: w.hidden24,
        ssid_5: w.ssid5, key_5: w.key5, open_5: !w.key5, hidden_5: w.hidden5,
      });
    }
    if (w.vpnConfig) {
      await api("vpn_profile_save", { name: w.vpnName || "DefaultVPN", proto: w.vpnProto, config: w.vpnConfig, start: true });
    }
    await api("setup_complete");
    toast("Setup complete! Reconnect if you changed WiFi.");
    await enterApp();
  } catch (ex) {
    toast(ex.message);
  } finally {
    btn.disabled = false; btn.textContent = "Finish & Apply";
  }
};

/* ==================== NAVIGATION ==================== */
function renderNav() {
  $("#nav-links").innerHTML = PAGES.map((p) => `
    <button class="nav-item ${state.page === p.id ? "active" : ""}" data-page="${p.id}">
      <span class="nav-icon">${ICONS[p.id]}</span>
      <span>${p.label}</span>
    </button>
  `).join("");
  $("#nav-links").querySelectorAll(".nav-item").forEach((btn) => {
    btn.onclick = () => {
      state.page = btn.dataset.page;
      toggleMenu(false);
      renderNav();
      loadPage(state.page);
    };
  });
}

function go(id) { state.page = id; renderNav(); loadPage(id); }

async function loadPage(pageId) {
  const meta = PAGES.find((p) => p.id === pageId) || PAGES[0];
  $("#page-title").textContent = meta.label;
  $("#page-subtitle").textContent = meta.sub;
  const content = $("#content");
  content.innerHTML = `<div class="card"><p class="card-sub">Loading…</p></div>`;
  try {
    const status = await api("status");
    state.data = status;
    $("#rail-ver").textContent = status.version || "v2.0.0";
    const chip = $("#status-chip");
    chip.innerHTML = `<span class="dot"></span> ${status.online ? "Online" : "No Uplink"}`;
    chip.className = `chip ${status.online ? "chip-online" : "chip-warn"}`;

    if (pageId === "dashboard") renderDashboard(status);
    else if (pageId === "origin") await renderOrigin(status);
    else if (pageId === "wifi") renderWifi(status);
    else if (pageId === "vpn") await renderVpn();
    else if (pageId === "blocker") await renderBlocker();
    else if (pageId === "nas") await renderNas();
    else if (pageId === "devices") await renderDevices();
    else if (pageId === "parental") await renderParental();
    else if (pageId === "system") renderSystem(status);
  } catch (ex) {
    content.innerHTML = `<div class="card"><p class="form-error">${esc(ex.message)}</p></div>`;
  }
}

/* ==================== PAGES ==================== */
function renderDashboard(s) {
  $("#content").innerHTML = `
    <div class="grid grid-4">
      <div class="card">
        <div class="stat-label">Internet Origin</div>
        <div class="stat-value">${s.mode === "wisp" ? "Extender" : "Router"}</div>
        <div class="card-sub">${esc(s.wan_ip || "Waiting for IP")}</div>
      </div>
      <div class="card">
        <div class="stat-label">Connected Devices</div>
        <div class="stat-value">${esc(s.client_count ?? 0)}</div>
        <div class="card-sub">Active LAN / WiFi clients</div>
      </div>
      <div class="card">
        <div class="stat-label">VPN Client</div>
        <div class="stat-value">${s.vpn_active ? "Active" : "Off"}</div>
        <div class="card-sub">${esc(s.vpn_active ? (s.vpn_profile || "Connected") : "WireGuard / OpenVPN ready")}</div>
      </div>
      <div class="card">
        <div class="stat-label">Memory &amp; Uptime</div>
        <div class="stat-value">${esc(s.mem_used_pct ?? 0)}%</div>
        <div class="card-sub">Up ${esc(s.uptime || "—")} · ${esc(s.version || "v2.0.0")}</div>
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Wireless Networks</h3>
            <p class="card-sub">2.4 GHz &amp; 5 GHz Access Points</p>
          </div>
          <button class="btn btn-tonal btn-sm" id="dash-wifi-btn">Configure</button>
        </div>
        <div class="switch-row">
          <div><strong>2.4 GHz</strong><div class="card-sub">${esc(s.wifi_24_ssid)} ${s.wifi_24_hidden ? "(Hidden)" : ""}</div></div>
          <span class="chip ${s.wifi_24_disabled ? "chip-neutral" : "chip-online"}">${s.wifi_24_disabled ? "Off" : esc(s.wifi_24_enc)}</span>
        </div>
        <div class="switch-row">
          <div><strong>5 GHz</strong><div class="card-sub">${esc(s.wifi_5_ssid)} ${s.wifi_5_hidden ? "(Hidden)" : ""}</div></div>
          <span class="chip ${s.wifi_5_disabled ? "chip-neutral" : "chip-online"}">${s.wifi_5_disabled ? "Off" : esc(s.wifi_5_enc)}</span>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Services &amp; Hardware</h3>
            <p class="card-sub">AdBlock, Mini NAS, LED &amp; Toggle Switch</p>
          </div>
          <button class="btn btn-tonal btn-sm" id="dash-sys-btn">System</button>
        </div>
        <div class="switch-row">
          <div><strong>Content Blocker &amp; AdBlock</strong><div class="card-sub">${esc(s.blocked_count ?? 0)} active blocked domains</div></div>
          <span class="chip ${s.adblock_enabled ? "chip-online" : "chip-neutral"}">${s.adblock_enabled ? "On" : "Off"}</span>
        </div>
        <div class="switch-row">
          <div><strong>Status LED &amp; Slide Switch</strong><div class="card-sub">LED: ${esc(s.led_mode)} · Switch: ${esc(s.switch_action)}</div></div>
          <span class="chip chip-neutral">${s.nas_mounted ? "NAS Ready" : "No USB"}</span>
        </div>
      </div>
    </div>
  `;
  $("#dash-wifi-btn").onclick = () => go("wifi");
  $("#dash-sys-btn").onclick = () => go("system");
}

async function renderOrigin(s) {
  const mode = s.mode === "wisp" ? "wisp" : "router";
  $("#content").innerHTML = `
    <div class="grid grid-2">
      <div class="card mode-card ${mode === "router" ? "active" : ""}" id="mode-router">
        <h3 class="card-title">Router Mode (WAN Port)</h3>
        <p class="card-sub">Plug Ethernet from your modem or home router into the WAN port.</p>
      </div>
      <div class="card mode-card ${mode === "wisp" ? "active" : ""}" id="mode-wisp">
        <h3 class="card-title">Wireless Extender / Travel Mode (WISP)</h3>
        <p class="card-sub">Connect to Home, School (WPA2-Enterprise), Hidden, or Captive Portal WiFi.</p>
      </div>
    </div>

    <div class="card" id="router-panel" ${mode === "router" ? "" : "hidden"}>
      <h3 class="card-title">WAN Port Active</h3>
      <p class="card-sub">DHCP on Ethernet WAN. Current IP: <strong>${esc(s.wan_ip || "Disconnected")}</strong></p>
      <button class="btn btn-filled" id="apply-router-btn" style="margin-top:12px">Apply Router Mode</button>
    </div>

    <div class="card" id="wisp-panel" ${mode === "wisp" ? "" : "hidden"}>
      <div class="card-header">
        <div>
          <h3 class="card-title">Connect Upstream WiFi</h3>
          <p class="card-sub">Scan nearby networks or type a hidden SSID directly. Automatically saved for auto-connect.</p>
        </div>
        <button class="btn btn-tonal btn-sm" id="scan-btn">Scan WiFi</button>
      </div>
      <div id="scan-results" class="table-wrap" style="margin-bottom:14px"></div>
      <form id="wisp-form">
        <div class="form-row">
          <label class="m3-field"><span>Upstream SSID (works for hidden WiFi)</span><input id="wisp-ssid" value="${esc(s.wisp_ssid || "")}" required /></label>
          <label class="m3-field"><span>Security Type</span>
            <select id="wisp-sec">
              <option value="psk2">WPA2 / WPA3 Personal</option>
              <option value="wpa2-eap">WPA2-Enterprise (School Username + Password)</option>
              <option value="none">Open / Captive Portal</option>
            </select>
          </label>
        </div>
        <div class="form-row" style="margin-top:12px">
          <label class="m3-field" id="wisp-ident-wrap" hidden><span>Username / Identity</span><input id="wisp-ident" placeholder="School username" /></label>
          <label class="m3-field" id="wisp-key-wrap"><span>Password</span><input id="wisp-key" type="password" placeholder="WiFi password" /></label>
        </div>
        <div class="switch-row" style="margin-top:8px">
          <div><strong>Auto-popup Captive Portal</strong><div class="card-sub">Lets the first connected device trigger public WiFi login automatically.</div></div>
          <label class="switch"><input id="captive-toggle" type="checkbox" ${s.captive_helper ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
          <button type="submit" class="btn btn-filled">Connect &amp; Save</button>
          <button type="button" class="btn btn-outlined" id="captive-check-btn">Check Captive Portal</button>
        </div>
      </form>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Saved WiFi Networks (Auto-Connect)</h3>
          <p class="card-sub">Router automatically connects to whichever saved network is in range (e.g. Home / School).</p>
        </div>
      </div>
      <div id="saved-wifi-list" class="table-wrap"><p class="card-sub">Loading…</p></div>
    </div>
  `;

  $("#mode-router").onclick = () => {
    $("#mode-router").classList.add("active"); $("#mode-wisp").classList.remove("active");
    $("#router-panel").hidden = false; $("#wisp-panel").hidden = true;
  };
  $("#mode-wisp").onclick = () => {
    $("#mode-wisp").classList.add("active"); $("#mode-router").classList.remove("active");
    $("#wisp-panel").hidden = false; $("#router-panel").hidden = true;
  };
  $("#wisp-sec").onchange = () => {
    const v = $("#wisp-sec").value;
    $("#wisp-ident-wrap").hidden = v !== "wpa2-eap";
    $("#wisp-key-wrap").hidden = v === "none";
  };
  $("#apply-router-btn").onclick = async () => { await api("set_mode", { mode: "router" }); toast("Switched to Router (WAN) mode"); };
  $("#scan-btn").onclick = async () => {
    $("#scan-results").innerHTML = `<p class="card-sub">Scanning…</p>`;
    try {
      const r = await api("wifi_scan");
      if (!r.networks?.length) { $("#scan-results").innerHTML = `<p class="card-sub">No networks found.</p>`; return; }
      $("#scan-results").innerHTML = `<table><thead><tr><th>SSID</th><th>Signal</th><th>Security</th><th></th></tr></thead><tbody>` +
        r.networks.map((n) => `<tr>
          <td><strong>${esc(n.ssid)}</strong></td>
          <td>${esc(n.signal)} dBm</td>
          <td>${esc(n.encryption)}</td>
          <td><button type="button" class="btn btn-tonal btn-sm pick-ssid" data-ssid="${esc(n.ssid)}" data-enc="${esc(n.encryption)}">Select</button></td>
        </tr>`).join("") + `</tbody></table>`;
      $("#scan-results").querySelectorAll(".pick-ssid").forEach((b) => {
        b.onclick = () => {
          $("#wisp-ssid").value = b.dataset.ssid;
          const e = (b.dataset.enc || "").toLowerCase();
          if (e.includes("802.1x") || e.includes("eap")) $("#wisp-sec").value = "wpa2-eap";
          else if (e === "none" || e.includes("open")) $("#wisp-sec").value = "none";
          else $("#wisp-sec").value = "psk2";
          $("#wisp-sec").dispatchEvent(new Event("change"));
          toast(`Selected ${b.dataset.ssid}`);
        };
      });
    } catch (ex) { $("#scan-results").innerHTML = `<p class="form-error">${esc(ex.message)}</p>`; }
  };
  $("#wisp-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("set_mode", {
      mode: "wisp",
      ssid: $("#wisp-ssid").value.trim(),
      security: $("#wisp-sec").value,
      identity: $("#wisp-ident").value.trim(),
      key: $("#wisp-key").value,
      captive_helper: $("#captive-toggle").checked,
    });
    toast("Saved & connecting to WiFi…");
    loadSavedWifi();
  };
  $("#captive-check-btn").onclick = async () => {
    const r = await api("captive_check");
    toast(r.captive ? `Captive portal detected: ${r.url}` : "No captive portal — internet is open!");
  };

  async function loadSavedWifi() {
    try {
      const r = await api("wifi_profiles_list");
      const list = r.profiles || [];
      if (!list.length) { $("#saved-wifi-list").innerHTML = `<p class="card-sub">No saved networks yet.</p>`; return; }
      $("#saved-wifi-list").innerHTML = `<table><thead><tr><th>SSID</th><th>Security</th><th>User</th><th>Password</th><th>Actions</th></tr></thead><tbody>` +
        list.map((p, i) => `<tr>
          <td><strong>${esc(p.ssid)}</strong></td>
          <td>${esc(p.security || "psk2")}</td>
          <td>${esc(p.identity || "—")}</td>
          <td><div class="pw-wrap" style="max-width:170px"><input type="password" id="spw-${i}" value="${esc(p.password || "")}" style="padding:6px 34px 6px 8px;border-radius:8px;border:1px solid var(--md-outline);background:var(--md-surface-container);color:var(--md-on-surface);width:100%" /><button type="button" class="pw-eye" data-target="spw-${i}">${ICONS.eye}</button></div></td>
          <td class="actions-cell">
            <button type="button" class="btn btn-tonal btn-sm sp-conn" data-ssid="${esc(p.ssid)}">Connect</button>
            <button type="button" class="btn btn-filled btn-sm sp-save" data-idx="${i}" data-ssid="${esc(p.ssid)}" data-sec="${esc(p.security)}" data-ident="${esc(p.identity)}">Save</button>
            <button type="button" class="btn btn-danger btn-sm sp-del" data-ssid="${esc(p.ssid)}">Delete</button>
          </td>
        </tr>`).join("") + `</tbody></table>`;

      $("#saved-wifi-list").querySelectorAll(".pw-eye").forEach((b) => {
        b.onclick = () => { const inp = $(`#${b.dataset.target}`); inp.type = inp.type === "password" ? "text" : "password"; };
      });
      $("#saved-wifi-list").querySelectorAll(".sp-conn").forEach((b) => {
        b.onclick = async () => { await api("wifi_profiles_connect", { ssid: b.dataset.ssid }); toast(`Connecting to ${b.dataset.ssid}…`); };
      });
      $("#saved-wifi-list").querySelectorAll(".sp-save").forEach((b) => {
        b.onclick = async () => {
          await api("wifi_profiles_save", {
            ssid: b.dataset.ssid, security: b.dataset.sec, identity: b.dataset.ident,
            password: $(`#spw-${b.dataset.idx}`).value,
          });
          toast(`Updated password for ${b.dataset.ssid}`);
        };
      });
      $("#saved-wifi-list").querySelectorAll(".sp-del").forEach((b) => {
        b.onclick = async () => { await api("wifi_profiles_delete", { ssid: b.dataset.ssid }); toast(`Removed ${b.dataset.ssid}`); loadSavedWifi(); };
      });
    } catch (ex) { $("#saved-wifi-list").innerHTML = `<p class="form-error">${esc(ex.message)}</p>`; }
  }
  loadSavedWifi();
}

function renderWifi(s) {
  $("#content").innerHTML = `
    <div class="card">
      <h3 class="card-title">Broadcast WiFi Settings</h3>
      <p class="card-sub">Leave password blank to keep existing password, or toggle Open WiFi.</p>
      <form id="wifi-form" style="margin-top:14px">
        <div class="form-row">
          <label class="m3-field"><span>2.4 GHz SSID</span><input id="w24-ssid" value="${esc(s.wifi_24_ssid)}" required /></label>
          <label class="m3-field"><span>2.4 GHz New Password</span>
            <div class="pw-wrap"><input id="w24-key" type="password" placeholder="Leave blank to keep current" /><button type="button" class="pw-eye" data-target="w24-key">${ICONS.eye}</button></div>
          </label>
        </div>
        <div class="switch-row">
          <div><strong>Hide 2.4 GHz SSID</strong><div class="card-sub">Broadcast as hidden WiFi network</div></div>
          <label class="switch"><input id="w24-hid" type="checkbox" ${s.wifi_24_hidden ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <div class="switch-row">
          <div><strong>Disable 2.4 GHz Radio</strong></div>
          <label class="switch"><input id="w24-dis" type="checkbox" ${s.wifi_24_disabled ? "checked" : ""}><span class="slider"></span></label>
        </div>

        <div class="form-row" style="margin-top:18px">
          <label class="m3-field"><span>5 GHz SSID</span><input id="w5-ssid" value="${esc(s.wifi_5_ssid)}" /></label>
          <label class="m3-field"><span>5 GHz New Password</span>
            <div class="pw-wrap"><input id="w5-key" type="password" placeholder="Leave blank to keep current" /><button type="button" class="pw-eye" data-target="w5-key">${ICONS.eye}</button></div>
          </label>
        </div>
        <div class="switch-row">
          <div><strong>Hide 5 GHz SSID</strong><div class="card-sub">Broadcast as hidden WiFi network</div></div>
          <label class="switch"><input id="w5-hid" type="checkbox" ${s.wifi_5_hidden ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <div class="switch-row">
          <div><strong>Disable 5 GHz Radio</strong></div>
          <label class="switch"><input id="w5-dis" type="checkbox" ${s.wifi_5_disabled ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <button type="submit" class="btn btn-filled" style="margin-top:16px">Save &amp; Apply WiFi</button>
      </form>
    </div>
  `;
  $("#wifi-form").querySelectorAll(".pw-eye").forEach((b) => {
    b.onclick = () => { const i = $(`#${b.dataset.target}`); i.type = i.type === "password" ? "text" : "password"; };
  });
  $("#wifi-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("set_wifi", {
      ssid_24: $("#w24-ssid").value.trim(), key_24: $("#w24-key").value, hidden_24: $("#w24-hid").checked, disabled_24: $("#w24-dis").checked,
      ssid_5: $("#w5-ssid").value.trim(), key_5: $("#w5-key").value, hidden_5: $("#w5-hid").checked, disabled_5: $("#w5-dis").checked,
    });
    toast("WiFi settings applied!");
  };
}

async function renderVpn() {
  const v = await api("vpn_status");
  $("#content").innerHTML = `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Saved VPN Profiles (${(v.profiles || []).length})</h3>
          <p class="card-sub">Switch servers in one click. Policy routing protects LAN access and supports per-device toggles.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="chip ${v.client_running ? "chip-online" : "chip-neutral"}">${v.client_running ? `Connected: ${esc(v.active_profile || "VPN")}` : "Disconnected"}</span>
          ${v.client_running ? `<button class="btn btn-danger btn-sm" id="vpn-stop-btn">Disconnect</button>` : ""}
        </div>
      </div>

      <div class="switch-row" style="margin-bottom:10px">
        <div><strong>Routing Mode</strong><div class="card-sub">Toggle individual devices on/off anytime on the <strong>Devices</strong> page.</div></div>
        <select id="vpn-rmode" style="padding:8px 12px;border-radius:10px;border:1px solid var(--md-outline);background:var(--md-surface-container);color:var(--md-on-surface)">
          <option value="all" ${v.routing_mode !== "selected" ? "selected" : ""}>All Devices (except toggled off)</option>
          <option value="selected" ${v.routing_mode === "selected" ? "selected" : ""}>Selected Devices Only</option>
        </select>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>Profile Name</th><th>Protocol</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${!(v.profiles || []).length ? `<tr><td colspan="4" class="card-sub">No saved VPN profiles yet — add one below.</td></tr>` :
              v.profiles.map((p) => {
                const isAct = v.client_running && v.active_profile === p.name;
                return `<tr>
                  <td><strong>${esc(p.name)}</strong></td>
                  <td>${esc(p.proto)}</td>
                  <td><span class="chip ${isAct ? "chip-online" : "chip-neutral"}">${isAct ? "Active" : "Saved"}</span></td>
                  <td class="actions-cell">
                    ${isAct ? "" : `<button class="btn btn-filled btn-sm vp-start" data-name="${esc(p.name)}">Connect</button>`}
                    <button class="btn btn-danger btn-sm vp-del" data-name="${esc(p.name)}">Delete</button>
                  </td>
                </tr>`;
              }).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h3 class="card-title">Add / Import VPN Profile</h3>
        <p class="card-sub" style="margin-bottom:12px">Upload a WireGuard (<code>.conf</code>) or OpenVPN (<code>.ovpn</code>) file with a custom name.</p>
        <div class="form-row" style="margin-bottom:12px">
          <label class="m3-field"><span>Custom Profile Name</span><input id="vpn-name" placeholder="e.g. Home-WG or Tokyo" /></label>
          <label class="m3-field"><span>Protocol</span>
            <select id="vpn-proto">
              <option value="wireguard">WireGuard (.conf)</option>
              <option value="openvpn">OpenVPN (.ovpn)</option>
            </select>
          </label>
        </div>
        <div class="dropzone" id="vpn-drop">
          <strong>Click or drag a .conf / .ovpn file here</strong>
          <div class="card-sub" id="vpn-file-name">No file selected</div>
          <input type="file" id="vpn-file" accept=".conf,.ovpn,.txt" hidden />
        </div>
        <label class="m3-field" style="margin-top:12px">
          <span>Config Contents</span>
          <textarea id="vpn-config" rows="5" placeholder="[Interface]&#10;PrivateKey = ..."></textarea>
        </label>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-filled" id="vpn-save-start">Save &amp; Connect</button>
          <button class="btn btn-outlined" id="vpn-save-only">Save Only</button>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">VPN Server (WireGuard)</h3>
            <p class="card-sub">Host your own WireGuard server on this router</p>
          </div>
          <span class="chip ${v.server_running ? "chip-online" : "chip-neutral"}">${v.server_running ? "Running" : "Stopped"}</span>
        </div>
        <div class="form-row">
          <label class="m3-field"><span>Listen Port</span><input id="wgs-port" type="number" value="${esc(v.server_port || 51820)}" /></label>
          <label class="m3-field"><span>Tunnel Subnet</span><input id="wgs-subnet" value="${esc(v.server_subnet || "10.66.66.1/24")}" /></label>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
          <button class="btn btn-filled" id="wgs-start-btn">${v.server_running ? "Restart Server" : "Enable Server"}</button>
          <button class="btn btn-outlined" id="wgs-stop-btn">Disable Server</button>
        </div>
        <p class="card-sub" style="margin-top:14px">Public Key: <code>${esc(v.server_pubkey || "Generated on enable")}</code></p>
      </div>
    </div>
  `;

  if ($("#vpn-stop-btn")) $("#vpn-stop-btn").onclick = async () => { await api("vpn_stop"); toast("VPN disconnected"); renderVpn(); };
  $("#vpn-rmode").onchange = async () => { await api("vpn_routing_mode", { mode: $("#vpn-rmode").value }); toast("VPN routing mode updated"); };
  $("#content").querySelectorAll(".vp-start").forEach((b) => {
    b.onclick = async () => {
      b.disabled = true; b.textContent = "Connecting…";
      try { await api("vpn_profile_start", { name: b.dataset.name }); toast(`Connected to ${b.dataset.name}!`); renderVpn(); }
      catch (ex) { toast(ex.message); renderVpn(); }
    };
  });
  $("#content").querySelectorAll(".vp-del").forEach((b) => {
    b.onclick = async () => { await api("vpn_profile_delete", { name: b.dataset.name }); toast(`Deleted ${b.dataset.name}`); renderVpn(); };
  });

  const drop = $("#vpn-drop"), fin = $("#vpn-file");
  drop.onclick = () => fin.click();
  drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("drag"); };
  drop.ondragleave = () => drop.classList.remove("drag");
  drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove("drag"); if (e.dataTransfer.files[0]) readVpnFile(e.dataTransfer.files[0]); };
  fin.onchange = () => { if (fin.files[0]) readVpnFile(fin.files[0]); };
  function readVpnFile(f) {
    $("#vpn-file-name").textContent = f.name;
    if (!$("#vpn-name").value.trim()) $("#vpn-name").value = f.name.replace(/\.(conf|ovpn|txt)$/i, "");
    if (f.name.endsWith(".ovpn")) $("#vpn-proto").value = "openvpn";
    else if (f.name.endsWith(".conf")) $("#vpn-proto").value = "wireguard";
    const r = new FileReader(); r.onload = () => { $("#vpn-config").value = r.result; }; r.readAsText(f);
  }
  async function saveVpn(start) {
    const cfg = $("#vpn-config").value.trim();
    if (!cfg) return toast("Upload or paste a config first");
    const name = $("#vpn-name").value.trim() || "MyVPN";
    try {
      await api("vpn_profile_save", { name, proto: $("#vpn-proto").value, config: cfg, start });
      toast(start ? `Saved & connected to ${name}!` : `Saved profile ${name}`);
      renderVpn();
    } catch (ex) { toast(ex.message); }
  }
  $("#vpn-save-start").onclick = () => saveVpn(true);
  $("#vpn-save-only").onclick = () => saveVpn(false);
  $("#wgs-start-btn").onclick = async () => { await api("vpn_server_start", { port: $("#wgs-port").value, subnet: $("#wgs-subnet").value }); toast("WireGuard server started"); renderVpn(); };
  $("#wgs-stop-btn").onclick = async () => { await api("vpn_server_stop"); toast("WireGuard server stopped"); renderVpn(); };
}

async function renderBlocker() {
  const b = await api("blocker_list");
  $("#content").innerHTML = `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">AdBlock &amp; DNS Enforcement</h3>
          <p class="card-sub">${esc(b.total_active || 0)} total active blocked domains (Default: ${esc(b.default_count || 0)} · Custom: ${esc(b.custom_count || 0)})</p>
        </div>
        <span class="chip ${b.adblock_enabled ? "chip-online" : "chip-neutral"}">${b.adblock_enabled ? "AdBlock On" : "AdBlock Off"}</span>
      </div>
      <div class="switch-row">
        <div><strong>Enable Built-in AdBlock</strong><div class="card-sub">Blocks ads &amp; trackers using default + custom blocklists</div></div>
        <label class="switch"><input id="ab-toggle" type="checkbox" ${b.adblock_enabled ? "checked" : ""}><span class="slider"></span></label>
      </div>
      <div class="switch-row">
        <div><strong>Force Router DNS (DNS Hijack)</strong><div class="card-sub">Redirects hardcoded DNS (like 8.8.8.8) to router so devices can't bypass blocking</div></div>
        <label class="switch"><input id="hijack-toggle" type="checkbox" ${b.dns_hijack ? "checked" : ""}><span class="slider"></span></label>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;align-items:center">
        <label class="btn btn-tonal btn-sm" style="cursor:pointer">
          Upload Custom Blocklist (.txt / hosts)
          <input type="file" id="ab-file" accept=".txt,.hosts,.list" hidden />
        </label>
        ${(b.custom_count || 0) > 0 ? `<button class="btn btn-outlined btn-sm" id="ab-clear">Clear Custom List</button>` : ""}
      </div>
    </div>

    <div class="card">
      <h3 class="card-title" style="margin-bottom:10px">Manual Domain &amp; IP Rules</h3>
      <form id="block-form" class="form-row">
        <label class="m3-field"><span>Domain or IP Address</span><input id="block-target" placeholder="example.com or 1.2.3.4" required /></label>
        <label class="m3-field" style="max-width:160px">
          <span>Type</span>
          <select id="block-type"><option value="domain">Domain</option><option value="ip">IP Address</option></select>
        </label>
        <button type="submit" class="btn btn-filled">Block</button>
      </form>
      <div class="table-wrap" style="margin-top:14px">
        <table>
          <thead><tr><th>Target</th><th>Type</th><th></th></tr></thead>
          <tbody>
            ${!(b.rules || []).length ? `<tr><td colspan="3" class="card-sub">No manual rules added.</td></tr>` :
              b.rules.map((r) => `<tr>
                <td><code>${esc(r.target)}</code></td>
                <td>${esc(r.type)}</td>
                <td><button type="button" class="btn btn-danger btn-sm blk-rm" data-target="${esc(r.target)}" data-type="${esc(r.type)}">Remove</button></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  async function saveAbSettings() {
    await api("blocker_settings", { adblock_enabled: $("#ab-toggle").checked, dns_hijack: $("#hijack-toggle").checked });
    toast("Blocker settings applied");
    renderBlocker();
  }
  $("#ab-toggle").onchange = saveAbSettings;
  $("#hijack-toggle").onchange = saveAbSettings;
  $("#ab-file").onchange = () => {
    const f = $("#ab-file").files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = async () => { await api("blocker_upload_custom", { content: r.result }); toast(`Uploaded custom list (${f.name})`); renderBlocker(); };
    r.readAsText(f);
  };
  if ($("#ab-clear")) $("#ab-clear").onclick = async () => { await api("blocker_clear_custom"); toast("Cleared custom blocklist"); renderBlocker(); };
  $("#block-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("blocker_add", { target: $("#block-target").value.trim(), type: $("#block-type").value });
    toast("Blocked rule added");
    renderBlocker();
  };
  $("#content").querySelectorAll(".blk-rm").forEach((btn) => {
    btn.onclick = async () => {
      await api("blocker_remove", { target: btn.dataset.target, type: btn.dataset.type });
      toast(`Removed ${btn.dataset.target}`);
      renderBlocker();
    };
  });
}

async function renderNas() {
  const n = await api("nas_status");
  $("#content").innerHTML = `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">USB Mini NAS (SMB / ksmbd)</h3>
          <p class="card-sub">Windows: <code>\\\\router.local\\${esc(n.share_name || "share")}</code> · macOS/Linux: <code>smb://router.local/${esc(n.share_name || "share")}</code></p>
        </div>
        <span class="chip ${n.enabled ? "chip-online" : "chip-neutral"}">${n.enabled ? "Sharing On" : "Sharing Off"}</span>
      </div>
      <div class="switch-row">
        <div>
          <strong>USB Storage Device</strong>
          <div class="card-sub">${esc(n.device || "No USB drive detected — plug FAT32/exFAT/ext4 drive into USB-A")} ${n.usage ? `· Used: ${esc(n.usage)}` : ""}</div>
        </div>
        <button class="btn btn-tonal btn-sm" id="nas-mount-btn">${n.mounted ? "Unmount" : "Mount"}</button>
      </div>
      <form id="nas-form" style="margin-top:14px">
        <div class="form-row">
          <label class="m3-field"><span>Share Name</span><input id="nas-name" value="${esc(n.share_name || "share")}" required /></label>
          <label class="m3-field"><span>Mount Path</span><input value="${esc(n.mount_path || "/mnt/usb")}" readonly /></label>
        </div>
        <div class="switch-row">
          <div><strong>Allow Guest Access (No Password)</strong></div>
          <label class="switch"><input id="nas-guest" type="checkbox" ${n.guest !== false ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <button type="submit" class="btn btn-filled" style="margin-top:14px">Save &amp; Enable Sharing</button>
      </form>
    </div>
  `;
  $("#nas-mount-btn").onclick = async () => { await api(n.mounted ? "nas_unmount" : "nas_mount"); toast(n.mounted ? "Unmounted USB" : "Mounted USB"); renderNas(); };
  $("#nas-form").onsubmit = async (e) => { e.preventDefault(); await api("nas_save", { share_name: $("#nas-name").value.trim(), guest: $("#nas-guest").checked }); toast("Mini NAS updated"); renderNas(); };
}

async function renderDevices() {
  const d = await api("devices_list");
  $("#content").innerHTML = `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Connected Devices (${(d.clients || []).length})</h3>
          <p class="card-sub">Pause internet or toggle VPN routing individually for every connected device.</p>
        </div>
        <span class="chip chip-neutral">VPN Mode: ${d.vpn_routing === "selected" ? "Selected Only" : "All Devices"}</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Device</th><th>IP</th><th>MAC</th><th>Use VPN</th><th>Internet</th></tr></thead>
          <tbody>
            ${!(d.clients || []).length ? `<tr><td colspan="5" class="card-sub">No active DHCP clients yet.</td></tr>` :
              d.clients.map((c) => `<tr>
                <td><strong>${esc(c.hostname || "Unknown")}</strong></td>
                <td><code>${esc(c.ip)}</code></td>
                <td><code>${esc(c.mac)}</code></td>
                <td>
                  <label class="switch"><input type="checkbox" class="dev-vpn" data-mac="${esc(c.mac)}" ${c.vpn ? "checked" : ""}><span class="slider"></span></label>
                </td>
                <td>
                  <button type="button" class="btn ${c.blocked ? "btn-tonal" : "btn-danger"} btn-sm dev-blk" data-mac="${esc(c.mac)}" data-block="${!c.blocked}">${c.blocked ? "Unpause" : "Pause"}</button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  $("#content").querySelectorAll(".dev-vpn").forEach((inp) => {
    inp.onchange = async () => {
      await api("device_vpn_toggle", { mac: inp.dataset.mac, vpn: inp.checked });
      toast(inp.checked ? "VPN enabled for device" : "VPN bypassed for device");
    };
  });
  $("#content").querySelectorAll(".dev-blk").forEach((btn) => {
    btn.onclick = async () => {
      const blk = btn.dataset.block === "true";
      await api("device_toggle", { mac: btn.dataset.mac, block: blk });
      toast(blk ? "Device internet paused" : "Device internet restored");
      renderDevices();
    };
  });
}

async function renderParental() {
  const [p, d] = await Promise.all([api("parental_list"), api("devices_list")]);
  const clients = d.clients || [];
  $("#content").innerHTML = `
    <div class="card">
      <h3 class="card-title">Add Bedtime / Access Schedule</h3>
      <p class="card-sub">Automatically pause internet for a device during specific hours (supports overnight windows like 22:00–07:00).</p>
      <form id="parental-form" class="form-row" style="margin-top:12px">
        ${clients.length ? `<label class="m3-field"><span>Pick Device</span><select id="p-pick"><option value="">Custom MAC…</option>${clients.map((c) => `<option value="${esc(c.mac)}">${esc(c.hostname || c.ip)} (${esc(c.mac)})</option>`).join("")}</select></label>` : ""}
        <label class="m3-field"><span>Device MAC</span><input id="p-mac" placeholder="AA:BB:CC:DD:EE:FF" required /></label>
        <label class="m3-field" style="max-width:130px"><span>Pause From</span><input id="p-start" type="time" value="22:00" required /></label>
        <label class="m3-field" style="max-width:130px"><span>Until</span><input id="p-end" type="time" value="07:00" required /></label>
        <button type="submit" class="btn btn-filled">Save Rule</button>
      </form>
    </div>
    <div class="card">
      <h3 class="card-title" style="margin-bottom:10px">Active Schedules</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Device MAC</th><th>Paused Window</th><th></th></tr></thead>
          <tbody>
            ${!(p.rules || []).length ? `<tr><td colspan="3" class="card-sub">No schedules configured.</td></tr>` :
              p.rules.map((r) => `<tr>
                <td><code>${esc(r.mac)}</code></td>
                <td>${esc(r.start)} – ${esc(r.end)}</td>
                <td><button type="button" class="btn btn-danger btn-sm par-del" data-mac="${esc(r.mac)}">Delete</button></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  if ($("#p-pick")) $("#p-pick").onchange = () => { if ($("#p-pick").value) $("#p-mac").value = $("#p-pick").value; };
  $("#parental-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("parental_add", { mac: $("#p-mac").value.trim(), start: $("#p-start").value, end: $("#p-end").value });
    toast("Parental schedule saved");
    renderParental();
  };
  $("#content").querySelectorAll(".par-del").forEach((b) => {
    b.onclick = async () => { await api("parental_remove", { mac: b.dataset.mac }); toast("Schedule removed"); renderParental(); };
  });
}

function renderSystem(s) {
  const ar = s.autoreboot || { enabled: false, freq: "weekly", time: "04:00", day: "0" };
  $("#content").innerHTML = `
    <div class="grid grid-2">
      <div class="card">
        <h3 class="card-title">Hardware Switch &amp; Status LED</h3>
        <p class="card-sub">Configure the physical toggle switch next to Reset and the front LED.</p>
        <div style="margin-top:14px">
          <label class="m3-field">
            <span>Physical Toggle Switch Function</span>
            <select id="sw-action">
              <option value="vpn" ${s.switch_action === "vpn" ? "selected" : ""}>Toggle VPN Client (On / Off)</option>
              <option value="wifi" ${s.switch_action === "wifi" ? "selected" : ""}>Toggle Broadcast WiFi (On / Off)</option>
              <option value="adblock" ${s.switch_action === "adblock" ? "selected" : ""}>Toggle AdBlock (On / Off)</option>
              <option value="led" ${s.switch_action === "led" ? "selected" : ""}>Toggle LEDs (Stealth Mode)</option>
              <option value="none" ${s.switch_action === "none" ? "selected" : ""}>Disabled</option>
            </select>
          </label>
          <div class="switch-row">
            <div><strong>Turn Off Status LED (Stealth Mode)</strong><div class="card-sub">When off, LED glows solid white once setup &amp; online</div></div>
            <label class="switch"><input id="led-off" type="checkbox" ${s.led_mode === "off" ? "checked" : ""}><span class="slider"></span></label>
          </div>
          <button class="btn btn-filled" id="hw-save-btn" style="margin-top:12px">Save Hardware Settings</button>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">Smart Auto-Restart</h3>
        <p class="card-sub">Automatically reboot on a schedule to keep memory and connections fresh.</p>
        <div class="switch-row" style="margin-top:8px">
          <div><strong>Enable Scheduled Auto-Restart</strong></div>
          <label class="switch"><input id="ar-en" type="checkbox" ${ar.enabled ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <div class="form-row" style="margin-top:12px">
          <label class="m3-field"><span>Frequency</span>
            <select id="ar-freq">
              <option value="daily" ${ar.freq === "daily" ? "selected" : ""}>Every Day</option>
              <option value="weekly" ${ar.freq === "weekly" ? "selected" : ""}>Every Week</option>
              <option value="monthly" ${ar.freq === "monthly" ? "selected" : ""}>Every Month</option>
            </select>
          </label>
          <label class="m3-field" id="ar-dow-wrap" ${ar.freq === "weekly" ? "" : "hidden"}><span>Day of Week</span>
            <select id="ar-dow">
              ${["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map((d, i) => `<option value="${i}" ${String(ar.day) === String(i) ? "selected" : ""}>${d}</option>`).join("")}
            </select>
          </label>
          <label class="m3-field" id="ar-dom-wrap" ${ar.freq === "monthly" ? "" : "hidden"}><span>Day of Month</span>
            <input id="ar-dom" type="number" min="1" max="28" value="${esc(ar.freq === "monthly" ? (ar.day || 1) : 1)}" />
          </label>
          <label class="m3-field" style="max-width:130px"><span>Time</span><input id="ar-time" type="time" value="${esc(ar.time || "04:00")}" /></label>
        </div>
        <button class="btn btn-filled" id="ar-save-btn" style="margin-top:12px">Save Schedule</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Firmware Update</h3>
          <p class="card-sub">Installed: <strong>HenryRouter ${esc(s.version || "v2.0.0")}</strong> · GitHub: <code>${GH_REPO}</code></p>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
        <button class="btn btn-filled" id="gh-check-btn">Check GitHub Updates</button>
        <button class="btn btn-tonal" id="gh-install-btn" hidden>Install Update Now</button>
        <label class="btn btn-outlined" style="cursor:pointer">
          Upload &amp; Flash .bin
          <input type="file" id="fw-file" accept=".bin" hidden />
        </label>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;color:var(--md-on-surface-variant)">
          <input type="checkbox" id="fw-keep" checked /> Keep settings
        </label>
      </div>
      <p id="fw-status" class="card-sub" style="margin-top:12px"></p>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h3 class="card-title">Admin Password</h3>
        <form id="pw-form" style="margin-top:12px">
          <label class="m3-field"><span>New Password</span><input id="new-pw" type="password" minlength="4" required /></label>
          <button type="submit" class="btn btn-filled">Update Password</button>
        </form>
      </div>
      <div class="card">
        <h3 class="card-title">Router Actions</h3>
        <p class="card-sub">Hostname: <code>${esc(s.hostname || "router")}.local</code></p>
        <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
          <button class="btn btn-tonal" id="rerun-wiz-btn">Run Setup Wizard</button>
          <button class="btn btn-danger" id="reboot-btn">Reboot Router</button>
        </div>
      </div>
    </div>
  `;

  $("#hw-save-btn").onclick = async () => {
    await api("hardware_settings", { switch_action: $("#sw-action").value, led_mode: $("#led-off").checked ? "off" : "auto" });
    toast("Hardware & LED settings saved");
  };
  $("#ar-freq").onchange = () => {
    const f = $("#ar-freq").value;
    $("#ar-dow-wrap").hidden = f !== "weekly";
    $("#ar-dom-wrap").hidden = f !== "monthly";
  };
  $("#ar-save-btn").onclick = async () => {
    const freq = $("#ar-freq").value;
    const day = freq === "weekly" ? $("#ar-dow").value : (freq === "monthly" ? $("#ar-dom").value : "0");
    await api("autoreboot_save", { enabled: $("#ar-en").checked, freq, time: $("#ar-time").value, day });
    toast("Auto-restart schedule saved");
  };

  let latestAssetUrl = "";
  $("#gh-check-btn").onclick = async () => {
    $("#fw-status").textContent = "Checking GitHub Releases…";
    $("#gh-install-btn").hidden = true;
    try {
      const res = await fetch(`https://api.github.com/repos/${GH_REPO}/releases/latest`);
      if (!res.ok) throw new Error("Failed to reach GitHub API");
      const rel = await res.json();
      const asset = (rel.assets || []).find((a) => a.name.endsWith(".bin"));
      const cur = s.version || "v2.0.0";
      if (asset) {
        latestAssetUrl = asset.browser_download_url;
        $("#fw-status").textContent = rel.tag_name === cur
          ? `You are up to date (${rel.tag_name}).`
          : `Update available: ${rel.tag_name} (${(asset.size / 1048576).toFixed(2)} MB)`;
        $("#gh-install-btn").hidden = false;
        $("#gh-install-btn").textContent = rel.tag_name === cur ? `Reinstall ${rel.tag_name}` : `Install ${rel.tag_name}`;
      } else {
        $("#fw-status").textContent = `Latest release ${rel.tag_name} has no .bin asset.`;
      }
    } catch (ex) { $("#fw-status").textContent = ex.message; }
  };

  $("#gh-install-btn").onclick = async () => {
    if (!latestAssetUrl || !confirm("Download and flash firmware from GitHub now? Do not unplug power!")) return;
    $("#gh-install-btn").disabled = true;
    $("#fw-status").textContent = "Downloading & verifying on router… (takes ~15–30 seconds)";
    try {
      await api("firmware_update_github", { url: latestAssetUrl });
      $("#fw-status").textContent = "Flashing & rebooting! Wait ~2 minutes then refresh.";
      toast("Firmware flashing started!");
    } catch (ex) {
      $("#fw-status").textContent = `Error: ${ex.message}`;
      $("#gh-install-btn").disabled = false;
    }
  };

  $("#fw-file").onchange = async () => {
    const f = $("#fw-file").files[0];
    if (!f || !confirm(`Upload and flash ${f.name} (${(f.size / 1048576).toFixed(2)} MB)? Do not unplug power!`)) return;
    const keep = $("#fw-keep").checked ? "1" : "0";
    $("#fw-status").textContent = `Uploading ${f.name} to router…`;
    try {
      const res = await fetch(`${UPLOAD_API}?keep=${keep}`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${state.token}`, "Content-Type": "application/octet-stream" },
        body: f,
      });
      const r = await res.json();
      if (!res.ok || !r.ok) throw new Error(r.error || "Upload failed");
      $("#fw-status").textContent = "Firmware verified! Flashing & rebooting — wait ~2 minutes.";
      toast("Firmware flashing started!");
    } catch (ex) { $("#fw-status").textContent = `Error: ${ex.message}`; }
  };

  $("#pw-form").onsubmit = async (e) => { e.preventDefault(); await api("change_password", { password: $("#new-pw").value }); toast("Admin password updated"); };
  $("#rerun-wiz-btn").onclick = async () => { await api("setup_reset_wizard"); await enterApp(); };
  $("#reboot-btn").onclick = async () => { if (!confirm("Reboot router now?")) return; await api("reboot"); toast("Rebooting…"); };
}

/* Boot */
if (state.token) enterApp();
else showLogin();
