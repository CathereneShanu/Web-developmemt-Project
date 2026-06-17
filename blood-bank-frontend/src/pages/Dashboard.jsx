import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboardStats } from '../services/dashboardService';
import StatCard from '../components/StatCard';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalDonors: 0,
    totalUnits: 0,
    totalRequests: 0,
    pendingRequests: 0,
    bloodGroupStats: [],
  });

  useEffect(() => {
    fetchDashboardStats().then(setStats).catch(console.error);
  }, []);

  const bloodChart = {
    labels: stats.bloodGroupStats.map((item) => item.blood_group),
    datasets: [
      {
        data: stats.bloodGroupStats.map((item) => item.units),
        backgroundColor: ['#dc2626', '#db2777', '#7c3aed', '#2563eb', '#0ea5e9', '#14b8a6', '#16a34a', '#eab308'],
      },
    ],
  };

  const isEmpty = stats.totalDonors === 0 && stats.totalUnits === 0 && stats.totalRequests === 0;

  const refreshStats = () => {
    fetchDashboardStats().then(setStats).catch(console.error);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div />
        <button className="btn btn-sm btn-outline-secondary" onClick={refreshStats}>
          Refresh Stats
        </button>
      </div>
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <StatCard title="Total Donors" value={stats.totalDonors} description="Registered donor profiles." color="text-danger" />
        </div>
        <div className="col-md-3">
          <StatCard title="Total Units" value={stats.totalUnits} description="Current blood inventory." color="text-success" />
        </div>
        <div className="col-md-3">
          <StatCard title="Total Requests" value={stats.totalRequests} description="All blood requests." color="text-primary" />
        </div>
        <div className="col-md-3">
          <StatCard title="Pending Requests" value={stats.pendingRequests} description="Requests waiting approval." color="text-warning" />
        </div>
      </div>

      <div className="mb-3">
        {isEmpty ? (
          <div className="alert alert-info">
            <h5 className="mb-2">Dashboard is ready</h5>
            <p className="mb-2">
              No blood inventory, donors, or requests have been added yet. Use the menu to add donors, create blood requests, or update inventory.
            </p>
          </div>
        ) : null}
        <div className="d-flex flex-wrap gap-2">
          <Link to="/donors" className="btn btn-outline-primary">
            Add Donor
          </Link>
          <Link to="/requests" className="btn btn-outline-danger">
            View Requests
          </Link>
          <Link to="/inventory" className="btn btn-outline-success">
            Update Inventory
          </Link>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="dashboard-panel">
            <h5 className="section-title">Recent Activity</h5>
            <p className="text-muted">Review quick progress metrics and blood group inventory distribution.</p>
            <div className="progress mb-3" style={{ height: '16px' }}>
              <div className="progress-bar bg-danger" role="progressbar" style={{ width: '75%' }}>
                75% donor growth
              </div>
            </div>
            <div className="progress mb-3" style={{ height: '16px' }}>
              <div className="progress-bar bg-success" role="progressbar" style={{ width: '62%' }}>
                62% stock stability
              </div>
            </div>
            <div className="progress" style={{ height: '16px' }}>
              <div className="progress-bar bg-warning" role="progressbar" style={{ width: '24%' }}>
                24% pending requests
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="dashboard-panel text-center">
            <h5 className="section-title">Blood Group Inventory</h5>
            <Doughnut data={bloodChart} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
