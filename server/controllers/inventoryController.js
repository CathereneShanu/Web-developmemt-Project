const pool = require('../config/db');

const getInventory = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM blood_inventory ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

const getInventoryByGroup = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM blood_inventory WHERE blood_group = ?', [req.params.bloodGroup]);
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

const addInventory = async (req, res, next) => {
  try {
    const { blood_group, units, last_updated } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO blood_inventory (blood_group, units, last_updated) VALUES (?, ?, ?)',
      [blood_group, units, last_updated]
    );
    res.status(201).json({ id: result.insertId, blood_group, units, last_updated });
  } catch (error) {
    next(error);
  }
};

const updateInventory = async (req, res, next) => {
  try {
    const { units, last_updated } = req.body;
    const [result] = await pool.execute(
      'UPDATE blood_inventory SET units = ?, last_updated = ? WHERE id = ?',
      [units, last_updated, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Blood record not found' });
    res.json({ id: Number(req.params.id), units, last_updated });
  } catch (error) {
    next(error);
  }
};

const deleteInventory = async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM blood_inventory WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Blood record not found' });
    res.json({ message: 'Blood record deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getInventory, getInventoryByGroup, addInventory, updateInventory, deleteInventory };
