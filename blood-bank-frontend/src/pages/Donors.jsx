import { useEffect, useMemo, useState } from 'react';
import { fetchDonors, addDonor, updateDonor, deleteDonor } from '../services/donorService';

const defaultForm = {
  full_name: '',
  age: '',
  gender: 'Male',
  blood_group: 'A+',
  mobile_number: '',
  email: '',
  address: '',
  last_donation_date: '',
};

const Donors = () => {
  const [donors, setDonors] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadDonors = () => {
    fetchDonors({ search, bloodGroup }).then(setDonors).catch(console.error);
  };

  useEffect(() => {
    loadDonors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateDonor(editingId, form);
        setMessage('Donor updated successfully.');
      } else {
        await addDonor(form);
        setMessage('Donor added successfully.');
      }
      setError('');
      setForm(defaultForm);
      setEditingId(null);
      loadDonors();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Unable to save donor. Please try again.');
      setMessage('');
    }
  };

  const handleEdit = (donor) => {
    setForm({ ...donor, age: donor.age.toString() });
    setEditingId(donor.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this donor record?')) return;
    await deleteDonor(id);
    loadDonors();
  };

  const stats = useMemo(() => ({
    total: donors.length,
    groups: donors.reduce((acc, donor) => {
      acc[donor.blood_group] = (acc[donor.blood_group] || 0) + 1;
      return acc;
    }, {}),
  }), [donors]);

  return (
    <div>
      <div className="form-card mb-4">
        <h5 className="mb-3">{editingId ? 'Edit Donor Details' : 'Add Donor'}</h5>
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                className="form-control"
                name="full_name"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Age</label>
              <input
                className="form-control"
                name="age"
                type="number"
                min="18"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Gender</label>
              <select
                className="form-select"
                name="gender"
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">Blood Group</label>
              <select
                className="form-select"
                name="blood_group"
                value={form.blood_group}
                onChange={(e) => setForm({ ...form, blood_group: e.target.value })}
              >
                {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map((group) => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Mobile Number</label>
              <input
                className="form-control"
                name="mobile_number"
                value={form.mobile_number}
                onChange={(e) => setForm({ ...form, mobile_number: e.target.value })}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="col-md-8">
              <label className="form-label">Address</label>
              <input
                className="form-control"
                name="address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Last Donation Date</label>
              <input
                className="form-control"
                name="last_donation_date"
                type="date"
                value={form.last_donation_date}
                onChange={(e) => setForm({ ...form, last_donation_date: e.target.value })}
              />
            </div>
          </div>
          <div className="mt-3 d-flex gap-2">
            <button type="submit" className="btn btn-danger">
              {editingId ? 'Save Changes' : 'Add Donor'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline-secondary" onClick={() => {
                setEditingId(null);
                setForm(defaultForm);
              }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="row mb-3 g-3 align-items-end">
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Search donors by name, email or mobile"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
            <option value="">All Blood Groups</option>
            {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map((group) => (
              <option key={group} value={group}>{group}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" onClick={loadDonors}>
            Filter
          </button>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-3 g-3 mb-4">
        <div className="col">
          <div className="card card-compact shadow-sm">
            <div className="card-body">
              <h6>Total Donors</h6>
              <div className="h3">{stats.total}</div>
            </div>
          </div>
        </div>
        {Object.entries(stats.groups).map(([group, count]) => (
          <div className="col" key={group}>
            <div className="card card-compact shadow-sm">
              <div className="card-body">
                <h6>{group}</h6>
                <div className="h3">{count}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Blood Group</th>
              <th>Age</th>
              <th>Contact</th>
              <th>Last Donation</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((donor) => (
              <tr key={donor.id}>
                <td>{donor.full_name}</td>
                <td><span className="blood-pill">{donor.blood_group}</span></td>
                <td>{donor.age}</td>
                <td>
                  <div>{donor.mobile_number}</div>
                  <div className="text-muted small">{donor.email}</div>
                </td>
                <td>{donor.last_donation_date || 'N/A'}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(donor)}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(donor.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Donors;
