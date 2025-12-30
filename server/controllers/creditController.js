import Transaction from "../models/Transaction.js"
import Stripe from "stripe"

/* =====================
   PLANS CONFIG
===================== */
const plans = [
  {
    _id: "basic",
    name: "Basic",
    price: 10,
    credits: 100,
    features: [
      "100 text generations",
      "50 image generations",
      "Standard support",
      "Access to basic models"
    ]
  },
  {
    _id: "pro",
    name: "Pro",
    price: 20,
    credits: 500,
    features: [
      "500 text generations",
      "200 image generations",
      "Priority support",
      "Access to pro models",
      "Faster response time"
    ]
  },
  {
    _id: "premium",
    name: "Premium",
    price: 30,
    credits: 1000,
    features: [
      "1000 text generations",
      "500 image generations",
      "24/7 VIP support",
      "Access to premium models",
      "Dedicated account manager"
    ]
  }
]

/* =====================
   GET ALL PLANS
===================== */
export const getPlans = async (req, res) => {
  try {
    res.json({
      success: true,
      plans
    })
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    })
  }
}

/* =====================
   STRIPE INSTANCE
===================== */
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

/* =====================
   PURCHASE PLAN
===================== */
export const purchasePlans = async (req, res) => {
  try {
    const { planId } = req.body
    const userId = req.user._id

    // Validate plan
    const plan = plans.find(p => p._id === planId)
    if (!plan) {
      return res.json({
        success: false,
        message: "Invalid plan"
      })
    }

    // Create transaction in DB
    const transaction = await Transaction.create({
      userId,
      planId: plan._id,
      amount: plan.price,
      credits: plan.credits,
      isPaid: false
    })

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],

      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: plan.price * 100,
            product_data: {
              name: plan.name
            }
          },
          quantity: 1
        }
      ],

      mode: "payment",

      // ✅ IMPORTANT: Frontend URLs ONLY
      success_url: "http://localhost:5173/loading",
      cancel_url: "http://localhost:5173",

      metadata: {
        transactionId: transaction._id.toString(),
        appId: "quickgpt"
      },

      expires_at: Math.floor(Date.now() / 1000) + 30 * 60
    })

    // Send Stripe URL to frontend
    res.json({
      success: true,
      url: session.url
    })

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    })
  }
}
