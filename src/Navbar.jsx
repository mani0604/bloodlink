function Navbar({ user, onSignIn, onSignOut, page, setPage }) {
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'search', label: 'Find Donors' },
    { id: 'register', label: 'Become a Donor' },
    { id: 'ai', label: 'AI Assistant' }
  ];

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '18px 40px',
      borderBottom: '1px solid var(--line)',
      background: 'var(--surface)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div className="drop beat"></div>
        <h3 style={{ fontSize: '20px' }}>
          Blood<span style={{ color: 'var(--blood)' }}>Link</span>
        </h3>
      </div>

      <div style={{ display: 'flex', gap: '28px', fontSize: '14.5px', fontWeight: 500 }}>
        {navLinks.map(link => (
          <span
            key={link.id}
            onClick={() => setPage(link.id)}
            style={{
              cursor: 'pointer',
              color: page === link.id ? 'var(--blood)' : 'var(--muted)'
            }}
          >
            {link.label}
          </span>
        ))}
        {user && (
          <span
            onClick={() => setPage('dashboard')}
            style={{
              cursor: 'pointer',
              color: page === 'dashboard' ? 'var(--blood)' : 'var(--muted)'
            }}
          >
            My Dashboard
          </span>
        )}
      </div>

      {!user ? (
        <button className="btn btn-ghost" onClick={onSignIn}>Sign in</button>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={user.photoURL} alt={user.displayName}
               style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
          <button className="btn btn-ghost" onClick={onSignOut}>Sign Out</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;