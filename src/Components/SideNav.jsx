import { FaCog, FaHome, FaPlug, FaTshirt } from "react-icons/fa";
import { MdHome } from "react-icons/md";

export default function SideNav({ toggle }) {
  return (
    <div
      className={`text-[calc(8px+0.5vw)] sticky top-20 side-nav py-4 pe-[7%] z-40  duration-300 bg-white mt-14 mr-4 min-h-screen ${!toggle ? "-translate-x-75" : "translate-x-0"} hidden min-[700px]:block shadow-[0_0_1px_#333] rounded-[5px]`}
    >
      <div className="merchant flex gap-2 justify-center items-center p-3 mb-3">
        <span className="bg-[#4f46e5] p-1.5 text-white font-bold rounded-[7px]">
          AM
        </span>
        <span className="flex flex-col text-black/60">
          <span className="font-bold">Alex Merchant</span> pro seller.
          verified
        </span>
      </div>
      <div className="div-align ps-4">
        <span className="text-green-700/45 uppercase text-[12px]">
          Categories
        </span>
        <div className=" my-3">
          <a
            href=""
            className=" flex items-center gap-2 py-2 border-l-4 border-l-transparent hover:border-l-violet-800 box-border duration-[0.35s] hover:text-violet-700 delay-75 ps-3 hover:bg-violet-500/6 text-black/60"
          >
            {" "}
            <FaPlug /> <span className="font-medium">Electronics</span>
          </a>
          <a
            href=""
            className=" flex items-center gap-2 py-2 border-l-4 border-l-transparent hover:border-l-violet-800 box-border duration-[0.35s] hover:text-violet-700 delay-75 ps-3 hover:bg-violet-500/6 text-black/60"
          >
            {" "}
            <span>
              <FaTshirt />{" "}
            </span>
            <span className="font-medium">Fashion</span>
          </a>
          <a
            href=""
            className=" flex items-center gap-2 py-2 border-l-4 border-l-transparent hover:border-l-violet-800 box-border duration-[0.35s] hover:text-violet-700 delay-75 ps-3 hover:bg-violet-500/6 text-black/60"
          >
            {" "}
            <MdHome /> <span className="font-medium">Home & Garden</span>{" "}
          </a>
        </div>
        <span className="text-green-700/45 uppercase text-[12px]">
          Merchant
        </span>
        <div className="">
          <a
            href=""
            className="flex items-center gap-2 py-2 border-dashed border-transparent border-3 hover:border-blue-300  duration-[0.35s] delay-75 ps-3"
          >
            <FaHome /> Sell on Shophub
          </a>
          <a
            href=""
            className="flex items-center gap-2 py-2 border-dashed border-transparent border-3 hover:border-blue-300  duration-[0.35s] delay-75 ps-3"
          >
            {" "}
            <FaCog /> Settings
          </a>
        </div>
      </div>
    </div>
  );
}
