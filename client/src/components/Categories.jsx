import React, { useEffect, useState } from 'react'
import { categories as defaultCategories } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Categories = () => {
  const { navigate, axios } = useAppContext()
  const [cats, setCats] = useState(defaultCategories)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get('/api/category/list')
        if (data.success && Array.isArray(data.categories) && data.categories.length > 0) {
          setCats(data.categories.map(c => ({
            text: c.name,
            path: c.path,
            image: c.image,
            bgColor: c.bgColor || '#f1f5f9'
          })))
        }
      } catch {}
    }
    load()
  }, [])

  return (
    <div className='mt-16'>
      <p className='text-2xl md:text-3xl font-medium'> Categories</p>
      <div className='grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-6 gap-6 '>
        {cats.map((category, index) => (
          <div
            key={index}
            className='group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center'
            style={{ backgroundColor: category.bgColor }}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`)
              scrollTo(0, 0)
            }}
          >
            <img
              src={category.image}
              alt={category.text}
              className='group-hover:scale-110 transition max-w-28'
            />
            <p className='text-sm font-medium'>{category.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Categories
