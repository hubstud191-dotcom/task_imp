import { getOrders,addOrder,getOrderSummary,addOrderSummary } from "../controllers/order.controller.js";

import express from "express";

const router = express.Router();

router.get("/orders",getOrders);
router.post("/order",addOrder);
router.get("/orderSummary",getOrderSummary);
router.post("/orderSummary",addOrderSummary);

export default router;

