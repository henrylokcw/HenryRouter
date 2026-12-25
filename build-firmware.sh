#!/usr/bin/env bash
set -euo pipefail

# HenryRouter firmware build script for Cudy TR1200 (ramips/mt76x8)
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
BUILD_DIR="$ROOT_DIR/build"
OPENWRT_VER="${OPENWRT_VER:-24.10.0}"
TARGET="ramips"
SUBTARGET="mt76x8"
PROFILE="${PROFILE:-cudy_tr1200-v1}"

IB_NAME="openwrt-imagebuilder-${OPENWRT_VER}-${TARGET}-${SUBTARGET}.Linux-x86_64"
IB_URL="https://downloads.openwrt.org/releases/${OPENWRT_VER}/targets/${TARGET}/${SUBTARGET}/${IB_NAME}.tar.zst"
IB_ARCHIVE="$BUILD_DIR/${IB_NAME}.tar.zst"
IB_DIR="$BUILD_DIR/${IB_NAME}"

mkdir -p "$BUILD_DIR"

# 1. Stage rootfs overlay with webui
STAGE="$BUILD_DIR/rootfs"
rm -rf "$STAGE"
cp -a "$ROOT_DIR/rootfs" "$STAGE"
mkdir -p "$STAGE/www"
cp -a "$ROOT_DIR/webui/"* "$STAGE/www/"
chmod +x "$STAGE/www/cgi-bin/api" \
         "$STAGE/www/cgi-bin/upload" \
         "$STAGE/etc/uci-defaults/99-henryrouter" \
         "$STAGE/etc/init.d/henryrouter" \
         "$STAGE/etc/hotplug.d/button/50-henryrouter-switch" \
         "$STAGE/etc/rc.button/BTN_0" \
         "$STAGE/usr/bin/henryrouter-captive" \
         "$STAGE/usr/bin/henryrouter-parental" \
         "$STAGE/usr/bin/henryrouter-autoconnect" \
         "$STAGE/usr/bin/henryrouter-led" \
         "$STAGE/usr/bin/henryrouter-switch" \
         "$STAGE/usr/bin/henryrouter-vpn" \
         "$STAGE/usr/bin/henryrouter-blocker" \
         "$STAGE/usr/bin/henryrouter-cron"

# 2. Download OpenWrt ImageBuilder if not cached
if [ ! -d "$IB_DIR" ]; then
  echo "Downloading OpenWrt ${OPENWRT_VER} ImageBuilder for ${TARGET}/${SUBTARGET}..."
  curl -fL "$IB_URL" -o "$IB_ARCHIVE"
  tar --zstd -xf "$IB_ARCHIVE" -C "$BUILD_DIR"
fi

# 3. Build firmware image
PACKAGES="-wpad-basic-mbedtls wpad-mbedtls uhttpd uhttpd-mod-ubus curl ca-bundle wireguard-tools kmod-wireguard openvpn-openssl kmod-usb-storage kmod-fs-ext4 kmod-fs-vfat kmod-fs-exfat block-mount ksmbd-server kmod-fs-ksmbd dnsmasq nftables"

echo "Building HenryRouter image for ${PROFILE}..."
make -C "$IB_DIR" image \
  PROFILE="$PROFILE" \
  PACKAGES="$PACKAGES" \
  FILES="$STAGE"

echo "Done! Output images:"
ls -lh "$IB_DIR/bin/targets/${TARGET}/${SUBTARGET}/"*cudy_tr1200* 2>/dev/null || true
