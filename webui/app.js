/* HenryRouter SPA — talks to /cgi-bin/api */
const API = "/cgi-bin/api";

const PAGES = [
  { id: "dashboard", label: "Dashboard", icon: "◉", sub: "System overview & live status" },
  { id: "origin",    label: "Internet Origin", icon: "🌐", sub: "Router (WAN) or Wireless Extender + Captive Portal" },
  { id: "wifi",      label: "WiFi", icon: "📶", sub: "SSIDs, security & first-boot setup network" },
  { id: "vpn",       label: "VPN", icon: "🛡", sub: "WireGuard & OpenVPN client / server with file import" },
  { id: "blocker",   label: "Content Blocker", icon: "⊘", sub: "Block domains & IP addresses network-wide" },
  { id: "nas",       label: "Mini NAS", icon: "💾", sub: "USB storage & Samba (SMB) file sharing" },
  { id: "devices",   label: "Devices", icon: "💻", sub: "Connected clients & quick internet pause" },
  { id: "parental",  label: "Parental Controls", icon: "⏰", sub: "Schedules & per-device access rules" },
  { id: "system",    label: "System", icon: "⚙", sub: "Password, hostname, reboot & backup" },
];

let state = {
  token: localStorage.getItem("hr_token") || "",
  page: "dashboard",
  data: null,
};

const $ = (s, r = document) => r.querySelector(s);

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function toast(msg, ms = 2800) {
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
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401 && action !== "login") {
    logout();
    throw new Error("Session expired");
  }
  const data = await res.json().catch(() => ({ ok: false, error: "Invalid JSON response" }));
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

/* Theme */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("hr_theme", theme);
  const icon = $("#theme-icon");
  if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
}
applyTheme(localStorage.getItem("hr_theme") || "light");

/* Auth */
function showLogin() {
  $("#login-view").hidden = false;
  $("#app-shell").hidden = true;
}
function showApp() {
  $("#login-view").hidden = true;
  $("#app-shell").hidden = false;
  renderNav();
  loadPage(state.page);
}
function logout() {
  state.token = "";
  localStorage.removeItem("hr_token");
  showLogin();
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
    showApp();
  } catch (ex) {
    err.textContent = ex.message || "Invalid credentials";
    err.hidden = false;
  }
});

$("#logout-btn").addEventListener("click", logout);
$("#theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});
$("#menu-btn").addEventListener("click", () => $(".nav-rail").classList.toggle("open"));
$("#refresh-btn").addEventListener("click", () => loadPage(state.page));

function renderNav() {
  $("#nav-links").innerHTML = PAGES.map((p) => `
    <button class="nav-item ${state.page === p.id ? "active" : ""}" data-page="${p.id}">
      <span class="nav-icon">${p.icon}</span>
      <span>${p.label}</span>
    </button>
  `).join("");
  $("#nav-links").querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.page = btn.dataset.page;
      $(".nav-rail").classList.remove("open");
      renderNav();
      loadPage(state.page);
    });
  });
}

async function loadPage(pageId) {
  const meta = PAGES.find((p) => p.id === pageId) || PAGES[0];
  $("#page-title").textContent = meta.label;
  $("#page-subtitle").textContent = meta.sub;
  const content = $("#content");
  content.innerHTML = `<div class="card"><p class="card-sub">Loading…</p></div>`;
  try {
    const status = await api("status");
    state.data = status;
    const chip = $("#status-chip");
    chip.textContent = status.online ? "● Online" : "● No Uplink";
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

/* ---------- Pages ---------- */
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
        <div class="card-sub">Active DHCP / ARP clients</div>
      </div>
      <div class="card">
        <div class="stat-label">VPN Status</div>
        <div class="stat-value">${s.vpn_active ? "Active" : "Off"}</div>
        <div class="card-sub">${esc(s.vpn_summary || "WireGuard / OpenVPN ready")}</div>
      </div>
      <div class="card">
        <div class="stat-label">Memory &amp; Uptime</div>
        <div class="stat-value">${esc(s.mem_used_pct ?? "—")}%</div>
        <div class="card-sub">Up ${esc(s.uptime || "—")}</div>
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Wireless Networks</h3>
            <p class="card-sub">2.4 GHz &amp; 5 GHz Access Points</p>
          </div>
          <button class="btn btn-tonal btn-sm" onclick="go('wifi')">Configure</button>
        </div>
        <div class="switch-row">
          <div><strong>2.4 GHz AP</strong><div class="card-sub">${esc(s.wifi_24_ssid || "HenryRouter-Setup")}</div></div>
          <span class="chip chip-online">${esc(s.wifi_24_enc || "open")}</span>
        </div>
        <div class="switch-row">
          <div><strong>5 GHz AP</strong><div class="card-sub">${esc(s.wifi_5_ssid || "HenryRouter-5G")}</div></div>
          <span class="chip chip-neutral">${esc(s.wifi_5_enc || "psk2")}</span>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Quick Services</h3>
            <p class="card-sub">Content blocker &amp; Mini NAS</p>
          </div>
        </div>
        <div class="switch-row">
          <div><strong>Content Blocker</strong><div class="card-sub">${esc(s.blocked_count ?? 0)} blocked rules</div></div>
          <button class="btn btn-tonal btn-sm" onclick="go('blocker')">Manage</button>
        </div>
        <div class="switch-row">
          <div><strong>USB Mini NAS</strong><div class="card-sub">${s.nas_mounted ? "Drive mounted" : "No USB drive detected"}</div></div>
          <button class="btn btn-tonal btn-sm" onclick="go('nas')">Open</button>
        </div>
      </div>
    </div>
  `;
}

window.go = (id) => { state.page = id; renderNav(); loadPage(id); };

async function renderOrigin(s) {
  const mode = s.mode === "wisp" ? "wisp" : "router";
  $("#content").innerHTML = `
    <div class="grid grid-2">
      <div class="card mode-card ${mode === "router" ? "active" : ""}" id="mode-router">
        <h3 class="card-title">Router Mode (WAN Port)</h3>
        <p class="card-sub">Plug your modem or Ethernet cable into the WAN port and broadcast your own WiFi SSID.</p>
      </div>
      <div class="card mode-card ${mode === "wisp" ? "active" : ""}" id="mode-wisp">
        <h3 class="card-title">Wireless Extender / Travel Mode (WISP)</h3>
        <p class="card-sub">Connect to another WiFi (including public WiFi with a captive portal) and re-broadcast your own private SSID.</p>
      </div>
    </div>

    <div class="card" id="wisp-panel" ${mode === "wisp" ? "" : "hidden"}>
      <div class="card-header">
        <div>
          <h3 class="card-title">Upstream WiFi &amp; Captive Portal</h3>
          <p class="card-sub">Scan nearby networks and connect. Captive portal helper pops up the login page on your first connected device automatically.</p>
        </div>
        <button class="btn btn-tonal btn-sm" id="scan-btn">Scan WiFi</button>
      </div>
      <div id="scan-results" class="table-wrap" style="margin-bottom:14px"></div>
      <form id="wisp-form">
        <div class="form-row">
          <label class="m3-field"><span>Upstream SSID</span><input id="wisp-ssid" value="${esc(s.wisp_ssid || "")}" required /></label>
          <label class="m3-field"><span>Password (leave blank for open/captive)</span><input id="wisp-key" type="password" /></label>
        </div>
        <div class="switch-row">
          <div>
            <strong>Auto-popup Captive Portal</strong>
            <div class="card-sub">Redirects first connected device to the public WiFi's login page just like connecting directly.</div>
          </div>
          <label class="switch"><input id="captive-toggle" type="checkbox" ${s.captive_helper ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap">
          <button type="submit" class="btn btn-filled">Connect &amp; Save</button>
          <button type="button" class="btn btn-outlined" id="captive-check-btn">Check Captive Portal</button>
        </div>
      </form>
    </div>

    <div class="card" id="router-panel" ${mode === "router" ? "" : "hidden"}>
      <h3 class="card-title">WAN Port Active</h3>
      <p class="card-sub">Ethernet WAN uses DHCP by default. Current WAN IP: <strong>${esc(s.wan_ip || "Disconnected")}</strong></p>
      <button class="btn btn-filled" id="apply-router-btn" style="margin-top:10px">Apply Router Mode</button>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Saved WiFi Networks</h3>
          <p class="card-sub">Auto-connects when in range. Show or update passwords anytime.</p>
        </div>
      </div>
      <div id="saved-wifi-list" class="table-wrap"></div>
    </div>
  `;

  async function loadSavedWifi() {
    try {
      const r = await api("wifi_profiles_list");
      const list = r.profiles || [];
      if (!list.length) {
        $("#saved-wifi-list").innerHTML = `<p class="card-sub">No saved WiFi networks yet.</p>`;
        return;
      }
      $("#saved-wifi-list").innerHTML = `<table><thead><tr><th>SSID</th><th>Security</th><th>Password</th><th></th></tr></thead><tbody>` +
        list.map((p, i) => `<tr>
          <td><strong>${esc(p.ssid)}</strong></td>
          <td>${esc(p.security || "psk2")}</td>
          <td><input type="password" id="spw-${i}" value="${esc(p.password || "")}" style="width:140px;padding:6px 8px;border-radius:8px;border:1px solid var(--md-outline)" /></td>
          <td style="display:flex;gap:6px">
            <button class="btn btn-tonal btn-sm" onclick="toggleShowPw(${i})">Show</button>
            <button class="btn btn-filled btn-sm" onclick="saveProfilePw('${esc(p.ssid)}','${esc(p.security)}','${esc(p.identity)}',${i})">Save</button>
            <button class="btn btn-danger btn-sm" onclick="delProfile('${esc(p.ssid)}')">Delete</button>
          </td>
        </tr>`).join("") + `</tbody></table>`;
    } catch (ex) {
      $("#saved-wifi-list").innerHTML = `<p class="form-error">${esc(ex.message)}</p>`;
    }
  }
  window.toggleShowPw = (i) => {
    const el = $(`#spw-${i}`);
    el.type = el.type === "password" ? "text" : "password";
  };
  window.saveProfilePw = async (ssid, security, identity, i) => {
    await api("wifi_profiles_save", { ssid, security, identity, password: $(`#spw-${i}`).value });
    toast(`Updated password for ${ssid}`);
  };
  window.delProfile = async (ssid) => {
    await api("wifi_profiles_delete", { ssid });
    toast(`Removed ${ssid}`);
    loadSavedWifi();
  };
  loadSavedWifi();

  $("#mode-router").onclick = () => {
    $("#mode-router").classList.add("active");
    $("#mode-wisp").classList.remove("active");
    $("#router-panel").hidden = false;
    $("#wisp-panel").hidden = true;
  };
  $("#mode-wisp").onclick = () => {
    $("#mode-wisp").classList.add("active");
    $("#mode-router").classList.remove("active");
    $("#wisp-panel").hidden = false;
    $("#router-panel").hidden = true;
  };
  $("#apply-router-btn").onclick = async () => {
    await api("set_mode", { mode: "router" });
    toast("Switched to Router (WAN) mode");
  };
  $("#scan-btn").onclick = async () => {
    $("#scan-results").innerHTML = `<p class="card-sub">Scanning…</p>`;
    try {
      const r = await api("wifi_scan");
      if (!r.networks?.length) {
        $("#scan-results").innerHTML = `<p class="card-sub">No networks found.</p>`;
        return;
      }
      $("#scan-results").innerHTML = `<table><thead><tr><th>SSID</th><th>Signal</th><th>Security</th><th></th></tr></thead><tbody>` +
        r.networks.map((n) => `<tr>
          <td><strong>${esc(n.ssid)}</strong></td>
          <td>${esc(n.signal)} dBm</td>
          <td>${esc(n.encryption)}</td>
          <td><button class="btn btn-tonal btn-sm" onclick="pickSsid('${esc(n.ssid)}')">Select</button></td>
        </tr>`).join("") + `</tbody></table>`;
    } catch (ex) {
      $("#scan-results").innerHTML = `<p class="form-error">${esc(ex.message)}</p>`;
    }
  };
  window.pickSsid = (ssid) => { $("#wisp-ssid").value = ssid; toast(`Selected ${ssid}`); };
  $("#wisp-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("set_mode", {
      mode: "wisp",
      ssid: $("#wisp-ssid").value.trim(),
      key: $("#wisp-key").value,
      captive_helper: $("#captive-toggle").checked,
    });
    toast("WISP Extender mode saved & applying…");
  };
  $("#captive-check-btn").onclick = async () => {
    const r = await api("captive_check");
    toast(r.captive ? `Captive portal detected: ${r.url || "login required"}` : "No captive portal — internet is open!");
  };
}

function renderWifi(s) {
  $("#content").innerHTML = `
    <div class="card">
      <h3 class="card-title">Broadcast WiFi Settings</h3>
      <p class="card-sub">On first boot, the router automatically opens <code>HenryRouter-Setup</code> with no password so you can visit <code>http://router.local</code>.</p>
      <form id="wifi-form" style="margin-top:16px">
        <div class="form-row">
          <label class="m3-field"><span>2.4 GHz SSID</span><input id="w24-ssid" value="${esc(s.wifi_24_ssid || "HenryRouter-Setup")}" required /></label>
          <label class="m3-field"><span>2.4 GHz Password (empty = open)</span><input id="w24-key" type="password" placeholder="Leave blank for open" /></label>
        </div>
        <div class="form-row" style="margin-top:12px">
          <label class="m3-field"><span>5 GHz SSID</span><input id="w5-ssid" value="${esc(s.wifi_5_ssid || "HenryRouter-5G")}" /></label>
          <label class="m3-field"><span>5 GHz Password</span><input id="w5-key" type="password" placeholder="Minimum 8 characters" /></label>
        </div>
        <button type="submit" class="btn btn-filled" style="margin-top:16px">Save &amp; Apply WiFi</button>
      </form>
    </div>
  `;
  $("#wifi-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("set_wifi", {
      ssid_24: $("#w24-ssid").value.trim(),
      key_24: $("#w24-key").value,
      ssid_5: $("#w5-ssid").value.trim(),
      key_5: $("#w5-key").value,
    });
    toast("WiFi settings updated!");
  };
}

async function renderVpn() {
  const v = await api("vpn_status");
  $("#content").innerHTML = `
    <div class="grid grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">VPN Client</h3>
            <p class="card-sub">Import a WireGuard (<code>.conf</code>) or OpenVPN (<code>.ovpn</code>) file</p>
          </div>
          <span class="chip ${v.client_running ? "chip-online" : "chip-neutral"}">${v.client_running ? "Connected" : "Stopped"}</span>
        </div>
        <label class="m3-field">
          <span>Protocol</span>
          <select id="vpn-proto">
            <option value="wireguard" ${v.client_proto === "wireguard" ? "selected" : ""}>WireGuard (.conf)</option>
            <option value="openvpn" ${v.client_proto === "openvpn" ? "selected" : ""}>OpenVPN (.ovpn)</option>
          </select>
        </label>
        <div class="dropzone" id="vpn-drop">
          <strong>Click or drag a .conf / .ovpn file here</strong>
          <div class="card-sub" id="vpn-file-name">No file selected</div>
          <input type="file" id="vpn-file" accept=".conf,.ovpn,.txt" hidden />
        </div>
        <label class="m3-field" style="margin-top:12px">
          <span>Or paste config</span>
          <textarea id="vpn-config" rows="6" placeholder="[Interface]&#10;PrivateKey = ..."></textarea>
        </label>
        <div style="display:flex; gap:10px; flex-wrap:wrap">
          <button class="btn btn-filled" id="vpn-import-btn">Import &amp; Start</button>
          <button class="btn btn-outlined" id="vpn-stop-btn">Stop Client</button>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">VPN Server (WireGuard)</h3>
            <p class="card-sub">Connect securely back to your home router from anywhere</p>
          </div>
          <span class="chip ${v.server_running ? "chip-online" : "chip-neutral"}">${v.server_running ? "Running" : "Stopped"}</span>
        </div>
        <div class="form-row">
          <label class="m3-field"><span>Listen Port</span><input id="wgs-port" type="number" value="${esc(v.server_port || 51820)}" /></label>
          <label class="m3-field"><span>Tunnel Subnet</span><input id="wgs-subnet" value="${esc(v.server_subnet || "10.66.66.1/24")}" /></label>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px">
          <button class="btn btn-filled" id="wgs-start-btn">${v.server_running ? "Restart Server" : "Enable Server"}</button>
          <button class="btn btn-outlined" id="wgs-stop-btn">Disable Server</button>
        </div>
        <p class="card-sub" style="margin-top:14px">Public Key: <code>${esc(v.server_pubkey || "Generated on enable")}</code></p>
      </div>
    </div>
  `;

  const drop = $("#vpn-drop");
  const fileInput = $("#vpn-file");
  drop.onclick = () => fileInput.click();
  drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("drag"); };
  drop.ondragleave = () => drop.classList.remove("drag");
  drop.ondrop = (e) => {
    e.preventDefault();
    drop.classList.remove("drag");
    const f = e.dataTransfer.files[0];
    if (f) readVpnFile(f);
  };
  fileInput.onchange = () => { if (fileInput.files[0]) readVpnFile(fileInput.files[0]); };

  function readVpnFile(f) {
    $("#vpn-file-name").textContent = f.name;
    if (f.name.endsWith(".ovpn")) $("#vpn-proto").value = "openvpn";
    else if (f.name.endsWith(".conf")) $("#vpn-proto").value = "wireguard";
    const reader = new FileReader();
    reader.onload = () => { $("#vpn-config").value = reader.result; };
    reader.readAsText(f);
  }

  $("#vpn-import-btn").onclick = async () => {
    const content = $("#vpn-config").value.trim();
    if (!content) return toast("Please upload or paste a VPN config first");
    await api("vpn_import", { proto: $("#vpn-proto").value, config: content });
    toast("VPN config imported & starting!");
    renderVpn();
  };
  $("#vpn-stop-btn").onclick = async () => { await api("vpn_stop"); toast("VPN client stopped"); renderVpn(); };
  $("#wgs-start-btn").onclick = async () => {
    await api("vpn_server_start", { port: $("#wgs-port").value, subnet: $("#wgs-subnet").value });
    toast("WireGuard server started");
    renderVpn();
  };
  $("#wgs-stop-btn").onclick = async () => { await api("vpn_server_stop"); toast("WireGuard server stopped"); renderVpn(); };
}

async function renderBlocker() {
  const b = await api("blocker_list");
  $("#content").innerHTML = `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Add Domain or IP Rule</h3>
          <p class="card-sub">Domains are blocked via DNS (<code>dnsmasq</code>). IP addresses are dropped via <code>nftables</code>.</p>
        </div>
        <span class="chip ${b.enabled ? "chip-online" : "chip-neutral"}">${b.enabled ? "Active" : "Paused"}</span>
      </div>
      <form id="block-form" class="form-row">
        <label class="m3-field"><span>Domain or IP</span><input id="block-target" placeholder="example.com or 1.2.3.4" required /></label>
        <label class="m3-field" style="max-width:160px">
          <span>Type</span>
          <select id="block-type"><option value="domain">Domain</option><option value="ip">IP Address</option></select>
        </label>
        <button type="submit" class="btn btn-filled">Block</button>
      </form>
    </div>

    <div class="card">
      <h3 class="card-title" style="margin-bottom:10px">Blocked Entries (${(b.rules || []).length})</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Target</th><th>Type</th><th></th></tr></thead>
          <tbody>
            ${(b.rules || []).length === 0 ? `<tr><td colspan="3" class="card-sub">No blocked entries yet.</td></tr>` :
              b.rules.map((r) => `<tr>
                <td><code>${esc(r.target)}</code></td>
                <td>${esc(r.type)}</td>
                <td><button class="btn btn-danger btn-sm" onclick="unblock('${esc(r.target)}','${esc(r.type)}')">Remove</button></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  $("#block-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("blocker_add", { target: $("#block-target").value.trim(), type: $("#block-type").value });
    toast("Added block rule");
    renderBlocker();
  };
  window.unblock = async (target, type) => {
    await api("blocker_remove", { target, type });
    toast("Removed rule");
    renderBlocker();
  };
}

async function renderNas() {
  const n = await api("nas_status");
  $("#content").innerHTML = `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">USB Mini NAS (SMB / ksmbd)</h3>
          <p class="card-sub">Share files on your plugged-in USB drive over <code>\\\\router.local\\${esc(n.share_name || "share")}</code></p>
        </div>
        <span class="chip ${n.enabled ? "chip-online" : "chip-neutral"}">${n.enabled ? "Sharing On" : "Sharing Off"}</span>
      </div>
      <div class="switch-row">
        <div><strong>Detected USB Device</strong><div class="card-sub">${esc(n.device || "None detected — plug a FAT32/exFAT/ext4 USB drive into the USB-A port")}</div></div>
        <button class="btn btn-tonal btn-sm" id="nas-mount-btn">${n.mounted ? "Unmount" : "Mount"}</button>
      </div>
      <form id="nas-form" style="margin-top:14px">
        <div class="form-row">
          <label class="m3-field"><span>Share Name</span><input id="nas-name" value="${esc(n.share_name || "share")}" required /></label>
          <label class="m3-field"><span>Mount Path</span><input id="nas-path" value="${esc(n.mount_path || "/mnt/usb")}" readonly /></label>
        </div>
        <div class="switch-row">
          <div><strong>Allow Guest Access (no password)</strong><div class="card-sub">Turn off to require router credentials</div></div>
          <label class="switch"><input id="nas-guest" type="checkbox" ${n.guest !== false ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <button type="submit" class="btn btn-filled" style="margin-top:14px">Save &amp; Enable Sharing</button>
      </form>
    </div>
  `;
  $("#nas-mount-btn").onclick = async () => {
    await api(n.mounted ? "nas_unmount" : "nas_mount");
    toast(n.mounted ? "USB drive unmounted" : "USB drive mounted");
    renderNas();
  };
  $("#nas-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("nas_save", { share_name: $("#nas-name").value.trim(), guest: $("#nas-guest").checked });
    toast("Mini NAS settings saved!");
    renderNas();
  };
}

async function renderDevices() {
  const d = await api("devices_list");
  $("#content").innerHTML = `
    <div class="card">
      <h3 class="card-title" style="margin-bottom:10px">Connected Devices (${(d.clients || []).length})</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Hostname</th><th>IP Address</th><th>MAC Address</th><th>Status</th><th></th></tr></thead>
          <tbody>
            ${(d.clients || []).length === 0 ? `<tr><td colspan="5" class="card-sub">No active DHCP clients yet.</td></tr>` :
              d.clients.map((c) => `<tr>
                <td><strong>${esc(c.hostname || "Unknown")}</strong></td>
                <td><code>${esc(c.ip)}</code></td>
                <td><code>${esc(c.mac)}</code></td>
                <td><span class="chip ${c.blocked ? "chip-error" : "chip-online"}">${c.blocked ? "Paused" : "Allowed"}</span></td>
                <td><button class="btn ${c.blocked ? "btn-tonal" : "btn-danger"} btn-sm" onclick="toggleDevice('${esc(c.mac)}', ${!c.blocked})">${c.blocked ? "Unpause" : "Pause"}</button></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  window.toggleDevice = async (mac, block) => {
    await api("device_toggle", { mac, block });
    toast(block ? "Device internet paused" : "Device internet restored");
    renderDevices();
  };
}

async function renderParental() {
  const p = await api("parental_list");
  $("#content").innerHTML = `
    <div class="card">
      <h3 class="card-title">Add Bedtime / Access Schedule</h3>
      <p class="card-sub">Automatically pause internet for a device during specific hours (24h format).</p>
      <form id="parental-form" class="form-row" style="margin-top:12px">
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
            ${(p.rules || []).length === 0 ? `<tr><td colspan="3" class="card-sub">No parental schedules configured.</td></tr>` :
              p.rules.map((r) => `<tr>
                <td><code>${esc(r.mac)}</code></td>
                <td>${esc(r.start)} – ${esc(r.end)}</td>
                <td><button class="btn btn-danger btn-sm" onclick="delParental('${esc(r.mac)}')">Delete</button></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  $("#parental-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("parental_add", { mac: $("#p-mac").value.trim(), start: $("#p-start").value, end: $("#p-end").value });
    toast("Parental schedule saved");
    renderParental();
  };
  window.delParental = async (mac) => {
    await api("parental_remove", { mac });
    toast("Schedule removed");
    renderParental();
  };
}

function renderSystem(s) {
  $("#content").innerHTML = `
    <div class="grid grid-2">
      <div class="card">
        <h3 class="card-title">Change Admin Password</h3>
        <p class="card-sub">Default password is <code>admin</code>. Change it after first setup.</p>
        <form id="pw-form" style="margin-top:14px">
          <label class="m3-field"><span>New Password</span><input id="new-pw" type="password" minlength="4" required /></label>
          <button type="submit" class="btn btn-filled">Update Password</button>
        </form>
      </div>
      <div class="card">
        <h3 class="card-title">Router Info &amp; Actions</h3>
        <p class="card-sub">Hostname: <code>${esc(s.hostname || "router")}.local</code> · Firmware: <strong>HenryRouter v1.1.0</strong></p>
        <div style="display:flex; gap:10px; margin-top:16px; flex-wrap:wrap">
          <button class="btn btn-danger" id="reboot-btn">Reboot Router</button>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Firmware Update</h3>
          <p class="card-sub">Upload a custom <code>.bin</code> image or check GitHub (<code>henrylokcw/HenryRouter</code>) for the latest release.</p>
        </div>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center">
        <button class="btn btn-tonal" id="gh-check-btn">Check GitHub Updates</button>
        <label class="btn btn-outlined" style="cursor:pointer">
          Upload .bin File
          <input type="file" id="fw-file" accept=".bin" hidden />
        </label>
        <span id="fw-status" class="card-sub"></span>
      </div>
    </div>
  `;
  $("#gh-check-btn").onclick = async () => {
    $("#fw-status").textContent = "Checking GitHub…";
    try {
      const res = await fetch("https://api.github.com/repos/henrylokcw/HenryRouter/releases/latest");
      if (!res.ok) throw new Error("No releases published yet on GitHub");
      const rel = await res.json();
      $("#fw-status").textContent = `Latest release: ${rel.tag_name || rel.name}`;
    } catch (ex) {
      $("#fw-status").textContent = ex.message;
    }
  };
  $("#fw-file").onchange = () => {
    const f = $("#fw-file").files[0];
    if (f) $("#fw-status").textContent = `Selected: ${f.name} (${(f.size / 1048576).toFixed(2)} MB) — flash via SSH: scp -O ${f.name} root@192.168.8.1:/tmp/henryrouter.bin`;
  };
  $("#pw-form").onsubmit = async (e) => {
    e.preventDefault();
    await api("change_password", { password: $("#new-pw").value });
    toast("Password updated!");
  };
  $("#reboot-btn").onclick = async () => {
    if (!confirm("Reboot the router now?")) return;
    await api("reboot");
    toast("Router is rebooting…");
  };
}

/* Boot */
if (state.token) showApp();
else showLogin();
