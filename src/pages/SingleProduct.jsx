import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from "../assets/Loading4.webm";
import Breadcrums from '../components/Breadcrums';
import { IoCartOutline } from 'react-icons/io5';
import { useCart } from '../context/CartContext';

function SingleProduct() {
    const params = useParams()
    const{addToCart} = useCart()
    const [singleProduct, setSingleProduct] = useState()
    console.log(params);
    const getSingleProduct = async()=>{
        try{
            const res = await axios.get(`https://fakestoreapi.in/api/products/${params.id}`)
            console.log(res);
            
            const product = res.data.product
            setSingleProduct(product)
            console.log(product);

        }catch(err){
            console.log(err);
        }
    }

    useEffect(()=>{
        getSingleProduct()
    },[])

    // const originalPrice = Math.round(singleProduct.price + (singleProduct.price * singleProduct.discount / 100))
    // console.log(originalPrice);
    const originalPrice = singleProduct
  ? Math.round(singleProduct.price + (singleProduct.price * singleProduct.discount) / 100)
  : null;
  console.log(originalPrice);

  return (
    <>
        {
            singleProduct ? <div className='px-4 pb-4 md:px-0'>
                <Breadcrums title={singleProduct.title}/>
                <div className='max-w-6xl mx-auto md:p-6 grid md:grid-cols-2 grid-cols-1 gap-10'>
                    {/* product image */}
                    <div className='w-full'>
                        <img src={singleProduct.image} alt={singleProduct.title} className='rounded-2xl w-full object-cover'/>
                    </div>
                    {/* product details */}
                    <div className='flex flex-col gap-6'>
                            <h1 className='md:text-3xl text-xl font-bold text-gray-800'>{singleProduct.title}</h1>
                            <div className='text-gray-700'>{singleProduct.brand?.toUpperCase()}/ {singleProduct.category?.toUpperCase()}/{singleProduct.model}</div> 
                            <p className='text-xl text-red-500 font-bold'>${singleProduct.price} <span className='line-through text-gray-700'>${originalPrice}</span> <span className='bg-red-500 text-white px-4 py-2 rounded-full'>{singleProduct.discount} % discount</span></p>
                            <p className='text-gray-600'>{singleProduct.description}</p>
                    
                    {/* quantity selector */}

                            <div className='flex items-center gap-4'>
                                <label htmlFor='' className='text-sm font-medium text-gray-700' >Quantity:</label>
                                <input type='number' min={1} value={1} className='w-20 border border-gray-300 rounded-lg px-3 py-1'/>

                            </div>

                            <div className='flex gap-4 mt-4'>
                                <button className='px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md' onClick={()=>addToCart(singleProduct)}><IoCartOutline className='w-6 h-6'/>Add to Cart</button>
                            </div>
                    </div>
                </div>  

            </div> : <div>
                 <div className="flex items-center justify-center h-screen">
                            <video muted autoPlay loop>
                              <source src={Loading} type="video/webm" />
                            </video>
                          </div>
            </div>
        }
    </>
  )
}

export default SingleProduct