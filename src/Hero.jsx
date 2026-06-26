function Hero({ setPage }) {
  return (
    <section style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.05fr .95fr',
        gap: '48px',
        alignItems: 'center',
        padding: '76px 40px 84px',
        maxWidth: 'var(--maxw)',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}>

        {/* ── Left: copy ── */}
        <div>
          <span className="eyebrow">Every drop counts</span>

          <h1 style={{ fontSize: '58px', lineHeight: 1.06, marginBottom: '0' }}>
            Find a blood donor in{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--blood)' }}>minutes</em>
            , not hours.
          </h1>

          <p style={{ fontSize: '19px', color: 'var(--muted)', margin: '22px 0 30px', maxWidth: '30em' }}>
            In an emergency there's no time for paperwork. Search verified donors
            by blood group and city — no sign-up required — and reach them directly.
          </p>

          <div style={{ display: 'flex', gap: '13px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ padding: '15px 28px', fontSize: '16px' }}
                    onClick={() => setPage('search')}>
              Find a donor now
            </button>
            <button className="btn btn-ghost" style={{ padding: '15px 28px', fontSize: '16px' }}
                    onClick={() => setPage('register')}>
              Become a donor
            </button>
          </div>

          {/* Quick search card */}
          <div style={{
            marginTop: '30px',
            background: 'var(--surface)', border: '1px solid var(--line)',
            borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)',
            padding: '16px', maxWidth: '520px',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr auto', gap: '10px', alignItems: 'end' }}>
              <div className="field" style={{ margin: 0 }}>
                <label style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--faint)' }}>
                  Blood group
                </label>
                <select className="select">
                  <option value="" disabled>Any</option>
                  <option>O+</option><option>O-</option>
                  <option>A+</option><option>A-</option>
                  <option>B+</option><option>B-</option>
                  <option>AB+</option><option>AB-</option>
                </select>
              </div>
              <div className="field" style={{ margin: 0 }}>
                <label style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--faint)' }}>
                  City
                </label>
                <input className="input" placeholder="e.g. Hyderabad" />
              </div>
              <button className="btn btn-primary" style={{ height: '46px' }}
                      onClick={() => setPage('search')}>
                Search
              </button>
            </div>
          </div>
        </div>

        {/* ── Right: hero figure ── */}
        <div style={{
          position: 'relative', height: '460px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div className="ring r2" />
          <div className="ring r1" />
          <div className="bigdrop hero-pulse" />

          {/* O− Universal donor */}
          <div className="float-chip fc1">
            <span className="bg-chip sm">O−</span>
            Universal donor
          </div>

          {/* A+ Available now */}
          <div className="float-chip fc2">
            <span className="bg-chip sm">A+</span>
            Available now
          </div>

          {/* 3 nearby */}
          <div className="float-chip fc3">
            <span className="badge avail">
              <span className="dot" />
              3 nearby
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
