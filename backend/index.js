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

// CLIENT_URLS = comma se alag kiye hue frontend aur dashboard URLs
const allowedOrigins = (process.env.CLIENT_URLS || "http://localhost:3000,http://localhost:3001")
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""));

const app = express();

app.use(cors({ origin: allowedOrigins }));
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

// ---------- Demo portfolio (naye user ke liye) ----------
const demoHoldings = [
  { name: "HDFCBANK", qty: 2, avg: 1383.4, price: 1522.35, net: "+10.04%", day: "+0.11%", isLoss: false },
  { name: "INFY", qty: 1, avg: 1350.5, price: 1555.45, net: "+15.18%", day: "-1.60%", isLoss: true },
  { name: "ITC", qty: 5, avg: 202.0, price: 207.9, net: "+2.92%", day: "+0.80%", isLoss: false },
  { name: "RELIANCE", qty: 1, avg: 2193.7, price: 2112.4, net: "-3.71%", day: "+1.44%", isLoss: false },
  { name: "TCS", qty: 1, avg: 3041.7, price: 3194.8, net: "+5.03%", day: "-0.25%", isLoss: true },
  { name: "WIPRO", qty: 4, avg: 489.3, price: 577.75, net: "+18.08%", day: "+0.32%", isLoss: false },
];

const demoPositions = [
  { product: "CNC", name: "EVEREADY", qty: 2, avg: 316.27, price: 312.35, net: "+0.58%", day: "-1.24%", isLoss: true },
  { product: "CNC", name: "JUBLFOOD", qty: 1, avg: 3124.75, price: 3082.65, net: "+10.04%", day: "-1.35%", isLoss: true },
];

app.post("/demo/load", auth, async (req, res) => {
  try {
    const [h, p] = await Promise.all([
      HoldingsModel.countDocuments({ user: req.user.id }),
      PositionsModel.countDocuments({ user: req.user.id }),
    ]);

    if (h > 0 || p > 0) {
      return res.status(400).json({ error: "You already have portfolio data" });
    }

    await HoldingsModel.insertMany(demoHoldings.map((x) => ({ ...x, user: req.user.id })));
    await PositionsModel.insertMany(demoPositions.map((x) => ({ ...x, user: req.user.id })));

    res.json({ message: "Demo portfolio loaded" });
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
  .catch((err) => {
    console.log("DB Error:", err.message);
    process.exit(1);
  });

mongoose.connection.on("disconnected", () => console.log("DB disconnected ❌"));