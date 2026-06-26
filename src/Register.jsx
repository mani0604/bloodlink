import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from './firebase';

function Register({ user }) {
  const [name, setName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name || !city || !phone) {
      alert('Please fill all fields');
      return;
    }

    setSaving(true);
    try {
      await addDoc(collection(db, 'donors'), {
        name: name,
        bloodGroup: bloodGroup,
        city: city,
        phone: phone,
        available: true,
        userEmail: user ? user.email : null
      });
      setSuccess(true);
      setName('');
      setCity('');
      setPhone('');
    } catch (err) {
      console.log('Error saving donor:', err);
      alert('Something went wrong, try again.');
    }
    setSaving(false);
  }

  if (success) {
    return (
      <div className="card card-pad" style={{ maxWidth: '480px', margin: '60px auto', textAlign: 'center' }}>
        <h3 style={{ marginBottom: '10px' }}>Thank you! 🩸</h3>
        <p style={{ color: 'var(--muted)' }}>You're now registered as a donor.</p>
        <button className="btn btn-ghost" style={{ marginTop: '20px' }} onClick={() => setSuccess(false)}>
          Register Another Donor
        </button>
      </div>
    );
  }

  return (
    <div className="card card-pad" style={{ maxWidth: '480px', margin: '60px auto' }}>
      <h3 style={{ marginBottom: '6px' }}>Become a Donor</h3>
      <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '24px' }}>
        Register once — get found when someone needs you.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Full Name</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>

        <div className="field">
          <label>Blood Group</label>
          <select
            className="select"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          >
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

        <div className="field">
          <label>City</label>
          <input
            className="input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Hyderabad"
          />
        </div>

        <div className="field">
          <label>Phone Number</label>
          <input
            className="input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit number"
          />
        </div>

        <button className="btn btn-primary" style={{ width: '100%' }} disabled={saving}>
          {saving ? 'Saving...' : 'Register as Donor'}
        </button>
      </form>
    </div>
  );
}

export default Register;
