import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const stripeSecret = process.env.secret_key;

// stripe clientを作成
export const stripeClient = new Stripe(stripeSecret)