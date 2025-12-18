// import React, { createContext, useState, useContext, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { dummyProducts } from "../assets/assets";
// import toast from "react-hot-toast";
// import axios from "axios";

// axios.defaults.withCredentials = true;
// axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

// export const AppContext = createContext();

// export const AppContextProvider = ({ children }) => {
//   const currency = import.meta.env.VITE_CURRENCY;

//   const navigate = useNavigate();

  
//   const [user, setUser] = useState(() => {
//   try {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser || storedUser === "undefined") return null;
//     return JSON.parse(storedUser);
//   } catch (err) {
//     console.error("Invalid user data in localStorage:", err);
//     localStorage.removeItem("user");
//     return null;
//   }
// });


//   const [isSeller, setIsSeller] = useState(false);
//   const [showUserLogin, setShowUserLogin] = useState(false);
//   const [products, setProduct] = useState([]);
//   const [cartItems, setCartItems] = useState(() => {
//     const storedCart = localStorage.getItem("cartItems");
//     return storedCart ? JSON.parse(storedCart) : {};
//   });

//   const [searchQuery, setSearchQuery] = useState({});

  
//   const fetchSeller = async () => {
//     try {
//       const { data } = await axios.get("/api/seller/is-auth");
//       setIsSeller(data.success);
//     } catch (error) {
//       setIsSeller(false);
//     }
//   };

//   // Fetch User Auth status , User Data and Cart Items
//   const fetchUser = async () => {
//     try {
//       const { data } = await axios.get("/api/user/is-auth");
//       if (data.success) {
//         setUser(data.User);
//         setCartItems(data.user.cartItems);
//         localStorage.setItem("user", JSON.stringify(data.User));
//         localStorage.setItem("cartItems", JSON.stringify(data.user.cartItems));
//       }
//     } catch (error) {
//       setUser(null);
//       localStorage.removeItem("user");
//       localStorage.removeItem("cartItems");
//     }
//   };

//   // Fetch All Products
//   const fetchProducts = async () => {
//     try {
//       const { data } = await axios.get("/api/product/list");
//       if (data.success) {
//         setProduct(data.products);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const addToCart = (itemId) => {
//     const itemInfo = products.find((p) => p._id === itemId);
//     if (!itemInfo) {
//       toast.error("Product not found");
//       return;
//     }
//     if (itemInfo.stock <= 0) {
//       toast.error("Out of stock");
//       return;
//     }
//     const currentQty = cartItems[itemId] || 0;
//     if (currentQty >= itemInfo.stock) {
//       toast.error(`Only ${itemInfo.stock} available`);
//       return;
//     }
//     const cartData = structuredClone(cartItems);
//     cartData[itemId] = currentQty + 1;
//     setCartItems(cartData);
//     toast.success("Added to Cart");
//   };

//   const updateCartItem = (itemId, quantity) => {
//     const itemInfo = products.find((p) => p._id === itemId);
//     if (!itemInfo) {
//       toast.error("Product not found");
//       return;
//     }
//     const maxQty = itemInfo.stock;
//     const nextQty = Math.min(quantity, maxQty);
//     const cartData = structuredClone(cartItems);
//     cartData[itemId] = nextQty;
//     setCartItems(cartData);
//     if (quantity > maxQty) {
//       toast.error(`Only ${maxQty} in stock`);
//     } else {
//       toast.success("Cart Updated");
//     }
//   };

//   const removeFromCart = (itemId) => {
//     const cartData = structuredClone(cartItems);
//     if (cartData[itemId]) {
//       cartData[itemId] -= 1;
//       if (cartData[itemId] === 0) {
//         delete cartData[itemId];
//       }
//     }
//     toast.success("Removed from Cart");
//     setCartItems(cartData);
//   };

//   const getCartCount = () => {
//     let totalCount = 0;
//     for (const item in cartItems) {
//       totalCount += cartItems[item];
//     }
//     return totalCount;
//   };

//   const getCartAmount = () => {
//     let totalAmount = 0;
//     for (const items in cartItems) {
//       let itemInfo = products.find((product) => product._id === items);
//       if (cartItems[items] > 0 && itemInfo) {
//         totalAmount += itemInfo.offerPrice * cartItems[items];
//       }
//     }
//     return Math.floor(totalAmount * 100) / 100;
//   };

//   useEffect(() => {
//     fetchUser();
//     fetchSeller();
//     fetchProducts();
//   }, []);

//   // Keep cartItems in localStorage
//   useEffect(() => {
//     localStorage.setItem("cartItems", JSON.stringify(cartItems));
//     const updateCart = async () => {
//       try {
//         const { data } = await axios.post("/api/cart/update", { cartItems });
//         if (!data.success) {
//           toast.error(data.message);
//         }
//       } catch (error) {
//         toast.error(error.message);
//       }
//     };
//     if (user) {
//       updateCart();
//     }
//   }, [cartItems, user]);

//   const value = {
//     navigate,
//     user,
//     setUser,
//     isSeller,
//     setIsSeller,
//     showUserLogin,
//     setShowUserLogin,
//     products,
//     currency,
//     addToCart,
//     updateCartItem,
//     removeFromCart,
//     cartItems,
//     searchQuery,
//     setSearchQuery,
//     getCartAmount,
//     getCartCount,
//     axios,
//     fetchProducts,
//     setCartItems,
//   };

//   return (
//     <AppContext.Provider value={value}>{children}</AppContext.Provider>
//   );
// };

// export const useAppContext = () => useContext(AppContext);

import React, { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  // ❌ Auto login avoid – user null by default
  const [user, setUser] = useState(null);

  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProduct] = useState([]);

  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem("cartItems");
    return storedCart ? JSON.parse(storedCart) : {};
  });

  const [searchQuery, setSearchQuery] = useState("");

  // ================= SELLER AUTH =================
  const fetchSeller = async () => {
    try {
      const { data } = await axios.get("/api/seller/is-auth");
      setIsSeller(data.success);
    } catch (error) {
      setIsSeller(false);
    }
  };

  // ================= USER AUTH =================
  // 🔐 Call ONLY after login
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth");
      if (data.success) {
        setUser(data.User);
        setCartItems(data.user.cartItems || {});
        localStorage.setItem("user", JSON.stringify(data.User));
        localStorage.setItem(
          "cartItems",
          JSON.stringify(data.user.cartItems || {})
        );
      }
    } catch (error) {
      setUser(null);
      localStorage.removeItem("user");
      localStorage.removeItem("cartItems");
    }
  };

  // ================= LOGOUT =================
  const logout = async () => {
    try {
      await axios.post("/api/user/logout");
    } catch (err) {
      console.log(err);
    }
    setUser(null);
    setCartItems({});
    localStorage.removeItem("user");
    localStorage.removeItem("cartItems");
    navigate("/");
  };

  // ================= PRODUCTS =================
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) {
        setProduct(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ================= CART =================
  const addToCart = (itemId) => {
    const itemInfo = products.find((p) => p._id === itemId);
    if (!itemInfo) return toast.error("Product not found");

    if (itemInfo.stock <= 0) return toast.error("Out of stock");

    const currentQty = cartItems[itemId] || 0;
    if (currentQty >= itemInfo.stock) {
      return toast.error(`Only ${itemInfo.stock} available`);
    }

    const cartData = structuredClone(cartItems);
    cartData[itemId] = currentQty + 1;
    setCartItems(cartData);
    toast.success("Added to cart");
  };

  const updateCartItem = (itemId, quantity) => {
    const itemInfo = products.find((p) => p._id === itemId);
    if (!itemInfo) return;

    const cartData = structuredClone(cartItems);
    cartData[itemId] = Math.min(quantity, itemInfo.stock);
    setCartItems(cartData);
    toast.success("Cart updated");
  };

  const removeFromCart = (itemId) => {
    const cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) delete cartData[itemId];
    }
    setCartItems(cartData);
    toast.success("Removed from cart");
  };

  const getCartCount = () => {
    return Object.values(cartItems).reduce((a, b) => a + b, 0);
  };

  const getCartAmount = () => {
    let total = 0;
    for (const id in cartItems) {
      const product = products.find((p) => p._id === id);
      if (product) {
        total += product.offerPrice * cartItems[id];
      }
    }
    return Math.floor(total * 100) / 100;
  };

  // ================= INITIAL LOAD =================
  useEffect(() => {
    fetchProducts();   // ✅ allowed
    fetchSeller();     // ✅ allowed
    // ❌ fetchUser() intentionally NOT called
  }, []);

  // ================= CART SYNC =================
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    if (!user) return;

    const syncCart = async () => {
      try {
        await axios.post("/api/cart/update", { cartItems });
      } catch (error) {
        toast.error(error.message);
      }
    };

    syncCart();
  }, [cartItems, user]);

  const value = {
    navigate,
    user,
    setUser,
    fetchUser,   // 🔑 login ke baad call hoga
    logout,
    isSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    currency,
    addToCart,
    updateCartItem,
    setIsSeller,
    removeFromCart,
    cartItems,
    searchQuery,
    setSearchQuery,
    getCartAmount,
    getCartCount,
    axios,
    fetchProducts,
    setCartItems,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

