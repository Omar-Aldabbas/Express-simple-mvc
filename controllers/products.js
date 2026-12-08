const Product = require("../models/product.js");

exports.getProductPage = (req, res, next) => {
  // res.sendFile(path.join(rootDir, 'views', 'add-products.html'));

  res.render("admin/edit-product", {
    title: "Add Products Page",
    path: "/admin/add-products",
    editing: false,
    product: {},
  });
};

exports.postProduct = (req, res, next) => {
  const product = {
    title: req.body.title,
    price: req.body.price,
    description: req.body.description,
    imageUrl: req.body.imageUrl,
  };

  Product.create(product)
    .then((result) => {
      // console.log(result);
      console.log("Product created ");
      res.redirect("/");
    })
    .catch((err) => console.log(err));
};

exports.getProducts = (req, res, next) => {
  Product.findAll()
    .then((products) => {
      console.log(products);

      res.render("shop/product-list", {
        products,
        title: "All Products",
        path: "/products",
        hasProducts: products.length > 0,
        activeShop: true,
        productCSS: true,
      });
    })
    .catch((err) => console.log(err));
};

exports.getProductById = (req, res) => {
  const id = req.body.product.id;
  Product.findByPk(id);
};

exports.getIndex = (req, res) => {
  Product.findAll().then((results) => {
    res.render("shop/index", {
      products: results,
      title: "Shop",
      path: "/",
    });
  });
};

exports.getAdminProducts = (req, res, next) => {
  Product.findAll().then((results) => {
    res.render("admin/product-list", {
      products: results,
      title: "Admin Products",
      path: "/admin/products",
      hasProducts: results.length > 0,
      activeShop: true,
      productCSS: true,
    });
  });
};

exports.getProductDetailsPage = (req, res, next) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).end();

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).send(`Invalid Product Id`);
  }

  Product.findByPk(id)
    .then((product) => {
      if (!product) return res.redirect("/404");

      res.render("shop/product-detail", {
        title: product.title,
        product: product,
        path: "/product",
      });
    })
    .catch((err) => console.log(err));
};

exports.getEditProductPage = (req, res, next) => {
  const id = Number(req.params.id);
  const editMode = Boolean(req.query.edit);

  if (!editMode) {
    res.redirect("/");
    return;
  }

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).send(`Invalid Product Id`);
  }

  Product.findByPk(id)
    .then((product) => {
      if (!product) return res.redirect("/404");

      res.render("admin/edit-product", {
        title: "Edit ",
        path: "/admin/edit-products",
        editing: editMode,
        product: product,
      });
    })
    .catch((err) => next(err));
};

exports.updateProduct = (req, res, next) => {
  if (!req.body.id) return res.status(400).end();
  console.log(req.body);
  const newProduct = req.body;
  Product.update(
    {
      price: newProduct.price,
      title: newProduct.title,
      description: newProduct.description,
      imageUrl: newProduct.imageUrl,
    },
    {
      where: { id: newProduct.id },
    },
  ).then(([affectedRows]) => {
    console.log(affectedRows);
    if (affectedRows === 0) {
      return res.status(404).send("Product not found");
    }
    res.status(201).redirect("/");
  });

  // Product.update(req.body, () => {
  //   res.status(201).redirect(`/products/${req.body.id}`);
  // });
};

exports.deleteProduct = (req, res, next) => {
  const id = Number(req.body.id);
  if (!id) return res.status(400).send("Should sent an id");

  if (!Number.isInteger(id) || id <= 0)
    return res
      .status(400)
      .send("Id should be a valid number and ggreater than zero");

  Product.findByPk(id)
    .then((product) => {
      console.log(`Id to delete is ${id}`);
      console.log(product);
      if (!product) return res.status(404).send("Incorrect id");

      return product.destroy().then((result) => {
        console.log(result);
        res.status(302).redirect("/admin/products");
      });
    })

    .catch((err) => {
      console.log(err);
      res.status(500).send("server error");
    });

  // Product.destroy({where: {id: req.body.id}}).then(result => console.log(result));
};
