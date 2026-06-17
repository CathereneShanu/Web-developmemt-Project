import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';

const Home = () => (
  <div>
    <section className="hero-banner position-relative overflow-hidden text-white mb-5">
      <div className="row align-items-center">
        <div className="col-lg-7">
          <span className="badge bg-white text-danger mb-3">Blood Donation Awareness</span>
          <h1 className="display-5 fw-bold">Save Lives with Every Drop</h1>
          <p className="lead text-white-75 mb-4">
            Manage donors, blood stock, and requests with a secure blood bank dashboard built for fast action.
          </p>
          <div className="d-flex gap-2 hero-actions">
            <Link className="btn btn-light btn-lg" to="/login">
              Admin Login
            </Link>
            <Link className="btn btn-outline-light btn-lg" to="/contact">
              Contact Us
            </Link>
          </div>
        </div>
        <div className="col-lg-5 d-none d-lg-flex justify-content-center">
          <div className="bg-white bg-opacity-10 rounded-4 p-4" style={{ minWidth: '320px' }}>
            <h5 className="mb-3">Donation Facts</h5>
            <ul className="list-unstyled text-white-75">
              <li className="mb-2">• Every 2 seconds, someone needs blood.</li>
              <li className="mb-2">• One donation can save up to 3 lives.</li>
              <li>• Healthy blood supply requires continuous community support.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3 mb-5">
      <div className="col">
        <StatCard title="Trusted Donors" value="3,400+" description="Verified profiles and active contributions." color="text-danger" />
      </div>
      <div className="col">
        <StatCard title="Units Available" value="2,150" description="Updated blood inventory in real time." color="text-success" />
      </div>
      <div className="col">
        <StatCard title="Requests Managed" value="1,220" description="Pending, approved and rejected cases." color="text-primary" />
      </div>
      <div className="col">
        <StatCard title="Emergency Support" value="24/7" description="Quick response for critical needs." color="text-warning" />
      </div>
    </section>

    <section className="row row-cols-1 row-cols-lg-3 g-4 mb-5">
      <div className="col">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h5>Donor Management</h5>
            <p>Track donor history, blood types, and contact details from one place.</p>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h5>Inventory Control</h5>
            <p>Monitor group-wise blood stock levels and update units instantly.</p>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h5>Request Processing</h5>
            <p>Approve or reject hospital requests with secure status tracking.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="row align-items-center gy-4">
      <div className="col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="mb-3">Join the cause</h3>
            <p>Whether you are a donor or an admin, our platform makes it easy to keep blood supplies healthy and responsive.</p>
            <Link className="btn btn-danger" to="/login">
              Get Started
            </Link>
          </div>
        </div>
      </div>
      <div className="col-lg-6">
        <div className="card shadow-sm border-start border-danger border-5">
          <div className="card-body">
            <h5>Blood Donation Tips</h5>
            <ul className="mb-0">
              <li>Stay hydrated before your donation.</li>
              <li>Eat iron-rich foods afterward.</li>
              <li>Keep your contact details up to date.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
