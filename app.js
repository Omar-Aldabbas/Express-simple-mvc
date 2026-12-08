const express = require("express");
const path = require("path");
// const bodyParser = require('body-parser')

const rootDir = require("./utils/path.js");

const adminRoutes = require("./routes/admin.js");
const shopRoutes = require("./routes/shop.js");
const notFoundRoutes = require("./routes/404.js");
const cartRoutes = require("./routes/cart.js");
const checkoutRoutes = require("./routes/checkout.js");

const sequelize = require("./utils/database.js");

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
app.use("/", shopRoutes);

app.use(notFoundRoutes);

sequelize
  .sync()
  .then((result) => {
    // console.log(result);
    app.listen(3000);
  })
  .catch((err) => console.log(err));
