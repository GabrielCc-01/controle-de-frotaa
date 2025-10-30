import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();
app.use(cors());
app.use(express.json());

const pool = new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "frota",
  password: "213354@sis",
  port: 5432,
});

// --------------------- Veículos ---------------------
app.get("/veiculos", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM veiculos ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar veículos" });
  }
});

app.post("/veiculos", async (req, res) => {
  const { nome, patrimonio, placa, rotas, detalhes } = req.body;
  if (!nome || !patrimonio)
    return res.status(400).json({ error: "Nome e Patrimônio são obrigatórios" });

  try {
    const result = await pool.query(
      `INSERT INTO veiculos (nome, patrimonio, placa, rotas, detalhes)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [nome, patrimonio, placa || "", rotas || [], detalhes || []]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Erro ao adicionar veículo:", err);
    res.status(500).json({ error: "Erro ao adicionar veículo" });
  }
});

app.put("/veiculos/:id", async (req, res) => {
  const { id } = req.params;
  const { nome, patrimonio, placa, rotas, detalhes } = req.body;

  try {
    const result = await pool.query(
      `UPDATE veiculos SET nome=$1, patrimonio=$2, placa=$3, rotas=$4, detalhes=$5
       WHERE id=$6 RETURNING *`,
      [nome, patrimonio, placa || "", rotas || [], detalhes || [], id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Erro ao atualizar veículo:", err);
    res.status(500).json({ error: "Erro ao atualizar veículo" });
  }
});

// --------------------- Abastecimentos ---------------------
app.get("/abastecimentos/:veiculo_id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM abastecimentos WHERE veiculo_id=$1 ORDER BY data",
      [req.params.veiculo_id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar abastecimentos" });
  }
});

app.post("/abastecimentos", async (req, res) => {
  const { veiculo_id, km, litros, average, data } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO abastecimentos (veiculo_id, km, litros, average, data)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [veiculo_id, km, litros, average, data]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao adicionar abastecimento" });
  }
});

// --------------------- Troca de óleo ---------------------
app.get("/oleo/:veiculo_id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM trocas_oleo WHERE veiculo_id=$1 ORDER BY data",
      [req.params.veiculo_id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar trocas de óleo" });
  }
});

app.post("/oleo", async (req, res) => {
  const { veiculo_id, km, data, days_since_last } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO trocas_oleo (veiculo_id, km, data, days_since_last)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [veiculo_id, km, data, days_since_last]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao adicionar troca de óleo" });
  }
});

app.listen(3001, () => console.log("Servidor rodando na porta 3001"));
