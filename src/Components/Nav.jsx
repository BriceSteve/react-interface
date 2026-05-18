import { useState } from "react";
import { FaBars, FaShoppingCart, FaTimes } from "react-icons/fa";

function Nav({ sendMessage }) {
  let tab = ["Home", "Categories", "Offers"];
  const [toggle, setToggle] = useState(true);
  const handleClick = () => {
    console.log("salut");
    sendMessage(!toggle)
    setToggle(!toggle)
  };


  return (
    <nav className=" flex items-center justify-between px-[calc(7%-4vw)] min-h-13 fixed left-0 right-0  z-2026 bg-white text-[clamp(12px,calc(6px+1vw),16px)]">
      <div className="logo flex gap-3 items-center justify-center  relative">
        <div className="cursor-pointer duration-1000" onClick={handleClick} >
          {" "}
          {toggle ? <FaBars size={17}/> : <FaTimes size={17} />}
        </div>
        <span>ShopHub</span>
      </div>
      <ul className=" flex items-center justify-center gap-4">
        {tab.map((item, index) => (
          <li key={index}>
            <a href={`#${item}`}>{item}</a>
          </li>
        ))}
      </ul>
      <div className="cart-shop">
        <FaShoppingCart size={20} color="violet" />
      </div>
    </nav>
  );
}
export default Nav;
