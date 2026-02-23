export default function Indicator({
  className,
  roomsAvailable,
}: {
  className?: string;
  roomsAvailable: number;
}) {
  return (
    <div className={className + " flex justify-end"}>
      <div className="bg-white rounded-full md:h-full h-1/3 p-3 flex items-center gap-2">
        <div className="bg-green-600 rounded-full p-2"></div>
        <p className="text-sm font-bold">
          {roomsAvailable}{" "}
          <span className="hidden md:inline">rooms available</span>
          <span className="md:hidden">/ {roomsAvailable}</span>
        </p>
      </div>
    </div>
  );
}
