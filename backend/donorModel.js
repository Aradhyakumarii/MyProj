const pool = require('./db');

const createDonor = async (name, email, contact, bloodGroup, city) => {
  const [result] = await pool.query(
    'INSERT INTO donors (name, email, contact, bloodGroup, city) VALUES (?, ?, ?, ?, ?)',
    [name, email, contact, bloodGroup, city]
  );
  return result.insertId;
};

const findByBloodGroup = async (bloodGroup) => {
  const [rows] = await pool.query(
    'SELECT name, bloodGroup, contact, city FROM donors WHERE bloodGroup = ? ORDER BY created_at DESC',
    [bloodGroup]
  );
  return rows;
};

module.exports = { createDonor, findByBloodGroup };
