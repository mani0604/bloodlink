const features = [
  {
    title: 'Find donors',
    body: 'Filter the directory by blood group and city. Available donors surface first, with one-tap call links.',
    linkText: 'Open search',
    page: 'search',
  },
  {
    title: 'Become a donor',
    body: 'Register your blood group, city and contact, then flip a single switch whenever you\'re free to give.',
    linkText: 'Register',
    page: 'register',
  },
  {
    title: 'AI assistant',
    body: 'Check if you\'re eligible to donate, see who\'s compatible with whom, and auto-draft an emergency appeal.',
    linkText: 'Try the AI tools',
    page: 'ai',
  },
  {
    title: 'Donor dashboard',
    body: 'Sign in with Google to manage your availability and review every donation you\'ve logged.',
    linkText: 'Open dashboard',
    page: 'dashboard',
  },
];

function FeatureCards({ setPage }) {
  return (
    <section style={{ padding: '72px 40px', maxWidth: 'var(--maxw)', margin: '0 auto', width: '100%' }}>
      <span className="eyebrow">What you can do</span>
      <h2 style={{ fontSize: '34px', marginBottom: '36px' }}>Everything BloodLink offers</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '22px' }}>
        {features.map((f, i) => (
          <div key={i} className="card feat" onClick={() => setPage(f.page)}>
            <div className="ic">
              <span className="drop" />
            </div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <span className="go">{f.linkText} →</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeatureCards;
