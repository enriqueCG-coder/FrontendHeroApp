import { api } from "@/lib/axios";

export const getHeroes = () => api.get("/heroes");

export const getPowers = (heroId?: number) =>
  api.get("/powers", {
    params: heroId ? { heroId } : {},
  });

export const getPowerById = (id: number) =>
  api.get(`/powers/${id}`);

export const createPower = (data: any) =>
  api.post("/powers", data);

export const updatePower = (id: number, data: any) =>
  api.put(`/powers/${id}`, data);

export const deletePower = (id: number) =>
  api.delete(`/powers/${id}`);

export const getHeroesWithPowerCount = () =>
  api.get("/heroes/top-powers");
