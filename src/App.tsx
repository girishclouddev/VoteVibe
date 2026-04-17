import { useState, useEffect } from 'react';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Header from './components/Header';
import PollPage from './components/PollPage';
import Footer from './components/Footer';
import GuidelinesModal from './components/GuidelinesModal';

type AuthState = 'pending' | 'ready' | 'error';

export default function App() {
  const [authState, setAuthState] = useState<AuthState>('pending');
  const [guidelinesOpen, setGuidelinesOpen] = useState(false);

  useEffect(() => {
    // Sign in anonymously on mount; onAuthStateChanged confirms ready
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthState('ready');
      } else {
        // Not yet signed in – attempt anonymous auth
        signInAnonymously(auth).catch(() => setAuthState('error'));
      }
    });
    return () => unsubscribe();
  }, []);

  if (authState === 'pending') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (authState === 'error') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow p-6 max-w-sm text-center space-y-3">
          <p className="text-red-600 font-semibold">Firebase connect કરી શકાઈ નહીં.</p>
          <p className="text-slate-500 text-sm">
            Internet connection check કરો અને page reload કરો.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header onGuidelinesOpen={() => setGuidelinesOpen(true)} />
      <div className="flex-1">
        <PollPage />
      </div>
      <Footer />
      <GuidelinesModal open={guidelinesOpen} onClose={() => setGuidelinesOpen(false)} />
    </div>
  );
}
