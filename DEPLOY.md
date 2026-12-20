# Hướng dẫn Deploy `wiki.laptc.cloud` lên Linux VPS (`<VPS_IP>`)

Tài liệu này mô tả kiến trúc triển khai thực tế của **LapTC Wiki** trên Linux VPS (`<VPS_IP>`):

- Thư mục mã nguồn trên VPS: `/opt/wiki`
- Container ứng dụng: `wiki_app` (multi-stage build `node:24-alpine` -> `nginx:1.27-alpine`, cổng nội bộ `127.0.0.1:8080 -> 80`)
- Reverse Proxy & SSL tự động: container `weng_caddy` (`caddy:2-alpine`) qua Docker network `weng_network` và cấu hình tại `/opt/weng/Caddyfile`

---

## 1. Kiểm tra DNS

Đảm bảo bản ghi `A` cho `wiki.laptc.cloud` đang trỏ về `<VPS_IP>`:

```bash
dig +short wiki.laptc.cloud
# Kết quả mong đợi: <VPS_IP>
```

---

## 2. Đồng bộ mã nguồn & chạy container trên VPS

Từ máy cá nhân, đồng bộ mã nguồn sang `/opt/wiki` trên `content-vps` bằng `tar` qua `ssh` (không cần `rsync` trên VPS):

```bash
COPYFILE_DISABLE=1 tar \
  --exclude='node_modules' \
  --exclude='dist' \
  --exclude='.astro' \
  --exclude='.git' \
  --exclude='.env' \
  -czf - -C . . | ssh content-vps 'mkdir -p /opt/wiki && tar -xzf - -C /opt/wiki'
```

*(Nếu VPS có cài `rsync`, bạn cũng có thể dùng `rsync -avz --delete --exclude node_modules --exclude dist --exclude .astro --exclude .git --exclude .env ./ content-vps:/opt/wiki/`.)*

Sau đó SSH vào `content-vps`, tạo `.env` (nếu chưa có) và build container:

```bash
ssh content-vps
cd /opt/wiki
cp -n .env.example .env
docker compose up -d --build
```

Kiểm tra trạng thái container và healthcheck:

```bash
docker compose ps
curl -fsI http://127.0.0.1:8080/healthz
docker exec weng_caddy wget -q -O - http://wiki_app/healthz
```

---

## 3. Cấu hình Reverse Proxy trên `weng_caddy` (`/opt/weng/Caddyfile`)

> **Lưu ý quan trọng**: `/opt/weng/Caddyfile` được bind-mount dạng single file vào container `weng_caddy`. Khi chỉnh sửa, hãy sao lưu bằng `cp` và **ghi trực tiếp vào file hiện tại** (không dùng `mv` ghi đè để tránh đổi inode).

Block cấu hình cho `wiki.laptc.cloud` trong `/opt/weng/Caddyfile`:

```caddyfile
wiki.laptc.cloud {
    encode zstd gzip

    @sensitive {
        path *.env* *.sh Dockerfile Caddyfile compose* /.*
    }
    respond @sensitive "Access Denied" 403

    reverse_proxy wiki_app:80 {
        header_up Host {host}
        header_up X-Real-IP {remote_host}
        header_up X-Forwarded-For {remote_host}
        header_up X-Forwarded-Proto https
    }

    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
        X-Content-Type-Options "nosniff"
        X-Frame-Options "SAMEORIGIN"
        Referrer-Policy "strict-origin-when-cross-origin"
        Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"
        -Server
    }

    log {
        output file /var/log/caddy/wiki_access.log {
            roll_size 10MB
            roll_keep 5
        }
        format json
    }
}
```

Kiểm tra hợp lệ và reload Caddy không downtime:

```bash
docker exec weng_caddy caddy validate --config /etc/caddy/Caddyfile
docker exec weng_caddy caddy reload --config /etc/caddy/Caddyfile
```

---

## 4. Cập nhật nội dung sau này

Sau khi viết bài mới hoặc chỉnh sửa giao diện trên máy cá nhân, đồng bộ lại và rebuild container:

```bash
COPYFILE_DISABLE=1 tar \
  --exclude='node_modules' \
  --exclude='dist' \
  --exclude='.astro' \
  --exclude='.git' \
  --exclude='.env' \
  -czf - -C . . | ssh content-vps 'tar -xzf - -C /opt/wiki && cd /opt/wiki && docker compose up -d --build && docker image prune -f'
```
