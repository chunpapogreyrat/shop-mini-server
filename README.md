# shop-mini-server

Back-end REST API cho ShopMini (ichiE2), bài tập môn Công nghệ lập trình hiện đại – Lab 5.
Front-end React nằm ở repo [shop-mini-client](https://github.com/chunpapogreyrat/shop-mini-client).

## Cấu trúc

```
database/
  schema.sql      5 bảng: categories, products, users, orders, order_items
  seed.sql        4 danh mục, 12 sản phẩm mẫu
src/
  app.js          cấu hình Express (cors, json, route, 404)
  server.js       mở cổng PORT
  data/           dữ liệu tạm trong bộ nhớ (buổi 6 thay bằng MySQL)
  controllers/    hàm xử lý từng API
  routes/         nối URL với controller
requests.http     kiểm thử API bằng extension REST Client
```

## Chạy

1. Tạo CSDL: mở phpMyAdmin (XAMPP) hoặc MySQL Workbench, chạy `database/schema.sql` rồi `database/seed.sql`.
2. Cài thư viện và tạo file môi trường:

   ```
   npm install
   copy .env.example .env
   ```

3. Chạy server (tự khởi động lại khi lưu file):

   ```
   npm run dev
   ```

   Mở http://localhost:4000/api/products để xem JSON.

## API

| Phương thức | Đường dẫn | Mô tả | Mã trả về |
|---|---|---|---|
| GET | `/api/health` | Kiểm tra server | 200 |
| GET | `/api/products?keyword=&category=` | Danh sách, tìm theo tên và danh mục | 200 |
| GET | `/api/products/:id` | Một sản phẩm | 200, 404 |
| POST | `/api/products` | Thêm sản phẩm | 201, 400 |
| PUT | `/api/products/:id` | Sửa sản phẩm | 200, 400, 404 |
| DELETE | `/api/products/:id` | Xóa sản phẩm | 204, 404 |
| PATCH | `/api/products/:id/stock` | Chỉ đổi tồn kho, body `{ "stock": số }` *(bài tập về nhà)* | 200, 400, 404 |
| GET | `/api/categories` | Tên danh mục không trùng *(bài tập về nhà)* | 200 |

PUT kiểm tra dữ liệu giống POST: `price` âm, `name`/`category` rỗng hay `stock` âm đều trả 400 *(bài tập về nhà)*.
