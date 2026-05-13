import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';

interface ScoreHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ScoreHistory({ isOpen, onClose }: ScoreHistoryProps) {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  const personalBest = currentUser.scores.length > 0
    ? Math.max(...currentUser.scores.map(s => s.score))
    : 0;

  const wins = currentUser.scores.filter(s => s.result === 'win').length;
  const losses = currentUser.scores.filter(s => s.result === 'loss').length;
  const totalGames = currentUser.scores.length;
  const winRate = totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0;

  const recentGames = [...currentUser.scores].reverse().slice(0, 20);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{currentUser.username}'s Stats</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Stats Bar */}
          <div className="grid grid-cols-5 gap-4 bg-amber-100 p-4 rounded-lg">
            <div className="text-center">
              <div className="text-sm text-amber-700">Personal Best</div>
              <div className="text-2xl font-bold text-amber-900">${personalBest}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-amber-700">Wins</div>
              <div className="text-2xl font-bold text-green-600">{wins}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-amber-700">Losses</div>
              <div className="text-2xl font-bold text-red-600">{losses}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-amber-700">Win Rate</div>
              <div className="text-2xl font-bold text-amber-900">{winRate}%</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-amber-700">Total Games</div>
              <div className="text-2xl font-bold text-amber-900">{totalGames}</div>
            </div>
          </div>

          {/* Recent Games */}
          {totalGames === 0 ? (
            <div className="text-center text-amber-700 py-8">
              No games played yet. Play a game to see your history!
            </div>
          ) : (
            <div>
              <h3 className="font-bold text-amber-900 mb-3">Recent Games</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {recentGames.map((game, idx) => (
                  <div
                    key={idx}
                    className={`flex justify-between items-center p-3 rounded ${
                      game.result === 'win'
                        ? 'bg-green-100 border border-green-300'
                        : 'bg-red-100 border border-red-300'
                    }`}
                  >
                    <div className="flex-1">
                      <span className="text-sm text-gray-600">
                        {new Date(game.date).toLocaleDateString()} {new Date(game.date).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="flex-1 text-right">
                      <span className={`font-bold ${game.result === 'win' ? 'text-green-700' : 'text-red-700'}`}>
                        ${game.score}
                      </span>
                    </div>
                    <div className="flex-1 text-right">
                      <span className="text-sm font-semibold">
                        {game.result === 'win' ? '🎉 WIN' : '💀 LOSS'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
