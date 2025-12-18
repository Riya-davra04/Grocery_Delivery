import express from "express";
import authSeller from "../middlewares/authSeller.js";
import { upload } from "../configs/multer.js";
import { addCategory, listCategories, deleteCategory, updateCategory, listAllCategories } from "../controllers/categoryController.js";

const categoryRouter = express.Router();

categoryRouter.post("/add", authSeller, upload.single("image"), addCategory);
categoryRouter.get("/list", listCategories);
categoryRouter.get("/all", authSeller, listAllCategories);
categoryRouter.put("/update/:id", authSeller, upload.single("image"), updateCategory);
categoryRouter.delete("/delete/:id", authSeller, deleteCategory);

export default categoryRouter;
