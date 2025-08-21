import Order from "../models/orderModel.js";
import { getProductById, decreaseStock } from "../services/productService.js";

function calcTotal(items) {
  return items.reduce((sum, it) => sum + it.qty * it.price, 0);
}

// Create order for multiple items
export async function createOrder(req, res, next) {
  try {
    const { userName, email, items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      const err = new Error("Items array required");
      err.status = 400; throw err;
    }

    // Validate and lock stock (sequential for simplicity)
    const normalized = [];
    for (const item of items) {
      const p = await getProductById(item.productId);
      if (item.qty < 1) { const err = new Error("Invalid qty"); err.status = 400; throw err; }
      await decreaseStock(p._id, item.qty);
      normalized.push({ product: p._id, name: p.name, qty: item.qty, price: p.price });
    }

    const order = new Order({
      userName: userName || "Guest",
      email: email || "",
      items: normalized,
      totalAmount: calcTotal(normalized),
      status: "PENDING"
    });
    await order.save();
    res.status(201).json(order);
  } catch (e) { next(e); }
}

export async function getOrders(req, res, next) {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (e) { next(e); }
}

export async function getOrder(req, res, next) {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) { const err = new Error("Order not found"); err.status = 404; throw err; }
    res.json(order);
  } catch (e) { next(e); }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) { const err = new Error("Order not found"); err.status = 404; throw err; }
    res.json(order);
  } catch (e) { next(e); }
}

export async function deleteOrder(req, res, next) {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) { const err = new Error("Order not found"); err.status = 404; throw err; }
    res.json({ deleted: true, order });
  } catch (e) { next(e); }
}