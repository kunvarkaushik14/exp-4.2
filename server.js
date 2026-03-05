const express = require("express");

const app = express();

app.use(express.json());

let cards = [];

app.get("/cards", (req, res) => {
  res.json(cards);
});

app.post("/cards", (req, res) => {

  const card = {
    id: req.body.id,
    name: req.body.name,
    suit: req.body.suit,
    value: req.body.value
  };

  cards.push(card);

  res.json({
    message: "Card added",
    card
  });

});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});