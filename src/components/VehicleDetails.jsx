import React, { useState, useEffect } from "react";
import {
  addAbastecimento,
  addTrocaOleo,
  getAbastecimentos,
  getTrocasOleo,
  updateVeiculo,
} from "../api/api";

export default function VehicleDetails({ vehicle, onBack }) {
  const [activeTab, setActiveTab] = useState("abastecimentos");

  const [refuels, setRefuels] = useState([]);
  const [oilChanges, setOilChanges] = useState([]);

  const [rotas, setRotas] = useState(vehicle.rotas || []);
  const [selectedRota, setSelectedRota] = useState(null);
  const [editingRota, setEditingRota] = useState(null);

  const [detalhes, setDetalhes] = useState(vehicle.detalhes || []);
  const [selectedDetalhe, setSelectedDetalhe] = useState(null);
  const [editingDetalhe, setEditingDetalhe] = useState(null);

  const [showRefuelForm, setShowRefuelForm] = useState(false);
  const [showOilForm, setShowOilForm] = useState(false);

  const [newKm, setNewKm] = useState("");
  const [newLitros, setNewLitros] = useState("");
  const [newDate, setNewDate] = useState("");

  const [newOilDate, setNewOilDate] = useState("");
  const [newOilKm, setNewOilKm] = useState("");

  useEffect(() => {
    // Garantir que rotas e detalhes sempre são arrays
    setRotas(Array.isArray(vehicle.rotas) ? vehicle.rotas : []);
    setDetalhes(Array.isArray(vehicle.detalhes) ? vehicle.detalhes : []);
    loadData();
  }, [vehicle]);

  async function loadData() {
    try {
      const r = await getAbastecimentos(vehicle.id);
      const o = await getTrocasOleo(vehicle.id);
      setRefuels(r);
      setOilChanges(o);
    } catch (err) {
      console.error("Erro ao buscar abastecimentos ou trocas de óleo:", err);
    }
  }

  async function saveField(field, value) {
    try {
      await updateVeiculo(vehicle.id, { ...vehicle, [field]: value });
    } catch (err) {
      console.error(`Erro ao atualizar ${field}:`, err);
      alert(`Erro ao atualizar ${field}`);
    }
  }

  // ====================== Abastecimento ======================
  async function handleSaveRefuel() {
    const km = Number(newKm);
    const litros = Number(newLitros);
    const data = newDate;
    if (!km || !litros || !data) return alert("Preencha todos os campos corretamente!");

    let average = null;
    if (refuels.length > 0) {
      const anterior = refuels[refuels.length - 1];
      const diffKm = km - anterior.km;
      if (diffKm > 0) average = (diffKm / litros).toFixed(2);
    }

    await addAbastecimento({
      veiculo_id: vehicle.id,
      km,
      litros,
      average,
      data,
    });

    setNewKm("");
    setNewLitros("");
    setNewDate("");
    setShowRefuelForm(false);
    loadData();
  }

  // ====================== Troca de óleo ======================
  async function handleSaveOilChange() {
    const data = newOilDate;
    const km = Number(newOilKm);
    if (!data || !km) return alert("Preencha todos os campos corretamente!");

    let daysSinceLast = null;
    if (oilChanges.length > 0) {
      const last = new Date(oilChanges[oilChanges.length - 1].data);
      const now = new Date(data);
      daysSinceLast = Math.floor((now - last) / (1000 * 60 * 60 * 24));
    }

    await addTrocaOleo({
      veiculo_id: vehicle.id,
      km,
      data,
      days_since_last: daysSinceLast,
    });

    setNewOilDate("");
    setNewOilKm("");
    setShowOilForm(false);
    loadData();
  }

  // ====================== Rotas ======================
  async function saveRotas() {
    try {
      await saveField("rotas", rotas);
      setEditingRota(null);
      setSelectedRota(null);
    } catch (err) {
      console.error("Erro ao atualizar rotas:", err);
    }
  }

  // ====================== Detalhes ======================
  async function saveDetalhes() {
    try {
      await saveField("detalhes", detalhes);
      setEditingDetalhe(null);
      setSelectedDetalhe(null);
    } catch (err) {
      console.error("Erro ao atualizar detalhes:", err);
    }
  }

  // ====================== Formatação de datas ======================
  function formatDate(dateStr) {
    const d = new Date(dateStr);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  }

  return (
    <div className="vehicle-details">
      <button onClick={onBack}>← Voltar</button>
      <h2>{vehicle.nome}</h2>
      <p><strong>Placa:</strong> {vehicle.placa || "—"}</p>
      <p><strong>Patrimônio:</strong> {vehicle.patrimonio}</p>

      <div className="tabs">
        <button
          className={activeTab === "abastecimentos" ? "active" : ""}
          onClick={() => setActiveTab("abastecimentos")}
        >
          Abastecimentos
        </button>
        <button
          className={activeTab === "oleo" ? "active" : ""}
          onClick={() => setActiveTab("oleo")}
        >
          Troca de Óleo
        </button>
        <button
          className={activeTab === "rotas" ? "active" : ""}
          onClick={() => setActiveTab("rotas")}
        >
          Rotas
        </button>
        <button
          className={activeTab === "detalhes" ? "active" : ""}
          onClick={() => setActiveTab("detalhes")}
        >
          Detalhes
        </button>
      </div>

      {/* ====================== Abastecimentos ====================== */}
      {activeTab === "abastecimentos" && (
        <div className="list-container">
          {refuels.map((r, i) => (
            <div key={i} className="registro">
              {formatDate(r.data)} — {r.km} km, {r.litros} L — Média: {r.average || "—"} km/L
            </div>
          ))}

          <button className="add-btn" onClick={() => setShowRefuelForm(true)}>Adicionar</button>

          {showRefuelForm && (
            <div className="modal">
              <h4>Adicionar Abastecimento</h4>
              <input
                type="number"
                placeholder="Quilometragem"
                value={newKm}
                onChange={(e) => setNewKm(e.target.value)}
              />
              <input
                type="number"
                placeholder="Litros"
                value={newLitros}
                onChange={(e) => setNewLitros(e.target.value)}
              />
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
              />
              <button onClick={handleSaveRefuel}>Salvar</button>
              <button onClick={() => setShowRefuelForm(false)}>Cancelar</button>
            </div>
          )}
        </div>
      )}

      {/* ====================== Troca de Óleo ====================== */}
      {activeTab === "oleo" && (
        <div className="list-container">
          {oilChanges.map((o, i) => (
            <div key={i} className="registro">
              {formatDate(o.data)} — {o.km} km — {o.days_since_last || "—"} dias desde a última troca
            </div>
          ))}

          <button className="add-btn" onClick={() => setShowOilForm(true)}>Adicionar</button>

          {showOilForm && (
            <div className="modal">
              <h4>Adicionar Troca de Óleo</h4>
              <input
                type="date"
                value={newOilDate}
                onChange={(e) => setNewOilDate(e.target.value)}
              />
              <input
                type="number"
                placeholder="Quilometragem"
                value={newOilKm}
                onChange={(e) => setNewOilKm(e.target.value)}
              />
              <button onClick={handleSaveOilChange}>Salvar</button>
              <button onClick={() => setShowOilForm(false)}>Cancelar</button>
            </div>
          )}
        </div>
      )}

      {/* ====================== Rotas ====================== */}
      {activeTab === "rotas" && (
        <div className="list-container">
          {rotas.map((r, i) => (
            <div key={i} className="registro">
              {editingRota === i ? (
                <input
                  type="text"
                  value={selectedRota}
                  onChange={(e) => setSelectedRota(e.target.value)}
                />
              ) : (
                r
              )}
              {editingRota === i ? (
                <button
                  onClick={() => {
                    const newRotas = [...rotas];
                    newRotas[i] = selectedRota;
                    setRotas(newRotas);
                    saveRotas();
                  }}
                >
                  Salvar
                </button>
              ) : (
                <button
                  onClick={() => {
                    setEditingRota(i);
                    setSelectedRota(r);
                  }}
                >
                  Editar
                </button>
              )}
              <button
                onClick={() => {
                  const newRotas = rotas.filter((_, idx) => idx !== i);
                  setRotas(newRotas);
                  saveRotas();
                }}
              >
                Remover
              </button>
            </div>
          ))}

          <button
            className="add-btn"
            onClick={() => {
              setRotas([...rotas, "Nova Rota"]);
              saveRotas();
            }}
          >
            Adicionar
          </button>
        </div>
      )}

      {/* ====================== Detalhes ====================== */}
      {activeTab === "detalhes" && (
        <div className="list-container">
          {detalhes.map((d, i) => (
            <div key={i} className="registro">
              {editingDetalhe === i ? (
                <input
                  type="text"
                  value={selectedDetalhe}
                  onChange={(e) => setSelectedDetalhe(e.target.value)}
                />
              ) : (
                d
              )}
              {editingDetalhe === i ? (
                <button
                  onClick={() => {
                    const newDetalhes = [...detalhes];
                    newDetalhes[i] = selectedDetalhe;
                    setDetalhes(newDetalhes);
                    saveDetalhes();
                  }}
                >
                  Salvar
                </button>
              ) : (
                <button
                  onClick={() => {
                    setEditingDetalhe(i);
                    setSelectedDetalhe(d);
                  }}
                >
                  Editar
                </button>
              )}
              <button
                onClick={() => {
                  const newDetalhes = detalhes.filter((_, idx) => idx !== i);
                  setDetalhes(newDetalhes);
                  saveDetalhes();
                }}
              >
                Remover
              </button>
            </div>
          ))}

          <button
            className="add-btn"
            onClick={() => {
              setDetalhes([...detalhes, "Novo Detalhe"]);
              saveDetalhes();
            }}
          >
            Adicionar
          </button>
        </div>
      )}
    </div>
  );
}
