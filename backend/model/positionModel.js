const { model } = require("mongoose");

const { positionSchema } = require("../schema/positionSchema");

const positionModel = model("position", positionSchema);

module.exports = { positionModel };
