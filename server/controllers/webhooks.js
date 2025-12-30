import { request, response } from "express";
import Stripe from "stripe"
import Transaction from "../models/Transaction.js"
import User from "../models/User.js"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const stripeWebhooks = async (req, res) => {
  const sig = req.headers["stripe-signature"]

  let event

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (error) {
    console.error("Webhook signature verification failed:", error.message)
    return res.status(400).send(`Webhook Error: ${error.message}`)
  }

  try {
    switch (event.type) {

      // ✅ CORRECT EVENT FOR STRIPE CHECKOUT
      case "checkout.session.completed": {
        const session = event.data.object

        const { transactionId, appId } = session.metadata || {}

        if (appId !== "quickgpt") {
          return res.json({ received: true, message: "Ignored: invalid app" })
        }

        const transaction = await Transaction.findOne({
          _id: transactionId,
          isPaid: false
        })

        if (!transaction) {
          return res.json({ received: true, message: "Transaction already processed" })
        }

        // ✅ Add credits to user
        await User.updateOne(
          { _id: transaction.userId },
          { $inc: { credits: transaction.credits } }
        )

        // ✅ Mark transaction as paid
        transaction.isPaid = true
        await transaction.save()

        break
      }

      default:
        console.log("Unhandled event type:", event.type)
        break
    }

    res.json({ received: true })

  } catch (error) {
    console.error("Webhook processing error:", error)
    res.status(500).send("Internal Server Error")
  }
}