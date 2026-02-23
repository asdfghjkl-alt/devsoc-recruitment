import Image from "next/image";

export default function IconButton({ imageSrc }: { imageSrc: string }) {
  return (
    <button className="rounded-sm border-2 border-gray-300 p-2 hover:opacity-70 mx-3">
      <Image src={imageSrc} alt="Icon" width={32} height={32} />
    </button>
  );
}
