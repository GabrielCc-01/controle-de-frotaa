import React, { useState, useEffect } from "react";
import { getVeiculos } from "../api/api";

export default function VehicleList({ onSelect }) {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadVehicles();
  }, []);

  async function loadVehicles() {
    const data = await getVeiculos();
    setVehicles(data);
  }

  const filtered = vehicles.filter(
    (v) =>
      v.nome.toLowerCase().includes(search.toLowerCase()) ||
      v.placa.toLowerCase().includes(search.toLowerCase()) ||
      (v.rota && v.rota.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <input
        type="text"
        placeholder="Pesquisar por nome, placa ou rota..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.map((v) => (
        <div key={v.id} className="veiculo" onClick={() => onSelect(v)}>
          <strong>{v.nome}</strong> - {v.placa} <br />
          <small>Rota: {v.rota}</small>
        </div>
      ))}
    </>
  );
}
