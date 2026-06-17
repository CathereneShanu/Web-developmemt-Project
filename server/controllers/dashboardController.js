const pool = require('../config/db');

const statistics = async (req, res, next) => {
  try {
    const [donorRows] = await pool.execute('SELECT COUNT(*) AS totalDonors FROM donors');
    const [inventoryRows] = await pool.execute('SELECT SUM(units) AS totalUnits FROM blood_inventory');
    const [requestRows] = await pool.execute('SELECT COUNT(*) AS totalRequests, SUM(status = "Pending") AS pendingRequests FROM blood_requests');
    const [groupRows] = await pool.execute(
      'SELECT blood_group, SUM(units) AS units FROM blood_inventory GROUP BY blood_group'
    );

    res.json({
      totalDonors: donorRows[0].totalDonors || 0,
      totalUnits: inventoryRows[0].totalUnits || 0,
      totalRequests: requestRows[0].totalRequests || 0,
      pendingRequests: requestRows[0].pendingRequests || 0,
      bloodGroupStats: groupRows,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { statistics };
