'use client'
import { useState } from "react";
import ReservasiAktif from "@/app/user/_components/ui/ReservasiAktif";
import ReservasiRiwayat from "@/app/user/_components/ui/ReservasiRiwayat";

const RESERVASIANDRIWAYAT = () => {
  const [route, setRoute] = useState<number>(0);
  return (
    <section className="p-4 relative">
      <div className="border-2 border-gray-300 bg-white w-[295px] h-[36px] flex mx-auto lg:mx-0 rounded-lg gap-x-0.5 text-xs">
        <button 
          className={"hover:bg-red-600 m-0.5 hover:text-white duration-200 ease-in-out rounded-md w-full " + (route == 0 ? 'bg-red-600 text-white' : 'text-black')} 
          onClick={() => setRoute(0)}
        >
          Aktif
        </button>
        <button 
          className={"hover:bg-red-600 m-0.5 hover:text-white duration-200 ease-in-out rounded-md w-full " + (route == 1 ? 'bg-red-600 text-white' : 'text-black')} 
          onClick={() => setRoute(1)}
        >
          Riwayat
        </button>
      </div>

      <div className="mt-4">
        {route == 0 && <ReservasiAktif />}
        {route == 1 && <ReservasiRiwayat />}
      </div>
    </section>
  );
};

export default RESERVASIANDRIWAYAT;