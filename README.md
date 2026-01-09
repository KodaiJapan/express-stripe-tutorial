#How to introduce stripe to express
##Sign up for stripe and create sandbox(test environment)
##get publishable key and secret key and write it to .env file
##Create test-products
##npm initialization with express
```bash
    npm init -y
    npm i express nodemon
```
##install stripe
```bash
    npm i stripe
```
##create stripe client object in stripeClient.js
##make a router for subscription session in router.js
##make a subscription checkout function to call from router.js in productController.js
while writing in this file, write base_url in env file
```bash
    BASE_URL=http://localhost:3000
```

###!index.js was missing...AI code below
```js
// index.js
import express from 'express';
import dotenv from 'dotenv';
import router from './router/router.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ミドルウェア
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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
```