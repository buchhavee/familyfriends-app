"use client";

import { useState } from "react";
import FilterButton from "./FilterButton";

export default function FilterCategories() {
  const [activeCategory, setActiveCategory] = useState("alle");

  // Lav en funktion der håndterer klik på kategorier
  // Denne funktion tager en kategori-id og sætter den som aktiv
  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId); // Opdater state
  };

  return (
    <div className="px-4 py-4">
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-3">
        <FilterButton icon="🐾" label="Alle" isActive={activeCategory === "alle"} onClick={() => handleCategoryClick("alle")} />

        <FilterButton icon="🐱" label="Katte" isActive={activeCategory === "katte"} onClick={() => handleCategoryClick("katte")} />

        <FilterButton icon="🐶" label="Hunde" isActive={activeCategory === "hunde"} onClick={() => handleCategoryClick("hunde")} />

        <FilterButton icon="🐢" label="Skildpadder" isActive={activeCategory === "skildpadder"} onClick={() => handleCategoryClick("skildpadder")} />

        <FilterButton icon="🐦" label="Fugle" isActive={activeCategory === "fugle"} onClick={() => handleCategoryClick("fugle")} />

        <FilterButton icon="🐠" label="Fisk" isActive={activeCategory === "fisk"} onClick={() => handleCategoryClick("fisk")} />

        <FilterButton icon="🐇" label="Kanin" isActive={activeCategory === "kanin"} onClick={() => handleCategoryClick("kanin")} />

        <FilterButton icon="🦎" label="Øgler" isActive={activeCategory === "øgler"} onClick={() => handleCategoryClick("øgler")} />

        <FilterButton icon="🐍" label="Slanger" isActive={activeCategory === "slanger"} onClick={() => handleCategoryClick("slanger")} />

        <FilterButton icon="🦜" label="Papegøjer" isActive={activeCategory === "papegøjer"} onClick={() => handleCategoryClick("papegøjer")} />

        <FilterButton icon="🐴" label="Heste" isActive={activeCategory === "heste"} onClick={() => handleCategoryClick("heste")} />
      </div>
    </div>
  );
}
