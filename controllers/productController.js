const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

exports.index = async (req, res) => {
  try {
    const products = await Product.find().populate("supplier");
    res.render("products/index", { products, active: "products" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching products");
  }
};

exports.new = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render("products/new", { suppliers, active: "products" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching suppliers");
  }
};

exports.create = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.create({ name, price, quantity, supplier: supplierId });
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating product");
  }
};

exports.edit = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send("Product not found");
    const suppliers = await Supplier.find();
    res.render("products/edit", { product, suppliers, active: "products" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching product");
  }
};

exports.update = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    const product = await Product.findByIdAndUpdate(req.params.id, {
      name, price, quantity, supplier: supplierId
    });
    if (!product) return res.status(404).send("Product not found");
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating product");
  }
};

exports.delete = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).send("Product not found");
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting product");
  }
};
