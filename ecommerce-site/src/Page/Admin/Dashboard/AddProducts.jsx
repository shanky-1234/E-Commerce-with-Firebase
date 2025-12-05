import React from "react";
import { UseStateContext } from "../../../Context/StateContext";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../../Components/Button/Button";

function AddProducts() {
  const navigate = useNavigate()
  const {
    mode,
    productData,
    products,
    setProductData,
    addProducts,
    getProductData,
    setProducts,
  } = UseStateContext();
  function submitProducts(e) {
    e.preventDefault();
    addProducts()
    setProducts({productTitle:null})
    navigate('/dashboard')
  }
  return (
    <div className="flex justify-center items-center flex-col gap-4 h-1/2 lg:h-full ">
      <h1 className="text-4xl font-black text-center mt-20 text-red-500">
        Add Products
      </h1>
      <div
        className={`${
          mode == "dark" ? "bg-gray-900" : "bg-white"
        } h-fit w-[400px] lg:w-[500px] md:w-[500px] md:border-2 border-gray-300 p-10 rounded-2xl shadow-lg`}
      >
        <div>
          <form onSubmit={submitProducts} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="name">Product Name</label>
              <input
                type="text"
                name="name"
                id="name"
                className="border-2 text-sm border-gray-400 rounded-md p-2"
                placeholder="Product Name"
                value={products.productTitle}
                onChange={(e) =>
                  setProducts({ ...products, productTitle: e.target.value })
                }
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="price">Product Price</label>
              <input
                type="number"
                name="price"
                id="price"
                className="border-2 text-sm border-gray-400 rounded-md p-2"
                placeholder="Enter Product Price"
                value={products.price}
                onChange={(e) =>
                  setProducts({ ...products, price: e.target.value })
                }
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="category">Product Category</label>
              <input
                type="text"
                name="category"
                id="category"
                className="border-2 text-sm border-gray-400 rounded-md p-2"
                placeholder="Product Category"
                value={products.category}
                onChange={(e) =>
                  setProducts({ ...products, category: e.target.value })
                }
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="description">Product Description</label>
              <input
                type="text"
                name="description"
                id="description"
                className="border-2 text-sm border-gray-400 rounded-md p-2"
                placeholder="Product Description"
                value={products.description}
                onChange={(e) => setProducts({...products,description:e.target.value})}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="url">Image URL</label>
              <input
                type="url"
                name="url"
                id="url"
                className="border-2 text-sm border-gray-400 rounded-md p-2"
                placeholder="Image URL"
                value={products.image_url}
                onChange={(e)=>setProducts({...products,image_url:e.target.value})}
                required
              />
            </div>
            <Button
              label="Add Product"
              className="bg-red-500 text-white rounded-md hover:bg-red-700 hover:scale-105 transition-all duration-300"
            />
          </form>
          <p className="mt-4 text-center">
            <span className="text-red-500 font-bold hover: underline-offset-1 hover:underline transition-all duration-500 ">
              <Link to="/dashboard">Go back</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AddProducts;
