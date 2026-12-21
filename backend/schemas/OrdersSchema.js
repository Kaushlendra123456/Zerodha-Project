const { Schema } = require("mongoose");

const OrdersSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
    name: String,
    qty: Number,
    price: Number,
    mode: { type: String, enum: ["BUY", "SELL"] },
  },
  { timestamps: true }
);

module.exports = { OrdersSchema };