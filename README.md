# Chiến dịch tiếp cận khách hàng B2B lạnh đa kênh (Email, LinkedIn, Phone)

> **Nhóm chuyên môn:** Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng | **Kho độc lập:** `vbc-official/sls-b2b-prospecting-outreach` | **Giấy phép:** MIT

Thiết kế chuỗi tiếp cận khách hàng B2B tiềm năng (Outbound Prospecting) kết hợp Cold Email, LinkedIn và Cold Call theo kịch bản cá nhân hóa, đảm bảo tỷ lệ mở, tỷ lệ phản hồi và tuân thủ quy định chống spam.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chiến dịch tiếp cận khách hàng B2B lạnh đa kênh (Email, LinkedIn, Phone)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Đội ngũ SDR/B2B Sales cần chủ động tìm kiếm khách hàng doanh nghiệp lớn thay vì chỉ chờ đợi nguồn Lead từ quảng cáo.
- Tỷ lệ phản hồi từ chiến dịch Cold Email hoặc tin nhắn LinkedIn hiện tại dưới 2% do nội dung rập khuôn, mang tính chào bán lộ liễu.
- Cần chuẩn hóa lịch trình tiếp cận đa kênh trong 14-21 ngày để đặt lịch hẹn khám phá nhu cầu (Discovery Call) với người ra quyết định.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `sls-b2b-prospecting-outreach` để thực hiện: Chiến dịch tiếp cận khách hàng B2B lạnh đa kênh (Email, LinkedIn, Phone)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chiến dịch tiếp cận khách hàng B2B lạnh đa kênh (Email, LinkedIn, Phone)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chiến dịch tiếp cận khách hàng B2B lạnh đa kênh (Email, LinkedIn, Phone)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 91/2020/NĐ-CP của Chính phủ về chống tin nhắn rác, thư điện tử rác, cuộc gọi rác (quy định về quyền từ chối nhận quảng cáo và nhãn định danh).
- Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 & Nghị định 356/2025/NĐ-CP về xử lý dữ liệu cá nhân công khai và trách nhiệm thông báo mục đích liên hệ hợp pháp.
- Phương pháp Outbound Sequence đa điểm chạm (Multi-touch Omnichannel Cadence) và kỹ thuật viết Cold Email theo mô hình AIDA / PAS / QVC.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Danh sách tài khoản mục tiêu (Target Account List)** | Tên công ty, website, quy mô, chức danh người liên hệ, email công việc hoặc hồ sơ LinkedIn đã xác thực. |
| **Tài liệu ICP & Nỗi đau ngành** | 2-3 vấn đề cấp bách nhất mà chức danh mục tiêu đang gặp phải và kết quả định lượng sản phẩm mang lại. |
| **Bằng chứng xã hội (Social Proof)** | Case study cùng ngành, số liệu cải thiện cụ thể (ví dụ: giảm 30% chi phí, tiết kiệm 10 giờ/tuần) và tên khách hàng tham chiếu. |
| **Hạ tầng gửi & Kênh liên hệ** | Tên miền gửi email phụ (Secondary Domain) đã cấu hình SPF/DKIM/DMARC, tài khoản LinkedIn và đầu số Voice Brandname. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Danh sách tài khoản mục tiêu (Target Account List)": "<Tên công ty, website, quy mô, chức danh người li>",
  "Tài liệu ICP & Nỗi đau ngành": "<2-3 vấn đề cấp bách nhất mà chức danh mục tiêu đ>",
  "Bằng chứng xã hội (Social Proof)": "<Case study cùng ngành, số liệu cải thiện cụ thể >",
  "Hạ tầng gửi & Kênh liên hệ": "<Tên miền gửi email phụ (Secondary Domain) đã cấu>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Làm sạch dữ liệu và phân nhóm cá nhân hóa
  - Kiểm tra tính hợp lệ của email (Email Verification) để giữ tỷ lệ Bounce dưới 2%, loại bỏ các số nằm trong danh sách DNC (Do Not Call).
  - Nghiên cứu nhanh 3 phút mỗi khách hàng (tin tức công ty, bài đăng LinkedIn, tin tuyển dụng) để tạo câu mở đầu cá nhân hóa (Icebreaker).

### Bước 2: Thiết kế chuỗi đa kênh 14-21 ngày (Outreach Sequence)
  - Sắp xếp 7-10 điểm chạm luân phiên qua Email, LinkedIn (kết nối, tương tác, nhắn tin) và Cold Call trong 3 tuần.
  - Đảm bảo mỗi điểm chạm mang lại một góc nhìn giá trị mới (bài toán, case study, dữ liệu thị trường) thay vì chỉ hỏi 'Anh/chị đã đọc email chưa?'.

### Bước 3: Soạn thảo mẫu thông điệp cho từng kênh
  - Viết Cold Email ngắn gọn dưới 120 từ gồm: Tiêu đề gợi tò mò, Câu mở đầu cá nhân hóa, Nỗi đau + Giá trị định lượng, Lời kêu gọi hành động (CTA) nhẹ nhàng.
  - Soạn kịch bản mở đầu Cold Call 30 giây theo cấu trúc: Xin phép lịch sự - Lý do gọi gắn với bối cảnh khách hàng - Câu hỏi mở khơi gợi vấn đề.

### Bước 4: Thiết lập kỹ thuật gửi và tuân thủ chống spam
  - Giới hạn số lượng email gửi mỗi hộp thư ở mức 30-50 email/ngày sau khi làm ấm (Warm-up) tên miền phụ, tránh gửi hàng loạt vào giờ cao điểm lọc spam.
  - Đính kèm tùy chọn từ chối nhận thông tin (Opt-out) rõ ràng ở cuối email và sử dụng định danh cuộc gọi hợp lệ theo Nghị định 91/2020/NĐ-CP.

### Bước 5: Đo lường A/B Testing và tối ưu tỷ lệ hẹn gặp
  - Theo dõi các chỉ số theo tuần: Tỷ lệ mở (>= 45%), Tỷ lệ phản hồi (>= 5%), Tỷ lệ đặt lịch hẹn thành công (Meeting Booked Rate).
  - Thử nghiệm A/B từng thành phần (tiêu đề email, CTA hỏi 15 phút trao đổi vs gửi tài liệu) và loại bỏ biến thể kém hiệu quả.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tỷ lệ Bounce tối đa cho phép: <= 2% (nếu vượt 3% phải dừng chiến dịch để lọc lại danh sách email ngay lập tức).
- Công thức độ dài Cold Email chuẩn: Tiêu đề <= 5 từ, Nội dung <= 120 từ, tối đa 1 liên kết hoặc 0 liên kết ở email đầu tiên để tránh bộ lọc rác.
- Tỷ lệ chuyển đổi mục tiêu Outbound B2B: 100 tài khoản tiếp cận -> 15-20 phản hồi -> 5-8 cuộc gọi khám phá (Discovery Call) được đặt lịch.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Dùng tên miền chính của công ty để gửi Cold Email hàng loạt, dẫn đến rơi vào danh sách đen (Blacklist) và ảnh hưởng cả email giao dịch bình thường.
- [!] Gửi cùng một nội dung quảng cáo dài 500 chữ đính kèm file PDF nặng ngay từ lần chạm đầu tiên.
- [!] Bỏ cuộc sau 1-2 lần gửi không thấy trả lời, trong khi phần lớn phản hồi B2B đến từ điểm chạm thứ 4 đến thứ 7.

### Checklist đầu ra bắt buộc
- [ ] Lịch trình chuỗi tiếp cận đa kênh (Sequence Blueprint) 7-10 điểm chạm trong 21 ngày.
- [ ] Bộ mẫu 5 Cold Email, 3 tin nhắn LinkedIn và 1 kịch bản mở đầu Cold Call theo từng Persona.
- [ ] Checklist kiểm tra kỹ thuật tên miền (SPF, DKIM, DMARC) và tuân thủ chống tin nhắn/cuộc gọi rác.
- [ ] Bảng theo dõi hiệu quả chiến dịch (Open Rate, Reply Rate, Positive Reply, Meetings Booked).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/sls-b2b-prospecting-outreach.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\sls-b2b-prospecting-outreach` (Windows) hoặc `~/.gemini/config/plugins/sls-b2b-prospecting-outreach` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/sls-b2b-prospecting-outreach/` vào `.agents/skills/sls-b2b-prospecting-outreach` hoặc `.claude/skills/sls-b2b-prospecting-outreach`.

### Cấu trúc tệp trong Repository
```text
sls-b2b-prospecting-outreach/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/sls-b2b-prospecting-outreach/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
