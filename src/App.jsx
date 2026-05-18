import Nav from "./Components/Nav";
import "./App.css";
import SideNav from "./Components/SideNav";
import { useState } from "react";
import Search from "./Components/Search";
import Front from "./Components/Front";
import FlashSale from "./Components/FlashSale";
import Card from "./Components/Card";
import img2 from "./assets/max.jpg";
import img3 from "./assets/vlad.jpg";
import img4 from "./assets/patrick.jpg";
import img5 from "./assets/pietro.jpg";
import img6 from "./assets/ray.jpg";
function App() {
  let tabCard = [
    {
      name: "Laptop",
      title: "Hp Elite ProBook V355.2",
      text: "A super useful machine for programmer and designer...",
      img: img2,
      price: 2519,
    },
    {
      name: "Google Pixel ",
      title: " Canon-7 Remasterised 45",
      text: " Somewhere between imagination and creation...",
      img: img3,
      price: 4000,
    },
    {
      name: "San Andreas",
      title: "Way to paradise",
      text: " A road fill with floats,  decorations, colors of all types...",
      img: img4,
      price: 22467,
    },
    {
      name: "Wouri ",
      title: "A super place to relax",
      text: " Where one can dam to a specific horizons...",
      img: img5,
      price: 3000,
    },
    {
      name: " Fox ",
      title: "A famous Predator",
      text: " A carnivor just design to fight, kill and feed itself with others... ",
      img: img6,
      price: 1200,
    },
  ];
  const [child, setChild] = useState(true);
  console.log(child);

  return (
    <>
      <Nav sendMessage={setChild} />
      <div
        className={`duration-300 big-container min-[700px]:grid p-7.5 w-full bg-[cornsilk] h-full ${child ? "grid-cols-[250px_1fr]" : "grid-cols-[0_1fr]"}`}
      >
        <div className="relative">
          <SideNav toggle={child} sendMessage={setChild} />
        </div>
        <div className=" size-full  pt-15 px-4">
          <Search />
          <div className=" py-6 md:grid grid-cols-[repeat(auto-fit,minmax(25%,1fr))] flex flex-col md:gap-[2%] gap-5 max-[992px]:grid-cols-2">
            <Front />
            <FlashSale />
            {tabCard.map((card) => (
              <Card card={card} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
