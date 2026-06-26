const stats = [
  { value: '10', label: 'Donors ready in the demo directory' },
  { value: '0',  label: 'Sign-ups needed to search in an emergency' },
  { value: '3',  label: 'AI tools to check eligibility, compatibility & draft requests' },
];

function Stats() {
  return (
    <div style={{
      background: 'var(--blood-tint)',
      borderTop: '1px solid var(--line)',
      borderBottom: '1px solid var(--line)',
    }}>
      <div style={{
        maxWidth: 'var(--maxw)', margin: '0 auto',
        padding: '72px 40px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '30px',
          textAlign: 'center',
        }}>
          {stats.map((s, i) => (
            <div key={i}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '48px',
                fontWeight: 600,
                color: 'var(--blood)',
                lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div style={{
                color: 'var(--muted)',
                fontSize: '14.5px',
                marginTop: '8px',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Stats;
