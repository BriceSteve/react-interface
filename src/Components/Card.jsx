import { FaStar } from "react-icons/fa";
import stevo from "../assets/ray.jpg";

export default function Card({ card }) {
  return (
    <div className="h-auto min-w-40 cursor-pointer text-[clamp(13px,2vw,15px)] text-black/65 rounded-xl border-dashed border-3 border-transparent  hover:border-blue-300 duration-300 shadow-steve1">
      <div className="relative">
        <img src={card.img} alt="" className="rounded-t-xl " />
        <p className="absolute top-4 left-4 bg-amber-50 px-3 py-1 rounded-2xl font-bold text-violet-700 uppercase shadow-red-700 shadow-steve text-[clamp(11px,2vw,12px)]">
          {card.name}
        </p>
      </div>
      <div className="div p-3 flex flex-col gap-3 bg-white">
        <h3 className=" font-bold flex gap-[5%]">
          {card.title}
          <span className=" text-violet-700">${card.price}</span>{" "}
        </h3>
        <p> {card.text} </p>
        <div className="star flex">
          {" "}
          <FaStar color="yellow" />
        </div>
      </div>
    </div>
  );
}
