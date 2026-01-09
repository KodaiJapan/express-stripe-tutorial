import express from 'express';
import dotenv from 'dotenv';
import router from './router/router.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ミドルウェア
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// 静的ファイルを提供する　これはフロントと繋がるか試す実験用コード
app.use(express.static('public'));

// ルーティング
app.use('/api', router);

// ヘルスチェックエンドポイント
app.get('/', (req, res) => {
    res.json({ message: 'Express Stripe Tutorial API is running' });
});

// サーバー起動
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

