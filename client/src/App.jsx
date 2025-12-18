import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import {Toaster } from 'react-hot-toast'
import Footer from './assets/Footer'
import Login from './components/Login'
import { useAppContext } from './context/AppContext.jsx'
import AllProducts from './pages/AllProducts'
import ProductCategory from './pages/ProductCategory'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import AddAddress from './pages/AddAddress'
import MyOrders from './pages/MyOrders.jsx'
import SellerLogin from './components/seller/SellerLogin.jsx'
import SellerLayout from './pages/seller/SellerLayout.jsx'
import AddProduct from './pages/seller/AddProduct.jsx'
import ProductList from './pages/seller/ProductList.jsx'
import Orders from './pages/seller/Orders.jsx'
import AddCategory from './pages/seller/AddCategory.jsx'
import Loading from './components/Loading.jsx'
import Contact from './pages/Contact.jsx'
import Users from './pages/seller/Users.jsx'

const App = () => {
  const isSellerPath = useLocation().pathname.includes('seller');
  const {showUserLogin , isSeller} = useAppContext();

  <Toaster/>
  return (
    <div className=' text-default min-h-screen text-gray-700 bg-white'>
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 1000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />

      {isSellerPath ? null : <Navbar/> }
      {showUserLogin ? <Login/> : null }

      <div className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"} `}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/products' element={<AllProducts/>}/>
          <Route path='/products/:category' element={<ProductCategory/>}/>
          <Route path='/products/:category/:id' element={<ProductDetails/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/add-address' element={<AddAddress/>}/>
          <Route path='/my-orders' element={<MyOrders/>}/>
          <Route path='/loader' element={<Loading/>}/>
          <Route path="/contact" element={<Contact />} />
          <Route path='/seller' element={isSeller ? <SellerLayout/> : <SellerLogin/>}>
            <Route index element={isSeller ? <AddProduct/> : null} />
            <Route path='product-list' index element={<ProductList/>} />
            <Route path='orders' index element={<Orders/>} />
            <Route path='categories' index element={<AddCategory/>} />
            <Route path='users' index element={<Users/>} />
          </Route>
        </Routes>
      </div>
      { !isSellerPath &&  <Footer/>}
    </div>
  )
}

export default App
