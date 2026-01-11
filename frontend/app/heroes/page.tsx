"use client";

import { useEffect, useState } from "react";
import { getHeroesWithPowerCount } from "@/services/api";
import {
  Table,
  Box,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

export default function HeroesPage() {
  const [heroes, setHeroes] = useState<any[]>([]);

  useEffect(() => {
    getHeroesWithPowerCount().then((res) =>
      setHeroes(res.data)
    );
  }, []);

  return (
    <Box sx={{ mt: 4 }}>
      <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "white" }}>Héroe</TableCell>
              <TableCell sx={{ color: "white" }}>Alias</TableCell>
              <TableCell sx={{ color: "white" }}>Cantidad de poderes</TableCell>
            </TableRow>
        </TableHead>

        <TableBody>
          {heroes.map((h) => (
            <TableRow key={h.hero}>
              <TableCell>{h.hero}</TableCell>
              <TableCell>{h.alias}</TableCell>
              <TableCell>{h.powersCount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </Box>
  );
}
