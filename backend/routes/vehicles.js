import express from 'express';
import { pool } from '../db.js';

const router = express.Router();

// Listar todos os veículos
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM veiculos ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Adicionar veículo
router.post('/', async (req, res) => {
  const { nome, placa, patrimonio, rota, detalhes } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO veiculos (nome, placa, patrimonio, rota, detalhes) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [nome, placa, patrimonio, rota, detalhes]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Atualizar veículo (rota ou detalhes)
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { rota, detalhes } = req.body;
  try {
    const result = await pool.query(
      'UPDATE veiculos SET rota=$1, detalhes=$2 WHERE id=$3 RETURNING *',
      [rota, detalhes, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Buscar veículo por id
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM veiculos WHERE id=$1', [id]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Adicionar abastecimento
router.post('/:id/abastecimentos', async (req, res) => {
  const { id } = req.params;
  const { data, km, litros } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO abastecimentos (veiculo_id, data, km, litros) VALUES ($1,$2,$3,$4) RETURNING *',
      [id, data, km, litros]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Listar abastecimentos de um veículo
router.get('/:id/abastecimentos', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      'SELECT * FROM abastecimentos WHERE veiculo_id=$1 ORDER BY data',
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Adicionar troca de óleo
router.post('/:id/oleo', async (req, res) => {
  const { id } = req.params;
  const { data } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO trocas_oleo (veiculo_id, data) VALUES ($1,$2) RETURNING *',
      [id, data]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Listar trocas de óleo de um veículo
router.get('/:id/oleo', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      'SELECT * FROM trocas_oleo WHERE veiculo_id=$1 ORDER BY data',
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
