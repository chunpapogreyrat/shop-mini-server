import { products, generateId } from "../data/products.js";

// Bài tập về nhà 3: kiểm tra dữ liệu dùng chung cho POST và PUT.
// partial = true (PUT): chỉ kiểm tra những trường có gửi lên.
// Trả về chuỗi lỗi, hoặc null nếu hợp lệ.
function validateProduct(body, { partial = false } = {}) {
  const { name, price, category, stock } = body;
  const has = (key) => !partial || body[key] !== undefined;

  if (has("name") && (typeof name !== "string" || name.trim() === "")) {
    return "name không được để trống";
  }
  if (has("category") && (typeof category !== "string" || category.trim() === "")) {
    return "category không được để trống";
  }
  if (has("price") && (typeof price !== "number" || price < 0)) {
    return "price phải là số không âm";
  }
  if (stock !== undefined && (!Number.isInteger(stock) || stock < 0)) {
    return "stock phải là số nguyên không âm";
  }
  return null;
}

// GET /api/products?keyword=thun&category=Thời trang
export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const kw = keyword.toLowerCase();
  const result = products.filter(
    (p) => p.name.toLowerCase().includes(kw) && (!category || p.category === category)
  );
  res.json(result);
}

// GET /api/products/:id
export function getById(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

// POST /api/products
export function create(req, res) {
  const { name, price, category, stock = 0 } = req.body;
  if (!name || typeof price !== "number" || price < 0 || !category) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  const product = { id: generateId(), name, price, category, stock };
  products.push(product);
  res.status(201).json(product); // 201 Created
}

// PUT /api/products/:id
export function update(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  // Bài tập về nhà 3: PUT trước đây nhận cả price: -1, giờ kiểm tra giống create
  const error = validateProduct(req.body, { partial: true });
  if (error) {
    return res.status(400).json({ message: error });
  }
  products[index] = { ...products[index], ...req.body, id: products[index].id };
  res.json(products[index]);
}

// Bài tập về nhà 1 – PATCH /api/products/:id/stock
// Chỉ đổi tồn kho, body đúng dạng { "stock": số }; các trường khác bị bỏ qua.
export function updateStock(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  const { stock } = req.body;
  if (typeof stock !== "number" || !Number.isInteger(stock) || stock < 0) {
    return res.status(400).json({ message: "stock phải là số nguyên không âm" });
  }
  product.stock = stock;
  res.json(product);
}

// DELETE /api/products/:id
export function remove(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  products.splice(index, 1);
  res.status(204).end(); // 204 No Content
}
