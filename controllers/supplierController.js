const Supplier = require("../models/Supplier");

exports.index = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render("suppliers/index", { suppliers, active: "suppliers" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching suppliers");
  }
};

exports.new = (req, res) => res.render("suppliers/new", { active: "suppliers" });

exports.create = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    await Supplier.create({ name, address, phone });
    res.redirect("/suppliers");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating supplier");
  }
};

exports.edit = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) return res.status(404).send("Supplier not found");
    res.render("suppliers/edit", { supplier, active: "suppliers" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching supplier");
  }
};

exports.update = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    const supplier = await Supplier.findByIdAndUpdate(req.params.id, { name, address, phone });
    if (!supplier) return res.status(404).send("Supplier not found");
    res.redirect("/suppliers");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating supplier");
  }
};

exports.delete = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    if (!supplier) return res.status(404).send("Supplier not found");
    res.redirect("/suppliers");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting supplier");
  }
};
