import { useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from './firebase';
import Navbar from './Navbar';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import Stats from './Stats';
import FeatureCards from './FeatureCards';
import Register from './Register';
import Search from './Search';
import AIAssistant from './AIAssistant';
import Dashboard from './Dashboard';
import './bloodlink.css';

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('home');

  async function handleSignIn() {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
    } catch (err) {
      console.log('Sign in error:', err);
    }
  }

  async function handleSignOut() {
    await signOut(auth);
    setUser(null);
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar user={user} onSignIn={handleSignIn} onSignOut={handleSignOut} page={page} setPage={setPage} />

      {page === 'home' && (
        <>
          <Hero setPage={setPage} />
          <HowItWorks />
          <Stats />
          <FeatureCards setPage={setPage} />
        </>
      )}
      {page === 'search' && <Search />}
      {page === 'register' && <Register user={user} />}
      {page === 'ai' && <AIAssistant />}
      {page === 'dashboard' && <Dashboard user={user} />}
    </div>
  );
}

export default App;