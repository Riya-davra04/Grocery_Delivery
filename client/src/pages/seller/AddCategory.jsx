import { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddCategory = () => {
  const { axios } = useAppContext();
  const [form, setForm] = useState({ name: "", path: "", bgColor: "#f1f5f9" });
  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null);

  const API = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

  const load = async () => {
    try {
      const { data } = await axios.get(`${API}/api/category/list`);
      if (data.success) setCategories(data.categories);
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("categoryData", JSON.stringify(form));
      if (imageFile) fd.append("image", imageFile);
      const { data } = editing
        ? await axios.put(`${API}/api/category/update/${editing._id}`, fd, { withCredentials: true })
        : await axios.post(`${API}/api/category/add`, fd, { withCredentials: true });
      if (data.success) {
        toast.success(editing ? "Category updated" : "Category added");
        setForm({ name: "", path: "", bgColor: "#f1f5f9" });
        setImageFile(null);
        setEditing(null);
        load();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async (id) => {
    try {
      const { data } = await axios.delete(`${API}/api/category/delete/${id}`, { withCredentials: true });
      if (data.success) {
        toast.success("Deleted");
        load();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="md:p-10 p-4 space-y-6">
      <h2 className="text-lg font-medium">{editing ? "Edit Category" : "Add Category"}</h2>
      <form onSubmit={submit} className="space-y-4 max-w-xl">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} className="border rounded w-full p-2" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Path (slug)</label>
          <input value={form.path} onChange={(e)=>setForm({...form, path:e.target.value.toLowerCase()})} className="border rounded w-full p-2" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Background Color</label>
          <input type="color" value={form.bgColor} onChange={(e)=>setForm({...form, bgColor:e.target.value})} className="border rounded w-20 h-10 p-1" />
        </div>
        <div>
          <label className="block text-sm mb-1">Image</label>
          <input type="file" accept="image/*" onChange={(e)=>setImageFile(e.target.files[0])} />
        </div>
        <div className="flex gap-3">
          <button type="submit" className="px-4 py-2 bg-primary text-white rounded">{editing ? "Update" : "Save"}</button>
          {editing && (
            <button type="button" className="px-4 py-2 border rounded" onClick={()=>{ setEditing(null); setForm({ name: "", path: "", bgColor: "#f1f5f9" }); setImageFile(null); }}>Cancel</button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        <h3 className="text-lg font-medium">Existing Categories</h3>
        {categories.length === 0 ? (
          <p className="text-gray-500">No categories</p>
        ) : (
          categories.map((c)=> (
            <div key={c._id} className="flex items-center justify-between border rounded p-3 max-w-xl">
              <div className="flex items-center gap-3">
                {c.image ? <img src={c.image} className="w-10 h-10 object-cover rounded" /> : <div className="w-10 h-10 rounded" style={{backgroundColor:c.bgColor}}></div>}
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-gray-500">/{c.path}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={()=>{ setEditing(c); setForm({ name: c.name, path: c.path, bgColor: c.bgColor || "#f1f5f9" }); setImageFile(null); }} className="text-primary">Edit</button>
                <button onClick={()=>remove(c._id)} className="text-red-600">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AddCategory;
