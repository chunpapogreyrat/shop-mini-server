import { products } from "../data/products.js";

// Bài tập về nhà 2 – GET /api/categories
// Tên danh mục không trùng, theo thứ tự xuất hiện trong danh sách sản phẩm.
export function getAll(req, res) {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json(categories);
}
