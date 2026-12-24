# HenryRouter

Custom OpenWrt firmware for the **Cudy TR1200 (AC1200 Travel Router)** featuring a lightweight, offline-ready **Google Material Design 3** web UI, VPN client/server with file import, content blocker, USB Mini NAS, WISP wireless extender with captive portal auto-popup helper, devices manager, and parental controls.

## Features

- **Modern Material Design 3 UI** served at `http://router.local` (default login: `admin` / `admin`), light & dark theme, zero external CDN dependencies.
- **First-Launch Setup WiFi**: Automatically opens **`HenryRouter-Setup`** (open / no password) on first boot.
- **Internet Origin Modes**:
  - **Router Mode**: Ethernet WAN port to private WiFi.
  - **Wireless Extender / Travel Mode (WISP)**: Connect to another WiFi (including public WiFi with a captive portal) and broadcast your own custom SSID.
  - **Captive Portal Helper**: Detects upstream captive portals and lets the first connected device auto-pop the login page.
- **VPN (Client & Server)**: WireGuard and OpenVPN support with drag-and-drop / file import for `.conf` and `.ovpn` files.
- **Content Blocker**: Domain blocking via `dnsmasq` and IP blocking via `nftables`.
- **Mini NAS**: USB storage detection, mount/unmount, and Samba (`ksmbd`) file sharing (`\\router.local\share`).
- **Devices Manager**: View active DHCP clients and pause/unpause internet per device.
- **Parental Controls**: Per-device scheduled pause windows (supports overnight schedules like `22:00`–`07:00`).

## Target Hardware

- **Cudy TR1200** (`ramips/mt76x8`, 16 MB SPI NOR Flash, 128 MB RAM, USB-A 2.0 + USB-C power)

## Project Structure

```
HenryRouter/
├── webui/                  # Material Design 3 SPA (HTML/CSS/JS)
├── rootfs/
│   ├── etc/uci-defaults/   # 99-henryrouter first-boot setup
│   ├── usr/bin/            # henryrouter-captive, henryrouter-parental
│   └── www/cgi-bin/api     # OpenWrt native CGI API (POSIX ash)
└── build-firmware.sh       # OpenWrt ImageBuilder script
```

## Building the Firmware

```bash
./build-firmware.sh
```

The script downloads the official OpenWrt `24.10.0` ImageBuilder for `ramips/mt76x8`, bundles WireGuard, OpenVPN, USB/ksmbd NAS packages, `dnsmasq`, `nftables`, and the HenryRouter overlay, and outputs the flashable `cudy_tr1200-v1` `sysupgrade.bin` under `build/`.

## Default Access

| Setting | Value |
| --- | --- |
| Setup WiFi | `HenryRouter-Setup` (no password) |
| Web UI URL | `http://router.local` (`192.168.8.1`) |
| Username | `admin` |
| Password | `admin` |
