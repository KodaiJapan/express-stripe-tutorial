import express from 'express';
const router = express.Router();
import { ProductController } from "../controller/productController.js";

const productContext = new ProductController();

router.post(
    "/subscription/create-checkout-session",
    // サブスクリプション購入用のチェックアウトセッションを作成するAPI
    productContext.buyCheckoutSubscription
);

export default router;