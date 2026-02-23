"use client";

import Image from "next/image";
import IconButton from "./IconButton";
import { useState } from "react";

export default function Navbar() {
  const [logoClicked, setLogoClicked] = useState(false);
  return (
    <div className="flex h-16 w-full items-center justify-between px-8 border-b border-gray-300">
      <div className="flex flex-row items-center">
        <Image
          src={logoClicked ? "/freeroomsDoorClosed.png" : "/freeRoomsLogo.png"}
          alt="Logo"
          width={64}
          height={64}
          onClick={() => setLogoClicked(!logoClicked)}
        />
        <h1 className="text-orange-400 hidden sm:block">Freerooms</h1>
      </div>
      <div className="flex flex-row items-center">
        <IconButton imageSrc="/search.png" />
        <IconButton imageSrc="/four-squares.png" />
        <IconButton imageSrc="/map.png" />
        <IconButton imageSrc="/night.png" />
      </div>
    </div>
  );
}
