require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const { auth } = require("./middleware/auth");
const authRoutes = require("./routes/authRoutes");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ---------- Public routes ----------
app.get("/", (req, res) => res.send("Pandey Stock Trading Platform API is running"));
app.use("/auth", authRoutes);

// ---------- Protected routes (login zaroori) ----------
app.get("/allHoldings", auth, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({ user: req.user.id });
    res.json(allHoldings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/allPositions", auth, async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({ user: req.user.id });
    res.json(allPositions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/allOrders", auth, async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(allOrders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/newOrder", auth, async (req, res) => {
  try {
    const name = req.body.name;
    const qty = Number(req.body.qty);
    const price = Number(req.body.price);
    const mode = String(req.body.mode || "").toUpperCase();

    if (!name || !(qty > 0) || !(price > 0) || !["BUY", "SELL"].includes(mode)) {
      return res.status(400).json({ error: "Invalid order details" });
    }

    const holding = await HoldingsModel.findOne({ user: req.user.id, name });

    if (mode === "SELL") {
      if (!holding || holding.qty < qty) {
        return res.status(400).json({ error: "Not enough quantity to sell" });
      }
    }

    // order save
    await OrdersModel.create({ user: req.user.id, name, qty, price, mode });

    // holdings update
    if (mode === "BUY") {
      if (holding) {
        const newQty = holding.qty + qty;
        holding.avg = (holding.avg * holding.qty + price * qty) / newQty;
        holding.qty = newQty;
        holding.price = price;
        holding.isLoss = holding.price < holding.avg;
        await holding.save();
      } else {
        await HoldingsModel.create({
          user: req.user.id,
          name,
          qty,
          avg: price,
          price,
          net: "0.00%",
          day: "0.00%",
          isLoss: false,
        });
      }
    } else {
      holding.qty -= qty;
      if (holding.qty === 0) {
        await HoldingsModel.deleteOne({ _id: holding._id });
      } else {
        holding.price = price;
        holding.isLoss = holding.price < holding.avg;
        await holding.save();
      }
    }

    res.json({ message: "Order executed", mode, name, qty, price });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- Pehle DB connect, phir server start ----------
mongoose
  .connect(uri, { serverSelectionTimeoutMS: 15000 })
  .then(() => {
    console.log("DB connected ✅");
    app.listen(PORT, () => console.log("App started on port", PORT));
  })
  .catch((err) => console.log("DB Error:", err.message));

mongoose.connection.on("disconnected", () => console.log("DB disconnected ❌"));