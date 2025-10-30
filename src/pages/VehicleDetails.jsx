import { useParams, useNavigate } from "react-router-dom";
import useVehicles from "../hooks/useVehicles";

export default function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { vehicles } = useVehicles();

  const vehicle = vehicles.find(v => v.id === Number(id));
  if (!vehicle) return <p>Veículo não encontrado.</p>;

  return (
    <div className="container">
      <button onClick={() => navigate("/")}>← Voltar</button>
      <h2>{vehicle.nome}</h2>
      <p><strong>Placa:</strong> {vehicle.placa}</p>
      <p><strong>Patrimônio:</strong> {vehicle.patrimonio}</p>
      <p><strong>Rota:</strong> {vehicle.rota}</p>
      <p><strong>Detalhes:</strong> {vehicle.detalhes}</p>
    </div>
  );
}
