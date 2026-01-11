"use client";

import PowerForm from "@/components/PowerForm";
import { createPower } from "@/services/api";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Alert } from "@mui/material";

export default function NewPowerPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleCreate = async (data: any) => {
    try {
      setError(null);
      setSuccess(null);

      await createPower(data);

      setSuccess("Poder creado correctamente");

      // redirigir después de 1 segundo
      setTimeout(() => {
        router.push("/powers");
      }, 1000);
    } catch (err: any) {
      if (err.response?.status === 400) {
        setError(err.response.data);
      } else {
        setError("Ocurrió un error inesperado");
      }
    }
  };

  return (
    <>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <PowerForm onSubmit={handleCreate} />
    </>
  );
}
