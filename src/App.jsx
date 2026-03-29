import { useState } from "react";
import "./App.css";
import Aimodels from "./Component/ai-model/Aimodel";
import Aimodel from "./Component/ai-model/Aimodel";
import Banner from "./Component/banner/Banner";
import Cart from "./Component/Cart";
import Footer from "./Component/footer/Footer";
import NavBar from "./Component/navber/Navber";
import { ToastContainer } from "react-toastify";

const getmodels = async () => {
  const res = await fetch("/public/aI-model.json/Ai-model.json");
  return res.json();
};

const modelpromise = getmodels();
function App() {
  const [activecard , setactivecard] =useState("Models")
  const [carts,setcarts] = useState([])
  console.log(carts)
  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      <div>
        {/* name of each tab group should be unique */}
        <div className="tabs tabs-box justify-center ">
          <input
            type="radio"
            name="my_tabs_1"
            className="tab w-40 rounded-3xl bg-pink-600 text-white"
            onClick={() => setactivecard("Models")}
            aria-label="Models"
            defaultChecked
          />
          <input
            type="radio"
            name="my_tabs_1"
            className="tab w-40 rounded-3xl bg-red-400 text-white"
            onClick={() => setactivecard("Cart")}
            aria-label={`Card (${carts.length})`}
          />
        </div>
      </div>

      { activecard === "Models" && < Aimodels  modelpromise={modelpromise} carts={carts} setcarts={setcarts}  />}
      {activecard === "Cart" && <Cart carts={carts} setcarts={setcarts} />}

      <Footer></Footer>
       <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
