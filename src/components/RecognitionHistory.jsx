import React from 'react';
import { Clock, Music, Crown, Trash2 } from 'lucide-react';

const RecognitionHistory = ({ history, onItemClick, onPremiumFeature, isPremium }) => {
  const displayHistory = isPremium ? history : history.slice(0, 5);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  const handleUnlimitedHistoryClick = () => {
    if (!isPremium) {
      onPremiumFeature('unlimited-history');
    }
  };

  if (history.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <Music className="w-16 h-16 text-gray-300 mx-auto mb-md" />
          <h3 className="text-heading text-gray-800 mb-md">No Recognition History</h3>
          <p className="text-body text-gray-600">
            Start identifying songs to build your recognition history!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="text-heading text-gray-800">Recognition History</h2>
        {!isPremium && (
          <div className="flex items-center space-x-1 text-accent">
            <Crown className="w-4 h-4" />
            <span className="text-sm font-medium">Limited to 5</span>
          </div>
        )}
      </div>

      <div className="space-y-md">
        {displayHistory.map((item) => (
          <div 
            key={item.id}
            className="card cursor-pointer hover:shadow-lg transition-all duration-250"
            onClick={() => onItemClick(item)}
          >
            <div className="flex items-center space-x-md">
              <img 
                src={item.album?.albumArtUrl || '/placeholder-album.jpg'} 
                alt={item.album?.title}
                className="w-16 h-16 rounded-lg object-cover shadow-card"
              />
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 truncate">{item.song?.title}</h3>
                <p className="text-body text-gray-600 truncate">{item.artist?.name}</p>
                <p className="text-caption text-gray-500 truncate">{item.album?.title}</p>
                
                <div className="flex items-center space-x-1 mt-2 text-caption text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{formatDate(item.timestamp)}</span>
                </div>
              </div>
              
              <div className="flex-shrink-0">
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!isPremium && history.length > 5 && (
        <div className="card text-center">
          <Crown className="w-12 h-12 text-accent mx-auto mb-md" />
          <h3 className="text-heading text-gray-800 mb-md">Unlock Full History</h3>
          <p className="text-body text-gray-600 mb-md">
            You have {history.length - 5} more recognition{history.length - 5 > 1 ? 's' : ''} in your history.
            Upgrade to Premium to access unlimited history.
          </p>
          <button
            onClick={handleUnlimitedHistoryClick}
            className="btn-accent"
          >
            Upgrade for $0.001
          </button>
        </div>
      )}

      {isPremium && history.length > 10 && (
        <div className="text-center">
          <p className="text-caption text-gray-500">
            Showing all {history.length} recognition{history.length > 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
};

export default RecognitionHistory;