import { useEffect, useState } from 'react';
import { fetchInventory, addInventoryRecord, updateInventoryRecord, deleteInventoryRecord } from '../services/inventoryService';

const defaultInventory = {
  blood_group: 'A+',
  units: '',
  last_updated: '',
};

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [form, setForm] = useState(defaultInventory);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadInventory = () => {
    fetchInventory().then(setInventory).catch(console.error);
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateInventoryRecord(editingId, { units: Number(form.units), last_updated: form.last_updated });
        setMessage('Inventory record updated successfully.');
      } else {
        await addInventoryRecord({ ...form, units: Number(form.units) });
        setMessage('Inventory record added successfully.');
      }
      setError('');
      setForm(defaultInventory);
      setEditingId(null);
      loadInventory();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Unable to save inventory record. Please try again.');
      setMessage('');
    }
  };

  const handleEdit = (record) => {
    setForm({ blood_group: record.blood_group, units: record.units, last_updated: record.last_updated });
    setEditingId(record.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blood stock record?')) return;
    await deleteInventoryRecord(id);
    loadInventory();
  };

  return (
    <div>
      <div className="form-card mb-4">
        <h5 className="mb-3">{editingId ? 'Update Blood Stock' : 'Add Blood Stock'}</h5>
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Blood Group</label>
            <select className="form-select" value={form.blood_group} onChange={(e) => setForm({ ...form, blood_group: e.target.value })}>
              {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Units</label>
            <input
              type="number"
              min="0"
              className="form-control"
              value={form.units}
              onChange={(e) => setForm({ ...form, units: e.target.value })}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Last Updated</label>
            <input
              type="date"
              className="form-control"
              value={form.last_updated}
              onChange={(e) => setForm({ ...form, last_updated: e.target.value })}
              required
            />
          </div>
          <div className="col-12 d-flex gap-2">
            <button type="submit" className="btn btn-danger">
              {editingId ? 'Update Stock' : 'Add Stock'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline-secondary" onClick={() => {
                setEditingId(null);
                setForm(defaultInventory);
              }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Blood Group</th>
              <th>Units</th>
              <th>Last Updated</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((record) => (
              <tr key={record.id}>
                <td>{record.blood_group}</td>
                <td>{record.units}</td>
                <td>{record.last_updated}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(record)}>
                    Edit
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(record.id)}>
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

export default Inventory;
