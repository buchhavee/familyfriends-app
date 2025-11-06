import Link from "next/link";
import { FiBell } from "react-icons/fi";

const IconNotifications = () => {
  return (
    <div className="">
      <Link href="/" className="grid grid-cols-3 grid-rows-3 w-6 h-6 place-items-center">
        <FiBell size={24} className="text-black col-span-full row-span-full" />
        <div className="mx-1 bg-accent w-1.5 h-1.5 rounded-full ring-2 ring-white col-start-3 row-start-1 justify-self-end"></div>
      </Link>
    </div>
  );
};

export default IconNotifications;
