import { v2 as cloudinary } from "cloudinary"
import Product from "../models/Product.js"

//Add Product : /api/product/add
export const addProduct = async (req, res) => {
    try {
        let productData = JSON.parse(req.body.productData)

        const images = req.files

        let imagesUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
                return result.secure_url
            })
        )

        // in addProduct
        await Product.create({
            ...productData,
            stock: productData.stock || 0,
            inStock: (productData.stock || 0) > 0, // set boolean
            image: imagesUrl
        });



        res.json({ success: true, message: "Product Added" })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

//Get Product : /api/product/list
export const productList = async (req, res) => {
    try {
        const products = await Product.find({})
        res.json({ success: true, products })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

//Get single Product : /api/product/id
// export const productById = async (req , res) => {
//     try {
//         const {id} = req.body
//         const product = await Product.findById({})
//         res.json({success:true , product})
//     } catch (error) {
//         console.log(error.message);
//         res.json({success:false , message : error.message})
//     }

// }

export const productById = async (req, res) => {
    try {
        const { id } = req.params; // ✅ Use params, not body
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        res.json({ success: true, product });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};


//Change Product inStock: /api/product/stock
export const changeStock = async (req, res) => {
    try {
        const { id, inStock } = req.body
        await Product.findByIdAndUpdate(id, { inStock })
        res.json({ success: true, message: "Stock Updated" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

export const updateProductStock = async (req, res) => {
  try {
    const { id, stock } = req.body;

    if (!id || stock === undefined) {
      return res.json({ success: false, message: "Missing required fields" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        stock: stock,
        inStock: stock > 0,
        updatedAt: new Date()
      },
      { new: true }   // return updated product
    );

    if (!updatedProduct) {
      return res.json({ success: false, message: "Product not found" });
    }

    return res.json({
      success: true,
      message: "Stock updated successfully",
      product: updatedProduct
    });

  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};



//Delete Product : /api/product/delete/:id
export const deleteProduct = async (req, res) => {
    console.log("deleteProduct called with params:", req.params);
    try {
        const { id } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ success: false, message: "Product not found for deletion" });
        }
        res.json({ success: true, message: "Product Deleted" })
    } catch (error) {
        console.error("Error in deleteProduct:", error);
        res.status(500).json({ success: false, message: error.message })
    }
}

export const buyProduct = async (req, res) => {
  try {
    const { id } = req.body;

    const product = await Product.findById(id);

    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    if (product.stock <= 0) {
      return res.json({ success: false, message: "Out of stock" });
    }

    product.stock -= 1; // reduce stock by 1
    product.inStock = product.stock > 0;
    await product.save();

    res.json({ success: true, message: "Order placed successfully!" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const setAppleStockFive = async (req, res) => {
  try {
    const product = await Product.findOne({ name: { $regex: /^apple$/i } });
    if (!product) {
      return res.json({ success: false, message: "Apple product not found" });
    }
    product.stock = 5;
    product.inStock = true;
    await product.save();
    return res.json({ success: true, message: "Apple stock set to 5", product });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
