import React, { useState} from "react";
import { useUpdateProductMutation } from "../services/ProductServiceApi"; 
import { useLocation, useNavigate, useParams } from "react-router";

const EditProducts : React.FC =  ()=>{
  const {id} = useParams();
  console.log(id)
  const location = useLocation();
  console.log(location)
  const navigate = useNavigate();

  const product = location.state.product;
  console.log(product);

  //setup local state for edit form
  const [title, setTitle] = useState(product?.title || '');
  const [description, setDescription] = useState(product?.description || '');
  const [price, setPrice] = useState(product?.price || '');
  const [quantity, setQuantity] = useState(product?.quantity || '');
  const [UpdateProductMutation, {isLoading, error}] = useUpdateProductMutation();

  const handleEdit =async(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
  

  const updateProduct = {
    id: product.id, //imp:include id for update
    title,
    description,
    price:parseFloat(price),
    quantity: parseFloat(quantity)
  };
  try{
    await UpdateProductMutation(updateProduct).unwrap();
    navigate('/products');
  }catch(err){
    console.log("Error updating product:", err);
  }
  };
  
  return(
    <>
    <div className="flex justify-center h-screen items-center ">
      <div className="border border-gray-500 rounded-lg p-8">
        <div className="flex justify-center"><h2 className="text-xl font-semibold mb-4">Edit Products</h2></div>
        <form  onSubmit={handleEdit}>
          <div className="mb-4">
            <label className="text-xl" htmlFor="">Title:</label>

            <input className="border border-gray-400 p-2 w-full rounded" type="text" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Enter title" required/>
          </div>
          
          <div className="mb-4">
            <label className="text-xl" htmlFor="Description">Description:</label>

            <textarea className="border border-gray-400 p-2 w-full rounded" name="text" value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Enter description" required/>
          </div>
          
          <div className="mb-4">
            <label className="text-xl" htmlFor="Price">Price:</label>
            <input className="border border-gray-400 p-2 w-full rounded" type="number" value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="Price" required />

          </div>

          <div className="mb-4">
            <label className="text-xl" htmlFor="Quantity">Quantity:</label>
            <input className="border border-gray-400 p-2 w-full rounded" type="number" value={quantity} onChange={(e)=>setQuantity(e.target.value)} placeholder="Quantity" required/>
          </div>

          <div className="flex justify-between">
            <button type="submit" className="px-10 py-2 rounded-lg text-lg font-semibold cursor-pointer bg-blue-200 hover:bg-blue-300" disabled = {isLoading}> 
              {isLoading ? 'Updating...' : 'Edit'}
            </button>
            <button type="button" className="px-10 py-2 rounded-lg text-lg font-semibold cursor-pointer bg-red-200 hover:bg-red-300" onClick={()=> navigate(-1)}
             >Cancel</button>
          </div>
          {error && <p className="text-red-400 mt-4">Error updating product.</p>}

        </form>
      </div>
    </div>
    </>
  )
}
export default EditProducts;


