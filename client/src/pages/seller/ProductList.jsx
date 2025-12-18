// import React from 'react'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast'

// const ProductList = () => {

//   const {products ,currency , axios , fetchProducts} = useAppContext()

//   const toggleStock = async (id, inStock) =>{
//     try {
//         const {data} = await axios.post('/api/product/stock' , {id, inStock});
//         if(data.success){
//             fetchProducts();
//             toast.success(data.message);
//         }else{
//             toast.error(data.message);
//         }
//     } catch (error) {
//         toast.error(error.message);
//     }
//   }

  
//   const handleStockUpdate = async () => {
//     try {
//       const { data } = await axios.post('/api/product/update-stock', { id: selectedProduct._id, stock: newStock }, { withCredentials: true });
//       if (data.success) {
//         fetchProducts();
//         toast.success(data.message);
//         closeModal();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       const { data } = await axios.delete(`/api/product/delete/${id}`, { withCredentials: true });
//       if (data.success) {
//         fetchProducts();
//         toast.success(data.message);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   return (
//      <div className="no-scrollbar flex-1-h-[95vh] overflow-y-scroll flex flex-col justify-between">
//             <div className="w-full md:p-10 p-4">
//                 <h2 className="pb-4 text-lg font-medium">All Products</h2>
//                 <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
//                     <table className="md:table-auto table-fixed w-full overflow-hidden">
//                         <thead className="text-gray-900 text-sm text-left">
//                             <tr>
//                                 <th className="px-4 py-3 font-semibold truncate">Product</th>
//                                 <th className="px-4 py-3 font-semibold truncate">Category</th>
//                                 <th className="px-4 py-3 font-semibold truncate hidden md:block">Selling Price</th>
//                                 <th className="px-4 py-3 font-semibold truncate">In Stock</th>
//                             </tr>
//                         </thead>
//                         <tbody className="text-sm text-gray-500">
//                             {products.map((product) => (
//                                 <tr key={product._id} className="border-t border-gray-500/20">
//                                     <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
//                                         <div className="border border-gray-300 rounded overflow-hidden">
//                                             <img src={product.image[0]} alt="Product" className="w-16" />
//                                         </div>
//                                         <span className="truncate max-sm:hidden w-full">{product.name}</span>
//                                     </td>
//                                    <td className="px-4 py-3">{product.category}</td>
//                                     <td className="px-4 py-3 max-sm:hidden">{currency}{product.offerPrice}</td>
//                                     <td className="px-4 py-3">{product.stock > 0 ? product.stock : "Out of Stock"}</td>
//                                     <td className="px-4 py-3">
//                                         <button onClick={() => openModal(product)} className="px-4 py-2 bg-primary text-white rounded">Update</button>
//                                         <button onClick={() => handleDelete(product._id)} className="px-4 py-2 bg-red-500 text-white rounded ml-2">Delete</button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>
//             {isModalOpen && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//                     <div className="bg-white p-8 rounded-lg">
//                         <h2 className="text-lg font-medium mb-4">Update Stock for {selectedProduct.name}</h2>
//                         <input type="number" value={newStock} onChange={(e) => setNewStock(e.target.value)} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 w-full" />
//                         <div className="flex justify-end gap-4 mt-4">
//                             <button onClick={closeModal} className="px-4 py-2 bg-gray-300 text-gray-800 rounded">Cancel</button>
//                             <button onClick={handleStockUpdate} className="px-4 py-2 bg-primary text-white rounded">Save</button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//   )
// }

// export default ProductList

import React, { useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'


const ProductList = () => {
  const { products, currency, axios, fetchProducts } = useAppContext()

  // 🟢 Add these states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [newStock, setNewStock] = useState(0)

  // 🟢 Modal handlers
  const openModal = (product) => {
    setSelectedProduct(product)
    setNewStock(product.stock || 0)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
    setNewStock(0)
  }

  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post('/api/product/stock', { id, inStock })
      if (data.success) {
        fetchProducts()
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

const handleStockUpdate = async () => {
  try {
    const { data } = await axios.post(
      "/api/product/update-stock",
      {
        id: selectedProduct._id,
        stock: Number(newStock)   // convert to number
      },
      { withCredentials: true }
    );

    if (data.success) {
      toast.success("Stock updated successfully!");
      fetchProducts();    // refresh updated data
      closeModal();       // close popup
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};


  const handleDelete = async (id) => {
    try {
      const { data } = await axios.delete(`/api/product/delete/${id}`, { withCredentials: true })
      if (data.success) {
        fetchProducts()
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="no-scrollbar flex-1-h-[95vh] overflow-y-scroll flex flex-col justify-between">
      <div className="w-full md:p-10 p-4">
        <h2 className="pb-4 text-lg font-medium">All Products</h2>
        <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
          <table className="md:table-auto table-fixed w-full overflow-hidden">
            <thead className="text-gray-900 text-sm text-left">
              <tr>
                <th className="px-4 py-3 font-semibold truncate">Product</th>
                <th className="px-4 py-3 font-semibold truncate">Category</th>
                <th className="px-4 py-3 font-semibold truncate hidden md:block">Selling Price</th>
                <th className="px-4 py-3 font-semibold truncate">In Stock</th>
                <th className="px-4 py-3 font-semibold truncate">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-500">
              {products.map((product) => (
                <tr key={product._id} className="border-t border-gray-500/20">
                  <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
                    <div className="border border-gray-300 rounded overflow-hidden">
                      <img src={product.image[0]} alt="Product" className="w-16" />
                    </div>
                    <span className="truncate max-sm:hidden w-full">{product.name}</span>
                  </td>
                  <td className="px-4 py-3">{product.category}</td>
                  <td className="px-4 py-3 max-sm:hidden">
                    {currency}
                    {product.offerPrice}
                  </td>
                  <td className="px-4 py-3">{product.stock > 0 ? product.stock : 'Out of Stock'}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => openModal(product)}
                      className="px-4 py-2 bg-primary text-white rounded"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="px-4 py-2 bg-red-500 text-white rounded ml-2"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg">
            <h2 className="text-lg font-medium mb-4">
              Update Stock for {selectedProduct.name}
            </h2>
            <input
              type="number"
              value={newStock}
              onChange={(e) => setNewStock(e.target.value)}
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 w-full"
            />
            <div className="flex justify-end gap-4 mt-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleStockUpdate}
                className="px-4 py-2 bg-primary text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductList
