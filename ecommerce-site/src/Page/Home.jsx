import React, { useEffect } from 'react'
import Layout from '../Components/Layout/Layout'
import Herosection from '../Components/Herosection/Herosection'
import Filter from '../Components/Filter/Filter'
import ProductCard from '../Components/ProductCard/ProductCard'
import SliderSection from '../Components/SliderSection/SliderSection'
import CategoryCard from '../Components/ProductCard/CategoryCard'
import WhyChooseUs from '../Components/ProductCard/WhyChooseUs'
import { MdSportsGymnastics } from "react-icons/md";
import Testimonial from '../Components/ProductCard/Testimonial'
import { SwiperSlide } from 'swiper/react'
import { UseStateContext } from '../Context/StateContext'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../Redux/CartSlice'
import { toast } from 'react-toastify'


function Home() {
   const {productData,getProductData} = UseStateContext()
       const dispatch = useDispatch()
       const cartItems = useSelector((state)=>state.cart)
       console.log(cartItems)

  const addCart = (product) =>{
    dispatch(addToCart(product))
    localStorage.setItem('cart',JSON.stringify(cartItems))
    toast.success('Added to Cart')
    
    console.log(cartItems)
  }

 
  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cartItems))
  },[cartItems])

  const testimonials = [{
    name:'Priya Sharma',
    position:'10 Times Gold Medalist',
    review:'I had an amazing shopping experience with BestBuy! The website is easy to navigate, the product descriptions were spot-on, and checkout was quick and secure. My order arrived on time and in perfect condition. I also appreciated the updates throughout the delivery process. Definitely my go-to store from now on!',
    image:'https://images.pexels.com/photos/2787341/pexels-photo-2787341.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
},{
    
        name:'Rahul Mehta',
        position:'Body Lifter Association', 
        review:'I had an amazing shopping experience with BestBuy! The website is easy to navigate, the product descriptions were spot-on, and checkout was quick and secure. My order arrived on time and in perfect condition. I also appreciated the updates throughout the delivery process. Definitely my go-to store from now on!',
        image:'https://images.pexels.com/photos/9643086/pexels-photo-9643086.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
},{
    
        name:'Jason Ram Nath',
        position:'Football Coach',
        review:'I was a little skeptical about ordering online, but BestBuy made it so easy. The packaging was neat, the product looked exactly like the pictures, and I even got a little thank-you note inside — such a nice touch!',
        image:'https://images.pexels.com/photos/159684/soccer-football-soccer-player-sport-159684.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
}, {
    name: "Ritu Shrestha",
    position: "Happy Customer",
    review: "Absolutely love the unique collection! Every piece feels handpicked and special. Plus, I received so many compliments on my outfit — thank you!",
    image:'https://images.pexels.com/photos/2104252/pexels-photo-2104252.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },{
    name: "Ankit Sharma",
    position: "U-19 Cricket Captain",
    review: "Ordered a Bluetooth speaker and I am super impressed with both the product and the delivery time. The price was great too — much better than other sites I have tried.",
    image:'https://images.pexels.com/photos/10987827/pexels-photo-10987827.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    name: "Manish Joshi",
    position: "Verified Buyer",
    review: "I had a few questions before ordering, and customer support responded right away. The product works perfectly, and setup was easy. Highly recommend this site for electronics!",
    image:'https://images.pexels.com/photos/3616501/pexels-photo-3616501.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }
]
  return (
      <Layout>
      <Herosection className='mt-12 px-10 md:px-20' />
      <Filter className='mt-12 px-10 md:px-20'/>
      <div className='mt-12 px-10 md:px-25 '>
      <h1 className='text-3xl font-bold text-red-500 text-center'>Our Featured Products</h1>
      <SliderSection slidesPerView={4}>
      {productData?.map((product,index)=>{
         let {productTitle,image_url,category,price,id} = product
      return <SwiperSlide><ProductCard  key={index} title={productTitle} image={image_url} category={category} price={price} onClick={()=>addCart(product)}/></SwiperSlide>
     })}
      </SliderSection>
      </div>
      <div className='mt-12 px-10 md:px-20 '>
      <h1 className='text-3xl font-bold text-red-500 text-center'>Our Categories</h1>
      <div className='mt-6 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4'>
      <CategoryCard />
      <CategoryCard />
      <CategoryCard />
      <CategoryCard />
      </div>
      </div>
      <div className='mt-12 px-10 md:px-20 '>
      <h1 className='text-3xl font-bold text-red-500 text-center'>Latest Products</h1>
      <div className='mt-6 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4'>
     {productData?.map((product,index)=>{
      let {productTitle,image_url,category,price} = product
      return <ProductCard key={index} title={product.productTitle} image={product.image_url} category={product.category} price={product.price} onClick={()=>addCart(product)}/>
     })}
      </div>
      </div>
      <div className='mt-12 px-10 md:px-20  '>
      <h1 className='text-3xl font-bold text-red-500 text-center'>Why Choose Us ?</h1>
      <div className='flex justify-center gap-5 flex-col md:flex-row'>
      <WhyChooseUs heading='Premium Quality' body='Products Made for your fitness' icon={<MdSportsGymnastics size={100} className=''/>}/>
      <WhyChooseUs heading='Premium Quality' body='Products Made for your fitness' icon={<MdSportsGymnastics size={100} className=''/>}/>
      <WhyChooseUs heading='Premium Quality' body='Products Made for your fitness' icon={<MdSportsGymnastics size={100} className=''/>}/>
      </div>
      </div>
      <div className='mt-12 px-10 md:px-20'>
      <h1 className='text-3xl font-bold text-red-500 text-center'>Testimonials</h1>
      <SliderSection slidesPerView={3}>
        {testimonials.map((testimonial,index)=>{
          return  <SwiperSlide key={index}><Testimonial name={testimonial.name} review={testimonial.review} position={testimonial.position} image={testimonial.image}/></SwiperSlide>
        })}
       
      </SliderSection>
      </div>
      
      </Layout>
  )
}

export default Home