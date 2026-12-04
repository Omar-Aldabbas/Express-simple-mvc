const express = require("express");
const path = require("path");
// const bodyParser = require('body-parser')

const rootDir = require("./utils/path.js");

const adminRoutes = require("./routes/admin.js");
const shopRoutes = require("./routes/shop.js");
const notFoundRoutes = require("./routes/404.js");
const cartRoutes = require("./routes/cart.js");
const checkoutRoutes = require("./routes/checkout.js");

const app = express();

app.set("view engine", "ejs"); // plug
app.set("views", "views"); // where to find

// app.use(bodyParser.urlencoded()); // old way
app.use(express.urlencoded({ extended: false }));

app.use(express.static(path.join(rootDir, "public")));

// app.use(adminRoutes, shopRoutes);

app.use("/admin", adminRoutes);
app.use("/cart", cartRoutes);
app.use("/shop/checkout", checkoutRoutes);
app.use(shopRoutes);

app.use(notFoundRoutes);

// app.use("/{*splat}", (req, res, next) => {
//     res.status(404).send("Page Not Found")
// }) //wild card pattern

//db connection
const db = require("./utils/database.js");
db.query("SELECT NOW()", (err, result) => {
  if (err) return console.log(err);

  console.log(result.rows);
});

db.query(
  " CREATE TABLE IF NOT EXISTS products (\
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\
    title VARCHAR(255) NOT NULL,\
    price NUMERIC(10, 4) NOT NULL,\
    description TEXT,\
    image_url TEXT,\
    createdOn TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP\
    \)",
  (err, result) => {
    if (err) return console.log(err);

    console.log(result.rows);
  },
);

db.query(`SELECT * FROM products`)
  .then((result) => console.log(result))
  .catch((err) => console.log(err));

app.listen(3000);
