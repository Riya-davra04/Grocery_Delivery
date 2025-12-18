// import express from 'express';
// import {upload} from '../configs/multer.js';
// import authSeller from '../middlewares/authSeller.js';
// import { addProduct, changeStock, productById, productList , updateStock, deleteProduct} from '../controllers/productController.js';

// const productRouter = express.Router();

// productRouter.post('/add' , upload.array(["images"]), authSeller , addProduct)
// productRouter.get('/list' , productList)
// // productRouter.get('/id' , productById)
// productRouter.get('/:id', productById)
// productRouter.post('/update-stock' , authSeller, updateStock)
// productRouter.post("/stock", authSeller, changeStock);
// productRouter.delete('/delete/:id' , authSeller, deleteProduct)

// export default productRouter;
import express from "express";
import { upload } from "../configs/multer.js";
import authSeller from "../middlewares/authSeller.js";
import { buyProduct, setAppleStockFive } from "../controllers/productController.js";
import {
  addProduct,
  productById,
  productList,
  deleteProduct,
  updateProductStock,
} from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.post("/buy", buyProduct);
productRouter.post("/set-apple-5", setAppleStockFive);
productRouter.post("/add", upload.array("images"), authSeller, addProduct);
productRouter.get("/list", productList);
productRouter.get("/:id", productById);

// ✔ THIS IS THE ONLY STOCK UPDATE API
productRouter.post("/update-stock", authSeller, updateProductStock);

productRouter.delete("/delete/:id", authSeller, deleteProduct);


export default productRouter;
