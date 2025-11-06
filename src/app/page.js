import Link from "next/link";
import Image from "next/image";
import { lazy } from "react";
import React from "react";
import Header from "./components/Header";
import FilterCategories from "./components/FilterCategories";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between bg-white">
        {/* <Link href="/detail" className="text-2xl font-bold text-black">Go to detail page</Link> */}
        {/* <Image loading="eager" alt="Cat" src="https://placecats.com/neo/300/200" width={300} height={200} className="rounded-lg shadow-lg" /> */}
        <div className="w-full max-w-3xl mx-auto bg-white rounded-3xl overflow-hidden">
          <Header />
          <FilterCategories />
        </div>
      </main>
    </div>
  );
}
