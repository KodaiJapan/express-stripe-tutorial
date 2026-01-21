import { stripeClient } from "../stripeClient.js";
import dotenv from 'dotenv';

dotenv.config();

export class ProductController {
    async buyCheckoutSubscription(req, res) {
        const { priceId } = req.body;


        const base_url = process.env.BASE_URL;

        // デバッグ用ログ
        console.log("Request method:", req.method);
        console.log("Request headers:", req.headers['content-type']);
        console.log("Request body:", req.body);
        console.log("Request query:", req.query);
        console.log("Price ID:", priceId);

        if (!priceId) {
            return res.status(400).json({ 
                message: "Price IDが必要です",
                error: "Missing priceId"
            });
        }

        if (!base_url) {
            return res.status(500).json({ 
                message: "BASE_URLが設定されていません",
                error: "BASE_URL not configured"
            });
        }

        try {
            const session = await stripeClient.checkout.sessions.create({
                payment_method_types: ["card"],
                line_items: [
                    {
                        price: priceId.trim(), // 空白を削除
                        quantity: 1,
                    },
                ],
                mode: "subscription",
                success_url: `${base_url}/success.html`,
                cancel_url: `${base_url}/cancel.html`,
            });
            // JSONレスポンスとしてURLを返す（JavaScriptからのリクエストの場合）
            if (req.headers['content-type']?.includes('application/json')) {
                res.json({ url: session.url });
            } else {
                // 通常のフォーム送信の場合はリダイレクト
                res.redirect(303, session.url);
            }
        } catch (error) {
            console.error("Stripe Error:", error);
            res.status(500).json({ 
                message: "サブスクリプション購入に失敗しました",
                error: error.message,
                details: error.raw?.message || error.type
            });
        }
    }
    }

