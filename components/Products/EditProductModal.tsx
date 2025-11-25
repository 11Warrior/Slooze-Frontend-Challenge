import React from 'react'
// interface productProp  {

// }

const EditProductModal = () => {
    return (
        <div className='grid gap-2 bg-blue-400 w-[20vw] h-[50vh] p-3 rounded-lg '>
            <div className="grid grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-600">Name</label>
                    <input
                        // defaultValue={product?.name}
                        name="name"
                        type="text"
                        className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>

                {/* Category */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-600">Category</label>
                    <input
                        // defaultValue={product?.category}
                        name="category"
                        type="text"
                        className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>

                {/* Price */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-600">Price</label>
                    <input
                        // defaultValue={product?.price}
                        name="price"
                        type="number"
                        step="0.01"
                        className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>

                {/* Stock */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-600">Stock</label>
                    <input
                        // defaultValue={product?.stock}
                        name="stock"
                        type="number"
                        className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>

                {/* Unit */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-600">Unit</label>
                    <input
                        // defaultValue={product?.unit}
                        name="unit"
                        type="text"
                        className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>

                {/* Supplier */}
                <div className="flex flex-col gap-1">
                    <label className="text-gray-600">Supplier</label>
                    <input
                        // defaultValue={product?.supplier}
                        name="supplier"
                        type="text"
                        className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>

                {/* Description - Full width */}
                <div className="col-span-2 flex flex-col gap-1">
                    <label className="text-gray-600">Description</label>
                    <textarea
                        // defaultValue={product?.description}
                        name="description"
                        rows={3}
                        className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex justify-end gap-3">
                <button
                    // onClick={onClose}
                    className="px-5 py-2 text-black rounded-lg border border-gray-300 bg-gray-100 hover:bg-gray-200 transition"
                >
                    Cancel
                </button>

                <button
                    // onClick={onSave}
                    className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition shadow"
                >
                    Save Changes
                </button>
            </div>
        </div>
    )
}

export default EditProductModal