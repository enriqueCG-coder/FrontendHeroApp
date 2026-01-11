"use client";

import {
  TextField,
  Button,
  MenuItem,
  Alert,
} from "@mui/material";
import { useEffect, useState } from "react";
import { getHeroes } from "@/services/api";
import { Hero } from "@/types/hero";

interface Props {
  initialData?: any;
  onSubmit: (data: any) => Promise<void>;
}

export default function PowerForm({ initialData, onSubmit }: Props) {
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: initialData?.name ?? "",
    description: initialData?.description ?? "",
    heroId: initialData?.heroId ?? "",
  });

  useEffect(() => {
    getHeroes().then((res) => setHeroes(res.data));
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");

    try {
      await onSubmit(form);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label="Nombre"
        fullWidth
        margin="normal"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <TextField
        label="Descripción"
        fullWidth
        margin="normal"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <TextField
        select
        label="Héroe"
        fullWidth
        margin="normal"
        value={form.heroId}
        onChange={(e) =>
          setForm({ ...form, heroId: Number(e.target.value) })
        }
      >
        {heroes.map((h) => (
          <MenuItem key={h.id} value={h.id}>
            {h.name}
          </MenuItem>
        ))}
      </TextField>

      <Button type="submit" variant="contained">
        Guardar
      </Button>
    </form>
  );
}
