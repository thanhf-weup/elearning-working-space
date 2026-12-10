# Kế hoạch frontend B2B "WeUp for Business"

| | |
|---|---|
| Phạm vi | `elearning-fe` (`apps/web`, `apps/workspace`, `packages/*`) và `elearning-cms` |
| Căn cứ | [`b2b-spec.md`](b2b-spec.md) v1 (nguồn chuẩn), prototype [`design/`](design/index.html) v1 |
| Hiện trạng khảo sát | Khảo sát trên `elearning-fe` `6437ca0a` và `elearning-cms` `develop` `96efd9c`. Đã đối chiếu lại với nhánh làm việc `elearning-fe` `feat/b2b-lms` (tách từ `main`, `97060121`): các file:line dẫn trong tài liệu không đổi |
| Không chứa | Mốc thời gian, phân công |

Thứ tự theo spec §15:
- **S6** `packages/player`.
- **S7** `apps/web`.
- **S8** `apps/workspace`, phụ thuộc S2, S3 và S6.
- **S9** CMS, phụ thuộc S2.

Trước khi backend xong S2 (core `b2b-org`) và S3 (auth handoff), frontend làm trên mock theo contract §10.

---

## 1. Hiện trạng

**Cả hai repo chưa có dòng code B2B nào.**

### `apps/workspace`: khung cũ, phải thay

Đây là khung "Workspace" cũ: nhận diện DN qua subdomain và có form đăng nhập riêng. Cả hai điều này trái với spec §5 (C2, C3). Phải thay khung này, không mở rộng tiếp.

- **Route:**
  - `/login` (`src/components/auth/LoginForm.tsx:22-25`): nút submit chỉ gọi `console.log`;
  - `/dashboard`: 3 ô KPI giả;
  - `src/components/layout/Sidebar.tsx` trỏ tới các route không tồn tại.
- **`src/proxy.ts`:**
  - lấy slug DN từ subdomain của `MAIN_DOMAIN` (mặc định `weupbook.vn`, dòng 4);
  - host không khớp thì trả 404, nên đặt cổng ở `business.weupbook.com` thì mọi request đều 404.
- **Chưa có:**
  - handoff, HTTP client;
  - theme (`globals.css` chỉ có `@import 'tailwindcss'`);
  - `ConfigProvider`, i18n, ESLint config, thư mục `public/`, test.
- **Tài liệu dùng được:** `PRODUCT.md`, `DESIGN.md`, `.impeccable/`. Lưu ý `PRODUCT.md:11` vẫn ghi domain cũ `b2b.weupbook.com`, cần sửa.

### `packages/*`

- Chỉ có `constants`, `types`, `utils`. Ba package này chỉ có source (`main: ./src/index.ts`) và được app dùng qua `transpilePackages`.
- Chưa có `player` hay `ui`.
- `turbo lint` đang lỗi vì `apps/workspace` và các package không có ESLint config.

### `apps/web`

- **Session:** cookie `access_token` / `refresh_token` đã là host-only. Các route `src/app/api/auth/{login,refresh-token,logout}` dùng làm mẫu được.
- **Redirect sau đăng nhập:** đang đi theo 3 đường riêng, chưa đi qua allowlist / `post_login_next` như §5 yêu cầu:
  - email: `modules/auth/components/LoginForm.tsx:96`;
  - Google: `app/[locale]/callback/google-login/page.tsx:50-58`;
  - đăng ký: `RegisterForm.tsx:85-99`.
- **Trình học:**
  - nằm ở `modules/{course,reader,audio,podcast}`;
  - gắn chặt với zustand store, `@/services`, next-intl, `@/i18n/routing` và bước copy pdf worker trong postinstall.
- **Thông báo:** chưa có chuông hay API thông báo.
- **Test:** chỉ có vài file `tests/*.test.cjs`, chưa có Jest / Vitest / Playwright.

### `elearning-cms`

- **Stack:** Vite + React 19 + antd 6 + react-router 7 + zustand + axios. Không có react-query; dữ liệu lấy bằng hook tự viết.
- **Thêm route mới:**
  - mỗi module tự khai báo `route.tsx`, rồi gộp vào `src/router/routes.tsx`;
  - route chưa khai báo trong `ROUTE_PERMISSION_MAP` (`src/shared/helpers/permission.ts`) sẽ **bị chặn**;
  - menu là danh sách tĩnh trong `src/layout/components/SideBar.tsx`.
- **Lỗi API:** `transformError` (`src/core/baseClient.ts:94-105`) bỏ mất `errorCode` và `details`. Hai trường này chỉ còn đọc được qua `rawResponse`.
- **Test:** có `node:test` (`npm test`), chưa có Playwright.

---

## 2. Domain và môi trường

| Môi trường | Web cá nhân | Cổng B2B (`apps/workspace`) | API |
|---|---|---|---|
| Local | `localhost:3000` | `localhost:3001` | `staging.api.weupbook.com` |
| Staging | `staging.weupbook.com` | `stg-business.weupbook.com` | `staging.api.weupbook.com` |
| Production | `weupbook.com`, `weupbook.vn` | `business.weupbook.com` | API của bản `.com` |

### Vì sao chọn như vậy (spec §5)

- **Staging dùng subdomain cấp 1:**
  - cùng kiểu đặt tên với `stg-notebook` và `stg-assistant`;
  - dùng được chứng chỉ `*.weupbook.com` nếu đã có.
- **Không đặt cổng dưới đường dẫn của web:** cùng host thì cookie host-only của phiên B2C và phiên B2B đè lên nhau.
- **Một domain B2B phục vụ cả người dùng `.com` và `.vn`:**
  - phiên được chuyển bằng mã trao phiên, không cần cookie dùng chung;
  - đăng nhập (kể cả Google) luôn diễn ra ở web cá nhân, nên cổng không cần thêm redirect URI cho Google.
- **Cookie riêng:**
  - cổng dùng `b2b_access_token` / `b2b_refresh_token` (host-only), để hai phiên không đè nhau kể cả ở local;
  - cookie `b2b_home` ghi nhớ web gốc (`.com` hay `.vn`) để quay về cho đúng.

### Biến môi trường

| App | Biến | Production | Staging | Local |
|---|---|---|---|---|
| `apps/workspace` | `NEXT_PUBLIC_APP_URL` | `https://business.weupbook.com` | `https://stg-business.weupbook.com` | `http://localhost:3001` |
| | `NEXT_PUBLIC_SERVER_API_URL` | API production | `https://staging.api.weupbook.com` | như staging |
| | `NEXT_PUBLIC_WEB_ORIGINS` (allowlist `from`) | `https://weupbook.com,https://weupbook.vn` | `https://staging.weupbook.com` | `http://localhost:3000` |
| | `NEXT_PUBLIC_DEFAULT_WEB_URL` | `https://weupbook.com` | `https://staging.weupbook.com` | `http://localhost:3000` |
| `apps/web` (cả `.env` và `.env.vn`) | `NEXT_PUBLIC_B2B_URL` | `https://business.weupbook.com` | `https://stg-business.weupbook.com` | `http://localhost:3001` |

Ngoài bảng trên:
- **Bỏ** `NEXT_PUBLIC_MAIN_DOMAIN` và các biến `WORKSPACE_*` của khung cũ.
- **Thêm** các biến mới vào `turbo.json` › `build.env`, để cache build tách theo môi trường.

### Deploy

- **Image:** `apps/workspace/Dockerfile` + `Makefile` với **một target duy nhất** (không tách com / vn như web). Image `registry.weupbook.com/elearning-business`. Trong `next.config.ts` đặt `outputFileTracingRoot` ở gốc repo, giống `apps/web`.
- **Staging:** thêm job vào `.github/workflows`, theo mẫu `deploy-develop.yml` của web:
  - push nhánh `dev` → `npm run build:workspace`;
  - đóng gói standalone, chạy bằng pm2 ở cổng 3001;
  - nginx vhost `stg-business.weupbook.com` → `127.0.0.1:3001`.
- **SEO:** cổng giữ `noindex`.

### Ngoài frontend

- **Hạ tầng:** DNS và TLS cho `stg-business` và `business`.
- **auth-service:** 2 endpoint trao phiên, không cần allowlist origin (auth không redirect).
- **core-service:**
  - `B2B_PORTAL_URL` để dựng link mời trong email;
  - thêm origin cổng khi siết CORS (hiện đang là `'*'`, `src/main.ts:15`).

---

## 3. Nền tảng dùng chung trong `elearning-fe` (làm trước)

> **Đã làm (09/12, nhánh `feat/b2b-lms`):**
> - **ESLint:** config gốc cho `packages/*` và config riêng cho `apps/workspace`.
> - **Package:** thêm `@elearning/http` và `@elearning/ui`; bổ sung types / constants B2B.
> - **Test:** Vitest (15 test); Playwright có project `web` kèm 1 test khói.
> - **CI:** workflow PR (type-check, lint trừ `apps/web`, Vitest).
> - **Env:** biến môi trường mới trong `turbo.json` và `.env.example`; `apps/workspace` đã khai báo hai package mới.
>
> **Quyết định của người dùng:** `apps/web` **không** chuyển sang `@elearning/ui` / `@elearning/http`, kể cả khi đã có Playwright U15. Hai package chỉ phục vụ app mới, nên chấp nhận trùng code với `apps/web`.
>
> **Chưa làm:**
> - `WSidebar`: cổng có sidebar riêng lọc theo `allowedActions`, làm ở S8.
> - Lint `apps/web`: còn 76 lỗi có từ trước, chưa đưa vào CI.

1. **ESLint** cho `apps/workspace` và `packages/*` (config gốc hoặc config riêng từng package), để `turbo lint` và hook pre-push chạy được.
2. **`packages/ui` (mới):**
   - **Chuyển từ `apps/web` sang:**
     - `config/{theme,colors,font}.config.ts` (Readex Pro);
     - `assets/styles/libs/tailwind.css`, `antd-overrides.css`.
   - **Component `W*`:**
     - `WButton`, `WModal`, `WTag`, `WPagination`: chuyển nguyên trạng.
     - `WSidebar`, `WBreadcrumb`: gỡ phụ thuộc `@/i18n/routing` và next-intl, nhận `Link` và nhãn qua props.
     - `WEmptyData`: asset mascot đưa vào package hoặc truyền qua prop.
   - **`apps/web`:** giữ nguyên bản gốc, không đổi import (quyết định 09/12).
3. **`@elearning/types`:**
   - B2B DTO theo §10.3 và §10.4: `MeSpaces`, `OrgAccessState`, `B2BAction`, obligation, attempt, quiz, submission, report, import job, keyset page, settings;
   - envelope lỗi có `errorCode` và `details`.
4. **`@elearning/constants`:**
   - `B2B_ACTIONS` (§2.2), `B2B_ERROR_CODES` (§11, 16 mã), `B2B_ROUTES` (`/o/{slug}/…`), `QUERY_KEYS.B2B.*`, tên cookie `b2b_*`;
   - khai báo antd là peer dependency, vì `rule.ts` đang import antd.
5. **HTTP client dùng chung:**
   - tách `apps/web/src/core/utils/base-http.ts` (refresh khi 401 có hàng đợi) ra thành client dùng chung;
   - giữ lại `errorCode` / `details`, cho tắt toast theo từng request;
   - `apps/web` giữ `base-http.ts` riêng, không chuyển sang client mới.
6. **Test:**
   - **Vitest / Jest cho hàm thuần:** gộp tiến độ đơn điệu (R7), bộ cộng heartbeat (B38), map mã lỗi.
   - **Playwright:** U04 (nhận lời mời), U07 (học tiếp giữa thiết bị), U15 (hồi quy B2C, R11).
7. **CI:** thêm job build workspace và job lint / type-check cho PR.

---

## 4. S6: `packages/player` và adapter (spec B26, R7, R11)

### 4.1 Interface adapter

- **Hàm:** `getProgress`, `saveProgress`, `markComplete({ source: 'auto' | 'manual' })`, `getCompletion`, `getTree` / `getMedia`, `heartbeat`, `notes` (ebook).
- **Ngưỡng hoàn thành:** nhận qua props (`mediaThresholdPct` của DN, mặc định 90, spec §9.2). Hiện ngưỡng này đang gán cứng 90 ở `CourseLearning.tsx:331` và `useAudioPlayer.ts:37`.

### 4.2 Thứ tự tách (dễ → khó)

| Bước | Nguồn trong `apps/web/src` | Cần gỡ |
|---|---|---|
| Primitive media | `shared/components/common/{AudioPlayer,HlsPlayer,Mp4Player,VideoPlayer,YoutubePlayer}` | Gần như không (đã chạy theo callback) |
| Tài liệu | `modules/course/components/DocumentViewer/DocumentViewerInner.tsx` | Sửa lỗi ở 4.5 |
| Khoá học | `modules/course/pages/CourseLearning.tsx` + các lesson wrapper | `useCourseStore` (`shared/store/course.store.ts`), `courseApi` |
| Sách nói | `modules/audio/hooks/useAudioPlayer.ts`, store, `AudioPlayerBar`, `GlobalAudioPlayer` | `audioBookApi`, `useAuthStore`, `productsApi`, eventBus |
| Podcast | `modules/podcast/audio/podcast-audio-engine.ts`, `PodcastListen.tsx` | `podcastApi` |
| Ebook (khó nhất, 87 file) | `modules/reader` | `productsApi.updateLearningProgress`, `noteApi`, route `api/pdf-info`, postinstall copy pdf worker |

### 4.3 Chuỗi giao diện

Player không import next-intl. Chuỗi hiển thị truyền vào qua provider hoặc props.

### 4.4 Bảng điều khiển audio

Bảng điều khiển audio V2 "Dòng thời gian cả cuốn" (§12.1) là một component dùng chung cho sách nói, podcast audio, bài audio và mini bar. Tham khảo prototype: `design/assets/shell.js` (`audioConsole`) và `design/assets/player.css`.

### 4.5 Lỗi B2C sửa khi tách

Cần PO / Trưởng IT chốt: sửa ngay ở B2C, hay chỉ sửa trong bản B2B.

| Lỗi | Bằng chứng |
|---|---|
| Bài audio trong khoá học không lưu tiến độ | `modules/course/components/AudioLesson.tsx:61` không truyền `onProgress` / `initialTime`; `CourseLearning.tsx:184-192` chỉ xử lý `VIDEO` |
| PDF 1 trang, chế độ cuộn, file Office không tự hoàn thành | `DocumentViewerInner.tsx:177-184` (`onPageEnd` chỉ chạy trong `goToNextPage`), `:319`, `:343-352`; file Office (`:233-246`) không có nút hoàn thành |
| Mở lại khoá học vào bài vừa xong | `CourseLearning.tsx:117-121` chọn bài đã hoàn thành gần nhất, không chọn bài tiếp theo |
| Beacon gửi tới route không tồn tại | `modules/audio/hooks/useAudioPlayer.ts:357-378` gọi `/api/audio-progress/{id}`, nhưng `src/app/api/` không có route này |
| Mini bar kiểm khoá chương sai | `modules/audio/components/AudioPlayerBar.tsx:85-88` dùng `!currentChapter && …`, kết quả luôn false |
| Bài viết bấm "Đã đọc xong" được ngay | `modules/course/components/PostViewer.tsx:52-58`; spec §9.1 yêu cầu chỉ bật nút khi đã cuộn tới cuối |

### 4.6 Adapter B2C

Adapter B2C gọi đúng các API đang dùng và không gọi `/b2b/*`. Phải qua unit test và Playwright U15 thì `apps/web` mới chuyển sang dùng package.

---

## 5. S7: `apps/web` (popup không gian + handoff, spec §5)

> **Đã làm phần trao phiên (09/12, xem [`deploy-b2b.md`](deploy-b2b.md)):**
> - route `/api/b2b/handoff`;
> - trang `/{locale}/dang-nhap-doanh-nghiep`;
> - `post_login_next` ở đăng nhập email / Google / đăng ký;
> - mục menu "Không gian doanh nghiệp" sau cờ `NEXT_PUBLIC_B2B_ENTRY_ENABLED`;
> - sửa `apps/web/Dockerfile` (copy `package.json` của `packages/http`, `packages/ui`).
>
> **Còn lại:** popup chọn DN (chờ `/b2b/me/spaces`, S2).

1. **Popup không gian:**
   - thêm mục "Không gian" vào menu `shared/components/layout/UserAvatar.tsx:27-71` và `MobileNavigationDrawer.tsx:245-253`;
   - mở popup qua sự kiện `globalAction___openSpacePicker` trên `eventBus`, cùng cách các modal toàn cục khác đang làm;
   - popup gọi `GET /b2b/me/spaces`, xử lý các trạng thái ở §12.3: đang tải, lỗi (vào Cá nhân + nút "Thử lại"), DN `blocked`, lời mời đang chờ;
   - bấm vào một DN → `{NEXT_PUBLIC_B2B_URL}/handoff/start?org={slug}&from={origin hiện tại}`.
2. **Trang `app/[locale]/b2b-handoff/page.tsx`:**
   - xin mã trao phiên ở auth-service rồi chuyển hướng về cổng;
   - `proxy.ts` của web chạy next-intl, nên URL có tiền tố locale.
3. **Redirect sau đăng nhập:**
   - gom 3 đường (email, Google, đăng ký) về một cơ chế `post_login_next` có allowlist;
   - nhờ vậy người dùng đi từ link mời hay từ cổng sang web để đăng nhập, xong vẫn quay lại đúng chỗ.
4. **Cookie B2C không đổi.** Không dùng `Domain=.weupbook.com` (commit `b6cff883`).

---

## 6. S8: `apps/workspace` (cổng `business.weupbook.com`)

> **Đã làm (09/12):**
> - **Dọn khung cũ:** bỏ tenant / subdomain, form login, dashboard.
> - **Session:** `handoff/start`, `handoff`, `handoff/loi`, `dang-nhap`, `api/auth/{refresh-token,logout}`, `api/health`, proxy (refresh / signed-out / trao phiên im lặng).
> - **Trang tạm** sau khi vào cổng.
> - **Deploy:** `Dockerfile`, `Makefile`, workflow `deploy-workspace-develop.yml`.
>
> **Còn lại:** ngữ cảnh DN `/o/[slug]`, khung app, các màn §12.1.

1. **Gỡ khung cũ:**
   - `lib/tenant*.ts`, `lib/partner.ts`, các biến `WORKSPACE_*`;
   - phần đọc subdomain trong `proxy.ts`;
   - `/login`, `/dashboard`, `Sidebar.tsx`.
2. **Session:**
   - **`handoff/start`:** tạo `state`, ghi cookie host-only 5 phút, kiểm `from` theo allowlist rồi ghi `b2b_home`, chuyển sang web.
   - **`handoff`:** đổi `code` lấy token, ghi `b2b_access_token` và `b2b_refresh_token` (httpOnly), chuyển vào màn đầu tiên theo vai trò (§12.2). Mã không hợp lệ → `HANDOFF_INVALID`.
   - **`api/auth/refresh-token`, `api/auth/logout`:** logout chỉ thu hồi phiên B2B.
   - **`proxy.ts` mới:** `/handoff*`, `/invite/*` và trang chặn là public; chưa có phiên thì chuyển `handoff/start`.
3. **Ngữ cảnh DN:**
   - `app/o/[slug]/layout.tsx` đổi slug → orgId qua `/b2b/me/spaces` (có cache);
   - hook `useOrg()` và `useCan(action)`;
   - banner cho trạng thái `setup_only` / `read_only`.
   - **Lỗi toàn cục:**
     - `NOT_A_MEMBER` / `ORG_NOT_ACCESSIBLE` → chuyển sang trang chặn;
     - `ACTION_NOT_ALLOWED` → báo ngay tại chỗ.
4. **Khung app:**
   - **Nền:** `ConfigProvider` (theme từ `@elearning/ui`, locale `vi_VN`), antd `App`, Readex Pro, thư mục `public/` (logo, mascot).
   - **Ngôn ngữ:** next-intl không có tiền tố locale, catalog chỉ có `vi`.
   - **Thanh trên:** logo WeUp, logo DN 24px, bộ đổi DN, chuông, nút "Về Cá nhân" (về `b2b_home`).
   - **Sidebar:** 4 nhóm, lọc theo `allowedActions`. Dưới 768px là drawer kèm thanh điều hướng dưới 3 mục.
   - **Mini bar audio:** neo đáy ở mọi màn.
5. **Màn hình theo §12.1** (prototype trong `design/`):
   - **Vào cổng:** handoff, `/invite/[token]`, trang chặn.
   - **Học tập:**
     - Hôm nay;
     - Lộ trình (kèm chi tiết, "Dùng kết quả đã có");
     - Kho học;
     - `hoc/[attemptId]`: khoá học 6 dạng bài, ebook, sách nói, podcast; heartbeat mỗi 30 giây;
     - Quiz, Nộp bài (giới hạn tệp: pdf, docx, xlsx, pptx, png, jpg; ≤ 20 MB; ≤ 5 tệp).
   - **Quản lý nhóm:** Chờ chấm, Nhóm.
   - **HR:**
     - Tổng quan: checklist §12.4, banner vượt chỗ tính theo ân hạn hiệu lực của DN;
     - Nhân sự: 3 tab + wizard import;
     - Phòng ban;
     - Chương trình;
     - Giao học: wizard có bước xem trước;
     - Báo cáo: export qua job.
   - **CEO:** Tổng hợp. Đi từ phòng ban xuống từng người rồi tới bài nộp, chỉ đọc.
6. **Chuông thông báo:** viết mới (web chưa có để dùng lại). Gồm REST + realtime qua gateway hiện có của core, lọc theo `orgId`.
7. **Trạng thái theo §12.3:**
   - lỗi riêng từng khối, kèm nút "Thử lại";
   - màn quản trị dưới 1024px chuyển bảng thành thẻ.

---

## 7. S9: `elearning-cms` (3 màn B2B)

### 7.1 Khung module

- **Quyền:** `PERMISSIONS.B2B_ORG`, `B2B_PACKAGE`, `B2B_IMPORT`, `B2B_INVITE`, `B2B_CONFIG` (`src/shared/constants/permissions.ts`).
- **Route:** `ROUTE_NAME` `/b2b/organizations`, `/b2b/organizations/:orgId`, `/b2b/invitations/failed`, tất cả khai báo trong `ROUTE_PERMISSION_MAP`.
  - Riêng `invitations/failed` khai báo đúng đường dẫn đầy đủ, để không bị quyền `b2b-org` khớp theo tiền tố.
- **Menu:** nhóm "Doanh nghiệp (B2B)" trong `SideBar.tsx`.
- **Code:**
  - module `src/module/b2b/` gồm route, pages, components, drawers, hooks, types, utils;
  - service `src/services/b2bService.ts` cho §10.4, theo mẫu `ebookDownloadService.ts` + `module/ebookDownload/hooks/useRemoteList.ts`.
- **Nút ghi:** kiểm quyền bằng `hasPermissionAction`.

### 7.2 Xử lý lỗi

- Helper đọc `rawResponse.data.errorCode` / `details`.
- `b2bErrors.ts`:
  - map `SEAT_LIMIT_REACHED`, `LAST_ADMIN`, `IMPORT_FILE_INVALID`, `ACTION_NOT_ALLOWED`;
  - `SETTING_INVALID` gắn lỗi vào đúng ô form.
- Form cần báo lỗi ngay tại ô thì gọi API với `offNotify: true`.

### 7.3 Tiêu đề màn

Dùng `Typography.Title` (P5-1). `ListManagerPageLayout.tsx:89` đang render `<h1>` thô, cần thêm tuỳ chọn tiêu đề hoặc làm header riêng cho các màn B2B.

### 7.4 Màn Doanh nghiệp

- Bảng có bộ lọc lưu trên URL (`useTableQueryParams`).
- Drawer tạo DN; logo tải lên qua `POST …/logo`.

### 7.5 Màn Chi tiết DN

Các tab chuyển qua `?tab=`, theo mẫu `EbookDownloadPage`.

- **Tổng quan & bàn giao:** điều kiện bàn giao, mời HR đầu tiên, tạm ngưng / mở lại / lưu trữ.
- **Gói:** gia hạn, đổi số chỗ, chuyển người sang gói khác, huỷ gói.
- **Nội dung gói:**
  - dùng lại `module/order/modals/ProductContentList.tsx`;
  - gỡ nội dung phải xem trước số người / nhiệm vụ bị ảnh hưởng.
- **Import ban đầu:**
  - wizard;
  - theo dõi job bằng một biến thể của `useLatestJobPoller` gắn với `jobId`;
  - tải file lỗi bằng `downloadBlob`.
- **Cấu hình:**
  - 9 khoá, mỗi khoá ghi nguồn là Mặc định hay Ghi đè;
  - drawer ghi đè, lấy form của `TrialConfigManager` làm mẫu;
  - kiểm khoảng hợp lệ và ràng buộc chéo (mốc nhắc < ân hạn);
  - khi giảm ân hạn, gọi `preview` trước rồi hiện nút "Lưu và khoá {k} gói";
  - nút "Về mặc định".
- **Nhật ký:** dùng lại cột và `AuditLogDetailModal` của `module/audit-log`.

### 7.6 Màn Lời mời lỗi

- Lọc theo DN và lý do lỗi.
- Gửi lại / huỷ, cho phép chọn nhiều dòng.

### 7.7 Test

- `node:test` cho helper: kiểm cấu hình, map lỗi, nhãn vượt chỗ, tổng hợp xem trước import.
- Thêm `@playwright/test`, viết `tests/e2e/b2b-*.spec.ts` cho:
  - U01: từ tạo DN tới bàn giao;
  - U17: ghi đè và về mặc định.
- Cần chốt cách lấy token và dữ liệu staging cho Playwright.

---

## 8. Cần chốt trước khi code

| Việc | Với ai |
|---|---|
| Endpoint CMS gửi lại / huỷ lời mời lỗi (§10.4 mới có GET) | Backend |
| Gói giữ product id (SKU) hay content id (ảnh hưởng content picker của CMS) | Backend |
| API cho cổng đọc giá trị cấu hình hiệu lực (để hiện số ngày còn lại trước khi khoá gói) | Backend |
| Realtime cho chuông: namespace / sự kiện, cách xác thực socket bằng phiên B2B | Backend |
| Mock / staging cho frontend dùng trong lúc S2, S3 chưa xong | Backend |
| Sửa ngay ở B2C hay chỉ ở bản B2B các lỗi ở 4.5 | PO / Trưởng IT |
| DNS, TLS, nginx cho `stg-business` / `business` | Hạ tầng |
| ~~Tạo `packages/ui` hay import thẳng từ `apps/web`~~: đã tạo `packages/ui`, `apps/web` không chuyển (09/12) | — |

---

## 9. Thứ tự và phụ thuộc

```
Nền tảng (§3) ─┬─> S6 player (§4) ────────────┐
               ├─> S7 apps/web (§5)  [cần S3] ─┼─> S8 apps/workspace (§6)  [cần S2, S3, S6]
               └─> types / constants / HTTP ───┘
S9 CMS (§7)  [cần S2; làm song song với các bước trên]
```
