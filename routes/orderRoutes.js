import { Router } from "express";
import {
  createOrder, getOrders, getOrder, updateOrderStatus, deleteOrder
} from "../controllers/ordercontroller.js";
import { buyProduct } from "../controllers/buyproduct.js";

const router = Router();

// Quick buy single product
router.post("/buy", buyProduct);

// Order with multiple items
router.post("/", createOrder);
router.get("/", getOrders);
router.get("/:id", getOrder);
router.patch("/:id/status", updateOrderStatus);
router.delete("/:id", deleteOrder);

export default router;