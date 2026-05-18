import { FaBolt } from "react-icons/fa";

export default function FlashSale() {
  return (
    <div className="bg-[#4f46e5] h-70 min-w-40 text-white/80 text-[clamp(13px,2vw,15px)] p-[8%] rounded-xl">
      <div className="flex flex-col gap-3">
        <FaBolt color="white" size={22}/>
        <p>Flash Sale</p>
        <p>Up to 40% off on all premium electronics for the next</p>
        <p className="mt-17"><span className=" font-extrabold text-2xl">40% </span>OFF</p>
      </div>
    </div>
  );
}
