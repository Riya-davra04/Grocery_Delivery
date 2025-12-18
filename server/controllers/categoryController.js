import { v2 as cloudinary } from "cloudinary";
import Category from "../models/Category.js";

export const addCategory = async (req, res) => {
  try {
    const payload = req.body.categoryData ? JSON.parse(req.body.categoryData) : req.body;
    const { name, path, bgColor } = payload;

    if (!name || !path) {
      return res.json({ success: false, message: "Missing name or path" });
    }

    let imageUrl = "";
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, { resource_type: "image" });
      imageUrl = result.secure_url;
    }

    const category = await Category.create({ name, path, bgColor, image: imageUrl });
    return res.json({ success: true, message: "Category added", category });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const listCategories = async (req, res) => {
  try {
    const categories = await Category.find({ active: true }).sort({ name: 1 });
    return res.json({ success: true, categories });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const listAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({}).sort({ name: 1 });
    return res.json({ success: true, categories });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await Category.findByIdAndDelete(id);
    if (!doc) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    return res.json({ success: true, message: "Category deleted" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = req.body.categoryData ? JSON.parse(req.body.categoryData) : req.body;
    const updates = {};
    if (payload.name !== undefined) updates.name = payload.name;
    if (payload.path !== undefined) updates.path = payload.path;
    if (payload.bgColor !== undefined) updates.bgColor = payload.bgColor;
    if (payload.active !== undefined) updates.active = payload.active;

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, { resource_type: "image" });
      updates.image = result.secure_url;
    }

    const updated = await Category.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    return res.json({ success: true, message: "Category updated", category: updated });
  } catch (error) {
    if (error.code === 11000) {
      return res.json({ success: false, message: "Duplicate name or path" });
    }
    return res.json({ success: false, message: error.message });
  }
};
