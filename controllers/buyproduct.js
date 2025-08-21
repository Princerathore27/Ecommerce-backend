import Order from "../models/orderModel.js";
import { getProductById, decreaseStock } from "../services/productService.js";

// Quick-buy single product: { productId, qty, userName, email }
export async function buyProduct(req, res, next) {
  try {
    const { productId, qty = 1, userName, email } = req.body;
    if (!productId) { const err = new Error("productId required"); err.status = 400; throw err; }
    const p = await getProductById(productId);
    await decreaseStock(p._id, Number(qty));

    const item = { product: p._id, name: p.name, qty: Number(qty), price: p.price };
    const order = new Order({
      userName: userName || "Guest",
      email: email || "",
      items: [item],
      totalAmount: item.qty * item.price,
      status: "PENDING"
    });
    await order.save();
    res.status(201).json({ message: "Order created", order });
  } catch (e) { next(e); }
}