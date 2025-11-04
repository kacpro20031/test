import mongoose from "mongoose";

const ProductSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Please enter Product name"],
        },

        price: {
            type: Number,
            required: [true, "Please enter Product price"],
        },

        category: {
            type: String,
            required: [true, "Please enter Product category"],
        },

        weight: {
            type: Number,
            required: false,
        },
    },
    {
        timestamps: true,
    }
)

const Product = mongoose.model("Product", ProductSchema)

export default Product