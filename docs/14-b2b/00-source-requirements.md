# [B2B] Nghiệp vụ triển khai & Timeline — bản gốc

> **Bản sao nguyên văn, không chỉnh sửa nội dung.** Nguồn: Google Doc
> `1HQjT3B5lsFDO-N03iyeUy58cBhV1fSdhf4FCSO2LF5I` (view-only, export bị chặn), trích xuất ngày 04/12/2026.
> Chỉ chuyển định dạng bảng sang Markdown. Mọi diễn giải, quyết định và giải quyết mâu thuẫn nằm ở
> [`b2b-spec.md`](b2b-spec.md), không sửa file này. Khi Doc gốc ra phiên bản mới, tạo file mới
> (ví dụ `00-source-requirements-v2.5.md`) thay vì ghi đè.

---

**WEUP FOR BUSINESS**
**KẾ HOẠCH TRIỂN KHAI HỆ THỐNG B2B**
Phạm vi nghiệp vụ · Lộ trình thực hiện · Kiểm soát và nghiệm thu

| THÔNG TIN TÀI LIỆU | NỘI DUNG |
|---|---|
| Đơn vị tiếp nhận | Phòng IT / AI WeUp |
| Phiên bản | 2.4 · 27/10/2026 |
| Mốc khởi động tham chiếu | 16/11/2026 |
| Trạng thái | Dự thảo trình duyệt. Quy tắc đề xuất và thời lượng chưa phải cam kết phát hành. |

## ĐỀ XUẤT ĐIỀU HÀNH

Phạm vi chung gồm CMS, Backend/Auth, web và mobile; web/mobile cùng nghiệp vụ và phát triển song song trên API chung. Web dùng cổng B2B chung, app chuyển không gian trong ứng dụng. Lộ trình 7 tuần: khảo sát/thiết kế 1 tuần, implement 4 tuần, kiểm thử/UAT 1 tuần và pilot 1 tuần. Bổ sung 1 tuần implement so với bản gốc cho các quy tắc và luồng vận hành đã làm rõ.

Cơ sở lập kế hoạch: tài liệu điều hành B2B v1.1 (23/10/2026), bản nghiệp vụ trước và source WeUp hiện có. Các giả định phải được kiểm chứng tại Gate tương ứng.

## I. ĐỊNH HƯỚNG ĐIỀU HÀNH VÀ CƠ SỞ LẬP KẾ HOẠCH

### 1. Kết quả kinh doanh cần đạt

WeUp phát triển lớp quản trị đào tạo doanh nghiệp trên nền tảng Weupbook hiện hữu. Doanh nghiệp được cấp không gian riêng để quản lý nhân sự, phân bổ quyền học, giao chương trình, theo dõi thực hiện, đánh giá và tổng hợp kết quả. Nhân viên dùng cùng một định danh cho nhu cầu cá nhân và doanh nghiệp; quyền cá nhân và dữ liệu doanh nghiệp được quản lý độc lập.

Hành trình vận hành bắt đầu sau khi việc mua bán được xử lý bên ngoài: WeUp nhận xác nhận và thông tin gói → Admin chuẩn bị tài liệu/nội dung học → thiết lập doanh nghiệp, gói và quyền trên CMS → nhập nhân viên hoặc bàn giao tài khoản quản trị để doanh nghiệp tự nhập → giao học → học, đánh giá và báo cáo. Gia hạn hoặc hủy gói cũng được xử lý thương mại bên ngoài; CMS ghi nhận quyết định đã xác nhận và thực thi quyền tương ứng.

### 2. Hiện trạng làm căn cứ

Nền tảng hiện có các thành phần học B2C: tài khoản, phân quyền, thư viện, trình xem/nghe/đọc, quyền học, tiến độ, xử lý nền, email, báo cáo và nhật ký ở các mức độ khác nhau. Đây là tài sản có thể kế thừa sau khi kiểm chứng, không đồng nghĩa các quy trình B2B đã sẵn sàng.

Cổng workspace hiện có nhận diện subdomain, cấu hình giao diện và khung trang; form đăng nhập còn chờ kết nối nghiệp vụ, dashboard chưa có số liệu thực. Quyền học hiện được tổ chức theo người dùng–nội dung; tiến độ cũng chủ yếu theo người dùng–bài học/nội dung, chưa thể hiện đầy đủ ngữ cảnh doanh nghiệp. Chưa thấy khối nghiệp vụ hoàn chỉnh cho hợp đồng B2B, giao lộ trình, bài nộp và phản hồi của Manager trong phần source đã rà.

Đánh giá trên dựa vào mã nguồn local tại thời điểm lập bản này. Khả năng chạy, chất lượng dữ liệu, CI, staging, tải và phục hồi phải được xác nhận tại G0. Không sử dụng tỷ lệ “tái dùng 100%” hoặc tốc độ sinh mã Agent làm cơ sở duy nhất để chốt lịch.

### 3. Nguyên tắc quyết định tiến độ

Lộ trình thống nhất là 7 tuần, giữ đầy đủ nghiệp vụ đã chốt. So với kế hoạch gốc 6 tuần, chỉ tăng implement từ 3 lên 4 tuần để hoàn thiện luồng tiếp nhận/gia hạn/hủy gói, hai kênh import, quy tắc giao học/tiến độ và đối soát báo cáo. CMS/mobile vốn đã có trong bản gốc, không phải lý do riêng để tăng thời gian. Backend, CMS, web và mobile triển khai song song.

Cuối tuần 4 có bản chức năng nền để demo; tuần 5 hoàn thiện nghiệp vụ bổ sung và tích hợp đầy đủ trên staging. Tuần 6 chạy full bộ kiểm thử và UAT, sửa lỗi và xác nhận điều kiện mở pilot. Tuần 7 pilot và tổng kết. Kiểm thử từng phần vẫn chạy trong lúc implement; tuần bổ sung dành cho phát triển/tích hợp, không kéo dài khảo sát, kiểm thử hoặc pilot.

## II. NGƯỜI DÙNG, KHÔNG GIAN VÀ QUYỀN HẠN

### 4. Vai trò nghiệp vụ

| Vai trò | Trách nhiệm và phạm vi |
|---|---|
| WeUp Super Admin | Quản trị doanh nghiệp, chính sách quyền và cấu hình vận hành toàn hệ thống. |
| WeUp Vận hành | Thiết lập khách hàng, hợp đồng, gói nội dung và quản trị viên; theo dõi sử dụng theo quyền. |
| WeUp Support | Xem thông tin phục vụ hỗ trợ. Xem dữ liệu cá nhân hoặc thao tác thay khách hàng cần quyền riêng và nhật ký. |
| Admin doanh nghiệp / HR | Quản trị nhân sự, phòng ban, số chỗ, giao học và báo cáo trong doanh nghiệp. |
| Manager | Theo dõi nhóm được phân công; nhận xét/chấm bài theo quyền. Không mặc định quản trị toàn doanh nghiệp. |
| Nhân viên | Nhận nhiệm vụ, học, nộp bài và xem tiến độ/kết quả của mình. |
| CEO / Ban điều hành | Xem báo cáo tổng hợp; quyền xem dữ liệu từng cá nhân phải được cấp rõ. |

Một người có thể có nhiều vai trò trong một doanh nghiệp. Vai trò gắn với phạm vi tổ chức hoặc phòng ban, không dùng quyền quản trị B2C toàn cục để thay cho quyền B2B. Quyền hiển thị menu và quyền thực hiện tác vụ đều phải khớp kiểm tra tại máy chủ.

### 5. Một định danh, nhiều quan hệ sử dụng

Giữ một tài khoản cá nhân; quan hệ với doanh nghiệp được lưu riêng. Kiến trúc phải hỗ trợ nhiều quan hệ doanh nghiệp. Đề xuất pilot cho phép một quan hệ doanh nghiệp đang hoạt động trên một người để đơn giản trải nghiệm; giới hạn này cần duyệt tại G0 và không được khóa cứng cấu trúc dữ liệu.

Email đã có tài khoản cá nhân: gửi lời mời và yêu cầu chủ tài khoản đăng nhập để chấp nhận. Email mới: xác thực và hoàn tất kích hoạt. Không tự động gộp tài khoản chỉ vì trùng dữ liệu nhập; thay email hoặc xử lý trùng định danh cần quy trình xác minh riêng.

Mọi doanh nghiệp dùng chung một cổng B2B; địa chỉ minh họa là b2b.weupbook.com, tên miền chính thức được xác nhận khi triển khai. Sau đăng nhập, người có cả quyền cá nhân và doanh nghiệp thấy popup chọn không gian. Chọn Cá nhân vào e-learning hiện tại; chọn Doanh nghiệp vào cổng B2B, đúng công ty và vai trò. Có chức năng chuyển không gian mà không cần đăng xuất. Hệ thống nhận diện công ty từ quan hệ thành viên đã xác thực, không cấp subdomain riêng cho từng doanh nghiệp.

## III. PHẠM VI NGHIỆP VỤ BẮT BUỘC

### 6. Tiếp nhận giao dịch ngoài hệ thống và vận hành gói

**B01.** Việc tư vấn, thỏa thuận, mua bán và xác nhận thương mại thực hiện bên ngoài hệ thống. Sau xác nhận, đầu mối kinh doanh/vận hành bàn giao cho Admin WeUp: thông tin doanh nghiệp, người liên hệ, quản trị viên đầu tiên, tài liệu/nội dung học, số chỗ và thời hạn sử dụng. Admin kiểm tra đủ thông tin trước khi kích hoạt; tạo doanh nghiệp với mã nội bộ, không tạo subdomain riêng.

**B02.** Admin WeUp chuẩn bị/tạo bộ tài liệu học theo thỏa thuận bằng các công cụ nội dung hiện có, sau đó ghi nhận trên CMS doanh nghiệp, mã hợp đồng/tham chiếu, gói nội dung, số chỗ, ngày hiệu lực và trạng thái. CMS quản lý việc bàn giao và quyền sử dụng; không có luồng khách hàng đặt mua, thanh toán, tính phí, xuất hóa đơn hoặc hoàn tiền tự động.

**B03.** Tách trạng thái doanh nghiệp với trạng thái gói sử dụng. Doanh nghiệp có thể chờ thiết lập, hoạt động, tạm ngưng hoặc lưu trữ; gói có thể chờ hiệu lực, đang hiệu lực, hết hạn hoặc đã hủy. Hủy một gói không đồng nghĩa xóa doanh nghiệp. Đề xuất pilot một gói hiệu lực tại một thời điểm; nếu nhiều gói chồng lấn phải chốt cách cộng quyền trước khi phát triển.

**B04.** Yêu cầu hủy gói được xử lý và xác nhận bên ngoài; Admin WeUp mới ghi nhận trên CMS, gồm gói bị hủy, ngày chấm dứt hiệu lực, lý do và thông tin xác nhận. Đến thời điểm đó, chặn quyền B2B từ gói kể cả phiên còn sống, giữ lịch sử và không ảnh hưởng quyền cá nhân. Hủy ngay hay hủy cuối kỳ thực hiện theo xác nhận thương mại; hệ thống không tự suy ra hoàn tiền hoặc xóa dữ liệu.

**B05.** Gia hạn, mua thêm hoặc thay đổi gói được xác nhận bên ngoài rồi Admin cập nhật trên CMS; giữ lịch sử trước/sau, ngày áp dụng và người thao tác. Không tự gia hạn hoặc tự thay điều kiện thương mại. Tạm ngưng doanh nghiệp là thao tác vận hành riêng; không cho vô hiệu hóa quản trị viên cuối cùng khi chưa có người thay thế. Chính sách giữ/xuất trả/xóa dữ liệu được duyệt trước pilot.

### 7. Quản lý số chỗ và cấp/thu hồi quyền

**B06.** Phân biệt số chỗ đã mua, đã cấp, còn lại và số người đang hoạt động. Đề xuất lời mời đã giữ chỗ và thành viên tạm ngưng vẫn tính vào số chỗ đã cấp; lời mời bị hủy hoặc thành viên đã rời tổ chức giải phóng chỗ. Không tự giải phóng chỉ vì nhân viên ít sử dụng.

**B07.** Không cấp vượt giới hạn khi nhiều quản trị viên hoặc nhiều job cùng thao tác. Ví dụ mua 100, cấp 80 thì còn 20; nhập thêm 30 phải báo rõ phần có thể cấp và phần bị từ chối. Thứ tự xử lý và chính sách nhập một phần phải hiển thị trước khi xác nhận.

**B08.** Chuyển chỗ học giữa nhân viên là thu hồi quyền của người cũ và cấp cho người mới; không chuyển tài khoản, tiến độ, bài nộp hoặc điểm. Thu hồi B2B không tác động quyền đã mua cá nhân, kể cả cùng một nội dung.

**B09.** Khi giảm số chỗ xuống dưới số đã cấp, không tự chọn người để thu hồi. Hệ thống cảnh báo và yêu cầu HR giải quyết danh sách; hợp đồng mới chỉ áp dụng theo quy tắc được duyệt. Việc nhân viên quay lại sử dụng phải giữ lịch sử các đợt tham gia và thời gian quyền có hiệu lực.

### 8. Nhân sự, lời mời và cơ cấu tổ chức

**B10.** Có hai cách đưa nhân viên vào doanh nghiệp: Admin WeUp import trên CMS khi thiết lập ban đầu theo danh sách khách hàng cung cấp; hoặc Admin doanh nghiệp/HR tự import trên cổng B2B sau khi được cấp và kích hoạt tài khoản quản trị. Hai cách dùng chung quy tắc dữ liệu, số chỗ, liên kết tài khoản và lời mời. Nhân viên bổ sung sau vẫn có thể được thêm thủ công theo quyền.

**B11.** Cả CMS và cổng B2B dùng cùng mẫu CSV/Excel và cơ chế kiểm tra: trùng trong file, tài khoản cá nhân hiện có, thành viên đã có, phòng ban, vai trò và số chỗ. CMS bắt buộc chọn đúng doanh nghiệp đích; cổng B2B chỉ cho nhập vào doanh nghiệp người thao tác được quản trị. Có bước xem trước, kết quả theo dòng và file lỗi; chạy lại không tạo trùng hoặc ghi đè trái phép dữ liệu.

**B12.** Đề xuất giới hạn pilot 1.000 dòng/lần; người nhập được chọn xử lý các dòng hợp lệ sau khi xem trước. Tạo/kích hoạt quản trị viên doanh nghiệp và import nhân viên là hai bước riêng: có thể import ban đầu rồi bàn giao, hoặc bàn giao quản trị viên để họ tự nhập. Chỉ gửi lời mời khi nội dung/quyền đã sẵn sàng và người vận hành xác nhận bàn giao. Link mời dùng một lần, có hạn và gửi lại được khi lỗi.

**B13.** Trạng thái quan hệ gồm được mời, hoạt động, tạm ngưng và rời tổ chức. Tạm ngưng chặn quyền B2B nhưng giữ chỗ; rời tổ chức giải phóng chỗ, chặn quyền và giữ lịch sử. Thay phòng ban không tự xóa nhiệm vụ đã giao.

**B14.** HR tạo/sửa/ngưng phòng ban và phân công Manager. Không xóa phòng ban còn nhân sự hoặc còn dữ liệu cần truy xuất nếu chưa chuyển hoặc lưu trữ đúng quy trình. Manager chỉ được xem dữ liệu trong phạm vi được cấp; thay Manager phải cập nhật cả quyền xem và danh sách bài chờ xử lý.

### 9. Danh mục nội dung và quyền truy cập

**B15.** WeUp cấp khóa học, ebook, sách nói và các loại nội dung được xác nhận hỗ trợ cho từng doanh nghiệp, theo từng mục hoặc gói mẫu. HR chỉ tìm và giao nội dung trong phạm vi hiệu lực. Người học không mở được nội dung ngoài quyền bằng đường dẫn trực tiếp, API hoặc tài nguyên đính kèm.

**B16.** Học tự chọn trong kho doanh nghiệp và học bắt buộc là hai hình thức khác nhau. Học tự chọn không có deadline và không tự đi vào mẫu số hoàn thành nhiệm vụ bắt buộc. Khi cùng nội dung được giao sau đó, ghi nhận nghĩa vụ mới theo quy tắc công nhận kết quả cũ.

**B17.** Gỡ nội dung khỏi gói phải cảnh báo số người và nhiệm vụ bị ảnh hưởng. Đề xuất chặn học tiếp bằng quyền doanh nghiệp, giữ tiến độ và lịch sử, đánh dấu nhiệm vụ bị ngừng cấp nội dung và loại khỏi mẫu số nghĩa vụ còn hiệu lực; không ghi là người học không hoàn thành. Quyền cá nhân với cùng nội dung vẫn được giữ.

**B18.** Admin WeUp chuẩn bị/tạo tài liệu học theo nội dung đã thỏa thuận và liên kết bộ nội dung với gói doanh nghiệp trên CMS. Ưu tiên công cụ quản lý nội dung hiện có; không mặc định phát triển thêm công cụ biên soạn mới hoặc cho doanh nghiệp tự xây khóa học đầy đủ. Đầu mối nội dung chịu trách nhiệm tài liệu, quiz và bài thực hành mẫu; thời gian chuẩn bị nội dung được theo dõi riêng với thời gian phát triển phần mềm.

### 10. Chương trình, lộ trình và giao học

**B19.** HR hoặc vai trò được cấp quyền tạo chương trình từ nội dung có sẵn, sắp thứ tự học phần và gắn đánh giá cơ bản. Đề xuất phiên bản đầu dùng trình tự khuyến nghị; điều kiện mở khóa phức tạp, nhánh học thích ứng và nhiều điều kiện tiên quyết để giai đoạn sau.

**B20.** Giao chương trình hoặc từng nội dung cho cá nhân, phòng ban hoặc nhóm được chọn. Mỗi đợt giao lưu người giao, thời điểm, danh sách người nhận, phiên bản nội dung, hạn, yêu cầu hoàn thành và thông báo. Giao số lượng lớn chạy nền và không sinh trùng khi thử lại.

**B21.** Đề xuất danh sách người nhận được chốt tại thời điểm giao. Nhân viên vào phòng ban sau đó không tự nhận đợt giao cũ; HR thấy danh sách chưa được giao để bổ sung. Nếu muốn nhóm tự động cập nhật, phải chốt đây là phạm vi riêng trước G1.

**B22.** Hạn học là ngày cố định hoặc số ngày từ lúc giao cho từng người. Quá hạn vẫn được học, đồng thời hiển thị trễ hạn. Thay hạn có lịch sử; quản lý được ngoại lệ từng người khi có quyền. Trạng thái quá hạn là dấu hiệu bổ sung, không làm mất trạng thái đang học hoặc kết quả hoàn thành muộn.

**B23.** Một nội dung có thể xuất hiện ở nhiều đợt giao hoặc chương trình. Hệ thống giữ được từng nguồn giao và tiêu chí riêng; giao trùng cùng một nghĩa vụ không tạo bản ghi thừa. Nếu nhiều nghĩa vụ đồng thời áp dụng cùng một lần học, hạn ưu tiên hiển thị là hạn gần nhất; gỡ một nguồn giao phải tính lại từ các nguồn còn hiệu lực.

**B24.** Gỡ nhiệm vụ chấm dứt nghĩa vụ tương ứng, giữ dấu vết và kết quả đã có. Nếu nội dung vẫn thuộc gói, nhân viên có thể học tự chọn. Đề xuất một đợt giao đã phát hành được giữ phiên bản; cập nhật chương trình không âm thầm thay yêu cầu đã giao.

### 11. Trải nghiệm học và công nhận kết quả

**B25.** Trang Hôm nay hiển thị nhiệm vụ ưu tiên, hạn gần, việc quá hạn, bài chờ phản hồi và nội dung đang học. Người học xem được lộ trình, tiêu chí hoàn thành, tiến độ và kết quả của mình. Không hiển thị giỏ hàng hoặc giá mua trong hành trình học doanh nghiệp.

**B26.** Tận dụng trình học B2C sau khi bổ sung kiểm tra quyền theo không gian. Ghi nhận tiến độ có kiểm soát khi tải lại, mất kết nối hoặc học trên nhiều thiết bị; thông báo lỗi lưu và trạng thái đồng bộ rõ ràng. Không lấy số lần gọi API làm thời gian học.

**B27.** Phân biệt vị trí học gần nhất, tỷ lệ nội dung hoàn thành và kết quả nghĩa vụ đào tạo. Đề xuất khóa hoàn thành khi đủ các bài bắt buộc; ebook đọc tới trang cuối và sách nói đủ chương chỉ là tín hiệu hoàn thành nội dung, không chứng minh năng lực. Chương trình có đánh giá cần đạt cả điều kiện đánh giá đã công bố.

**B28.** Đề xuất mặc định không tự tính toàn bộ tiến độ B2C trước ngày giao thành kết quả đào tạo doanh nghiệp. HR có thể cho phép công nhận kết quả cũ theo chương trình, có ghi nhận nguồn và thời điểm công nhận. Học lại theo yêu cầu mới phải giữ được lần thực hiện mới mà không xóa lịch sử cá nhân.

**B29.** Trong báo cáo doanh nghiệp, chỉ hiển thị kết quả thuộc nhiệm vụ hoặc hoạt động hợp lệ của không gian đó. Không suy ra toàn bộ lịch sử học cá nhân là dữ liệu doanh nghiệp được xem.

### 12. Trắc nghiệm, thực hành và phản hồi Manager

**B30.** Phiên bản đầu có trắc nghiệm cơ bản với câu hỏi/lựa chọn, đáp án, điểm đạt, số lần làm, thời hạn và cách chọn kết quả chính thức. Đề xuất dùng điểm cao nhất trong số lần hợp lệ; cấu hình cụ thể được duyệt với nội dung mẫu trước G1. Không dùng khảo sát hiện có thay cho đánh giá nếu chưa có quy tắc chấm và lưu lần làm.

**B31.** Người học nộp bài thực hành dạng văn bản hoặc tệp theo giới hạn dung lượng/định dạng được chốt. Có lưu nháp nếu đưa vào phạm vi, xác nhận đã nộp, thời điểm nộp, lần nộp và trạng thái. Tệp chỉ được người có quyền truy cập; không dùng liên kết công khai để thay phân quyền.

**B32.** Manager nhận danh sách chờ xử lý trong nhóm phụ trách, xem bài, nhận xét, đánh dấu đạt/chưa đạt hoặc yêu cầu nộp lại. Người học nhận phản hồi và biết việc cần làm tiếp. Trường hợp nhân viên chưa có Manager phải có người xử lý thay được chỉ định.

**B33.** Kết quả gồm chưa làm, đang làm, đã nộp, chờ đánh giá, đạt và cần làm lại; trễ hạn được đánh dấu riêng. Sửa kết quả đã công bố phải có quyền, lý do và nhật ký. Quy tắc hoàn thành không được coi bài đang chờ chấm là đã đạt.

**B34.** Không bao gồm ngân hàng đề nâng cao, chống gian lận chuyên dụng, giám sát thi, chấm năng lực bằng AI hay AI nhập vai. Đây không phải lý do để bỏ quy trình bài nộp và phản hồi cơ bản khỏi phạm vi đã thống nhất.

### 13. Báo cáo theo vai trò và nguyên tắc số liệu

**B35.** HR xem số chỗ, kích hoạt, người bắt đầu học, người hoạt động theo kỳ, nhiệm vụ hoàn thành/đúng hạn/quá hạn và bài chờ đánh giá. Manager xem trong nhóm được cấp; CEO mặc định xem tổng hợp, không tự mở toàn bộ bài nộp cá nhân. WeUp xem sức khỏe sử dụng và tình trạng hợp đồng theo quyền vận hành.

**B36.** Mỗi chỉ số phải có công thức, mẫu số, kỳ thời gian và quy tắc loại trừ. Đề xuất tỷ lệ hoàn thành nghĩa vụ = số nghĩa vụ đã đạt / tổng nghĩa vụ hợp lệ của tập được lọc; loại bản hủy, ngừng do mất nội dung và bản ghi kỹ thuật trùng. Báo cáo nhân viên đã rời tổ chức được lọc riêng và không làm mất số liệu lịch sử.

**B37.** Người thuộc nhiều phòng ban được đếm một lần ở tổng doanh nghiệp; báo cáo theo phòng ban phải nêu quy tắc phân bổ. Đề xuất lưu phòng ban tại thời điểm giao để báo cáo lịch sử không thay đổi âm thầm khi nhân viên chuyển bộ phận. Múi giờ sử dụng Asia/Ho_Chi_Minh.

**B38.** Chỉ phát hành chỉ số giờ học sau khi kiểm chứng nguồn sự kiện, thời gian hoạt động thực, giới hạn bất thường và chống đếm trùng. Nếu chưa đạt, dùng số bài/nhiệm vụ hoàn thành đã kiểm chứng; không thay bằng thời lượng danh nghĩa của nội dung rồi gọi là giờ học thực tế.

**B39.** Xuất CSV/Excel theo cùng bộ lọc và quyền của màn hình; có thời điểm xuất, định nghĩa cột và trạng thái dữ liệu. Báo cáo lớn chạy nền, link tải có thời hạn và kiểm tra quyền tại lúc tải. Số trên dashboard, file xuất và dữ liệu đối soát phải thống nhất.

### 14. Thông báo, hỗ trợ và vận hành

**B40.** Có thông báo mời, giao học, nhắc hạn, quá hạn, nhận bài, phản hồi, sắp hết hạn hợp đồng và lỗi cần xử lý. Dùng email và thông báo trong cổng; chống gửi trùng khi job thử lại, giới hạn tần suất và cho phép gửi lại khi lỗi. Đề xuất nhắc học trước 7 ngày và 1 ngày, quá hạn tối đa một lần/tuần; nhắc hợp đồng trước 30 và 7 ngày.

**B41.** Người học có thể điều chỉnh email nhắc thông thường; thông báo nghiệp vụ bắt buộc vẫn có trong cổng. Nội dung email chỉ chứa dữ liệu tối thiểu; mở chi tiết phải đăng nhập đúng không gian.

**B42.** CMS quản lý doanh nghiệp, gói đã xác nhận bên ngoài, số chỗ, nội dung, quản trị viên, import ban đầu, kích hoạt, gia hạn/hủy theo ngày hiệu lực và lịch sử thao tác. Có trạng thái sẵn sàng bàn giao và lỗi mời/import/export để vận hành xử lý. Doanh nghiệp tự quản nhân sự trên cổng B2B trong quyền được cấp; thao tác thay người dùng cần quyền riêng, không thuộc mặc định phiên bản đầu.

## IV. RANH GIỚI HỆ THỐNG VÀ ĐIỀU KIỆN CHẤT LƯỢNG

### 15. Phạm vi xử lý theo từng hệ thống

Phiên bản đầu gồm CMS WeUp, e-learning cá nhân, cổng B2B chung và mobile app WeUp. Web và mobile có cùng phạm vi nghiệp vụ, vai trò, quyền và dữ liệu B2C/B2B. Web vào cổng B2B chung; mobile chuyển không gian ngay trong app, không có subdomain. Hai giao diện dùng chung Backend/API; không mặc định loại chức năng HR, Manager hoặc CEO khỏi mobile.

| Hệ thống | Phạm vi xử lý |
|---|---|
| CMS WeUp (elearning-cms) | Tiếp nhận thông tin giao dịch đã xác nhận; ghi nhận doanh nghiệp/gói, nội dung và thời hạn; tạo quản trị viên; import nhân viên ban đầu; bàn giao; cập nhật gia hạn/hủy và nhật ký. Không xử lý đặt mua hoặc thanh toán. |
| E-learning cá nhân (apps/web) | Giữ hành trình cá nhân. Thêm popup sau đăng nhập cho người có cả hai quyền; chuyển không gian và chuyển phiên sang B2B; xử lý email/Google. Quyền cá nhân giữ nguyên khi gói doanh nghiệp bị hủy. |
| Cổng B2B chung (apps/workspace) | Nhận diện doanh nghiệp sau xác thực; bỏ lookup theo subdomain riêng. HR tự import nhân viên sau khi kích hoạt tài khoản; quản lý nhóm, giao học và báo cáo. Nhân viên/Manager/CEO vào đúng chức năng theo quyền. |
| Core e-learning (elearning-core-service) | Doanh nghiệp, gói được xác nhận ngoài hệ thống, số chỗ, nội dung, assignment, tiến độ/kết quả, đánh giá và báo cáo. Dùng chung nghiệp vụ import cho CMS/B2B; chống trùng và cấp vượt; thực thi hủy/hết hạn đúng thời điểm. |
| Authentication (elearning-authentication-service) | Một định danh; lời mời/kích hoạt và liên kết tài khoản; lấy các không gian được phép; tạo phiên đúng công ty/vai trò; chuyển phiên; kiểm soát thu hồi. Chốt nguồn dữ liệu membership có thẩm quyền với Core. |
| Mobile app (Android / iOS) | Triển khai đầy đủ nghiệp vụ tương ứng web: chọn/chuyển không gian, nhân sự/import theo quyền, giao học, học và đồng bộ tiến độ, quiz/bài nộp/phản hồi, báo cáo và thông báo theo vai trò. Dùng chung API và dữ liệu; điều chỉnh thao tác tệp/Excel, điều hướng và hiển thị cho điện thoại. |
| Hạ tầng / vận hành | Một hostname B2B, SSL, định tuyến, cấu hình phiên, email, tệp, worker, staging và giám sát. Không cấp subdomain theo khách hàng. Theo dõi riêng tiến độ chuẩn bị nội dung và phát triển phần mềm. |

Hạ tầng vận hành một hostname B2B chung, SSL, định tuyến, phiên đăng nhập giữa cổng cá nhân/B2B, email, lưu trữ bài nộp, worker, staging và giám sát. Không cần wildcard DNS hoặc cấp tên miền theo từng khách hàng. Chốt tên miền thực tế và kiểm chứng chuyển phiên sớm; .com là ví dụ, source hiện có cấu hình .vn. Chọn chế độ không làm đổi ngữ cảnh của tab cá nhân/B2B khác đang mở.

### 16. Yêu cầu bắt buộc trước khi mở pilot

Cách ly dữ liệu ở API và mọi đường truy cập: đọc/ghi, tìm kiếm, file, export, job nền, cache và nhật ký. Kiểm tra doanh nghiệp, membership, vai trò, phạm vi phòng ban và quyền nội dung còn hiệu lực. Một cổng chung không làm mất yêu cầu cách ly; không tin mã doanh nghiệp client gửi như bằng chứng cấp quyền. Chốt nguồn dữ liệu có thẩm quyền và cách đồng bộ/thu hồi giữa Auth và Core.

Không dùng chung một trạng thái quyền học để thay cho quyền cá nhân và quyền doanh nghiệp. Bắt buộc kiểm thử trường hợp cùng người, cùng nội dung nhưng nhiều nguồn cấp quyền. Các tác vụ nền giữ đúng ngữ cảnh và kiểm tra lại quyền khi thực thi nếu có thể đã bị thu hồi.

Dữ liệu cá nhân và bài nộp chỉ hiển thị cho đúng người; không ghi mật khẩu, token hoặc toàn bộ bài nộp vào log. Có chính sách lưu/xóa, xuất trả dữ liệu và phạm vi xem của Support được chủ sở hữu duyệt. Sao lưu phải có bằng chứng khôi phục, không chỉ có cấu hình lịch chạy.

Mục tiêu tải tham chiếu để thiết kế: 50 doanh nghiệp, tối đa 2.000 thành viên/doanh nghiệp. Đề xuất thử tải pilot 100 phiên đồng thời, dashboard P95 dưới 3 giây và xử lý dữ liệu import 1.000 dòng dưới 2 phút, không tính thời gian nhà cung cấp email giao thư. Đây là mục tiêu cần xác nhận theo môi trường và tập dữ liệu tại G0; không phải số đo hiện có.

Giao diện tiếng Việt, responsive trên màn hình điện thoại, có trạng thái trống/đang tải/lỗi/thành công. Kiểm tra các hành trình mất kết nối, token hết hạn, job lỗi và thao tác lặp. Chuỗi giao diện được tổ chức để có thể bổ sung ngôn ngữ sau.

### 17. Phần việc để sau phiên bản đầu

- SSO/SCIM và đồng bộ HR
- tích hợp LMS sâu
- nội dung doanh nghiệp tự biên soạn đầy đủ
- phân cấp tổ chức nhiều tầng và tập đoàn nhiều pháp nhân
- AI chấm năng lực hoặc nhập vai nâng cao
- chống gian lận thi chuyên dụng
- billing/hóa đơn tự động
- chứng chỉ nâng cao
- đa quốc gia

Phần việc ngoài phạm vi vẫn phải có điểm mở rộng hợp lý; không xây trước toàn bộ chỉ vì có khả năng phát sinh. Mọi bổ sung phải nêu tác động tới nghiệp vụ, dữ liệu, nghiệm thu và lịch.

## V. TỔ CHỨC TRIỂN KHAI BẰNG AI AGENT

### 18. Vai trò và trách nhiệm

| Vai trò Agent | Trách nhiệm chính |
|---|---|
| A01 · Điều phối | Backlog, phụ thuộc, trạng thái, bằng chứng và cảnh báo đường găng. |
| A02 · Nghiệp vụ | Quy tắc, ngoại lệ, nội dung mẫu và tiêu chí nghiệm thu. |
| A03 · Kiến trúc | Quyền, dữ liệu, hợp đồng API và ảnh hưởng tới B2C. |
| A04 · UX/UI | Luồng theo vai trò; trạng thái trống, tải, lỗi và thành công. |
| A05 · Backend | Auth/Core theo từng phần việc được phân tách. |
| A06 · Web / Mobile | CMS, web B2C/B2B và mobile; cùng nghiệp vụ, giao diện phù hợp từng nền tảng. |
| A07 · QA | Kiểm thử độc lập, hồi quy, đối soát và UAT. |
| A08 · DevSecOps | Staging, CI, an toàn, giám sát, sao lưu và phục hồi. |
| A09 · Tài liệu | Hướng dẫn sử dụng, hỗ trợ và hồ sơ bàn giao. |

Các vai trò không tương đương chín luồng lập trình độc lập. Sau khi chốt API, tách thực hiện CMS, web và mobile để chạy song song, cùng bộ tiêu chí nghiệp vụ; mỗi vùng schema có một đầu mối migration. QA kiểm tra quyền và tính nhất quán web–app từ đầu. Lịch chung phụ thuộc năng lực tích hợp thực tế của cả hai giao diện.

### 19. Quy trình hoàn thành một nhiệm vụ

Mỗi task có mã, người/Agent chịu trách nhiệm, yêu cầu nghiệp vụ, điều kiện chấp nhận, phụ thuộc và cách kiểm chứng. Luồng thực hiện: đặc tả → thiết kế cần thiết → lập trình trên nhánh riêng → test và phản biện độc lập → tích hợp → kiểm thử staging → nghiệm thu.

Chỉ ghi hoàn thành khi có thay đổi có thể kiểm tra, CI đạt các kiểm thử tương ứng, luồng staging hoạt động và tài liệu liên quan được cập nhật. Agent viết mã không tự xác nhận kết quả cuối cùng. Thay đổi quyền, dữ liệu và phát hành khách hàng có người phụ trách phê duyệt.

Trưởng IT chịu trách nhiệm kiến trúc và điều kiện phát hành; Chủ sản phẩm chịu trách nhiệm quy tắc, nội dung mẫu và giá trị sử dụng; HR/Manager/Learner/CEO tham gia UAT đúng vai trò. Cần xác nhận lịch tham gia từ đầu; thiếu thời gian duyệt hoặc dữ liệu mẫu là phụ thuộc tiến độ, không được mặc định bằng không.

## VI. LỘ TRÌNH VÀ CỔNG KIỂM SOÁT

### 20. Cách đọc lộ trình

Lộ trình 7 tuần: tuần 1 khảo sát/thiết kế; tuần 2–5 implement Backend/CMS/web/mobile song song; tuần 6 kiểm thử full và UAT; tuần 7 pilot. Một tuần implement bổ sung tập trung vào phần nghiệp vụ làm rõ hơn bản gốc. G0 chốt task, phụ thuộc và nguồn lực; bản app thử và dữ liệu mẫu chuẩn bị từ đầu.

Mốc tham chiếu nếu khởi động 16/11/2026: đủ chức năng staging cuối tuần 5 (18/12); kiểm thử/UAT kết thúc tuần 6 (25/12); pilot trong tuần 7 (28/12–01/01/2027). Đây là mốc theo tuần lịch; ngày làm việc và lịch nghỉ thực tế được xác nhận khi chốt lịch vận hành.

### 21. Các giai đoạn triển khai

| Thời gian | Công việc và đầu ra | Cổng kiểm soát |
|---|---|---|
| Tuần 1 (16–20/11) | **Khảo sát và thiết kế.** Kiểm chứng source web/app, quyền và tiến độ. Chốt nghiệp vụ, API chung, dữ liệu, UX, task/phụ thuộc, staging và test baseline; chuẩn bị nội dung mẫu và cách phân phối app thử. | G0 (17/11): xác nhận nền tảng/nguồn lực. G1 (20/11): duyệt thiết kế và backlog triển khai. |
| Tuần 2 (23–27/11) | **Implement nền doanh nghiệp.** Core/Auth làm doanh nghiệp, gói, số chỗ và membership; CMS thiết lập gói từ giao dịch ngoài hệ thống, import ban đầu. Web/app làm đăng nhập, chọn không gian và HR tự import sau bàn giao. | G2: hai kênh import đúng số chỗ; chuyển đúng không gian; thu hồi B2B giữ B2C; không truy cập chéo. |
| Tuần 3 (30/11–04/12) | **Implement học tập và đánh giá.** Core làm chương trình, giao học, deadline, tiến độ và đánh giá. Web/app triển khai cùng luồng học, quiz, bài nộp và phản hồi Manager; kiểm thử đồng bộ hai kênh khi tích hợp. | Demo giao học → học/nộp → phản hồi trên web/app. QA kiểm thử từng phần trong tuần. |
| Tuần 4 (07–11/12) | **Hoàn thiện chức năng nền và báo cáo.** Hoàn thiện báo cáo theo vai trò, export, thông báo, CMS vận hành; nối hành trình cấp quyền → học → đánh giá trên web/app. Demo nội bộ để phát hiện sớm lỗi tích hợp. | Demo chức năng nền cuối tuần 4. Các ngoại lệ nghiệp vụ và tích hợp được hoàn thiện trong tuần 5. |
| Tuần 5 (14–18/12) | **Hoàn thiện nghiệp vụ bổ sung và tích hợp.** Hoàn thiện tiếp nhận/gia hạn/hủy gói, hai kênh import; xử lý giao trùng, đổi nhóm, công nhận tiến độ cũ/học lại và công thức báo cáo. Tích hợp thống nhất CMS/web/app, đối soát dữ liệu và xử lý ngoại lệ. | G3 (18/12): đủ nghiệp vụ trên staging, không lỗi chặn hành trình chính; có bản app tích hợp sẵn cho full test. |
| Tuần 6 (21–25/12) | **Kiểm thử full và UAT.** Chạy đầy đủ bộ test trên web/Android/iOS, đối soát số liệu, cách ly dữ liệu, hồi quy B2C, tải và phục hồi; người dùng mục tiêu UAT. Sửa lỗi, chạy lại phần bị ảnh hưởng, hoàn thiện hướng dẫn. | G4 (25/12): test/UAT đạt; không lỗi mất dữ liệu, sai quyền hoặc chặn luồng; đủ điều kiện pilot. |
| Tuần 7 (28/12–01/01) | **Pilot và tổng kết.** Mở cho 1–2 doanh nghiệp trên web/app; theo dõi sử dụng, hỗ trợ, sửa lỗi và hồi quy. Tổng hợp phản hồi từng vai trò, lỗi tồn đọng và phương án vận hành/mở rộng. | G5 (cuối tuần 7): tổng kết pilot và quyết định bước tiếp theo; ngày làm việc theo lịch nghỉ thực tế. Một tuần pilot đánh giá vận hành/trải nghiệm, chưa kết luận hiệu quả đào tạo dài hạn. |

### 22. Đường găng và điều kiện điều chỉnh

Đường găng: chốt quyền và dữ liệu → nền tổ chức/hợp đồng → cấp quyền và người nhận → giao học/kết quả → đánh giá/phản hồi → báo cáo đối soát → UAT → pilot. Đăng nhập chuyển không gian là thử nghiệm sớm xuyên suốt, không phải hạng mục để cuối lịch.

Tách đầu mối Backend/Auth, CMS, web và mobile để chạy song song trên API chung; một đầu mối kiểm soát schema/migration. Nội dung mẫu, dữ liệu import và bản app thử chuẩn bị sớm. Theo dõi tiến độ bằng hành trình đạt nghiệm thu và phụ thuộc thực tế, không bằng số Agent hoặc số dòng mã.

Một tuần tăng thêm được phân bổ cho nghiệp vụ bổ sung và tích hợp: bàn giao gói từ xác nhận ngoài hệ thống, gia hạn/hủy đúng ngày hiệu lực, hai kênh import không trùng/vượt chỗ, giao học trùng hoặc thay đổi nhóm, công nhận kết quả cũ/học lại và công thức báo cáo. Nếu task chặn mốc, báo rõ phần việc còn lại và phương án xử lý; thay đổi lịch/phạm vi tiếp theo cần có căn cứ.

## VII. BACKLOG BÀN GIAO VÀ NGHIỆM THU

### 23. Các gói công việc cần chuyển thành task

| Gói / thời gian / phụ trách | Phạm vi | Đầu ra |
|---|---|---|
| WP01 · W1 · A02/A03/A08 | Nền tảng và quyết định | bản đồ hệ thống, G0, API/UX, baseline, dữ liệu mẫu. |
| WP02 · W2 + W5 · A05/A06 | Tổ chức và hợp đồng | B01–B05. |
| WP03 · W2 + W5 · A05/A06 | Danh tính, số chỗ và nhân sự | B06–B14; CMS nhập ban đầu, HR tự nhập; chuyển không gian trên web/app. |
| WP04 · W2–3 · A05/A06 | Nội dung và quyền | B15–B18; quyền nội dung qua web/app và URL/API trực tiếp. |
| WP05 · W3 + W5 · A05/A06 | Chương trình và nghĩa vụ | B19–B24; cùng quy tắc giao học trên web/app. |
| WP06 · W3–4 + W5 · A05/A06 | Người học và kết quả | B25–B29; player hai kênh, tiến độ web ↔ app. |
| WP07 · W3–4 · A05/A06/A02 | Đánh giá và Manager | B30–B34; quiz, nộp và phản hồi trên web/app. |
| WP08 · W4–5 · A05/A06/A09 | Báo cáo, thông báo và CMS vận hành | B35–B42; CMS vận hành, báo cáo/thông báo web/app. |
| WP09 · Test từ W1–5; full W6 · A07/A08 | Chất lượng và UAT | Hồi quy B2C/B2B web/Android/iOS; đồng bộ, phân quyền, tải và phục hồi. |
| WP10 · W7 · A01/A09 + các vai trò | Pilot và tổng kết | Pilot web + app, phản hồi và hồ sơ quyết định G5. |

Mỗi gói phải phân rã thành task nhỏ theo hành trình có thể demo, bổ sung effort, phụ thuộc và tiêu chí hoàn thành trước khi được coi là lịch thực thi. Không dùng số gói hoặc số Agent để suy ra phần trăm hoàn thành.

### 24. Bộ nghiệm thu đầu-cuối

| Mã | Tình huống và điều kiện phải đạt |
|---|---|
| U01 | Từ xác nhận mua bán ngoài hệ thống, Admin chuẩn bị bộ nội dung, ghi nhận doanh nghiệp/gói trên CMS, cấp quản trị viên và bàn giao mà không sửa DB. Không phát sinh giao dịch thanh toán trong CMS. |
| U02 | Kiểm thử cả Admin WeUp import qua CMS và doanh nghiệp tự import sau khi nhận tài khoản: đúng công ty, số chỗ và lời mời; báo lỗi/trùng từng dòng; import lại hoặc giao thoa hai kênh không tạo trùng. |
| U03 | Mua 100 chỗ, cấp 80 còn 20; thao tác đồng thời không vượt giới hạn; thu hồi/chuyển chỗ giữ nguyên lịch sử người cũ. |
| U04 | Người có tài khoản và quyền B2C nhận lời mời, chuyển đúng không gian. |
| U05 | Cùng một nội dung được mua cá nhân và được công ty cấp: thu hồi/hết hạn công ty không mất quyền cá nhân; dữ liệu doanh nghiệp không lộ qua B2C. |
| U06 | Giao chương trình cho nhóm/cá nhân, xử lý người mới, nhiều phòng ban, giao trùng, thay hạn và gỡ một nguồn đúng quy tắc. |
| U07 | Học trên web rồi tiếp tục trên app và ngược lại; chọn đúng không gian, giữ đúng tiến độ/nghĩa vụ và quy tắc công nhận kết quả cũ hoặc học lại. |
| U08 | Quiz lưu đúng lần làm và kết quả; bài thực hành được nộp, Manager nhận xét/yêu cầu nộp lại và nhân viên nhận phản hồi. |
| U09 | Manager phòng A không xem phòng B ngoài phạm vi; doanh nghiệp A không đọc/ghi/tải file/export dữ liệu B qua API hoặc URL. |
| U10 | HR/Manager/CEO xem đúng phạm vi; dashboard và file xuất khớp bộ dữ liệu đối soát, không đếm trùng người hoặc lấy lịch sử cá nhân sai phạm vi. |
| U11 | Hủy gói theo xác nhận bên ngoài, hết hạn hoặc ngưng membership chặn quyền B2B đúng ngày hiệu lực kể cả phiên còn sống; lịch sử và quyền B2C được giữ. Gia hạn qua CMS phục hồi đúng quyền. |
| U12 | Nhắc hạn, phản hồi và job nền đúng người, không gửi trùng khi retry, có xử lý lỗi. |
| U13 | Thao tác nhạy cảm có người thực hiện, thời gian và lý do; quyền xem nhật ký đúng phạm vi. |
| U14 | Sao lưu, khôi phục và rollback được thử và có biên bản; tải đáp ứng mục tiêu được duyệt. |
| U15 | Hành trình B2C chính tiếp tục hoạt động trên web và app hiện tại sau thay đổi. |
| U16 | HR, Manager, Learner và CEO hoàn thành tác vụ theo quyền trên web và mobile với cùng kết quả; có bằng chứng UAT và bản app thử trước pilot. |

### 25. Điều kiện quyết định tại G5

Hồ sơ gồm demo hoạt động, kết quả U01–U16 và các ngoại lệ đã duyệt, báo cáo an toàn dữ liệu, số liệu sử dụng pilot, lỗi tồn đọng, hướng dẫn hỗ trợ, kết quả phục hồi và đề xuất ngân sách/lộ trình tiếp. Chỉ mở rộng khi người có thẩm quyền chấp nhận rủi ro còn lại; hoàn thành lập trình không đồng nghĩa hoàn thành dự án.

## VIII. QUYẾT ĐỊNH CẦN CHỐT VÀ QUẢN TRỊ THAY ĐỔI

### 26. Các quyết định bắt buộc tại G0/G1

| Mã | Quyết định cần chốt |
|---|---|
| Q01 | Chốt hostname B2B web, thiết bị Android/iOS hỗ trợ và kênh phân phối app; nghiệp vụ web/mobile thống nhất. |
| Q02 | Pilot giới hạn một quan hệ doanh nghiệp hoạt động hay cho nhiều doanh nghiệp/người? |
| Q03 | Lời mời/tạm ngưng có giữ chỗ? Ai xác nhận mua bán, gia hạn/hủy; áp dụng ngay hay cuối kỳ; gói chồng lấn xử lý thế nào? |
| Q04 | Nội dung được cấp theo gói nào, gỡ nội dung và hết hạn tác động nhiệm vụ ra sao? |
| Q05 | Lộ trình chỉ khuyến nghị hay có khóa tuần tự; người mới vào nhóm nhận nhiệm vụ theo snapshot hay tự động? |
| Q06 | Công nhận tiến độ cũ, học lại và tiêu chí hoàn thành cụ thể cho từng loại nội dung? |
| Q07 | Quiz, lần làm, điểm đạt, bài nộp và người chấm thay thế? |
| Q08 | CEO/Support được xem mức dữ liệu nào; quy định giữ/xóa và xuất trả? |
| Q09 | Quy mô pilot, bộ dữ liệu tải và ngưỡng chất lượng? |
| Q10 | Ai bàn giao bộ nội dung và danh sách nhân viên? Import ban đầu hay doanh nghiệp tự nhập; khi nào được gửi lời mời; ai UAT và duyệt? |
| Q11 | Nguồn dữ liệu doanh nghiệp/membership và phương án chuyển đổi không ảnh hưởng B2C? |
| Q12 | Đường cơ sở tiến độ và ngân sách Agent/hạ tầng/con người được duyệt sau ước lượng task? |

Các quy tắc ghi “đề xuất” trong tài liệu là phương án mặc định để thảo luận, không phải quyết định đã được thông qua. Mỗi quyết định lưu người duyệt, ngày hiệu lực, tác động và phiên bản tài liệu. Yêu cầu mới sau G1 phải có đánh giá phạm vi, effort, hồi quy và thay đổi mốc trước khi đưa vào backlog cam kết.

### 27. Nhịp điều phối, nguồn lực và cảnh báo

Hằng ngày A01 tổng hợp task đã đạt điều kiện hoàn thành, phần đang làm, blocker, lỗi mới và ảnh hưởng đường găng. Hằng tuần demo hành trình có thể sử dụng và đối chiếu Gate; không dùng số dòng mã, số PR hoặc lời Agent báo xong làm thước đo tiến độ.

Ngân sách tách chi phí Agent/công cụ, staging/CI/lưu trữ/email, giờ duyệt và UAT, hỗ trợ pilot và dự phòng làm lại. G0 xác nhận mức sử dụng, trần chi phí và người theo dõi; chưa gán số tiền khi chưa có dữ liệu thực tế.

Báo ngay khi quyền B2C/B2B chưa tách được, truy cập chéo tổ chức, báo cáo không đối soát được, nội dung mẫu chưa sẵn hoặc task nền tảng chặn giai đoạn sau. Người phụ trách phải đưa phương án sửa, giảm phạm vi có phê duyệt hoặc điều chỉnh lịch; không bù bằng cách bỏ kiểm thử hoặc gọi demo là pilot.

### 28. Hồ sơ cần có sau giai đoạn khởi động

- **Bản đồ hiện trạng và quyết định:** danh sách dùng lại/sửa/xây mới; Q01–Q12; quyền và vòng đời dữ liệu.
- **Thiết kế và thực thi:** nguyên mẫu theo vai trò; backlog có effort, phụ thuộc; bộ test nền và staging.
- **Điều kiện pilot:** đối tác, dữ liệu, nội dung mẫu; lịch Gate và người tham gia; thời gian và ngân sách cập nhật.
