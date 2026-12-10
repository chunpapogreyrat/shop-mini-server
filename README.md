# shop-mini-server

Back-end REST API cho ShopMini (ichiE2), bài tập môn Công nghệ lập trình hiện đại – Lab 5, Lab 6.
Front-end React nằm ở repo [shop-mini-client](https://github.com/chunpapogreyrat/shop-mini-client).

Lab 6: đọc/ghi MySQL thật qua `mysql2` (pool), kiểm tra dữ liệu bằng `zod`, mọi lỗi trả JSON đúng mã HTTP, đặt hàng trừ tồn kho trong một transaction.

## Cấu trúc

```
database/
  schema.sql      5 bảng: categories, products, users, orders, order_items
  seed.sql        4 danh mục, 12 sản phẩm mẫu
src/
  app.js          cấu hình Express (cors, json, route, 404, errorHandler)
  server.js       thử kết nối MySQL rồi mở cổng PORT
  config/db.js    pool kết nối MySQL, đọc cấu hình từ .env
  models/         nơi duy nhất viết câu SQL (luôn dùng dấu ?)
  validators/     schema zod cho body, query, params
  middlewares/    validate (lỗi 400 theo trường), notFound, errorHandler
  controllers/    hàm xử lý từng API
  routes/         nối URL với middleware + controller
  utils/          HttpError (lỗi kèm mã HTTP)
requests.http     kiểm thử API bằng extension REST Client
```

## Chạy

1. Bật MySQL (XAMPP), chạy `database/schema.sql` rồi `database/seed.sql` (phpMyAdmin hoặc dòng lệnh `mysql -uroot < database/schema.sql`).
2. Cài thư viện và tạo file môi trường, sửa `DB_PASSWORD` nếu MySQL có mật khẩu:

   ```
   npm install
   copy .env.example .env
   ```

3. Chạy server: `npm run dev`. Terminal phải in `Đã kết nối MySQL: shopmini`.

## API

| Phương thức | Đường dẫn | Mô tả | Mã trả về |
|---|---|---|---|
| GET | `/api/health` | Kiểm tra server | 200 |
| GET | `/api/categories` | Danh sách danh mục `{ id, name }` | 200 |
| GET | `/api/products?keyword=&categoryId=&sort=&page=&limit=` | Tìm kiếm, lọc, sắp xếp (`newest`, `price_asc`, `price_desc`), phân trang | 200, 400 |
| GET | `/api/products/:id` | Một sản phẩm | 200, 400, 404 |
| POST | `/api/products` | Thêm sản phẩm | 201, 400 |
| PUT | `/api/products/:id` | Sửa sản phẩm | 200, 400, 404 |
| PATCH | `/api/products/:id/stock` | Chỉ đổi tồn kho *(bài tập Lab 5)* | 200, 400, 404 |
| DELETE | `/api/products/:id` | Xóa sản phẩm (đã có trong đơn → 409) | 204, 404, 409 |
| POST | `/api/orders` | Đặt hàng, trừ tồn kho trong transaction, giá lấy từ CSDL | 201, 400, 409 |
| GET | `/api/orders/:id` | Xem đơn hàng kèm các dòng hàng | 200, 404 |
| GET | `/api/orders?status=pending` | Danh sách đơn theo trạng thái *(bài tập về nhà)* | 200, 400 |
| PATCH | `/api/orders/:id/status` | Đổi trạng thái đơn; sang `cancelled` thì cộng lại tồn kho trong một transaction *(bài tập về nhà)* | 200, 400, 404, 409 |

Lỗi kiểm tra dữ liệu trả về dạng:

```json
{ "message": "Dữ liệu không hợp lệ", "errors": [{ "field": "price", "message": "Giá không được âm" }] }
```

Đơn đã `cancelled` không đổi trạng thái được nữa (409), đơn `done` không hủy được (409); dòng đơn hàng được khóa `FOR UPDATE` nên hủy hai lần cùng lúc không cộng kho hai lần.
