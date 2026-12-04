const db = require('../utils/database.js');


const { Cart } = require("../models/cart.js");


class Product {
  constructor({ title, price, description, imageUrl = "" }) {
    this.title = title;
    this.price = price;
    this.description = description;
    this.imageUrl = imageUrl;
  }

  save() {
    return db.query(`
      INSERT INTO products (title, image_url, description, price)
      VALUES
      ($1, $2, $3, $4)
      `, [this.title, this.imageUrl, this.description, this.price])
  }

  static fetchAll() {
     return db.query(`
      SELECT *, image_url AS "imageUrl" FROM products;`)
  }

  static getById(id ) {
    return db.query(
      `
      SELECT *, image_url AS "imageUrl" FROM products
      WHERE id = $1;
      `,
      [id]
    )
  }

  static update(product) {
    
  }

  static delete(id) {
    
  }
}

module.exports = Product;
