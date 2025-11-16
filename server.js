// Import Express
const express = require("express");

// Create an Express app
const app = express();

const PORT = 3000;

// Define routes here

// 1. Be Polite, Greet the User
app.get("/greetings/:name", (req, res) => {
  const userName = req.params.name;
  res.send(`Hello there, ${userName}!`);
});

//2. Rolling the Dice
app.get("/roll/:itemnumber", (req, res) => {
  const rollNum = Number(req.params.itemnumber);
  if (isNaN(rollNum)) {
    res.send(`You must specify a number`);
    return;
  } else {
    let randomNum = Math.floor(Math.random() * (rollNum + 1));
    res.send(`You rolled a ${randomNum}!`);
  }
});

//3. I Want THAT One!
const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
];

app.get("/collectibles/:number", (req, res) => {
  let arrayNum = Number(req.params.number);
  if (isNaN(arrayNum) || arrayNum < 0 || arrayNum >= collectibles.length) {
    res.send(`This item is not yet in stock. Check back soon!`);
    return;
  } else {
    const name = collectibles[arrayNum].name;
    const price = collectibles[arrayNum].price;
    res.send(`So, you want the ${name}? For ${price}, it can be yours!`);
  }
});

// 4. Filter Shoes by Query Parameters
const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];
//shoes?min_price=20
//shoes?max_price=500
//shoes?type='sandal'
app.get("/shoes", (req, res) => {
  const min_price = Number(req.query.min_price);
  const max_price = Number(req.query.max_price);
  const type = req.query.type;
  if (isNaN(min_price) && isNaN(max_price) && !type) {
    return res.send(shoes);
  }

  const filterShoes = shoes.filter((shoe) => {
    return (
      (isNaN(min_price) || shoe.price >= min_price) &&
      (isNaN(max_price) || shoe.price <= max_price) &&
      (!type || shoe.type === type)
    );
  });
  res.send(filterShoes);
});

// Listen for requests on port 3000
app.listen(PORT, () => {
  console.log("Listening on port 3000");
});
