const mongoose = require("mongoose");

const categoryShema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    validate: {
      validator: async function (v) {
        const count = await this.constructor.findOne({ name: v });
      },
      message: (props) => `${props.value} already exists!`,
    },
  },
  product_ids: [
    {
      type: String,
      default: "",
      ref: "products",
    },
  ],
  image: {
    type: String,
    default: "",
  },
  slug: {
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
const categorymodal = mongoose.model("categories", categoryShema);
module.exports = categorymodal;
