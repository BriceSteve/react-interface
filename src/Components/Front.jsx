
function Front() {
  return (
    <div
      className={`front col-span-2 h-70 bg-sky-600 text-white/95 p-9 text-[clamp(13px,2vw,15px)] rounded-xl`}
    >
      <div className="flex flex-col gap-4 ">
        <h1 className=" bg-indigo-600 rounded-2xl w-fit py-1 px-5 font-bold text-[11px]">
          NEW ARRIVAL
        </h1>
        <p className=" font-medium">Chrono Elite</p>
        <p className="text-white/75 w-[65%] min-w-53 bg--700">
          Precision engineering meets minimalist design in our latest flagship
          timepiece.
        </p>
        <button
          type="button"
          className=" bg-[#4f46e5] rounded-md  py-3 w-40 font-medium cursor-pointer"
        >
          Explore Collection
        </button>
      </div>
    </div>
  );
}

export default Front;
