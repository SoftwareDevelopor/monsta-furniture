const mongoose = require("mongoose");

const subsubcategoryShema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  parent_category_id: {
    type: mongoose.Types.ObjectId,
    required: [true, "Parent Category is required"],
    ref: "categories",
    // Reference to the Category model to establish the relationship for parent category
  },
  sub_category_id: {
    type: mongoose.Types.ObjectId,
    required: [true, "Sub Category is required"],
    ref: "subcategories",
    // Reference to the Category model to establish the relationship for parent category
  },
  product_ids: [
    {
      type: mongoose.Types.ObjectId,
      default: "",
      ref: "products",
    },
  ],
  slug: {
    type: String,
    default: "",
  },
  image: {
    type: String,
    default: "",
  },
  status: {
    type: Boolean,
    default: true,
  },
  order: {
    type: Number,
    default: 0,
    min: [0, "Order must be greater than or equal to 0"],
    required: [true, "Order is required"],
  },
  created_at: {
    type: Date,
    default: Date.now(),
  },
  updated_at: {
    type: Date,
    default: Date.now(),
  },
  deleted_at: {
    type: Date,
    default: "",
  },
});
const subsubcategorymodal = mongoose.model("subsubcategories", subsubcategoryShema);
module.exports = subsubcategorymodal;
