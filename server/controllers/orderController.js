import { request, response } from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import stripe from "stripe";
import User from "../models/User.js";

// Place Order COD : /api/order/cod

export const placeOrderCOD = async (req, res) => {
    try {
        const userId = req.userId; // from auth middleware
        const { items, address } = req.body;

        if (!address || items.length === 0) {
            return res.json({ success: false, message: "Invalid data" })
        }
        //Calculate Amount Using Items
        let amount = await items.reduce(async (acc , item)=>{
            const product = await Product.findById(item.product);
            if (!product) {
                throw new Error("Product not found");
            }
            return (await acc) + product.offerPrice * item.quantity;
        }, 0)

        // Validate stock and deduct for COD
        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) {
                return res.json({ success: false, message: "Product not found" });
            }
            if (product.stock < item.quantity) {
                return res.json({ success: false, message: `Insufficient stock for ${product.name}` });
            }
            product.stock -= item.quantity;
            product.inStock = product.stock > 0;
            await product.save();
        }

        // let amount = 0;
        // for (const item of items) {
        //     const product = await Product.findById(item.product);
        //     if (!product) {
        //         return res.json({ success: false, message: "Product not found" });
        //     }
        //     amount += product.offerPrice * item.quantity;
        // }

        // Add Tax Charge (2.5%)
        amount += Math.floor(amount * 0.025);
        await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: "COD",

        });

        return res.json({ success: true, message: "Order Placed Successfully" })
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}


// Place Order COD : /api/order/stripe

export const placeOrderStripe = async (req, res) => {
    try {
        const userId = req.userId; // from auth middleware
        const { items, address } = req.body;
        const {origin} = req.headers;

        if (!address || items.length === 0) {
            return res.json({ success: false, message: "Invalid data" })
        }

        let productData = []; 

        //Calculate Amount Using Items
        let amount = await items.reduce(async (acc , item)=>{
            const product = await Product.findById(item.product);
            productData.push({
                name: product.name,
                price: product.offerPrice,
                quantity : item.quantity,
            })
            return (await acc) + product.offerPrice * item.quantity;
        }, 0)

        // Validate stock for Stripe checkout (no deduction until payment confirmation)
        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) {
                return res.json({ success: false, message: "Product not found" });
            }
            if (product.stock < item.quantity) {
                return res.json({ success: false, message: `Insufficient stock for ${product.name}` });
            }
        }

        // Add Tax Charge (2.5%)
        amount += Math.floor(amount * 0.025);

        const order = await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: "Online",

        });

        //Stripe Getway Initialize

        const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY)

        // create line items fro stripe
        const line_items = productData.map((item)=>{
            return {
                price_data :{
                    currency : "usd",
                    product_data : {
                        name:item.name,
                    },
                    unit_amount:Math.floor(item.price + item.price * 0.02) * 100
                },
                quantity : item.quantity,
            }
        })

        //create session

        const session = await stripeInstance.checkout.sessions.create({
            line_items ,
            mode : "payment",
            success_url : `${origin}/loader?next=my-orders&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url : `${origin}/cart`,
            metadata:{
                orderId : order._id.toString(),
                userId,
            }
        })

        return res.json({ success: true, url : session.url });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}

// Stripe Webhooks to Verify Payments Action : /stripe

export const stripeWebhooks = async (req, res) => {
  const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripeInstance.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const { orderId, userId } = session.metadata || {};
        if (!orderId) break;

        // mark order paid
        const order = await Order.findByIdAndUpdate(orderId, { isPaid: true }, { new: true });
        if (order) {
          // deduct stock for all items
          for (const item of order.items) {
            const product = await Product.findById(item.product);
            if (product) {
              product.stock = Math.max(0, product.stock - item.quantity);
              product.inStock = product.stock > 0;
              await product.save();
            }
          }
        }

        // clear user cart
        if (userId) {
          await User.findByIdAndUpdate(userId, { cartItems: {} });
        }
        break;
      }

      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object;
        const paymentIntentId = paymentIntent.id;
        const sessions = await stripeInstance.checkout.sessions.list({ payment_intent: paymentIntentId });
        const session = sessions.data[0];
        const { orderId, userId } = session?.metadata || {};
        if (orderId) {
          const order = await Order.findByIdAndUpdate(orderId, { isPaid: true }, { new: true });
          if (order) {
            for (const item of order.items) {
              const product = await Product.findById(item.product);
              if (product) {
                product.stock = Math.max(0, product.stock - item.quantity);
                product.inStock = product.stock > 0;
                await product.save();
              }
            }
          }
        }
        if (userId) {
          await User.findByIdAndUpdate(userId, { cartItems: {} });
        }
        break;
      }

      case "payment_intent.failed": {
        const paymentIntent = event.data.object;
        const paymentIntentId = paymentIntent.id;
        const sessions = await stripeInstance.checkout.sessions.list({ payment_intent: paymentIntentId });
        const session = sessions.data[0];
        const { orderId } = session?.metadata || {};
        if (orderId) {
          await Order.findByIdAndDelete(orderId);
        }
        break;
      }

      default:
        break;
    }
    return res.json({ received: true });
  } catch (err) {
    return res.status(500).send(`Webhook processing error: ${err.message}`);
  }
};

// Get Orders by User ID : /api/order/user
export const getUserOrders = async (req, res) => {
    try {
        const userId = req.userId;
        const orders = await Order.find({
            userId,
            $or: [{ paymentType: "COD" }, { isPaid: true }]
        }).populate("items.product address").sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get All Orders (for Seller / admin) : /api/order/seller
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            $or: [{ paymentType: "COD" }, { isPaid: true }]
        }).populate("items.product address");
        res.json({ success: true, orders });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export const confirmStripePayment = async (req, res) => {
  try {
    const { session_id } = req.query;
    if (!session_id) {
      return res.json({ success: false, message: "Missing session_id" });
    }
    const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripeInstance.checkout.sessions.retrieve(session_id);
    const { orderId, userId } = session?.metadata || {};
    if (!orderId) {
      return res.json({ success: false, message: "Order not found in session" });
    }
    const order = await Order.findByIdAndUpdate(orderId, { isPaid: true }, { new: true });
    if (order) {
      for (const item of order.items) {
        const product = await Product.findById(item.product);
        if (product) {
          product.stock = Math.max(0, product.stock - item.quantity);
          product.inStock = product.stock > 0;
          await product.save();
        }
      }
    }
    if (userId) {
      await User.findByIdAndUpdate(userId, { cartItems: {} });
    }
    return res.json({ success: true, message: "Payment confirmed", order });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
}
