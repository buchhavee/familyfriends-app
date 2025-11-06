import React from "react";

const FilterButton = ({ icon, label, isActive = false, onClick }) => {
  // Denne variabel holder CSS klasserne for knappen
  // Vi bruger en "ternary operator" (? :) til at vælge mellem to muligheder
  // SYNTAX: condition ? valueIfTrue : valueIfFalse

  const buttonClasses = isActive
    ? "flex items-center gap-2 px-4 py-2 rounded-full border border-accent bg-accent text-white shrink-0" // ← Hvis isActive er TRUE (knappen er valgt)
    : "flex items-center gap-2 px-4 py-2 rounded-full border border-gray-600 text-black shrink-0 hover:border-gray-400 transition-all"; //  Hvis isActive er FALSE

  return (
    <button className={buttonClasses} onClick={onClick}>
      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
        <span className="text-lg">{icon}</span>
      </div>
      <span className="font-medium">{label}</span>
    </button>
  );
};

export default FilterButton;
