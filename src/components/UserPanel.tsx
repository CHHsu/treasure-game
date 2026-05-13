import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import AuthModal from './AuthModal';
import ScoreHistory from './ScoreHistory';

export default function UserPanel() {
  const { currentUser, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  return (
    <>
      <div className="fixed top-4 right-4 flex items-center gap-2">
        {!currentUser ? (
          <>
            <span className="text-sm text-amber-700">Playing as Guest</span>
            <Button
              onClick={() => setShowAuthModal(true)}
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              Login
            </Button>
          </>
        ) : (
          <>
            <span className="text-sm text-amber-700">Hi, {currentUser.username}</span>
            <Button
              onClick={() => setShowHistory(true)}
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              History
            </Button>
            <Button
              onClick={logout}
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              Logout
            </Button>
          </>
        )}
      </div>

      {showAuthModal && <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />}
      {showHistory && currentUser && <ScoreHistory isOpen={showHistory} onClose={() => setShowHistory(false)} />}
    </>
  );
}
