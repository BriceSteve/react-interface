import { FaStar } from "react-icons/fa";
import stevo from "../assets/ray.jpg";

export default function Card() {
  return (
    <div className="h-auto min-w-40 cursor-pointer text-[clamp(13px,2vw,15px)] text-black/65 rounded-xl border-dashed border-3 border-transparent  hover:border-blue-300 duration-300 shadow-steve1">
      <div className="relative">
        <img src={stevo} alt="" className="rounded-t-xl "/>
        <p className="absolute top-4 left-4 bg-amber-50 px-3 py-1 rounded-2xl font-bold text-violet-700 uppercase shadow-red-700 shadow-steve text-[clamp(11px,2vw,12px)]">
          ELECTRONICS
        </p>
      </div>
      <div className="div p-3 flex flex-col gap-3 bg-white">
        <h3 className=" font-bold flex gap-[5%]">
          Sonic Wave Gen 4{" "}
          <span className=" text-violet-700">$299.00</span>{" "}
        </h3>
        <p>Noise-canceling wireless headphones with 40-hour...</p>
        <div className="star flex">
          {" "}
          <FaStar color="yellow" />
        </div>
      </div>
    </div>
  );
}
