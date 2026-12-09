-- ShopMini – dữ liệu mẫu: 4 danh mục, 12 sản phẩm
-- Ảnh minh họa: Unsplash (https://unsplash.com/license), cùng ảnh với shop-mini-client
USE shopmini;

INSERT INTO categories (name) VALUES
  ('Thời trang'), ('Điện tử'), ('Gia dụng'), ('Phụ kiện');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo thun basic',          150000, 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=300&fit=crop', 'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.',           12, 1),
  ('Quần jean slim',         420000, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop',    'Quần jean co giãn nhẹ, ống đứng ôm vừa.',                            5, 1),
  ('Tai nghe Bluetooth',     690000, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop', 'Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.',                     0, 2),
  ('Bình giữ nhiệt 500ml',   185000, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop', 'Bình inox 2 lớp, giữ nóng 12 giờ, giữ lạnh 24 giờ.',                20, 3),
  ('Balo laptop 15 inch',    550000, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',    'Balo chống sốc cho laptop đến 15,6 inch, nhiều ngăn.',               8, 4),
  ('Chuột không dây',        245000, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop', 'Chuột không dây 2.4 GHz, pin AA dùng khoảng 12 tháng.',             15, 2),
  ('Áo hoodie nỉ xám',       390000, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop',    'Nỉ bông mềm, mũ hai lớp, túi kangaroo phía trước.',                  9, 1),
  ('Đồng hồ thông minh',    1290000, 'https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?w=400&h=300&fit=crop', 'Màn hình AMOLED, đo nhịp tim, theo dõi giấc ngủ, pin 7 ngày.',      10, 2),
  ('Loa Bluetooth mini',     450000, 'https://images.unsplash.com/photo-1547052178-7f2c5a20c332?w=400&h=300&fit=crop',    'Loa nhỏ gọn, chống nước IPX5, phát nhạc liên tục 10 giờ.',          18, 2),
  ('Cốc sứ trắng 350ml',      89000, 'https://images.unsplash.com/photo-1570784332176-fdd73da66f03?w=400&h=300&fit=crop', 'Sứ tráng men, dùng được trong lò vi sóng và máy rửa chén.',         40, 3),
  ('Đèn bàn cổ ngỗng',       260000, 'https://images.unsplash.com/photo-1570974802254-4b0ad1a755f5?w=400&h=300&fit=crop', 'Cổ ngỗng uốn linh hoạt, ánh sáng dịu khi học và làm việc.',          9, 3),
  ('Ví da nam',              280000, 'https://images.unsplash.com/photo-1624538000860-24716b9050f2?w=400&h=300&fit=crop', 'Ví da bò thật, nhiều ngăn đựng thẻ.',                                9, 4);
