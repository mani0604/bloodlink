import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';

function Search() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bloodFilter, setBloodFilter] = useState('Any');
  const [cityFilter, setCityFilter] = useState('');

  useEffect(() => {
    loadDonors();
  }, []);

  async function loadDonors() {
    setLoading(true);
    try {
      const snapshot = await getDocs(collection(db, 'donors'));
      const list = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDonors(list);
    } catch (err) {
      console.log('Error loading donors:', err);
    }
    setLoading(false);
  }

const filtered = donors.filter(donor => {
  const matchesBlood = bloodFilter === 'Any' || donor.bloodGroup === bloodFilter;
  const matchesSearch = cityFilter === '' ||
    donor.city.toLowerCase().includes(cityFilter.toLowerCase()) ||
    donor.name.toLowerCase().includes(cityFilter.toLowerCase());
  return matchesBlood && matchesSearch;
});

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '8px' }}>Find Donors</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>
        {filtered.length} donor{filtered.length !== 1 ? 's' : ''} found
      </p>

      <div className="card card-pad" style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', marginBottom: '32px' }}>
        <div className="field" style={{ marginBottom: 0, flex: '0 0 130px' }}>
          <label>Blood group</label>
          <select className="select" value={bloodFilter} onChange={(e) => setBloodFilter(e.target.value)}>
            <option>Any</option>
            <option>O+</option>
            <option>O-</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
          </select>
        </div>
        <div className="field" style={{ marginBottom: 0, flex: 1 }}>
          <label>Name or City</label>
<input
  className="input"
  placeholder="e.g. Hyderabad or Ravi"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          />
        </div>
      </div>

      {loading && <p style={{ color: 'var(--muted)' }}>Loading donors...</p>}

      {!loading && filtered.length === 0 && (
        <p style={{ color: 'var(--muted)' }}>No donors match your search.</p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.map(donor => (
          <div key={donor.id} className="card card-pad" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '46px', height: '38px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--blood-soft)', color: 'var(--blood-deep)',
                borderRadius: '9px', fontWeight: 600, fontFamily: 'var(--font-display)'
              }}>
                {donor.bloodGroup}
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{donor.name}</div>
                <div style={{ fontSize: '13px', color: 'var(--muted)' }}>{donor.city}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span style={{
                fontSize: '12.5px', fontWeight: 600,
                padding: '5px 11px', borderRadius: '999px',
                background: donor.available ? 'var(--ok-soft)' : 'var(--surface-2)',
                color: donor.available ? 'var(--ok)' : 'var(--muted)'
              }}>
                {donor.available ? 'Available' : 'Not available'}
              </span>
              <a href={`tel:${donor.phone}`} className="btn btn-primary">
                Call
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;