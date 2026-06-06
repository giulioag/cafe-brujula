const db = require('../models/db');

exports.create = async (req, res, next) => {
  try {
    const { name, email, phone, party_size, date, time, notes } = req.body;
    const { rows } = await db.query(
      `INSERT INTO reservations (name, email, phone, party_size, date, time, notes)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [name, email, phone || null, party_size, date, time, notes || null]
    );
    res.status(201).json({ message: 'Reservation received!', reservation: rows[0] });
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const { date, status } = req.query;
    let text = 'SELECT * FROM reservations WHERE 1=1';
    const params = [];
    if (date)   { params.push(date);   text += ` AND date = $${params.length}`; }
    if (status) { params.push(status); text += ` AND status = $${params.length}`; }
    text += ' ORDER BY date, time';
    const { rows } = await db.query(text, params);
    res.json(rows);
  } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['pending','confirmed','cancelled'].includes(status))
      return res.status(400).json({ error: 'Invalid status' });
    const { rows } = await db.query(
      'UPDATE reservations SET status=$1 WHERE id=$2 RETURNING *',
      [status, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Reservation not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
};
