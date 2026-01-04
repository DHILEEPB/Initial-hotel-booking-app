const express = require("express");
const Hotel = require("../models/Hotel");
const router = express.Router();

router.get("/", async (req, res) => {
  const hotels = await Hotel.find();
  res.json(hotels);
});

router.post("/", async (req, res) => {
  const hotel = new Hotel(req.body);
  await hotel.save();
  res.json(hotel);
});

module.exports = router;
