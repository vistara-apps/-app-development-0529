import React, { useState } from 'react';
import { ExternalLink, Play, Heart, Share2, Crown, Eye, Music2 } from 'lucide-react';

const SongCard = ({ 
  song, 
  artist, 
  album, 
  lyrics, 
  recommendations, 
  onArtistClick, 
  onPremiumFeature,
  isPremium 
}) => {
  const [showLyrics, setShowLyrics] = useState(false);

  const streamingServices = [
    { name: 'Spotify', url: `https://open.spotify.com/search/${encodeURIComponent(song.title + ' ' + artist.name)}`, color: 'bg-green-500' },
    { name: 'Apple Music', url: `https://music.apple.com/search?term=${encodeURIComponent(song.title + ' ' + artist.name)}`, color: 'bg-gray-800' },
    { name: 'YouTube', url: `https://www.youtube.com/results?search_query=${encodeURIComponent(song.title + ' ' + artist.name)}`, color: 'bg-red-500' },
  ];

  const handleLyricsClick = () => {
    if (!isPremium) {
      onPremiumFeature('lyrics');
      return;
    }
    setShowLyrics(!showLyrics);
  };

  const handleRecommendationsClick = () => {
    if (!isPremium) {
      onPremiumFeature('recommendations');
      return;
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      {/* Main Song Info */}
      <div className="card">
        <div className="flex flex-col sm:flex-row space-y-md sm:space-y-0 sm:space-x-lg">
          <div className="flex-shrink-0 mx-auto sm:mx-0">
            <img 
              src={album?.albumArtUrl || '/placeholder-album.jpg'} 
              alt={album?.title}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-lg object-cover shadow-card"
            />
          </div>
          
          <div className="flex-1 text-center sm:text-left space-y-md">
            <div>
              <h1 className="text-heading text-gray-800 mb-2">{song.title}</h1>
              <button
                onClick={() => onArtistClick(artist)}
                className="text-primary hover:underline font-medium text-lg"
              >
                {artist.name}
              </button>
              <p className="text-body text-gray-600 mt-1">{album?.title}</p>
              <p className="text-caption text-gray-500">{album?.releaseDate}</p>
            </div>
            
            <div className="flex flex-wrap justify-center sm:justify-start gap-md">
              <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors">
                <Play className="w-4 h-4" />
                <span>Play Preview</span>
              </button>
              <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                <Heart className="w-4 h-4" />
                <span>Save</span>
              </button>
              <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Streaming Links */}
      <div className="card">
        <h3 className="text-heading mb-md text-gray-800">Listen Now</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
          {streamingServices.map((service) => (
            <a
              key={service.name}
              href={service.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${service.color} text-white p-4 rounded-lg flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity`}
            >
              <ExternalLink className="w-4 h-4" />
              <span className="font-medium">{service.name}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Lyrics Section */}
      <div className="card">
        <div className="flex items-center justify-between mb-md">
          <h3 className="text-heading text-gray-800">Lyrics</h3>
          {!isPremium && (
            <div className="flex items-center space-x-1 text-accent">
              <Crown className="w-4 h-4" />
              <span className="text-sm font-medium">Premium</span>
            </div>
          )}
        </div>
        
        {showLyrics && isPremium ? (
          <div className="bg-gray-50 rounded-lg p-lg max-h-64 overflow-y-auto">
            <pre className="text-body text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
              {lyrics}
            </pre>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-lg text-center">
            <Eye className="w-8 h-8 text-gray-400 mx-auto mb-md" />
            <p className="text-body text-gray-600 mb-md">
              {isPremium ? 'Click to view lyrics' : 'Upgrade to Premium to view lyrics'}
            </p>
            <button
              onClick={handleLyricsClick}
              className={`btn-${isPremium ? 'primary' : 'accent'}`}
            >
              {isPremium ? 'Show Lyrics' : 'Upgrade for $0.001'}
            </button>
          </div>
        )}
      </div>

      {/* Recommendations */}
      <div className="card">
        <div className="flex items-center justify-between mb-md">
          <h3 className="text-heading text-gray-800">You Might Also Like</h3>
          {!isPremium && (
            <div className="flex items-center space-x-1 text-accent">
              <Crown className="w-4 h-4" />
              <span className="text-sm font-medium">Premium</span>
            </div>
          )}
        </div>
        
        {isPremium ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            {recommendations?.map((rec, index) => (
              <div key={index} className="flex items-center space-x-md p-md bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <img 
                  src={rec.albumArtUrl || '/placeholder-album.jpg'} 
                  alt={rec.title}
                  className="w-12 h-12 rounded-md object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 truncate">{rec.title}</p>
                  <p className="text-caption text-gray-600 truncate">{rec.artist}</p>
                </div>
                <Play className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-lg text-center">
            <Music2 className="w-8 h-8 text-gray-400 mx-auto mb-md" />
            <p className="text-body text-gray-600 mb-md">
              Get personalized recommendations based on your music taste
            </p>
            <button
              onClick={handleRecommendationsClick}
              className="btn-accent"
            >
              Upgrade for $0.001
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SongCard;