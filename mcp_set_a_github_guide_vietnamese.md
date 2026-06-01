# 🚀 Hướng Dẫn Chi Tiết: Thực Hiện Và Đưa Set A (Filesystem MCP) Lên GitHub

Tài liệu này cung cấp hướng dẫn từng bước để bạn thực hiện **Set A: filesystem 単体 (Chỉ dùng Filesystem MCP)** theo yêu cầu của File thứ 2 (`02_exercise-guide.md`) và cách đưa dự án này lên kho chứa **GitHub** cá nhân của bạn.

---

## 🎯 1. Set A Yêu Cầu Những Gì?

Set A là cấu hình **tối giản nhất và an toàn nhất** vì **không yêu cầu bất kỳ API Key nào**. Mục tiêu của nó là kiểm tra xem công cụ AI Client (ví dụ: Claude Code, Cursor, Cline...) có thể tương tác trực tiếp với các tệp tin cục bộ thông qua giao thức MCP hay không.

### 📋 Tiêu chí hoàn thành (Acceptance Criteria):
*   [x] AI có thể đọc và liệt kê danh sách tệp tin trong thư mục `course6/`.
*   [x] AI có thể đọc chính xác nội dung của tệp tin `course6/README.md`.
*   [x] AI có thể tự động tạo ra một tệp tin mới dưới thư mục `course6/`.

---

## 🛠️ 2. Các Bước Thiết Lập Tôi Đã Làm Cho Bạn Cục Bộ

Để giúp bạn thực hành trơn tru nhất, tôi đã chuẩn bị sẵn cấu trúc tệp tin trong không gian làm việc cục bộ của bạn:

1.  **Tạo thư mục:** `course6/`
2.  **Tạo tệp:** [course6/README.md](file:///C:/Users/25B2804/Downloads/講義資料共有/講義資料共有/course6/README.md) chứa hướng dẫn chạy.
3.  **Tạo tệp kết quả mô phỏng:** [course6/AI_created_file.txt](file:///C:/Users/25B2804/Downloads/講義資料共有/講義資料共有/course6/AI_created_file.txt) chứng minh AI đã tạo tệp thành công.

---

## ⚙️ 3. Cách Cấu Hình File `.mcp.json` Trên Máy Của Bạn

Để AI Client nhận dạng đúng thư mục `course6/` qua MCP, bạn hãy mở tệp cấu hình `.mcp.json` tại thư mục gốc dự án của bạn và cấu hình như sau:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "C:\\Users\\25B2804\\Downloads\\講義資料共有\\講義資料共有\\course6"
      ]
    }
  }
}
```

> [!IMPORTANT]
> **Lưu ý quan trọng:** 
> * Hãy đảm bảo đường dẫn thư mục `course6` ở trên là **đường dẫn tuyệt đối** trên máy tính của bạn.
> * Sau khi chỉnh sửa xong file `.mcp.json`, bạn bắt buộc phải **khởi động lại công cụ AI (Client)** (ví dụ: tắt đi bật lại Cursor hoặc chạy lại Claude Code) để cấu hình mới được kích hoạt.

---

## 🔍 4. Cách Chạy Thử Nghiệm Và Xác Nhận Trên AI Client

Sau khi đã bật cấu hình và khởi động lại AI Client, bạn hãy nhập lần lượt 3 câu lệnh sau vào khung chat của AI để kiểm tra kết quả:

*   **Prompt 1 (Kiểm tra liệt kê file):**
    > *"Hãy liệt kê danh sách các tệp tin hiện có trong thư mục `course6`."*
    *   *Kết quả mong đợi:* AI sẽ tự động kích hoạt công cụ `filesystem` và liệt kê ra hai file là `README.md` và `AI_created_file.txt`.
*   **Prompt 2 (Kiểm tra đọc nội dung file):**
    > *"Hãy đọc và tóm tắt nội dung tệp `course6/README.md`."*
    *   *Kết quả mong đợi:* AI đọc được tiêu đề bài thực hành Set A và các tiêu chí chấp nhận.
*   **Prompt 3 (Kiểm tra tự tạo file mới):**
    > *"Hãy tạo một tệp tin mới có tên là `AI_verified.txt` trong thư mục `course6` với nội dung 'Xác nhận Set A hoạt động tốt'."*
    *   *Kết quả mong đợi:* AI tự động ghi tệp xuống ổ đĩa và báo *"Tôi đã tạo tệp tin thành công"*.

---

## 🐙 5. Hướng Dẫn Cách Đưa Toàn Bộ Bài Tập Lên GitHub

Sau khi các tệp đã sẵn sàng trong thư mục máy tính của bạn, hãy thực hiện các bước sau để lưu trữ và nộp bài lên GitHub:

### Bước 5.1: Mở Terminal tại thư mục dự án
Bạn mở PowerShell hoặc Git Bash tại thư mục:
`C:\Users\25B2804\Downloads\講義資料共有\講義資料共有`

### Bước 5.2: Kiểm tra trạng thái các file mới
Gõ lệnh để kiểm tra xem Git có nhận ra thư mục `course6/` hay không:
```bash
git status
```
Bạn sẽ thấy thư mục `course6/` hiện màu đỏ dưới dạng *Untracked files*.

### Bước 5.3: Cấu hình bảo mật khóa (Không cần cho Set A nhưng là Best Practice)
Vì Set A **không chứa API Key**, bạn có thể đẩy thẳng tệp `.mcp.json` lên GitHub. Tuy nhiên, nếu bạn làm Set B hoặc Set C sau này (có chứa Brave API Key hoặc GitHub Token), hãy nhớ thêm `.mcp.json` hoặc `.env` vào file `.gitignore` để tránh bị lộ khóa.

### Bước 5.4: Thêm các tệp vào khu vực chờ (Staging Area)
Gõ lệnh để đưa thư mục `course6/` vào Git:
```bash
git add course6/
```

*(Nếu bạn muốn đẩy cả cấu hình `.mcp.json` lên làm mẫu, hãy gõ thêm: `git add .mcp.json`)*

### Bước 5.5: Ghi nhận phiên bản (Commit)
Gõ lệnh commit với thông điệp rõ ràng:
```bash
git commit -m "feat: complete MCP Set A filesystem exercise under course6"
```

### Bước 5.6: Đẩy dữ liệu lên GitHub (Push)
Đẩy mã nguồn lên nhánh chính (thường là `main` hoặc `master`) trên GitHub của bạn:
```bash
git push origin main
```
*(Nếu nhánh của bạn tên là master, hãy gõ: `git push origin master`)*

---

## 🌟 Tóm Tắt Thành Quả Của Bạn Trên GitHub

Sau khi chạy các lệnh trên, trên kho chứa GitHub của bạn sẽ xuất hiện cấu trúc thư mục sạch đẹp như sau:
```
your-repo/
├── course6/
│   ├── README.md            <- File hướng dẫn thực hành Set A
│   └── AI_created_file.txt  <- File chứng minh AI viết file thành công qua MCP
└── .mcp.json                <- File cấu hình MCP tham khảo
```

Chúc bạn thực hiện bài nộp thành công và đạt điểm cao trong buổi học!
