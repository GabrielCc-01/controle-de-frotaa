import React, { useState } from "react";
import "./App.css";
import VehicleList from "./components/VehicleList.jsx";
import VehicleForm from "./components/vehicleForm.jsx";
import VehicleDetails from "./components/VehicleDetails.jsx";

export default function App() {
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container">
      {!selectedVehicle && !showForm && (
        <>
          <h1>Controle de Frota</h1>
          <button onClick={() => setShowForm(true)}>+ Adicionar Veículo</button>
          <VehicleList onSelect={setSelectedVehicle} />
        </>
      )}

      {showForm && (
        <VehicleForm
          onClose={() => setShowForm(false)}
          onSelect={setSelectedVehicle}
        />
      )}

      {selectedVehicle && (
        <VehicleDetails
          vehicle={selectedVehicle}
          onBack={() => setSelectedVehicle(null)}
        />
      )}
    </div>
  );
}
