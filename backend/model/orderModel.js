const { model } = require("mongoose");

const { orderSchema } = require("../schema/orderSchema");

const orderModel = model("order", orderSchema);

module.exports = { orderModel };
