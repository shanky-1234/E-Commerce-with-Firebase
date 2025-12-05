import React from 'react'
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
import Layout from '../Components/Layout/Layout';
import { FaFacebook } from "react-icons/fa";
import Button from '../Components/Button/Button';
import { MdFavorite } from "react-icons/md";
import ProductCard from '../Components/ProductCard/ProductCard';

function ProductInfo() {
  return (
    <>
    <Layout>
    <section className='mt-12 px-10 md:px-20'>
        <div className='flex flex-col md:flex-row justify-center gap-12 w-full h-fit'>
            <div className='w-full lg:w-1/2 min-h-[200px]'>
                <img src="https://dummyimage.com/720x400/ededed/ebebeb.png"alt="" className='w-full h-full'/>
            </div>
            <div className='w-full flex flex-col justify-center md:w-1/2'>
                <div>
                    <p className='text-sm text-gray-600'>BRAND NAME</p>
                    <h2 className='font-bold text-4xl mt-2 text-red-500'>Brand Name</h2>
                </div>
                <div className='flex gap-6 items-center mt-2'>
                    <div className='flex'>
                    <FaStar />
                    <FaStar />
                    <FaRegStar />
                    <FaRegStar />
                    <FaRegStar />
                    </div>
                    <div>
                        <p>4 Reviews</p>
                    </div>
                    <div>
                        <div>
                            <FaFacebook />
                        </div>
                    </div>
                    
                </div>
                <div className='mt-4'>
                    <p>Experience visibly brighter, smoother, and more hydrated skin with RadiantGlow Vitamin C Serum. Infused with 15% pure Vitamin C, hyaluronic acid, and botanical extracts, this lightweight serum is designed to reduce dark spots, even out skin tone, and boost collagen production for a radiant complexion.</p>
                </div>
                <hr className='text-gray-300 mt-4'/>
                <div className='mt-6'>
                    <h4 className='text-lg font-bold'>Price</h4>
                    <div className='mt-2 flex gap-2 w-full items-center'>
                        <Button label='Add to Cart' className='bg-red-500 text-white rounded-md' />
                        <Button label={<MdFavorite/>} className='rounded-full w-fit h-fit bg-black text-white'/>
                    </div>
                </div>
            <div>
            </div>
            </div>
        </div>

    </section>
    <div className='mt-12 px-10 md:px-20 '>
     <h1 className='text-3xl font-bold text-red-500 text-center'>Latest Products</h1>
     <div className='mt-6 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4'>
     <ProductCard />
     <ProductCard />
     <ProductCard />
     <ProductCard />
     </div>
     </div>
    </Layout>

     </>
  )
}

export default ProductInfo