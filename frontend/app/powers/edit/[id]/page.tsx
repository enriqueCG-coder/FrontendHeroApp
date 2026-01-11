"use client";

import { useEffect, useState } from "react";
import { getPowerById, updatePower } from "@/services/api";
import PowerForm from "@/components/PowerForm";
import { useParams, useRouter } from "next/navigation";

export default function EditPowerPage() {
  const { id } = useParams();
  const router = useRouter();
  const [power, setPower] = useState<any>(null);

  useEffect(() => {
    getPowerById(Number(id)).then((res) =>
      setPower(res.data)
    );
  }, [id]);

  const handleUpdate = async (data: any) => {
    await updatePower(Number(id), data);
    router.push("/powers");
  };

  if (!power) return null;

  return (
    <PowerForm
      initialData={power}
      onSubmit={handleUpdate}
    />
  );
}
