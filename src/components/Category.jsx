import React, { useEffect } from "react";
import { getData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";

function Category() {
  // const{data} = useContext(DataContext)
  // const {data, fetchAllProducts} = getData()
//   const { categoryOnlyData } = getData();
  const navigate = useNavigate();
  const {data} = getData()

  const getUniqueCategory = (data, property)=>{
      let newVAL = data?.map((curElem)=>{
          return curElem[property]
      })
      newVAL = [...new Set(newVAL)]
      return newVAL
  }
  const categoryOnlyData = getUniqueCategory(data, "category")
//   useEffect(()=>{
//       fetchAllProducts()
//   },[])
  return (
    <div className="bg-[#101829]">
      <div className="max-w-7xl mx-auto flex gap-4 items-center md:justify-around justify-center py-7 px-4 flex-wrap">
        {categoryOnlyData?.map((item, index) => {
          return (
            <div key={index}>
              <button className="uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer" onClick={()=>navigate(`/category/${item}`)}>
                {item}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Category;
