"use client";

import React, { useState } from "react";
import PokemonTable from "../components/PokemonTable";
import PokemonDetails from "../components/PokemonDetails";


export default function PokePage() {
  const [page, setPage] = useState(1);
  const [selectedName, setSelectedName] = useState(null);

  return (
    <main className="min-h-screen p-6 bg-slate-50">
      <h1 className="text-2xl font-semibold mb-4">Pokémon Data Explorer</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-4">
          <PokemonTable
            page={page}
            setPage={setPage}
            onNameClick={setSelectedName}
          />
        </div>
        <div >
          <PokemonDetails pokemonName={selectedName} />
        </div>
      </div>
    </main>
  );
}
