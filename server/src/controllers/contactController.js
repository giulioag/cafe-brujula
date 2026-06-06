const db = require('../models/db');

exports.send = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const { rows } = await db.query(
      'INSERT INTO contacts (name, email, subject, message) VALUES ($1,$2,$3,$4) RETURNING id',
      [name, email, subject || null, message]
    );
    res.status(201).json({ message: 'Message received. We\'ll be in touch!', id: rows[0].id });
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { next(err); }
};
