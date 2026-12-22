
import Stripe from "stripe";
import {
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const APP_URL = "https://summarist-alphonsus1.vercel.app";

const PRICE_IDS = {
  monthly: "price_1UogExEMdKf5zU1hrbzg9rtM",
  yearly: "price_1UogDdEMdKf5zU1hZKP9CouI",
};

function getAdminApp() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  const serviceAccount = JSON.parse(
    process.env.FIREBASE_SERVICE_ACCOUNT
  );

  return initializeApp({
    credential: cert(serviceAccount),
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    if (
      !process.env.STRIPE_SECRET_KEY ||
      !process.env.FIREBASE_SERVICE_ACCOUNT
    ) {
      throw new Error("Server configuration is incomplete.");
    }

    const authorization = req.headers.authorization || "";
    const token = authorization.startsWith("Bearer ")
      ? authorization.slice(7)
      : null;

    if (!token) {
      return res.status(401).json({
        error: "Authentication required.",
      });
    }

    const decodedToken = await getAuth(
      getAdminApp()
    ).verifyIdToken(token);

    const { plan } = req.body || {};
    const priceId = PRICE_IDS[plan];

    if (!priceId) {
      return res.status(400).json({
        error: "Invalid subscription plan.",
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      client_reference_id: decodedToken.uid,
      metadata: {
        firebaseUID: decodedToken.uid,
        plan,
      },
      subscription_data: {
        metadata: {
          firebaseUID: decodedToken.uid,
          plan,
        },
        ...(plan === "yearly"
          ? { trial_period_days: 7 }
          : {}),
      },
      ...(decodedToken.email
        ? { customer_email: decodedToken.email }
        : {}),
      success_url: `${APP_URL}/choose-plan?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${APP_URL}/choose-plan`,
    });

    return res.status(200).json({
      url: session.url,
    });
  } catch (error) {
    console.error("Checkout error:", error.message);

    return res.status(500).json({
      error: "Unable to create checkout session.",
    });
  }
}
