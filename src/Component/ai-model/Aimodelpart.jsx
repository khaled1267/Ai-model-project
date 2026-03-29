import React, { useState } from "react";
import { toast } from "react-toastify";

const AimodelPart = ({ model, carts, setcarts }) => {
  // ১. হুক অবশ্যই কম্পোনেন্টের ভিতরে থাকতে হবে
  const [isSelected, setisSelected] = useState(false);

  const handlesubcribtion = () => {

const isfound = carts.find((item)=> item.id === model.id)

if(isfound){
  toast.error("Item Already Selected")
  return
}

    setisSelected(true);
    setcarts([...carts,model]);
    toast.success('Item added to cart!');
  };

  return (
    <div className="text-2xl shadow-lg border border-zinc-300 rounded-2xl overflow-hidden">
      <div className="flex justify-center h-56 bg-zinc-200 items-center">
        <img
          className="h-40 w-40 object-contain"
          src={model.image}
          alt={model.title}
        />
      </div>
      <div className="p-4 space-y-5">
        <h1 className="text-3xl font-bold">{model.title}</h1>
        <p className="text-[16px] text-gray-400 ">{model.description}</p>
        <p className="text-3xl font-bold">${model.price}/month</p>

        {/* ২. স্টেট পরিবর্তনের লজিক */}
        <button
          onClick={handlesubcribtion}
          className="bg-red-500 btn w-full rounded-xl p-8 text-3xl text-white"
        >
          {isSelected ? "Subscribed" : "Subscribe Now"}
        </button>
      </div>
    </div>
  );
};

export default AimodelPart;
