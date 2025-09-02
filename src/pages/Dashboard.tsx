import React, { useEffect, useState, useMemo } from "react";

import { fetchPeople } from "./../lib/api";

import { Person } from "./../types";

import PeopleTable from "./../components/PeopleTable";

export default function Dashboard() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [data, setData] = useState<Person[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sortKey, setSortKey] = useState<"name" | "birth_year" | "gender">(
    "name"
  );

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchPeople(page, search)
      .then((res) => {
        if (!mounted) return;
        setData(res.results);
        setTotal(res.count);
      })
      .catch(() => {
        if (!mounted) return;
        setData([]);
        setTotal(0);
      })
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [page, search]);

  const sorted = useMemo(() => {
    return [...data].sort((a, b) => {
      const A = (a as any)[sortKey] || "";
      const B = (b as any)[sortKey] || "";
      return A.localeCompare(B);
    });
  }, [data, sortKey]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="flex items-center gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Procurar por nome"
            className="border rounded p-2"
          />
          <button
            onClick={() => setPage(1)}
            className="px-3 py-2 rounded border"
          >
            Buscar
          </button>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm">Ordenar por:</label>
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as any)}
            className="border rounded p-2"
          >
            <option value="name">Nome</option>
            <option value="birth_year">Ano de nascimento</option>
            <option value="gender">Gênero</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div>Carregando...</div>
      ) : (
        <PeopleTable
          data={sorted}
          sortKey={sortKey}
          onSort={(k) => setSortKey(k as any)}
        />
      )}

      <div className="flex items-center justify-between">
        <div className="text-sm">Total: {total}</div>
        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1 border rounded"
          >
            Anterior
          </button>
          <div className="px-3 py-1 border rounded">Página {page}</div>
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded"
          >
            Próxima
          </button>
        </div>
      </div>
    </div>
  );
}
