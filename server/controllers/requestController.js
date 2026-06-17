const pool = require('../config/db');

const getRequests = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM blood_requests ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

const getRequest = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM blood_requests WHERE id = ?', [req.params.id]);
    const request = rows[0];
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (error) {
    next(error);
  }
};

const addRequest = async (req, res, next) => {
  try {
    const { patient_name, hospital_name, blood_group_required, units_required, contact_number, status } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO blood_requests (patient_name, hospital_name, blood_group_required, units_required, contact_number, status) VALUES (?, ?, ?, ?, ?, ?)',
      [patient_name, hospital_name, blood_group_required, units_required, contact_number, status || 'Pending']
    );
    res.status(201).json({ id: result.insertId, ...req.body, status: status || 'Pending' });
  } catch (error) {
    next(error);
  }
};

const updateRequest = async (req, res, next) => {
  try {
    const { status } = req.body;
    const [result] = await pool.execute(
      'UPDATE blood_requests SET status = ? WHERE id = ?',
      [status, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Request not found' });
    res.json({ id: Number(req.params.id), status });
  } catch (error) {
    next(error);
  }
};

const deleteRequest = async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM blood_requests WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Request not found' });
    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRequests, getRequest, addRequest, updateRequest, deleteRequest };
