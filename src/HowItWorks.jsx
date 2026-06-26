const steps = [
  {
    n: '1',
    title: 'Search instantly',
    body: 'Pick a blood group and city. We show available donors first — no account, no waiting.',
  },
  {
    n: '2',
    title: 'Reach out directly',
    body: 'Call or message donors from the list. Use the AI drafter to write an urgent, shareable request.',
  },
  {
    n: '3',
    title: 'Donors stay in control',
    body: 'Registered donors toggle their availability anytime and keep a private donation history.',
  },
];

function HowItWorks() {
  return (
    <section style={{ padding: '72px 40px', maxWidth: 'var(--maxw)', margin: '0 auto', width: '100%' }}>
      <span className="eyebrow">How it works</span>
      <h2 style={{ fontSize: '34px', marginBottom: '36px', maxWidth: '14em' }}>
        Three steps between an emergency and a match.
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '22px' }}>
        {steps.map((step, i) => (
          <div key={i} className="card" style={{ padding: '28px 26px' }}>
            {/* Circled step number */}
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '14px',
              fontWeight: 600,
              color: 'var(--blood)',
              border: '1.5px solid var(--blood)',
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
              flexShrink: 0,
            }}>
              {step.n}
            </div>

            <h3 style={{ fontSize: '21px', marginBottom: '8px' }}>{step.title}</h3>
            <p style={{ fontSize: '15px', color: 'var(--muted)', margin: 0 }}>{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
