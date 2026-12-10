const { model } = require("mongoose");

const { holdingSchema } = require("../schema/holdingSchema");

const holdingModel = model("holding", holdingSchema);

module.exports = { holdingModel };
