import React, { useState } from "react";
import { addVeiculo } from "../api/api";

export default function VehicleForm({ onClose, onSelect }) {
  const [nome, setNome] = useState("");
  const [placa, setPlaca] = useState("");
  const [patrimonio, setPatrimonio] = useState("");
  const [rota, setRota] = useState("");
  const [detalhes, setDetalhes] = useState("");

  async function handleSubmit() {
    if (!nome || !placa) return alert("Preencha nome e placa!");
    const veiculo = await addVeiculo({ nome, placa, patrimonio, rota, detalhes });
    onSelect(veiculo);
  }

  return (
    <div>
      <h2>Adicionar Veículo</h2>
      <div className="input-group">
        <label>Nome:</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} />
      </div>
      <div className="input-group">
        <label>Placa:</label>
        <input value={placa} onChange={(e) => setPlaca(e.target.value)} />
      </div>
      <div className="input-group">
        <label>Patrimônio:</label>
        <input value={patrimonio} onChange={(e) => setPatrimonio(e.target.value)} />
      </div>
      <div className="input-group">
        <label>Rota:</label>
        <input value={rota} onChange={(e) => setRota(e.target.value)} />
      </div>
      <div className="input-group">
        <label>Detalhes:</label>
        <textarea value={detalhes} onChange={(e) => setDetalhes(e.target.value)} />
      </div>
      <button onClick={handleSubmit}>Salvar</button>
      <button style={{ background: "#6c757d" }} onClick={onClose}>Cancelar</button>
    </div>
  );
}
