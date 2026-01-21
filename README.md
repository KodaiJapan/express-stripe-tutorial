#Introduce stripe to express
###以下が参考url
https://ramble.impl.co.jp/4689/#toc1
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


###../public/index.htmlを作り、動作確認

###javascriptからのリクエストに対応する処理など追加
productIdを渡すのかと思ったら、priceIdじゃないと決済できなかったのが驚き。



##今からの作業のポイント 1/12(Mon)
###セキュリティ
###dbに保存すべき情報と方法
###複数のプランに対するUI画面構築とjs処理（これはプラン関係なく共通で使える関数のはず）
###プランの更新や購入停止などのプログラムについて調べる
https://zenn.dev/kenara/articles/bca38af0db0ba4
###本番環境への移行作業


以下が総合的な学習マップ
https://zenn.dev/stellarcreate/articles/stripe-payment-personal-development-survey


##MySQLに必要な情報を保存するために参考になる記事以下


##MySQLをexpressと一緒にdocker環境で使用するときのmigrationの考え方をまとめる
https://medium.com/@harshilsharmaa51/integrate-stripe-payment-with-nodejs-and-save-it-in-database-42a6b53c479b

├── docker-compose.yml   ← 環境を作る
├── backend/
│   ├── Dockerfile       ← Node/Express実行環境
│   ├── src/
│   │   ├── app.js
│   │   ├── routes/
│   │   ├── models/      ← ORMモデル
│   │   └── migrations/  ← ★スキーマ定義はここ
└── mysql/
    └── data/            ← DBの永続化