import axios from "axios";
import { Person } from "./../types";

const api = axios.create({
  baseURL: "https://swapi.bry.com.br/api",
  timeout: 10000,
});

export const fetchPeople = async (page = 1, search = "") => {
  const res = await api.get("/people", { params: { page, search } });
  return res.data as {
    count: number;
    next: string | null;
    previous: string | null;
    results: Person[];
  };
};
