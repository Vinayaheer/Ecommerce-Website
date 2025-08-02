import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import axios from "axios";
import Footer from "./components/Footer";
import SingleProduct from "./pages/SingleProduct";
import CategoryProduct from "./pages/CategoryProduct";
import { useCart } from "./context/CartContext";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [location, setLocation] = useState();
  const [openDropdown, setOpenDropdown] = useState(false);
  const{cartItem, setCartItem} = useCart()
  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        // console.log("Latitude:", latitude, "Longitude:", longitude);

        const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

        try {
          const location = await axios.get(url);
          // console.log(location.data);
          const exactlocation = location.data.address;
          console.log(exactlocation);
          setLocation(exactlocation);
          setOpenDropdown(false);
        } catch (error) {
          console.log("Error fetching location details:", error);
        }
      },
      (err) => {
        console.error("Geolocation error:", err.message);
      }
    );
  };

  useEffect(() => {
    getLocation();
  }, []);

  //Load cart from local storage on initial render
  useEffect(()=>{
    const storedCart = localStorage.getItem('cartitem')
    if(storedCart){
      setCartItem(JSON.parse(storedCart))
    }
  },[])

  //save cart to local storage whenever it changes
  useEffect(()=>{
    localStorage.setItem('cartItem', JSON.stringify(cartItem))
  },[cartItem])

  return (
    <BrowserRouter>
      <Navbar
        location={location}
        getLocation={getLocation}
        openDropdown={openDropdown}
        setOpenDropdown={setOpenDropdown}
      

      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/products/:id" element={<SingleProduct />} />
        <Route path="/category/:category" element={<CategoryProduct />}/>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<ProtectedRoute><Cart location={location} getLocation={getLocation}/></ProtectedRoute>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
