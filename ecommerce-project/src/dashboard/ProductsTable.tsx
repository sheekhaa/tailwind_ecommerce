import { ShoppingBagIcon, ShoppingCartIcon, UserIcon, MagnifyingGlassIcon,EllipsisHorizontalIcon, PencilIcon, TrashIcon, PlusIcon  } from '@heroicons/react/24/outline';
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useGetProductQuery, useDeleteProductMutation } from '../services/ProductServiceApi';
const ProductsTable: React.FC = ()=>{  
  const [debounceSearchTerm, setDebounceSearchTerm] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const {data, isLoading, error} = useGetProductQuery(); 
  //add cart
  const [cartItems, setCartItems] = useState<number>(0);
  //popover hooks
  const [isDropdownOpen, setIsDropdownOpen] = useState<number | null>(null);
   //delete hook use boolean state and not tied to product
   
  // for delete
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<number | null>(null);
  const [deleteProduct] = useDeleteProductMutation();


  // debouncing effect
useEffect(()=>{
  const timer = setTimeout(()=>{
    setDebounceSearchTerm(searchTerm)
  }, 500);
  return ()=>{
    clearTimeout(timer)
  };
}, [searchTerm])

  //  filtered products
  const filteredProducts = data?.filter(product =>
  product.title.toLowerCase().includes(debounceSearchTerm.toLowerCase())
);
//logout funcn
const handleLogout = ()=>{
  localStorage.removeItem('token');
  navigate('/login');
} 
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
          }}> <ShoppingBagIcon className="h-10 w-10 cursor-pointer" /></button>
        </div>
        
        <div className="flex gap-10">
          <Popover className= "relative ">
            <PopoverButton><UserIcon className="h-10 w-10 cursor-pointer mb-1"/></PopoverButton>
            <PopoverPanel className= "absolute text-lg   -translate-x-1/4  px-4 ">              
              <button onClick={handleLogout} className='bg-gray-400 px-2 py-1 rounded-lg hover:bg-gray-500 cursor-pointer'>Logout</button>             
            </PopoverPanel>
          </Popover>

          <ShoppingCartIcon  className="h-10 w-10"/>  
          {cartItems > 0 && (
            <span className="absolute bg-red-500 text-white font-semibold rounded-2xl px-2 py-1 ml-28 mb-15">
              {cartItems}
            </span>
          )}
          <MagnifyingGlassIcon onClick={()=>setIsSearchOpen(prev=>!prev)} className="h-10 w-10 cursor-pointer"/>        
        </div>
      </div>

      {/* search section */}
       {isSearchOpen && (
  <div className="flex justify-center mt-4 ">
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search products..."
      className="px-5 py-2 w-150 border border-gray-500 rounded-md mr-3"
    />
    <button onClick={()=>setIsSearchOpen(false)} className="px-7 py-2 bg-blue-400 hover:bg-blue-500 cursor-pointer text-lg text-white rounded-md">Close</button>
  </div>
)}

      {/* product section */}
     <div className=' flex justify-center mt-5'>
        <h2 className='text-xl font-bold '>Product List</h2></div>
        {isLoading ? (
          <p className='text-center text-2xl font-semibold h-screen flex items-center justify-center'>Loading...</p>
        ) : error ? (
          <p className='text-center text-2xl font-semibold h-screen flex items-center justify-center'>Error fetching products</p>
        ) : ( <div className='m-4'>
          <table className='w-full border border-gray-500'>
            <thead className='bg-gray-200'>
              <tr>
                <th className='border border-gray-400 px-4 py-2'>ID</th>
                <th className='border border-gray-400 px-4 py-2'>Title</th>
                <th className='border border-gray-400 px-4 py-2'>Description</th>
                <th className='border border-gray-400 px-4 py-2'>Price</th>
                <th className='border border-gray-400 px-4 py-2'>Quantity</th>
                <th className='border border-gray-400 px-4 py-2'>Image</th>
                <th className='border border-gray-400 px-4 py-2'>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts?.map((product) => (
                <tr key={product.id}>
                  <td className='border border-gray-400 px-4 py-2'>{product.id}</td>
                  <td className='border border-gray-400 px-4 py-2'>{product.title}</td>
                  <td className='border border-gray-400 px-4 py-2'>{product.description}</td>
                  <td className='border border-gray-400 px-4 py-2'>{product.price}</td>
                  <td className='border border-gray-400 px-4 py-2'>{product.quantity}</td>  
                  <td className='border border-gray-400 px-6 py-4'>
                    <img src={product.image} alt={product.title} className='w-10 h-10'/>
                  </td>
                  <td className='border border-gray-400 px-4 py-2 relative'>
                    <button className='cursor-pointer' onClick={()=>setIsDropdownOpen(isDropdownOpen===product.id ? null:product.id)}>
                      <EllipsisHorizontalIcon className=' w-8 h-8' />
                    </button>
                    {isDropdownOpen ===product.id && (
                      <div className=' absolute rounded-lg right-10 top-0'>
                        <button onClick={()=>{
                         navigate(`/editproduct/${product.id}`, { 
                            state: { product }  // Pass the entire product object
                         });
                        }}
                        className='cursor-pointer flex items-center text-lg text-blue-400 hover:text-blue-600'>
                          <PencilIcon className=' w-6 h-6 mr-4 text-blue-400 hover:text-blue-600'/>Edit
                        </button>
                        <button onClick={()=>{
                          setProductToDelete(product.id);
                          setIsDeleteModalOpen(true);
                        }} className='cursor-pointer flex items-center text-lg text-red-400 hover:text-red-600'>
                          <TrashIcon className=' w-6 h-6 mr-4 text-red-400 hover:text-red-600'/>Delete
                        </button>
                        <button className='cursor-pointer flex items-center text-lg text-gray-700' onClick={()=>setCartItems((prev)=>prev+1)}>
                          <PlusIcon className=' w-6 h-6 mr-4 text-gray-600 hover:text-gray-700'/>Add cart
                        </button>
                      </div>
                    )}                   
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
        {isDeleteModalOpen && (
  <div className=" flex items-center justify-center z-50">
    <div className=" shadow-xl px-8 py-6 rounded-xl border border-gray-300">
      <h3 className="mb-8 text-xl ">Do you want to delete this product?</h3>
      <div className="flex justify-between">
        <button
          onClick={() => {
            setIsDeleteModalOpen(false);
            setProductToDelete(null);
          }}
          className="px-4 py-2 rounded text-lg cursor-pointer bg-gray-300 hover:bg-gray-400"
        >
          Cancel
        </button>
        <button
           onClick={async () => {
    if (productToDelete !== null) {
      try {
        await deleteProduct(productToDelete).unwrap();
        setIsDeleteModalOpen(false);
        setProductToDelete(null);
      } catch (error) {
        console.error("Failed to delete product:", error);
      }
    }
  }}
          className="px-4 py-2 rounded text-lg cursor-pointer bg-red-600 text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}
     </div> 
    </>
  )
}
export default ProductsTable;
