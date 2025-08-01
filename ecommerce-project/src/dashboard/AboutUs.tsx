import React from "react";
import { ShoppingBagIcon, ShoppingCartIcon, UserIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { Link, useNavigate } from "react-router-dom";
const AboutUs: React.FC = ()=>{
  const navigate = useNavigate();
  return(
    <>
    <div>
      {/* heading section */}
      <div className="flex justify-between m-8">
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
      <div className="flex justify-center mt-20"><p className="text-4xl font-bold">About us</p>      
      </div>
      <div className="flex justify-center m-5"><p className="text-xl">Welcome to our eCommerce platform, where innovation meets convenience. In today’s fast-paced world online shopping has become more than just a trend—it`s a necessity. Our mission is to provide a reliable and user-friendly shopping experience that saves you time, effort, and money. Whether you`re browsing from your phone, tablet, or computer, we make it easy to find what you need, when you need it. We offer a wide selection of products ranging from daily essentials to specialty items all carefully selected to ensure quality and value. Our platform connects customers with trusted sellers, secure payment gateways and quick delivery services—making shopping simpler than ever. We`re passionate about using technology to improve lives and bring people closer to what they love.</p></div>

      <div><img className="w-full h-100 " src="/shop.svg" alt="image" /></div>

      <div className="flex justify-center m-5"><p className="text-xl">As part of the growing global eCommerce movement we understand the importance of trust, speed, and excellent customer service. Our team works hard to keep the platform running smoothly add new features, and respond to customer needs. We are constantly evolving to stay ahead of trends and meet the expectations of modern shoppers. At the heart of our business is a commitment to customer satisfaction. From the moment you land on our homepage to the time your order arrives, we want you to feel confident, supported and excited to return. Thank you for being part of our journey—we look forward to serving you every step of the way.</p></div>
    </div>
    </>
  )
}
export default AboutUs;