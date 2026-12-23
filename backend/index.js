require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const cors = require("cors");
const bodyParser = require("body-parser");

const { holdingModel } = require("./model/holdingModel");
const { positionModel } = require("./model/positionModel");
const port = process.env.port || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/holdings", async (req, res) => {
  let allHoldings = await holdingModel.find({});
  res.json(allHoldings);
});

app.get("/positions", async (req, res) => {
  let allPositions = await positionModel.find({});
  res.json(allPositions);
});

main()
  .then((res) => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(uri);
}

app.listen(port, () => {
  console.log("server listening on port 3002");
});
