"use client";

import { useEffect, useState } from "react";
import { getPowers, deletePower } from "@/services/api";
import Link from "next/link";
import {
  Box,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

export default function PowersPage() {
  const [powers, setPowers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const load = () => {
    getPowers().then((res) => setPowers(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: number) => {
    const ok = window.confirm(
      "¿Estás seguro de eliminar este poder?"
    );
    if (!ok) return;
    await deletePower(id);
    load();
  };

  const filteredPowers = powers.filter((p) =>
    p.heroName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ mt: 4 }}>
      {/* BOTÓN Y BUSCADOR */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Button
          component={Link}
          href="/powers/new"
          variant="contained"
          color="primary"
        >
          Nuevo Poder
        </Button>

        <TextField
          label="Buscar por héroe..."
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>

      {/* TABLA */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "white" }}>Nombre del Poder</TableCell>
              <TableCell sx={{ color: "white" }}>Héroe</TableCell>
              <TableCell sx={{ color: "white" }}>Descripción</TableCell>
              <TableCell sx={{ color: "white" }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredPowers.map((power) => (
              <TableRow key={power.id}>
                <TableCell>{power.name}</TableCell>
                <TableCell>{power.heroName}</TableCell>
                <TableCell>{power.description}</TableCell>
                <TableCell>
                  <IconButton
                    component={Link}
                    href={`/powers/edit/${power.id}`}
                    color="primary"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    onClick={() => handleDelete(power.id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filteredPowers.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No se encontraron poderes.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
