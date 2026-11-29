const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product Name is required"],
    validate: {
      validator: async function (v) {
        const count = await this.constructor.findOne({ name: v });
      },
      message: (props) => `${props.value} already exists!`,
    },
  },
  image: {
    type: String,
    default:""
  },
  images: {
    type: Array,
    default: [],
  },
  stocks: {
    type: Number,
    default: 0,
    min: 0,
  },
  actual_price: {
    type: Number,
    default: 0,
    min: 0,
  },
  product_length: {
    type: Number,
    default: 0,
  },
  product_width: {
    type: Number,
    default: 0,
  },
  product_height: {
    type: Number,
    default: 0,
  },
  estimate_delivery_days: {
    type: String,
    default: "",
  },
  sell_price: {
    type: Number,
    default: 0,
    min: 0,
  },
  parent_category_ids: [
    {
      type: String,
      default: [],
      ref: "categories",
    },
  ],
  sub_category_ids: [
    {
      type: String,
      default: [],
      ref: "subcategories",
    },
  ],
  sub_sub_category_ids: [
    {
      type: String,
      default: [],
      ref: "subsubcategories",
    },
  ],
  material_ids: [
    {
      type: String,
      default: [],
      ref: "materials",
    },
  ],
  color_ids: [
    {
      type: String,
      default: [],
      ref: "colors",
    },
  ],
  product_type:{
    type: Number,
    default: 1    
    // 1 -> Featured    2-> New Arrivals    3-> Onsale
  },
  is_best_selling: {
    type: Boolean,
    default: false,
  },
  short_description: {
    type: String,
    default: "",
  },
  long_description: {
    type: String,
    default: "",
  },
  slug:{
    type:String,
    default:''
  },
  product_code: {
    type: String,
    default: "",
  },
  is_up_sell: {
    type: Boolean,
    default: false,
  },
  is_top_rated: {
    type: Boolean,
    default: false,
  },
  status: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Number,
    default: 0,
    min: 0,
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

const productmodal = mongoose.model("products", productSchema);
module.exports = productmodal;
