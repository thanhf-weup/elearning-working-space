# TODOS

## Bảo mật — B2C hiện tại

### JWT giả không ký được chấp nhận trên các GET không phải admin của core

- **What:** Kiểm chứng và vá: các GET của core-service ngoài `/api/v1/coreservice/admin*` có đọc `req.user` hiện có thể nhận JWT không ký.
- **Why:** Kong chỉ verify JWT cho `GET .../admin*` và mọi POST/PUT/PATCH/DELETE (`elearning-core-service/CLAUDE.md:230`); core chỉ decode (`src/presentation/middlewares/jwt-decode.middleware.ts:65`). Ai cũng có thể đọc dữ liệu của người dùng khác bằng token tự chế.
- **Pros:** Đóng lỗ hổng lộ dữ liệu cá nhân trên production.
- **Cons:** Cần thay cấu hình Kong (ngoài repo) hoặc thêm verify chữ ký ở core (cần chia sẻ khoá); phải test hồi quy mọi app gọi GET.
- **Context:** Phát hiện ở review B2B ngày 04/12/2026 (CEO review TODO-2). B2B đã có rule Kong riêng cho `/b2b/*` (`docs/designs/b2b-weup-for-business.md` §1.1). Bắt đầu bằng thử trên staging: gửi JWT không ký tới một GET đọc `req.user`.
- **Effort estimate:** human S / CC S.
- **Priority:** P1
- **Depends on / blocked by:** Trưởng IT xác nhận cấu hình Kong thật.

## B2B — WeUp for Business

### Tự giao nhiệm vụ cho người mới vào phòng ban (sau pilot)

- **What:** Cờ trên mỗi đợt giao học để người mới được thêm vào phòng ban tự nhận các nhiệm vụ của đợt đó.
- **Why:** HR không phải bổ sung tay từ danh sách "chưa được giao" khi có nhiều đợt giao lặp lại (onboarding, đào tạo bắt buộc).
- **Pros:** Giảm thao tác HR; người mới không bị sót nhiệm vụ bắt buộc.
- **Cons:** Thêm một luồng job khi membership đổi phòng ban; cần quy tắc cho đợt giao có hạn cố định đã qua và cho nội dung đã bị gỡ khỏi gói.
- **Context:** Doc B21 coi nhóm tự cập nhật là phạm vi riêng. CEO review ngày 04/12/2026 (CEO-2) dời khỏi phase Web; phase Web chỉ có danh sách "chưa được giao". Snapshot người nhận và quy tắc "rời phòng ban không gỡ nhiệm vụ" (B13) giữ nguyên. Thiết kế nền: `docs/designs/b2b-weup-for-business.md` (C8, §3 bảng `assignment_batches` / `obligations`).
- **Effort estimate:** human M / CC S.
- **Priority:** P3
- **Depends on / blocked by:** Phase Web đã có `assignment_batches`, `obligations`, `org_department_members`; phản hồi pilot cho thấy HR cần.

### Lời mời B2B cho người dùng Apple Sign In ẩn email (Mobile phase 2)

- **What:** Cách để người đăng nhập Apple với email ẩn (private relay) nhận được lời mời doanh nghiệp trên app.
- **Why:** Spec phase Web yêu cầu email tài khoản trùng email được mời (`docs/designs/b2b-weup-for-business.md` §2). Tài khoản Apple ẩn email không bao giờ trùng, nên nhân viên iOS không nhận được lời mời.
- **Pros:** Phase 2 không bỏ sót nhóm người dùng iOS.
- **Cons:** Cần thêm bước xác minh email công ty hoặc liên kết tài khoản, chạm luồng định danh.
- **Context:** auth-service đã có Apple Sign In cho mobile (`elearning-authentication-service/src/controllers/auth.controller.ts:330-338`, xử lý `is_private_email`). Phát hiện ở CEO review ngày 04/12/2026 (TODO-1). Hướng gợi ý: chấp nhận bằng token mời rồi yêu cầu xác minh email công ty bằng OTP.
- **Effort estimate:** human M / CC S.
- **Priority:** P2
- **Depends on / blocked by:** Bắt đầu Mobile phase 2; quy tắc chấp nhận lời mời ở §2.
