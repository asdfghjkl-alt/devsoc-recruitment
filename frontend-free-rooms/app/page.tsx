import Image from "next/image";
import Room from "@/components/Room";
import { sampleRooms } from "@/sample";

export default function Home() {
  return (
    <div className="p-2">
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 mb-2">
        <div className="order-1 sm:order-2 w-full sm:flex-1 relative flex justify-center">
          <div className="relative w-full max-w-[900px]">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Image
                src="/search.png"
                alt="Search Icon"
                width={20}
                height={20}
              />
            </div>
            <input
              type="text"
              placeholder="Search for a building..."
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <button className="order-2 sm:order-1 border-3 hover:bg-orange-300 hover:text-white transition-colors duration-300 border-orange-500 rounded-xl p-3 text-orange-500 font-bold">
          Filters
        </button>

        <button className="order-3 sm:order-3 border-3 hover:bg-orange-300 hover:text-white transition-colors duration-300 border-orange-500 rounded-xl p-3 text-orange-500 font-bold">
          Sort
        </button>
      </div>
      <div className="grid lg:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-2">
        {sampleRooms.map((room) => (
          <Room key={room.name} room={room} />
        ))}
      </div>
    </div>
  );
}
