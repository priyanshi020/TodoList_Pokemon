"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Tabs,
  Tab,
  CircularProgress,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

export default function PokemonDetails({ pokemonName }) {
  const [details, setDetails] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!pokemonName) return;

    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
        );
        const data = res.data;
        setDetails(data);
        setActiveTab(0);
      } catch (err) {
        console.error(err);
        setError("Failed to load Pokémon details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [pokemonName]);

  if (!pokemonName)
    return (
      <Typography variant="body1" color="text.secondary">
        Select a Pokémon to see details.
      </Typography>
    );

  if (loading)
    return (
      <Box className="flex justify-center items-center h-40">
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" variant="body2">
        {error}
      </Typography>
    );

  if (!details) return null;

  const { types, moves, game_indices } = details;
  const activeType = types[activeTab]?.type.name || "Unknown";

  return (
    <Card variant="outlined" sx={{ borderRadius: 2, boxShadow: 1 }}>
      <CardContent>
        <Typography
          variant="h6"
          sx={{ mb: 2, textTransform: "capitalize", fontWeight: 600 }}
        >
          Pokémon Details ({pokemonName})
        </Typography>

        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            mb: 2,
          }}
        >
          {types.map((t) => (
            <Tab
              key={t.type.name}
              label={t.type.name}
              sx={{ textTransform: "capitalize" }}
            />
          ))}
        </Tabs>

        <Box sx={{ p: 2, bgcolor: "#f9fafb", borderRadius: 1 }}>
         
          <Typography variant="body1" sx={{ mb: 3 }}>
            <strong>Total Moves:</strong> {moves.length}
          </Typography>
          <Typography variant="body1">
            <strong>Game Indices Count:</strong> {game_indices.length}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
