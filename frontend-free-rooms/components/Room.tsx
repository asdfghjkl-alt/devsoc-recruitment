import { IRoom } from "@/sample";
import Indicator from "./Indicator";

export default function Room({ room }: { room: IRoom }) {
  return (
    <div
      className="border-2 border-gray-300 rounded-xl md:p-2 sm:p-5 p-3 bg-cover bg-center lg:h-96 md:h-64 h-36 flex md:flex-col justify-between items-center md:items-stretch relative overflow-hidden"
      style={{ backgroundImage: `url(${room.building_picture})` }}
    >
      <div className="absolute inset-0 bg-black/40 md:bg-transparent pointer-events-none"></div>
      <Indicator
        className="md:order-1 order-2 relative z-10"
        roomsAvailable={room.rooms_available}
      />
      <div className="md:bg-orange-500 justify-center p-3 rounded-xl md:order-2 order-1 relative z-10">
        <h4 className="text-white">{room.name}</h4>
      </div>
    </div>
  );
}
