const mongoose = require("mongoose");

const subcategoryShema = new mongoose.Schema({
  name: {
    type: String,
    // required: [true, "Name is required"],
    default:""
  },
  parent_category_id: {
    type: String,
    // required: [true, "Parent Category is required"],
    default:"",
    ref: "categories",
    // Reference to the Category model to establish the relationship for parent category
  },
  product_ids: [
    {
      type: String,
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
const subcategorymodal = mongoose.model("subcategories", subcategoryShema);
module.exports = subcategorymodal;
