const pool = require('../config/db');

const getDonors = async (req, res, next) => {
  try {
    const { search, bloodGroup } = req.query;
    let baseQuery = 'SELECT * FROM donors';
    const params = [];
    const conditions = [];

    if (search) {
      conditions.push('(full_name LIKE ? OR email LIKE ? OR mobile_number LIKE ? OR address LIKE ?)');
      const like = `%${search}%`;
      params.push(like, like, like, like);
    }
    if (bloodGroup) {
      conditions.push('blood_group = ?');
      params.push(bloodGroup);
    }
    if (conditions.length) {
      baseQuery += ' WHERE ' + conditions.join(' AND ');
    }
    baseQuery += ' ORDER BY id DESC';

    const [rows] = await pool.execute(baseQuery, params);
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

const getDonor = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM donors WHERE id = ?', [req.params.id]);
    const donor = rows[0];
    if (!donor) return res.status(404).json({ message: 'Donor not found' });
    res.json(donor);
  } catch (error) {
    next(error);
  }
};

const addDonor = async (req, res, next) => {
  try {
    const { full_name, age, gender, blood_group, mobile_number, email, address, last_donation_date } = req.body;
    const [result] = await pool.execute(
      `INSERT INTO donors (full_name, age, gender, blood_group, mobile_number, email, address, last_donation_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [full_name, age, gender, blood_group, mobile_number, email, address, last_donation_date]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    next(error);
  }
};

const updateDonor = async (req, res, next) => {
  try {
    const { full_name, age, gender, blood_group, mobile_number, email, address, last_donation_date } = req.body;
    const [result] = await pool.execute(
      `UPDATE donors SET full_name = ?, age = ?, gender = ?, blood_group = ?, mobile_number = ?, email = ?, address = ?, last_donation_date = ? WHERE id = ?`,
      [full_name, age, gender, blood_group, mobile_number, email, address, last_donation_date, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Donor not found' });
    res.json({ id: Number(req.params.id), ...req.body });
  } catch (error) {
    next(error);
  }
};

const deleteDonor = async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM donors WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Donor not found' });
    res.json({ message: 'Donor deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDonors, getDonor, addDonor, updateDonor, deleteDonor };
