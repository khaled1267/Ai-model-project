import React, { use } from "react";
import AimodelPart from "./AimodelPart";

const Aimodels = ({ modelpromise ,carts,setcarts }) => {
  const models = use(modelpromise);

  

  return (
    <div className="py-20 w-11/12 mx-auto">
      <div className="text-center">
        <h1 className="text-5xl font-bold">Choose Your AI Model</h1>
        <p className="text-2xl font-bold mt-5 text-gray-400">
          One subscription gives you access to all frontier AI models
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-18 ">
        {models.map((model) => (
          <AimodelPart key={model.id} model={model} carts={carts} setcarts={setcarts} ></AimodelPart>
        ))}
      </div>
    </div>
  );
};

export default Aimodels;
