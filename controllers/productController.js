import * as svc from "../services/productService.js";

export async function listProducts(req, res, next) {
  try {
    const products = await svc.getAllProducts(req.query);
    res.json(products);
  } catch (e) { next(e); }
}

export async function getProduct(req, res, next) {
  try {
    const product = await svc.getProductById(req.params.id);
    res.json(product);
  } catch (e) { next(e); }
}

export async function createProduct(req, res, next) {
  try {
    const product = await svc.createProduct(req.body);
    res.status(201).json(product);
  } catch (e) { next(e); }
}

export async function updateProduct(req, res, next) {
  try {
    const product = await svc.updateProduct(req.params.id, req.body);
    res.json(product);
  } catch (e) { next(e); }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await svc.deleteProduct(req.params.id);
    res.json({ deleted: true, product });
  } catch (e) { next(e); }
}