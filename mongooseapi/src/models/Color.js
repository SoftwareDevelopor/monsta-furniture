const mongoose = require("mongoose");

const colorShema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    match: /^[a-zA-Z ]{3,20}$/,
    validate: {
      validator: async function (v) {
        const count = await this.constructor.findOne({ name: v });
      },
      message: (props) => `${props.value} already exists!`,
    },
    maxLength: [20, "Name must be less than 20 characters"],
    minLength: [3, "Name must be more than 3 characters"],
  },
  code: {
    type: String,
    required: [true, "Code is required"],
  },

  product_ids: [
    {
      type: String,
      default: "",
      ref: "products",
    },
  ],
  status: {
    type: Boolean,
    default: true,
  },

  //order is used to sort the colors in the admin panel
  order: {
    type: Number,
    default: 0,
    min: [0, "Order must be greater than or equal to 0"],
    max: [1000, "Order must be less than or equal to 1000"],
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
const colormodal = mongoose.model("colors", colorShema);
module.exports = colormodal;
