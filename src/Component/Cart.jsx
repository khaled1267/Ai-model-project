import React from "react";

import { toast } from "react-toastify";

const Cart = ({ carts,setcarts }) => {
 
    const totalvalu=carts.reduce((sum,item)=> sum+item.price,0)
    
   const handleempty = () => {
    setcarts([])
    toast.error('Item Empty ');
   }

   const handledelete = (item) => {
 const filterdel = carts.filter(car => car.id !== item.id)
setcarts(filterdel)
toast.error('Item Deleted!');
   }

  return (
    
      <div className="p-10 space-y-5 w-auto mx-auto md:w-9/12 mx-auto">
        <h1 className="text-5xl font-bold mb-10">Your Cart</h1>

         {
            carts.length===0 ? <p className="p-10 text-3xl text-center text-gray-400">Your cart is empty</p> :
            <>
          {carts.map((item) => (
          <div
            key={item.id}
            className="flex justify-between  items-center border border-zinc-300 bg-zinc-200 p-5 rounded-2xl hover:border border-amber-300"
          >
            <div className="flex items-center gap-3">
              <div>
                <img
                  className=" h-10 w-10   md:h-20 w-20 object-contain"
                  src={item.image}
                  alt=""
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{item.title}</h1>
                <p className="text-[16px] text-gray-400 ">{item.description}</p>
              </div>
            </div>
            <div className="flex justify-between gap-6 ">
              <p className="text-3xl font-bold">${item.price}/month</p>
              <button onClick={()=>handledelete(item)} className="btn btn-error rounded-2xl">X</button>
            </div>
          </div>
        ))}

        <div className="flex justify-between items-center p-10 bg-black text-white text-3xl font-bold rounded-xl mt-6">
          <div>Total</div>
          <div className="text-red-500">${totalvalu}</div>
        </div>
        <div onClick={handleempty} className="bg-red-500 btn w-full rounded-xl p-10 text-2xl text-white">
            <button>Proceed to Checkout</button>
        </div>
            
            </>
         }

        
      </div>
      
   
  );
};

export default Cart;
