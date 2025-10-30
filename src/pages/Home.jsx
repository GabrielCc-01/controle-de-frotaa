import React, { useState } from 'react';
import VehicleList from '../components/VehicleList';
import VehicleForm from '../components/vehicleForm';
import VehicleDetails from '../components/VehicleDetails';

export default function Home() {
  const [veiculoSelecionado, setVeiculoSelecionado] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [reload, setReload] = useState(false); // Para recarregar lista

  if (veiculoSelecionado) {
    return <VehicleDetails veiculo={veiculoSelecionado} onBack={() => setVeiculoSelecionado(null)} />;
  }

  return (
    <div>
      <h1>Controle de Frota</h1>
      {showForm ? (
        <VehicleForm onAdd={() => setShowForm(false)} />
      ) : (
        <button onClick={() => setShowForm(true)}>+ Adicionar Veículo</button>
      )}
      <VehicleList onSelect={setVeiculoSelecionado} />
    </div>
  );
}
