
import axios from "axios";
import { createContext, useContext, useState } from "react";

export const DataContext = createContext(null)

export const DataProvider = ({children}) =>{
    const[data, setData] = useState()
    const fetchAllProducts = async()=>{
        try{
            const res = await axios.get('https://fakestoreapi.in/api/products?limit=150')
            // console.log(res);
            const ProductData = res.data.products
            setData(ProductData)
        }catch(error){
            console.log(error);
        }
    }

    const getUniqueCategory = (data, property)=>{
            let newVAL = data?.map((curElem)=>{
                return curElem[property]
            })
            newVAL = ["All", ...new Set(newVAL)]
            return newVAL
        }
        const categoryOnlyData = getUniqueCategory(data, "category")
        const brandOnlyData = getUniqueCategory(data,"brand")
        // console.log(brandOnlyData);
    
    return <DataContext.Provider value={{data, setData, fetchAllProducts,categoryOnlyData, brandOnlyData}}>{children}</DataContext.Provider>
}

export const getData = ()=>useContext(DataContext)