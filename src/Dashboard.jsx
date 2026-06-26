import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

function Dashboard({ user }) {
  const [myDonors, setMyDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadMyDonors();
  }, [user]);

  async function loadMyDonors() {
    setLoading(true);
    try {
      const donorsRef = collection(db, 'donors');
      const q = query(donorsRef, where('userEmail', '==', user.email));
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setMyDonors(list);
    } catch (err) {
      console.log('Error loading my donors:', err);
    }
    setLoading(false);
  }

  async function toggleAvailability(donorId, currentStatus) {
    try {
      const donorRef = doc(db, 'donors', donorId);
      await updateDoc(donorRef, { available: !currentStatus });
      setMyDonors(myDonors.map(d =>
        d.id === donorId ? { ...d, available: !currentStatus } : d
      ));
    } catch (err) {
      console.log('Error updating availability:', err);
    }
  }

  if (!user) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: 'var(--muted)' }}>
        Please sign in to view your dashboard.
      </div>
    );
  }

  return (
    <div style={{ padding: '40px', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '8px' }}>My Dashboard</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>
        Manage your donor listings and availability.
      </p>

      {loading && <p style={{ color: 'var(--muted)' }}>Loading...</p>}

      {!loading && myDonors.length === 0 && (
        <div className="card card-pad" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--muted)' }}>
            You haven't registered as a donor yet.
          </p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {myDonors.map(donor => (
          <div key={donor.id} className="card card-pad" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between'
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
                <div style={{ fontSize: '13px', color: 'var(--muted)' }}>{donor.city} · {donor.phone}</div>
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
              <button
                className="btn btn-ghost"
                onClick={() => toggleAvailability(donor.id, donor.available)}
              >
                {donor.available ? 'Mark Unavailable' : 'Mark Available'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;