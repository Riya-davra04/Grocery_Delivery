import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const { currency, axios, user } = useAppContext()

  const fetchMyOrders = async () => {
    if (!user) return
    setLoading(true)
    try {
      const { data } = await axios.get('/api/order/user', { withCredentials: true })
      console.log('API Response:', data)

      if (data.success) {
        setMyOrders(data.orders)
      } else {
        toast.error(data.message || "Failed to fetch orders")
      }
    } catch (error) {
      console.log('Fetch error:', error)
      toast.error("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if(user) fetchMyOrders()
  }, [user])

  if (loading) return <p className="mt-16">Loading orders...</p>

  return (
    <div className='mt-16 pb-16'>
      <div className='flex flex-col items-end w-max mb-8'>
        <p className="text-2xl font-medium uppercase">My Orders</p>
        <div className='w-16 h-0.5 bg-primary rounded-full'></div>
      </div>

      {myOrders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        myOrders.map((order) => (
          <div key={order._id} className='border border-gray-300 rounded-lg mb-10 p-4 py-5 max-w-4xl'>
            
            {/* Top Row: Order details */}
            <div className="flex flex-wrap justify-between text-gray-500/80 mb-4 text-sm">
              <span>OrderId : {order._id}</span>
              <span>Payment : {order.paymentType}</span>
              <span>Total Amount : {currency}{order.amount}</span>
            </div>

            {order.items.map((item, idx) => (
              item.product ? (
                <div key={item._id || idx}
                  className="flex flex-col md:flex-row md:items-center justify-between bg-white text-gray-600 p-4 py-5 border border-gray-200 rounded-lg">
                  
                  {/* Left: Product */}
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <img src={item.product.image?.[0] || '/placeholder.png'} alt={item.product.name || 'Product'} className="w-16 h-16" />
                    </div>
                    <div className="ml-4">
                      <h2 className="text-lg font-medium text-gray-800">{item.product.name}</h2>
                      <p>Category: {item.product.category || 'N/A'}</p>
                    </div>
                  </div>

                  {/* Middle: More order info */}
                  <div className="flex flex-col text-sm text-gray-500 mb-4 md:mb-0">
                    <p>Quantity : {item.quantity || 1}</p>
                    <p>Status : {order.status}</p>
                    <p>Date : {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>

                  {/* Right: Amount */}
                  <p className="text-primary text-lg font-medium">
                    Amount: {currency}{(item.product.offerPrice || 0) * (item.quantity || 1)}
                  </p>
                </div>
              ) : (
                <p key={idx} className="text-red-500">Product missing or deleted</p>
              )
            ))}
          </div>
        ))
      )}
    </div>
  )
}

export default MyOrders
