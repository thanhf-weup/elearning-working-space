# Triển khai cổng B2B "WeUp for Business": domain, cấu hình, kiểm tra

Áp dụng cho luồng chuyển giữa web cá nhân và cổng doanh nghiệp (spec §5). Liên quan 3 project:

| Project | Phần mới |
|---|---|
| `elearning-authentication-service` | `POST /api/v1/auth/b2b-handoff/codes`, `POST /api/v1/auth/b2b-handoff/exchange`; body lỗi có thêm `errorCode` |
| `elearning-fe/apps/web` | Route `/api/b2b/handoff`, trang `/{locale}/dang-nhap-doanh-nghiep`, mục menu "Không gian doanh nghiệp" (sau cờ), cookie `post_login_next` |
| `elearning-fe/apps/workspace` | Cổng: `/handoff/start`, `/handoff`, `/handoff/loi`, `/dang-nhap`, `/api/auth/{refresh-token,logout}`, `/api/health`, trang tạm `/` |

## 1. Domain

| Môi trường | Web cá nhân | Cổng B2B | API (Kong) |
|---|---|---|---|
| Local | `http://localhost:3000` | `http://localhost:3001` | `https://staging.api.weupbook.com` |
| Staging | `https://staging.weupbook.com` | `https://stg-business.weupbook.com` | `https://staging.api.weupbook.com` |
| Production | `https://weupbook.com`, `https://weupbook.vn` | `https://business.weupbook.com` | `https://api.weupbook.com` |

## 2. Biến môi trường

### `apps/workspace` (build-time, đổi phải build lại)

| Biến | Local | Staging | Production |
|---|---|---|---|
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3001` | `https://stg-business.weupbook.com` | `https://business.weupbook.com` |
| `NEXT_PUBLIC_SERVER_API_URL` | `https://staging.api.weupbook.com` | `https://staging.api.weupbook.com` | `https://api.weupbook.com` |
| `NEXT_PUBLIC_WEB_ORIGINS` | `http://localhost:3000` | `https://staging.weupbook.com` | `https://weupbook.com,https://weupbook.vn` |
| `NEXT_PUBLIC_DEFAULT_WEB_URL` | `http://localhost:3000` | `https://staging.weupbook.com` | `https://weupbook.com` |

- **Nơi đặt:**
  - Local: `apps/workspace/.env.local` (chép từ `.env.example`).
  - Staging: env của job `deploy-workspace-develop.yml`.
  - Production: `elearning-fe/.env.business`, được `apps/workspace/Makefile` đọc.
- **Cookie `Secure`:** tự bật khi `APP_URL` là https.

### `apps/web` (thêm 3 biến, cả bản `.com` và `.vn`)

| Biến | Local | Staging | Production `.com` (`.env`) | Production `.vn` (`.env.vn`) |
|---|---|---|---|---|
| `NEXT_PUBLIC_B2B_URL` | `http://localhost:3001` | `https://stg-business.weupbook.com` | `https://business.weupbook.com` | `https://business.weupbook.com` |
| `NEXT_PUBLIC_B2B_ENTRY_ENABLED` | `all` | `all` | `1` (chỉ danh sách) | `1` (chỉ danh sách) |
| `NEXT_PUBLIC_B2B_OTHER_WEB_URL` | (trống) | (trống) | `https://weupbook.vn` | `https://weupbook.com` |

- **Nơi đặt:**
  - Staging: đã thêm vào job `deploy-develop.yml`.
  - Production: thêm vào `.env` / `.env.vn` ở gốc `elearning-fe` trước khi `make build`.
- **3 giá trị của `NEXT_PUBLIC_B2B_ENTRY_ENABLED`:**
  - `0`: ẩn mục menu với mọi người;
  - `1`: chỉ tài khoản trong `apps/web/src/shared/constants/b2b-entry-allowlist.ts` thấy menu;
  - `all`: mọi tài khoản đã đăng nhập thấy menu.
- **Cờ chỉ ẩn / hiện menu.** Route `/api/b2b/handoff` vẫn chạy, vì người mở thẳng cổng vẫn cần nó; người ngoài danh sách tự gõ địa chỉ cổng vẫn vào được trang tạm.

### `elearning-authentication-service`

- Không thêm biến.
- Mã trao phiên lưu trong cache 60 giây, nên **staging / production phải có Redis** (`UPSTASH_REDIS_URL`). Nếu không có, service rơi về bộ nhớ trong từng instance và trao phiên sẽ lỗi khi chạy từ 2 instance trở lên.

## 3. Thứ tự triển khai staging

1. **auth-service:** deploy nhánh có 2 endpoint mới, rồi kiểm:
   ```bash
   curl -s -X POST https://staging.api.weupbook.com/api/v1/auth/b2b-handoff/exchange \
     -H 'Content-Type: application/json' \
     -d '{"code":"CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC","state":"SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS"}'
   # Đúng: 401 {"success":false,...,"errorCode":"HANDOFF_INVALID"}
   # Sai: 404 → Kong chưa có route / chưa deploy; 401 không có errorCode → Kong đang đòi JWT cho route này
   ```
   Kong phải cho `/api/v1/auth/b2b-handoff/*` đi qua mà không đòi JWT. Endpoint `codes` tự kiểm Bearer.
2. **DNS:** bản ghi `A` (hoặc `CNAME`) `stg-business.weupbook.com` trỏ về server staging (cùng máy với `staging.weupbook.com`).
3. **TLS:**
   - nếu đã có chứng chỉ `*.weupbook.com` thì dùng luôn;
   - nếu không: `certbot --nginx -d stg-business.weupbook.com`.
4. **nginx:** thêm vhost theo mẫu ở mục 4, rồi chạy `nginx -t && systemctl reload nginx`.
5. **Cổng:** trên GitHub Actions, chạy tay workflow **"Deploy Business portal to Develop"** trên nhánh `feat/b2b-lms`. Job sẽ:
   - build;
   - chép lên `/home/higio/elearning-business`;
   - chạy `pm2 elearning-business` ở cổng 3001;
   - gọi thử `/api/health`.
6. **Web staging:** chạy job `Deploy Web to Develop` (đã có `NEXT_PUBLIC_B2B_URL` và cờ bật) từ nhánh chứa thay đổi web.
7. **Kiểm:** `https://stg-business.weupbook.com/api/health` trả `{"status":"ok",...}`, rồi đi checklist ở mục 6.

## 4. Mẫu nginx

**Staging (pm2, cổng 3001):**
```nginx
server {
    listen 443 ssl http2;
    server_name stg-business.weupbook.com;

    ssl_certificate     /etc/letsencrypt/live/stg-business.weupbook.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/stg-business.weupbook.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade           $http_upgrade;
        proxy_set_header Connection        "upgrade";
    }
}
server {
    listen 80;
    server_name stg-business.weupbook.com;
    return 301 https://$host$request_uri;
}
```

**Production (container `registry.weupbook.com/elearning-business`, cổng 3001):** giống mẫu trên, đổi `server_name business.weupbook.com`, đường dẫn chứng chỉ, và `proxy_pass` tới container (ví dụ `http://127.0.0.1:3001` khi chạy `docker run -p 127.0.0.1:3001:3001`). Container có sẵn `HEALTHCHECK` gọi `/api/health`.

`X-Forwarded-For` là bắt buộc: cổng chuyển tiếp IP này sang auth-service để rate limit đúng theo từng người dùng.

## 5. Production

1. **auth-service:** deploy như staging, kiểm bằng `curl` như mục 3.1 với `api.weupbook.com`.
2. **`.env.business`:** tạo ở gốc `elearning-fe` với 4 biến ở mục 2, sau đó `cd apps/workspace && make deploy`.
3. **Server:** kéo image và chạy container (`-p 127.0.0.1:3001:3001`); thêm vhost `business.weupbook.com`.
4. **Web:** thêm 3 biến vào `.env` / `.env.vn` (`NEXT_PUBLIC_B2B_ENTRY_ENABLED=1`), rồi build lại như thường lệ. Mở cho mọi người thì đổi cờ thành `all` và build lại.

### Phát hành production giới hạn (danh sách tài khoản)

- **Danh sách:** `elearning-fe/apps/web/src/shared/constants/b2b-entry-allowlist.ts`. Hiện có:
  - doanthu29071999@gmail.com
  - doanthithu.weup@gmail.com
  - tnagamingsw@gmail.com
  - doantuanmanh.weup@gmail.com
  - truongtanthanh.weup@gmail.com
- **Thêm / bớt người:** sửa file trên → merge → build lại web cả `.com` lẫn `.vn`. So khớp email không phân biệt hoa / thường.
- **Lưu ý:**
  - danh sách nằm trong file JS công khai của web;
  - đây chỉ là cơ chế ẩn / hiện menu, không phải phân quyền;
  - sẽ bỏ khi core có `/b2b/me/spaces` (S2).
- **Thứ tự:**
  1. auth-service: merge `feat/b2b-handoff` → `main`, deploy, kiểm `curl` như mục 3.1 với `api.weupbook.com`.
  2. DNS + TLS + nginx cho `business.weupbook.com`.
  3. Cổng: `.env.business` → `make deploy` → chạy container → `https://business.weupbook.com/api/health`.
  4. Web: merge `feat/b2b-lms` → `main`, thêm 3 biến (`ENTRY_ENABLED=1`) → build / deploy `.com` + `.vn`.
  5. Kiểm:
     - tài khoản trong danh sách: thấy menu → vào cổng;
     - tài khoản ngoài danh sách: không thấy menu;
     - lặp lại trên `weupbook.vn`.

## 6. Local

1. **Web:** `apps/web/.env.local` thêm `NEXT_PUBLIC_B2B_URL=http://localhost:3001`, `NEXT_PUBLIC_B2B_ENTRY_ENABLED=all`.
2. **Cổng:** `cp apps/workspace/.env.example apps/workspace/.env.local` (giá trị mặc định là local).
3. **Chạy:**
   - `npm run dev:web` (cổng 3000);
   - `npm run dev:workspace` (cổng 3001).
4. **Điều kiện:** cả hai trỏ `staging.api`, nên auth-service staging phải có 2 endpoint mới (mục 3.1).
5. **Lưu ý host:** dùng đúng `localhost`, không trộn với `127.0.0.1`. Cookie `state` gắn theo host, nên mở cổng bằng `127.0.0.1` sẽ không khớp với redirect về `localhost`.

## 7. Checklist kiểm tra

| # | Thao tác | Kết quả đúng |
|---|---|---|
| 1 | Đăng nhập web → menu tài khoản → "Không gian doanh nghiệp" | Vào trang tạm của cổng, thấy đúng email; không hỏi đăng nhập |
| 2 | Mở thẳng cổng khi web đang đăng nhập | Vài lần chuyển trang rồi vào trang tạm |
| 3 | Mở thẳng cổng khi chưa đăng nhập web | Trang "Đăng nhập để vào không gian doanh nghiệp" trên web → đăng nhập email → về trang tạm |
| 4 | Như 3, đăng nhập bằng Google | Về trang tạm |
| 5 | Như 3, bấm "Đăng ký tại đây" và đăng ký tài khoản mới | Về trang tạm |
| 6 | Ở cổng bấm "Đăng xuất…" | Trang "Bạn đã đăng xuất…"; web cá nhân vẫn đăng nhập |
| 7 | Sau bước 6, mở lại cổng | Vẫn là trang "đã đăng xuất", không tự vào |
| 8 | Bấm "Tiếp tục với tài khoản WeUp" | Vào lại trang tạm, không hỏi đăng nhập |
| 9 | Bấm "Dùng tài khoản khác" | Web bị đăng xuất → trang đăng nhập B2B → đăng nhập tài khoản khác → trang tạm hiện email mới |
| 10 | Dùng lại một URL `/handoff?code=…` cũ (Back) | Trang "Phiên chuyển đã hết hạn" → "Thử lại" chạy được |
| 11 | `…/handoff/start?from=https://evil.com` | Bị bỏ qua; "Về Cá nhân" vẫn về web đúng môi trường |
| 12 | Xoá cookie `b2b_access_token` (giữ `b2b_refresh_token`), tải lại trang | Vẫn vào được: proxy tự làm mới phiên |
| 13 | Ở trang tạm bấm "Về Cá nhân" | Về đúng web đã đi tới (staging, hoặc `.com` / `.vn`) |

## 8. Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp |
|---|---|
| Luôn về trang "Phiên chuyển đã hết hạn" | Mã bị từ chối, đã hết hạn / đã dùng, hoặc cookie `state` không khớp |
| Trang lỗi với mã `HANDOFF_FAILED` | Kiểm tra cả lượt web gọi `codes` lẫn lượt cổng gọi `exchange`. Log `[b2b-handoff]` ở cổng ghi HTTP status hoặc mã lỗi kết nối, không ghi token, mã trao phiên hay `state` |
| Cookie không lưu ở local | `APP_URL` để https trong khi chạy http (cookie `Secure`) |
| Vào được rồi lại bị đẩy ra sau ~30 phút | Refresh lỗi: kiểm tra `/api/v1/auth/refresh` qua Kong |
| Lúc được lúc không khi có nhiều instance auth | Thiếu Redis, mã trao phiên chỉ nằm trong bộ nhớ một instance |

### Production: cổng báo `UNABLE_TO_VERIFY_LEAF_SIGNATURE`

1. **Kiểm tra từ chính container Business.** `getent hosts api.weupbook.com` có thể trỏ về gateway nội bộ trong khi container Core đi qua địa chỉ public. Kiểm `extra_hosts` / `/etc/hosts` và DNS của Business; kết quả HTTP từ Core không xác nhận đường đi của Business.
2. **Kiểm tra TLS ở điểm kết thúc nội bộ.** Trên máy tới được địa chỉ nội bộ, thay `172.17.0.1` bằng IP thực tế, giữ SNI và tên cần xác minh là `api.weupbook.com`:
   ```bash
   openssl s_client -connect 172.17.0.1:443 -servername api.weupbook.com \
     -verify_hostname api.weupbook.com -verify_return_error -showcerts </dev/null
   ```
3. **Sửa đúng lớp bị lỗi:**
   - Nếu giữ tuyến nội bộ và listener dùng chứng chỉ CA công cộng, cấu hình listener HTTPS của `api.weupbook.com` trả `fullchain.pem` (leaf + intermediate), rồi kiểm tra cấu hình và reload theo quy trình hạ tầng.
   - Nếu listener cố ý dùng CA nội bộ đã được xác minh, mount **chứng chỉ CA** dạng PEM (chỉ đọc, user trong container đọc được), đặt `NODE_EXTRA_CA_CERTS` trỏ tới file mount và tạo lại container Business. Không mount private key. Không dùng cách này để bỏ qua việc phục vụ thiếu intermediate.
   - Nếu tuyến nội bộ không bắt buộc, bỏ ghi đè host/DNS cho Business sau khi xác nhận container ra được tuyến public. Không ghim IP public; giữ hostname `api.weupbook.com`.
   - Giữ xác minh chứng chỉ TLS; **không** đặt `NODE_TLS_REJECT_UNAUTHORIZED=0`.
4. **Xác nhận từ Business, không chỉ `/api/health`.** Gọi `exchange` bằng mã giả như mục 3.1 nhưng chạy bằng Node trong container Business và dùng URL production. `HTTP 401` cho mã giả là kết quả mong đợi: TLS đã qua. Sau đó mở lại cổng trong Chrome để tạo mã mới và kiểm trang tạm, nút "Về Cá nhân" và menu theo danh sách. Nếu chỉ sửa fullchain ở gateway thì không cần build lại frontend.

## 9. Rollback

- **Ẩn lối vào ở web:** `NEXT_PUBLIC_B2B_ENTRY_ENABLED=0` rồi build lại web (ẩn với mọi người, kể cả danh sách).
- **Cổng:** `pm2 stop elearning-business` (staging) hoặc dừng container (production).
- **auth-service:** 2 endpoint mới không ảnh hưởng luồng cũ. Thay đổi duy nhất ở luồng cũ là body lỗi có thêm `errorCode` khi được truyền, và endpoint cũ không truyền mã này.
