# Bàn giao phiên làm việc B2B "WeUp for Business" (04/12/2026)

File này giúp tiếp tục công việc trên máy khác, hoặc trong một phiên Claude Code mới. Nó gom đủ trạng thái hiện tại, các quyết định đã chốt và việc cần làm tiếp. Bộ nhớ của Claude và thư mục `~/.gstack` chỉ có trên máy cũ, nên mọi điều cần biết đều được ghi ở đây.

---

## 1. Đã xong

| Giai đoạn | Kết quả | File |
|---|---|---|
| Chép Google Doc yêu cầu (v2.4) | Bản gốc, không sửa | `docs/14-b2b/00-source-requirements.md` |
| office-hours → CEO review → Eng review → Design review | Lịch sử thảo luận và review (không phải nguồn chuẩn) | `docs/designs/b2b-weup-for-business.md` |
| Spec hợp nhất | **SINGLE SOURCE OF TRUTH** cho UI và API | `docs/14-b2b/b2b-spec.md` |
| Kế hoạch test (từ Eng review) | Ánh xạ test với U01–U16, các edge case | `docs/14-b2b/test-plan.md` |
| TODO ngoài phạm vi | P1 JWT giả trên GET B2C, P2 Apple email ẩn, P3 cờ tự giao | `TODOS.md` |
| Impeccable `init` + `document` | Bối cảnh sản phẩm và hệ thống hình ảnh (lấy từ `apps/web`) | `elearning-fe/apps/workspace/PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json` |
| Thiết kế 5 đợt màn | Prototype HTML tĩnh: 26 trang, 36 trạng thái màn | `docs/14-b2b/design/` |
| Trang học theo loại nội dung (07/12) | Khoá học với 6 dạng bài (video HLS, YouTube, audio, PDF, Office, bài viết), ebook, sách nói, podcast, thanh nghe thu nhỏ; quy tắc hoàn thành §9.1 trong spec | `docs/14-b2b/design/learner/course.html`, `ebook.html`, `audiobook.html`, `podcast.html`, `assets/player.css` |
| Cấu hình ngưỡng theo DN (08/12) | 9 tham số (ngưỡng nghe/xem, mốc nhắc, ân hạn vượt chỗ, hạn lời mời) có mặc định cố định trong hệ thống; CMS chỉ ghi đè theo DN; spec §9.2 (bảng đủ tham số 4 nhóm), B43, API §10.4, `SETTING_INVALID`, U17 | `b2b-spec.md`, tab `?tab=settings` của `docs/14-b2b/design/cms/org.html` |

**Chưa làm:** đẩy lên Figma; chạy đầy đủ `/impeccable critique` + `audit`; code thật.

---

## 2. Xem prototype

- Mở `docs/14-b2b/design/index.html` bằng trình duyệt (file://). Không cần build; cần mạng để tải font Readex Pro từ Google Fonts.
- Mỗi màn trong cổng có nút **Prototype** ở góc dưới phải, dùng để đổi:
  - vai trò: Nhân viên / Manager / HR / CEO;
  - chế độ truy cập của doanh nghiệp: hoạt động / chỉ thiết lập / chỉ xem;
  - trạng thái dữ liệu: bình thường / đang tải / trống / lỗi / không có gói;
  - quy mô dữ liệu: nhỏ (40 người, 1 gói) / lớn (600 người, 3 gói).
- Các tham số tương ứng trên URL: `?role=hr&access=read_only&state=empty&scale=large`. Thêm `&chrome=0` để ẩn thanh điều khiển (dùng khi chụp hoặc đẩy Figma).
- Trang ngoài cổng (`entry/*`) có thanh trạng thái nhỏ ở góc dưới trái (`?s=...`).
- Xem bản điện thoại: DevTools → Toggle device toolbar → 375px.

### Danh sách màn

| Nhóm | File | Ghi chú |
|---|---|---|
| Người học | `learner/today.html`, `path.html`, `library.html`, `quiz.html`, `submission.html` | Thiết kế từ 375px. Quiz, nộp bài bấm chạy thử được |
| Trang học | `learner/course.html` (`?lesson=l1…l7`), `ebook.html` (`?theme=dark`), `audiobook.html`, `podcast.html` (`?media=video`) | Mở đúng trang theo loại qua `DEMO.pageOf(item)` + `?c=<id>`. `player.html` cũ chỉ chuyển hướng sang `course.html`. Thanh nghe thu nhỏ: `?mini=demo` |
| Manager | `manager/grading.html`, `team.html` | Chờ chấm: danh sách + khung chấm, chấm xong tự sang bài kế tiếp |
| Dùng chung | `shared/person.html` | Hồ sơ một người (Manager / HR / CEO; CEO chỉ đọc) |
| HR | `admin/overview.html`, `members.html` (3 tab, có wizard Import), `departments.html`, `programs.html`, `program-edit.html`, `assign.html`, `assign-new.html`, `reports.html` | Thiết kế từ 1024px |
| CEO | `ceo/summary.html` | Kỳ tháng, xu hướng 6 tháng, phòng ban → người |
| Ngoài cổng | `entry/space-picker.html`, `invite.html`, `handoff.html`, `blocked.html` | Popup chọn không gian nằm trên trang web cá nhân |
| CMS | `cms/orgs.html`, `org.html` (các tab, gồm Cấu hình), `invites-failed.html` | Phong cách CMS hiện có (`elearning-cms/UIRULE.md`) |

### Phần dùng chung

- `assets/tokens.css`: token sinh từ `DESIGN.md`. Sửa `DESIGN.md` trước, rồi sửa ở đây.
- `assets/base.css`: component dùng chung (nút, tag, panel, bảng, tab, ngăn kéo, menu, thanh bước, ô tải file, bảng thông báo).
- `assets/shell.js`: header, sidebar theo vai trò, chuông thông báo, menu đổi doanh nghiệp, thanh Prototype. Biến `PAGES` liệt kê màn đã dựng; `ROLE_HOME` là màn đầu của từng vai trò.
- `assets/data.js`: **dữ liệu minh hoạ dùng chung, sinh tất định.** Số liệu giữa các màn khớp nhau nhờ file này, ví dụ chỗ 312/300, 14 lời mời lỗi, 13 bài chờ chấm, 23 người chưa có gói. Sửa số ở đây, không gõ số tay trong từng trang.
- `assets/player.css`: phần dùng chung của trang học (khung video, điều khiển audio, mục lục bài/chương, tài liệu, bài viết, thanh nghe thu nhỏ, biến `--reader-*` lấy từ web cá nhân).
- `data.js` còn có `DEMO.detail(id)` (chương/bài khoá học, mục lục ebook, chương sách nói, dạng podcast), `DEMO.item(id)`, `DEMO.pageOf(item)`.
- `assets/cms.css`, `assets/cms-shell.js`: khung CMS.
- `assets/entry.css`: các trang ngoài cổng.
- `prototype-map.json`: danh sách frame, 7 flow và khoảng 56 liên kết, dùng để gắn prototype trên Figma.

---

## 3. Quyết định đã chốt trong phiên

### Định dạng và quy trình
- **Đầu ra thiết kế:** HTML tĩnh thuần, đặt ở `docs/14-b2b/design/`.
- **Đẩy Figma (chưa làm):** layer sửa được và có prototype, vào file `BookOnline - Reading Website` (fileKey `3k4yIiZyWUGmY9JwORx8Wn`), trên **một page mới**, không sửa các page có sẵn.
- **Thứ tự làm:** spec trước, thiết kế sau. gstack lo spec và kiến trúc, Impeccable lo thiết kế giao diện.

### Hệ thống hình ảnh
- **Kế thừa nguyên thương hiệu WeUp** của `apps/web`: màu chàm #06008C, font Readex Pro. Không làm giao diện riêng cho từng doanh nghiệp; logo doanh nghiệp chỉ cao 24px, đặt cạnh logo WeUp.
- **Bốn quy tắc trong `DESIGN.md`:**
  - **One Indigo:** mỗi vùng màn hình tối đa một nút chàm tô kín.
  - **Two Reds:** đỏ thương hiệu không dùng cho lỗi.
  - **Legible Status:** không đặt chữ trắng lên nền xanh #00BE1F hoặc vàng #FAAD14.
  - **Ô nhập 16px.**
- **Bố cục:** nội dung bám sát sidebar, giãn tới tối đa 1680px. Từ 1536px trở lên, Tổng quan HR và Tổng hợp CEO chia hai cột (người dùng góp ý về khoảng trống thừa).

### Bố cục từng màn (người dùng đã chọn)
- **Hôm nay:** một khối "Việc tiếp theo" lớn, bên dưới là danh sách theo mức gấp.
- **Tổng quan HR:** hộp "Việc cần xử lý" trên cùng, không dùng lưới thẻ KPI.
- **Chờ chấm:** danh sách và khung chấm đặt cạnh nhau.
- **Tổng hợp CEO:** bấm phòng ban thì danh sách người mở ngay trong trang, bấm người thì sang trang hồ sơ; kỳ mặc định là tháng, có xu hướng 6 tháng.
- **Giao học:** một trang, kèm khung tóm tắt tự tính lại.
- **Soạn chương trình:** hai cột, kho nội dung bên trái, danh sách đã chọn bên phải.
- **Import:** nằm trong tab của màn Nhân sự.
- **Dữ liệu minh hoạ:** có cả quy mô nhỏ và lớn, đổi bằng nút.

### Chỉnh theo spec trong lúc thiết kế
- **Kết quả chấm** chỉ là Đạt / Cần làm lại / Chưa đạt, có nhận xét, **không có điểm số** (B33). Đã bỏ "Điểm 9/10" ở màn Hôm nay.
- **CMS không có nút vào cổng của doanh nghiệp,** vì Support không xem dữ liệu cá nhân (Q08).

### Trang học (07/12)
- Mỗi loại nội dung một trình học; khoá học đủ các loại bài mà `elearning-fe` hỗ trợ (`LessonType`: video, audio, document, post; video có HLS và YouTube; document có PDF và Office).
- Quy tắc hoàn thành thống nhất theo loại: spec §9.1. Hoàn thành bằng tay lưu nguồn `manual`.
- Có ghi chú + highlight ebook (riêng của người học) và thanh nghe thu nhỏ. Không có AI Studio, ebook nhiều ngôn ngữ. Podcast giữ một bản ghi (audio hoặc video).
- Phát hiện khi khảo sát web cá nhân (nên sửa ở B2C, xem cùng R11): audio trong khoá học không lưu tiến độ; PDF 1 trang và file Office không bao giờ tự hoàn thành; mở lại khoá học vào bài vừa xong thay vì bài tiếp; route `/api/audio-progress/{bookId}` (sendBeacon khi đóng tab) không tồn tại; mini bar sách nói kiểm tra khoá chương sai (`!currentChapter`).

### Giao diện audio (07/12)
- So sánh 4 phương án (gstack design-shotgun chế độ code, vì máy chưa có API key tạo ảnh; trang so sánh: `~/.gstack/projects/thanhf-weup-elearning-working-space/designs/audio-player-8wk1/variants.html`). Người dùng chọn **V2 "Dòng thời gian cả cuốn"**.
- Đã áp vào prototype: component `B2B.audioConsole()` trong `assets/shell.js` + `.aconsole` trong `assets/player.css`, dùng cho `audiobook.html`, podcast audio, bài audio trong `course.html` và thanh thu nhỏ (`.mini-dock`).
- Ảnh gốc trình nghe web cá nhân (chụp 07/12) ở cùng thư mục: `current.png`, `current-podcast.png`, `current-studio.png`.

### Cấu hình ngưỡng (08/12)
- Người dùng chọn: mặc định cố định trong hệ thống (không có trang cấu hình chung), CMS chỉ ghi đè theo DN; đưa về CMS ngưỡng nghe/xem 90%, mốc nhắc và thông báo, ân hạn vượt chỗ 30 ngày, hạn lời mời 14 ngày. Giữ cố định: đo giờ học, giới hạn import, quy tắc hoàn thành không phải số. Quiz vẫn do HR đặt.
- Giá trị mặc định giữ đúng số PO đã chốt. Ân hạn tính lúc đọc (`over_allocated_since` + giá trị hiệu lực), nên giảm ân hạn của một DN phải xem trước gói bị khoá ngay (`POST /organizations/{id}/settings/preview`; demo `cms/org.html?id=ht&tab=settings&open=seat.overAllocationGraceDays&v=15`). Drawer ghi đè kiểm khoảng hợp lệ ngay khi gõ.
- Dữ liệu minh hoạ ghi đè ở Hưng Thịnh (nhắc trước hạn, nhắc hợp đồng) và Phương Nam (ân hạn 45 ngày, hạn mời 21 ngày), chọn khoá không hiện số trên cổng để cổng không mâu thuẫn với CMS.
- PO đã chốt (08/12): cho ghi đè ân hạn vượt chỗ và hạn lời mời theo DN; công thức tỉ lệ đúng hạn và tỉ lệ kích hoạt; giới hạn tệp bài nộp (pdf, docx, xlsx, pptx, png, jpg; ≤ 20 MB / tệp; ≤ 5 tệp), đã áp vào `learner/submission.html`. Còn mở: khoảng hợp lệ các ô quiz.

### Claude tự quyết, cần người dùng duyệt
1. **Bìa nội dung ở Kho học** là mảng màu kèm biểu tượng theo loại nội dung, không dùng ảnh bìa giả.
2. **Màn quiz:** đồng hồ ở góc trên, có khung lưới số câu, đánh dấu xem lại, hộp xác nhận trước khi nộp.
3. **CMS gồm 3 trang:** các màn Gói, Nội dung gói, Import ban đầu, Nhật ký là tab trong trang chi tiết doanh nghiệp.
4. **Bộ câu hỏi quiz do WeUp chuẩn bị theo gói;** HR chỉ chọn bộ câu hỏi và cấu hình số câu, điểm đạt, số lần làm, thời gian. *Spec chưa nói rõ ai soạn quiz → cần PO chốt.*
5. **Chuông thông báo** dùng bảng thả xuống ngay trên header, không có trang thông báo riêng.

---

## 4. Việc cần làm tiếp (theo thứ tự)

> **Frontend (08/12):** kế hoạch chuẩn bị cho `elearning-fe` và `elearning-cms` dựa trên code hiện tại, kèm domain từng môi trường (`business.weupbook.com`, staging `stg-business.weupbook.com`): [`frontend-plan.md`](frontend-plan.md).

1. **Duyệt prototype** và 5 mục "Claude tự quyết" ở §3. Chỉnh sửa nhỏ thì sửa thẳng HTML, hoặc dùng `/impeccable live` trên file tĩnh.
2. **Đánh giá chất lượng:** `/impeccable critique` và `/impeccable audit` cho các màn lõi, sau đó `/impeccable polish`. Đối chiếu đủ các dòng trong bảng trạng thái §12.3 của spec.
3. **Đẩy lên Figma**, khi người dùng đồng ý. Có thể thử 2–3 màn trước:
   1. Đọc file Figma (`create_session`, `get_metadata`, `search_design_system`) để xem đã có component WeUp chưa. Tạo page mới "B2B – WeUp for Business".
   2. Chạy `python3 -m http.server` ở thư mục gốc workspace. Mỗi URL trong `prototype-map.json > frames` (thêm `&chrome=0`) tương ứng một frame.
   3. Chuyển sang layer: dùng `html_to_figma` nếu công cụ có trong phiên; nếu không, dùng `generate_figma_design`, theo skill `figma-generate-design` (font Readex Pro).
   4. Gắn prototype bằng `use_figma` (skill `figma-use`). Dùng `setReactionsAsync` với ON_CLICK → NAVIGATE (hoặc OPEN_OVERLAY cho popup và ngăn kéo); thêm `flowStartingPoints` theo `flows`. Liên kết nào không tìm được layer thì liệt kê ra để gắn tay.
4. **Câu hỏi còn mở với PO / Trưởng IT** (spec §18):
   - Q08: chính sách giữ / xoá / xuất dữ liệu, gồm việc thông báo đo giờ học.
   - Q09: quy mô pilot và ngưỡng tải.
   - Q10: ai bàn giao nội dung, ai làm UAT.
   - Cấu hình Kong thật cho `/b2b/*`; kênh nhận cảnh báo.
   - Tham số đo giờ học: heartbeat 30 giây, ngưỡng không tương tác 60 giây, trần 12 giờ/ngày.
   - Thêm: ai soạn bộ câu hỏi quiz (§3, mục 4).
   - Thêm (08/12): khoảng hợp lệ các ô quiz (spec §9.2 nhóm B).
5. **Code** theo thứ tự §15 của spec: S1 Kong → S2 core `b2b-org` → S3 auth handoff → S4 learning + assessment → S5 reporting → S6 package player → S7 popup trên `apps/web` → S8 `apps/workspace` → S9 CMS. Khi dựng `apps/workspace`, nạp đúng theme của `apps/web` (`apps/web/src/config/theme.config.ts`, `assets/styles/libs/tailwind.css`), không tạo bộ token mới.
6. **Sau khi code xong màn thật:** chạy lại `/impeccable document` trong `elearning-fe/apps/workspace` để DESIGN.md phản ánh UI thật.
7. **Việc nhỏ:**
   - `npx impeccable update` (máy cũ đang ở 4.10.0, có bản 4.13.2).
   - Brief Impeccable mới có cho 2 màn (`.impeccable/surfaces/hom-nay.md`, `tong-quan.md`). Các màn sau dựng thẳng theo spec, không có brief riêng; viết bổ sung nếu cần.

---

## 5. Lưu ý kỹ thuật

- **Hai repo khác nhau:**
  - `elearning-working-space` (GitHub `thanhf-weup/elearning-working-space`, nhánh `main`) chứa spec và prototype.
  - `elearning-fe` (GitHub `WEUP-IT-DEPARTMENT/elearning-fe`, đang ở nhánh `dev`) chứa PRODUCT.md, DESIGN.md và `.impeccable/`. Thư mục `elearning-fe` bị `.gitignore` của workspace bỏ qua, nên phải commit riêng.
- **Impeccable không tự đọc được PRODUCT.md / DESIGN.md cho file trong `docs/`** (khác repo). Khi chạy `/impeccable` trên prototype, đọc thủ công `elearning-fe/apps/workspace/PRODUCT.md` và `DESIGN.md`.
- **Chụp kiểm:** `<impeccable>/scripts/impeccable shot "file://$PWD/docs/14-b2b/design/<trang>?...&chrome=0" --viewport 1440x900,375x812 --full --out /tmp/x`. Kiểm lỗi thiết kế phổ biến: `impeccable detect <file.html> --no-advisory`. Hiện không còn lỗi nào. Gợi ý (advisory) về họa tiết sọc được giữ lại có chủ đích, vì sọc mang nghĩa: ngày chưa tới, tuần chưa hết, phần vượt chỗ.
- **Tên minh hoạ:** doanh nghiệp và người đều là tên "Minh Hoạ", không dùng tên khách thật. Mỗi màn có dòng "dữ liệu minh hoạ".
- **Ưu tiên của người dùng** (giữ nguyên ở các phiên sau):
  - không đưa mốc thời gian vào spec;
  - bỏ bước codex / outside voice;
  - viết tiếng Việt;
  - chỉ chạy test liên quan trực tiếp, không chạy cả bộ test;
  - chỉ commit khi được yêu cầu.

---

## 6. Commit

Thực hiện riêng cho từng repo.

```bash
# Repo 1: elearning-working-space (main)
cd elearning-working-space
git add TODOS.md docs/14-b2b docs/designs/b2b-weup-for-business.md
git commit -m "docs(b2b): spec WeUp for Business, test plan, prototype HTML 5 đợt màn, bàn giao phiên"
git push origin main

# Repo 2: elearning-fe (nên tách nhánh, không commit thẳng vào dev)
cd elearning-fe
git switch -c docs/b2b-design-context
git add apps/workspace/PRODUCT.md apps/workspace/DESIGN.md apps/workspace/.impeccable
git commit -m "docs(workspace): PRODUCT.md, DESIGN.md và brief Impeccable cho cổng B2B"
git push -u origin docs/b2b-design-context
```

Trên máy mới: pull cả hai repo. Với `elearning-fe`: `git fetch && git switch docs/b2b-design-context`.

---

## 7. Câu mở đầu cho phiên Claude Code mới

> Đọc `docs/14-b2b/HANDOFF.md` rồi tiếp tục công việc B2B. Spec ở `docs/14-b2b/b2b-spec.md`, prototype ở `docs/14-b2b/design/`, bối cảnh thiết kế ở `elearning-fe/apps/workspace/PRODUCT.md` và `DESIGN.md`. Bước tiếp theo: [duyệt mục X / critique / đẩy Figma].
