import { useState, useEffect } from "react";

export default function useVehicles() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("veiculos") || "[]");
    setVehicles(saved);
  }, []);

  const save = (list) => {
    localStorage.setItem("veiculos", JSON.stringify(list));
    setVehicles(list);
  };

  const addVehicle = (v) => {
    const newVehicle = { ...v, id: Date.now(), abastecimentos: [], trocasOleo: [] };
    save([...vehicles, newVehicle]);
  };

  const updateVehicle = (id, data) => {
    const updated = vehicles.map(v => (v.id === id ? { ...v, ...data } : v));
    save(updated);
  };

  return { vehicles, addVehicle, updateVehicle };
}
