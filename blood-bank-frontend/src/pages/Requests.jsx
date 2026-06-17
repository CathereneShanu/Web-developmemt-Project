import { useEffect, useState } from 'react';
import { fetchRequests, addRequest, updateRequestStatus, deleteRequest } from '../services/requestService';

const defaultRequest = {
  patient_name: '',
  hospital_name: '',
  blood_group_required: 'A+',
  units_required: '',
  contact_number: '',
  status: 'Pending',
};

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState(defaultRequest);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadRequests = () => {
    fetchRequests().then(setRequests).catch(console.error);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addRequest({ ...form, units_required: Number(form.units_required) });
      setMessage('Blood request submitted successfully.');
      setError('');
      setForm(defaultRequest);
      loadRequests();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Unable to submit request. Please try again.');
      setMessage('');
    }
  };

  const handleStatus = async (id, status) => {
    await updateRequestStatus(id, status);
    loadRequests();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this request?')) return;
    await deleteRequest(id);
    loadRequests();
  };

  return (
    <div>
      <div className="form-card mb-4">
        <h5 className="mb-3">Add Blood Request</h5>
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label">Patient Name</label>
            <input className="form-control" value={form.patient_name} onChange={(e) => setForm({ ...form, patient_name: e.target.value })} required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Hospital Name</label>
            <input className="form-control" value={form.hospital_name} onChange={(e) => setForm({ ...form, hospital_name: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Blood Group</label>
            <select className="form-select" value={form.blood_group_required} onChange={(e) => setForm({ ...form, blood_group_required: e.target.value })}>
              {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Units Required</label>
            <input type="number" min="1" className="form-control" value={form.units_required} onChange={(e) => setForm({ ...form, units_required: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Contact Number</label>
            <input className="form-control" value={form.contact_number} onChange={(e) => setForm({ ...form, contact_number: e.target.value })} required />
          </div>
          <div className="col-12">
            <label className="form-label">Status</label>
            <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-danger">Submit Request</button>
          </div>
        </form>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Patient</th>
              <th>Hospital</th>
              <th>Blood Group</th>
              <th>Units</th>
              <th>Contact</th>
              <th>Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id}>
                <td>{request.patient_name}</td>
                <td>{request.hospital_name}</td>
                <td><span className="blood-pill">{request.blood_group_required}</span></td>
                <td>{request.units_required}</td>
                <td>{request.contact_number}</td>
                <td>
                  <span className={`badge badge-status ${request.status === 'Approved' ? 'bg-success' : request.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                    {request.status}
                  </span>
                </td>
                <td className="text-end">
                  <button className="btn btn-sm btn-success me-2" onClick={() => handleStatus(request.id, 'Approved')}>
                    Approve
                  </button>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => handleStatus(request.id, 'Rejected')}>
                    Reject
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(request.id)}>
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

export default Requests;
