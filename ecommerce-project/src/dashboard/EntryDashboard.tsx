import React from "react";
import { ShoppingBagIcon, ShoppingCartIcon, UserIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { Link, useNavigate} from "react-router-dom";
import shoes1 from "../assets/shoes1.webp"
import shoes2 from "../assets/shoes2.webp"
import shoes3 from "../assets/shoes3.webp"
import shoes4 from "../assets/shoes4.webp"
const EntryDashboard: React.FC = ()=>{
  const navigate = useNavigate();
  return(
    <>
    <div>
      {/* heading section */}
      <div className="md:flex-row flex justify-between m-8">
        <div>
        <Link to="/about"><p className="font-semibold text-xl ">AboutUs</p> </Link>
        </div>
        <div>     
        <button onClick={()=>{
          navigate("/home");
          window.location.reload();
        }}><ShoppingBagIcon className="h-10 w-10 cursor-pointer" /> </button>    

        </div>
        <div className="flex gap-10" >
          <UserIcon className="h-10 w-10"/> 
          <ShoppingCartIcon className="h-10 w-10"/>  
          <MagnifyingGlassIcon className="h-10 w-10"/>        
        </div>
      </div>

      {/* container-section */}
      <div className="h-200 bg-[linear-gradient(135deg,_#aad3ff,_#0056b3)]">
        <div className="px-25 py-20">
         <img className="w-100 h-auto absolute" src="/shopping.svg" alt="illustration"/>
        </div>
        <div className="mb-5 mt-20 ml-10 flex  items-center flex-col">
          <h2 className="font-semibold sm:4xl md:text-5xl text-white mb-5">Welcome to ecommerce site!!</h2>
          <p className="text-white sm:xl md:text-2xl">Here u can shop online </p>
        </div>
        <div className="flex justify-center">
          <Link to="/products">
          <button className="bg-white text-blue-600 h-9 w-30 cursor-pointer rounded-lg text-lg font-semibold hover:text-blue-700" >ShopNow</button></Link>
        </div>
      </div>
      {/* footer section */}
      <div className=" m-5">
        <div className="flex justify-center">
        <h3 className="tracking-wider uppercase mb-12 mt-12">featured products</h3></div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ">
          <div className="bg-white shadow-xl h-full w-full flex justify-center flex-col items-center border border-gray-200">
           <img className="w-75 h-75  " src={shoes1} alt="product1"></img>
           <div className=""><p className="text-lg font-semibold">Caliber Shoes Black Casual Sneakers</p> </div>
          </div>
          <div className="bg-white shadow-xl h-full w-full flex justify-center flex-col items-center border border-gray-200">
            <img className="w-75 h-75 " src={shoes2} alt="product2"></img>
            <div><p className="text-lg font-semibold">Caliber Shoes Black Casual Sneakers</p> </div>

          </div>
          <div className="bg-white shadow-xl h-full w-full flex justify-center flex-col items-center border border-gray-200">
            <img className="w-75 h-75" src={shoes3} alt="product3"></img>
            <div><p className="text-lg font-semibold">Caliber Shoes Black Casual Slip on Shoes</p> </div>

          </div>
          <div className="bg-white shadow-xl h-full w-full flex justify-center flex-col items-center border border-gray-200">
            <img className="w-75 h-75" src={shoes4} alt="product4"></img>
            <div><p className="text-lg font-semibold">Caliber Shoes Black Casual Lace Up Shoes</p> </div>
          </div>
        </div>        
      </div>
    </div>
    </>
  )
}
export default EntryDashboard;

