// import mongoose from "mongoose";


// const productSchema = new mongoose.Schema({
//         name : {type:String , required : true},
//         description : {type:Array , required : true},
//         price : {type:Number , required:true},
//         offerPrice : {type:Number , required:true},
//         image : {type:Array , required:true},
//         category : {type:String , required:true},
//         Stock : {type : Boolean , default:true},
//     }, {timestamps:true})
    
//     const Product = mongoose.models.Product || mongoose.model('Product' , productSchema)
    
// export default Product;

// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     description: { type: Array, required: true },
//     price: { type: Number, required: true },
//     offerPrice: { type: Number, required: true },
//     image: { type: Array, required: true },
//     category: { type: String, required: true },

//     // // ✅ matches your controller field names
//     // stock: { type: Number, default: 0 },
//     // inStock: { type: Boolean, default: true },
//     Stock : {type : Boolean , default:true},

//   },
//   { timestamps: true }
// );

// const Product =
//   mongoose.models.Product || mongoose.model("Product", productSchema);

// export default Product;
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: Array, default: [] },
    price: { type: Number, required: true },
    offerPrice: { type: Number, default: 0 },
    image: { type: [String], default: [] },
    category: { type: String, default: "" },

    // ✔ MAIN STOCK FIELDS
    stock: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },

    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "Seller" }
  },
  { timestamps: true }
);

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
