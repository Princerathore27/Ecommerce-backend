import Product from "../models/productModels.js";

export async function getAllProducts(query = {}) {
  const { q, minPrice, maxPrice, category } = query;
  const filter = {};
  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  return Product.find(filter).sort({ createdAt: -1 });
}

export async function getProductById(id) {
  const prod = await Product.findById(id);
  if (!prod) {
    const err = new Error("Product not found");
    err.status = 404;
    throw err;
  }
  return prod;
}

export async function createProduct(data) {
  const prod = new Product(data);
  return prod.save();
}

export async function updateProduct(id, data) {
  const prod = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!prod) {
    const err = new Error("Product not found");
    err.status = 404;
    throw err;
  }
  return prod;
}

export async function deleteProduct(id) {
  const prod = await Product.findByIdAndDelete(id);
  if (!prod) {
    const err = new Error("Product not found");
    err.status = 404;
    throw err;
  }
  return prod;
}

export async function decreaseStock(id, qty) {
  const prod = await getProductById(id);
  if (prod.stock < qty) {
    const err = new Error("Insufficient stock");
    err.status = 400;
    throw err;
  }
  prod.stock -= qty;
  await prod.save();
  return prod;
}