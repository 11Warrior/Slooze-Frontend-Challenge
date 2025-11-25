import Navbar from '@/components/Navbar/Navbar'
import React from 'react'
import EditProductModal from './EditProductModal'

const Products = () => {
  return (
    <section className='w-full min-h-screen'>
      <button className='bg-green-400 rounded-lg p-1 hover:bg-green-400/90 cursor-pointer mb-5'>Add Product</button>
      <div className="w-[22vw] min-w-[260px] bg-white rounded-2xl shadow-lg hover:shadow-xl transition overflow-hidden border border-amber-300">
        {/* Product Image */}
        <div className="h-[28vh] bg-amber-200 flex items-center justify-center">
          <img
            src="https://via.placeholder.com/200x200?text=Chickpeas"
            alt="Organic Chickpeas"
            className="h-28 object-contain opacity-90"
          />
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          {/* Name + Category */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Organic Chickpeas - Dried
            </h2>
            <p className="text-sm text-gray-500">Legumes • SKU: LEG-CHI-001</p>
          </div>

          {/* Price + Stock */}
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-amber-600">$7.99 / kg</span>

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${223 > 120
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
                }`}
            >
              In Stock: 223
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm">
            Premium dried chickpeas. Perfect for hummus and curries.
          </p>

          {/* Footer */}
          <div className="flex justify-between items-center pt-2">
            <p className="text-xs text-gray-400">Supplier: Mediterranean Legumes Ltd.</p>
            <p className="text-xs text-gray-400">Updated: 2025-01-19</p>
          </div>
        </div>

        <div className='w-full flex justify-end p-2'>
              <button className='bg-red-400 rounded-lg p-1 hover:bg-red-400/90 cursor-pointer'>Edit Product</button>
        </div>

      </div>

      <EditProductModal />

    </section>
  )
}

export default Products