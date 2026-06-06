const db = require('../models/db');

exports.getAll = async (req, res, next) => {
  try {
    const { category } = req.query;
    const text = category
      ? 'SELECT * FROM menu_items WHERE available = TRUE AND category = $1 ORDER BY category, name'
      : 'SELECT * FROM menu_items WHERE available = TRUE ORDER BY category, name';
    const params = category ? [category] : [];
    const { rows } = await db.query(text, params);
    res.json(rows);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM menu_items WHERE id = $1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Item not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, description, price, category } = req.body;
    const { rows } = await db.query(
      'INSERT INTO menu_items (name, description, price, category) VALUES ($1,$2,$3,$4) RETURNING *',
      [name, description, price, category]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { name, description, price, category, available } = req.body;
    const { rows } = await db.query(
      `UPDATE menu_items SET name=$1, description=$2, price=$3, category=$4, available=$5
       WHERE id=$6 RETURNING *`,
      [name, description, price, category, available, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Item not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const { rowCount } = await db.query('DELETE FROM menu_items WHERE id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Item not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};
