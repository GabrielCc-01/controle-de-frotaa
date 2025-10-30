const API_URL = "http://localhost:3001";

export async function getVeiculos() {
  const res = await fetch(`${API_URL}/veiculos`);
  return res.json();
}

export async function addVeiculo(veiculo) {
  const res = await fetch(`${API_URL}/veiculos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(veiculo),
  });
  if (!res.ok) throw new Error(`Erro ao adicionar veículo: ${res.status}`);
  return res.json();
}

export async function updateVeiculo(id, veiculo) {
  const res = await fetch(`${API_URL}/veiculos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(veiculo),
  });
  if (!res.ok) throw new Error(`Erro ao atualizar veículo: ${res.status}`);
  return res.json();
}

export async function getAbastecimentos(veiculo_id) {
  const res = await fetch(`${API_URL}/abastecimentos/${veiculo_id}`);
  return res.json();
}

export async function addAbastecimento(abastecimento) {
  const res = await fetch(`${API_URL}/abastecimentos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(abastecimento),
  });
  return res.json();
}

export async function getTrocasOleo(veiculo_id) {
  const res = await fetch(`${API_URL}/oleo/${veiculo_id}`);
  return res.json();
}

export async function addTrocaOleo(troca) {
  const res = await fetch(`${API_URL}/oleo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(troca),
  });
  return res.json();
}
