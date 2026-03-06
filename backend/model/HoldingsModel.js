const { model } = require("mongoose");

const { HoldingSchema } = require("../schemas/holdingSchema");

const HoldingsModel = new model("holding", HoldingSchema);

module.exports = { HoldingsModel };
