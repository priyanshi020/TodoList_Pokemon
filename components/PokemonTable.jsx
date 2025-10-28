"use client";

import React, { useEffect, useState } from "react";
import Pagination from "./Pagination";

export default function PokemonTable({ page, setPage, onNameClick }) {
  const PAGE_SIZE = 10;
  const [pokemons, setPokemons] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const offset = (page - 1) * PAGE_SIZE;
        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${offset}`
        );
        if (!res.ok) throw new Error("Failed to fetch Pokémon data");
        const data = await res.json();
        setPokemons(data.results || []);
        setTotalCount(data.count || 0);
      } catch (err) {
        setError("Oops! Could not load Pokémon. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page]);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  return (
    <div className="transition-all duration-300">
      <h2 className="text-lg font-medium mb-3">Pokémon List</h2>

      {loading && (
        <p className="text-center py-4 text-gray-600 animate-pulse">
          Loading Pokémon...
        </p>
      )}

      {error && (
        <p className="text-red-600 bg-red-50 p-3 rounded">{error}</p>
      )}

      {!loading && !error && pokemons.length === 0 && (
        <p className="text-center py-4 text-gray-500">No Pokémon found.</p>
      )}

      {!loading && !error && pokemons.length > 0 && (
        <table className="min-w-full text-left border-collapse text-sm transition-all duration-300">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="px-3 py-2">Sr. Number</th>
              <th className="px-3 py-2">Poke Name</th>
            </tr>
          </thead>
          <tbody>
            {pokemons.map((p, i) => (
              <tr
                key={p.name}
                className="even:bg-slate-50 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => onNameClick(p.name)}
              >
                <td className="px-3 py-2">
                  {(page - 1) * PAGE_SIZE + i + 1}
                </td>
                <td className="px-3 py-2 capitalize">{p.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      {totalPages > 0 && (
        <p className="mt-2 text-sm text-gray-500">
          Page {page} of {totalPages}
        </p>
      )}
    </div>
  );
}
