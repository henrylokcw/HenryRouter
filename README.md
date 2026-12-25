# HenryRouter v2.0

Custom OpenWrt 24.10 firmware for the **Cudy TR1200 (AC1200 Travel Router)** featuring a lightweight, offline-ready **Google Material Design 3** web UI with unified Material Symbols SVG icons, a first-time setup wizard, hardware toggle switch & LED control, smart auto-restart, saved WiFi auto-connect (including WPA2-Enterprise & hidden WiFi), VPN client/server with named profiles & per-device routing, AdBlock + Content Blocker, USB Mini NAS, and parental controls.

## Features

- **First-Time Setup Wizard**: Automatically guides you through Admin Password, Internet Origin, WiFi Broadcast, and optional VPN on first login (and can be re-run anytime from System).
- **Modern Material Design 3 UI**: Served at `http://router.local` (`192.168.8.1`), light & dark themes, crisp unified Material Symbols SVG icons, zero external CDN dependencies (~40 KB total).
- **Hardware Toggle Switch Control**: Assign the TR1200's physical slide switch (next to Reset) to toggle **VPN**, **WiFi**, **AdBlock**, **LEDs (Stealth Mode)**, or disable it.
- **Smart Status LED**: Automatically switches to **solid white** once setup is complete and online, or **off** (Stealth Mode) in System settings.
- **Smart Auto-Restart**: Schedule automatic reboots **Daily**, **Weekly**, or **Monthly** at your chosen time.
- **Internet Origin & Saved WiFi Auto-Connect**:
  - Router (WAN) or Wireless Extender (WISP)
  - Supports **Open / Captive Portal**, **WPA2/WPA3-PSK**, **WPA2-Enterprise (School WiFi username + password via `wpad-mbedtls`)**, and **Hidden WiFi**
  - Saved WiFi Networks list (show/edit password, connect, delete) with automatic switching when in range (e.g. Home ↔ School)
- **VPN (WireGuard & OpenVPN)**:
  - Save multiple named `.conf` / `.ovpn` profiles and switch in 1 click
  - Policy-based routing (`nftables` + routing table `200`) with **per-device VPN toggle** on the Devices page
  - Built-in WireGuard Server
- **AdBlock & Content Blocker**: Built-in default ad/tracker blocklist, custom `.txt`/hosts file upload, manual domain & IP rules, and optional DNS Hijack.
- **Mini NAS**: USB storage mount/unmount & Samba (`ksmbd`) file sharing (`\\router.local\share`).
- **In-Browser Firmware Updates**: Live version display, **1-click GitHub Release updater**, and **direct browser `.bin` upload & flash**.

## Building

```bash
./build-firmware.sh
```

## Default Access

| Setting | Value |
| --- | --- |
| First-Boot Setup WiFi | `HenryRouter-Setup` (no password) |
| Web UI URL | `http://router.local` (`192.168.8.1`) |
| Default Login | `admin` / `admin` |
