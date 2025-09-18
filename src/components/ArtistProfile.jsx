import React from 'react';
import { Play, ExternalLink, Crown, Users } from 'lucide-react';

const ArtistProfile = ({ artist, onSongClick, onPremiumFeature, isPremium }) => {
  const handleFullDiscographyClick = () => {
    if (!isPremium) {
      onPremiumFeature('full-discography');
      return;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-lg">
      {/* Artist Header */}
      <div className="card">
        <div className="flex flex-col sm:flex-row space-y-md sm:space-y-0 sm:space-x-lg">
          <div className="flex-shrink-0 mx-auto sm:mx-0">
            <img 
              src={artist?.imageUrl || '/placeholder-artist.jpg'} 
              alt={artist?.name}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover shadow-card"
            />
          </div>
          
          <div className="flex-1 text-center sm:text-left space-y-md">
            <div>
              <h1 className="text-display text-gray-800 mb-md">{artist?.name}</h1>
              <p className="text-body text-gray-600 leading-relaxed">
                {artist?.biography}
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center sm:justify-start gap-md">
              <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors">
                <Play className="w-4 h-4" />
                <span>Play Popular</span>
              </button>
              <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                <Users className="w-4 h-4" />
                <span>Follow</span>
              </button>
              <a
                href={`https://open.spotify.com/search/${encodeURIComponent(artist?.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Spotify</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Songs */}
      <div className="card">
        <h3 className="text-heading mb-md text-gray-800">Popular Songs</h3>
        <div className="space-y-md">
          {artist?.popularSongs?.slice(0, 5).map((song, index) => (
            <div 
              key={index}
              className="flex items-center space-x-md p-md hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
              onClick={() => onSongClick(song)}
            >
              <div className="w-8 h-8 flex items-center justify-center text-gray-500 font-medium">
                {index + 1}
              </div>
              <img 
                src={song.albumArtUrl || '/placeholder-album.jpg'} 
                alt={song.title}
                className="w-12 h-12 rounded-md object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 truncate">{song.title}</p>
                <p className="text-caption text-gray-600 truncate">{song.album}</p>
              </div>
              <div className="text-caption text-gray-500">
                {song.duration}
              </div>
              <Play className="w-5 h-5 text-gray-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Albums */}
      <div className="card">
        <div className="flex items-center justify-between mb-md">
          <h3 className="text-heading text-gray-800">Albums</h3>
          {!isPremium && (
            <div className="flex items-center space-x-1 text-accent">
              <Crown className="w-4 h-4" />
              <span className="text-sm font-medium">Premium</span>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-md">
          {(isPremium ? artist?.albums : artist?.albums?.slice(0, 4))?.map((album, index) => (
            <div key={index} className="text-center space-y-2 cursor-pointer hover:opacity-80 transition-opacity">
              <img 
                src={album.albumArtUrl || '/placeholder-album.jpg'} 
                alt={album.title}
                className="w-full aspect-square rounded-lg object-cover shadow-card"
              />
              <div>
                <p className="font-medium text-gray-800 text-sm truncate">{album.title}</p>
                <p className="text-caption text-gray-600">{album.releaseDate}</p>
              </div>
            </div>
          ))}
          
          {!isPremium && artist?.albums?.length > 4 && (
            <div 
              className="aspect-square bg-gray-100 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
              onClick={handleFullDiscographyClick}
            >
              <Crown className="w-8 h-8 text-accent mb-2" />
              <p className="text-sm font-medium text-gray-700 text-center px-2">
                +{artist.albums.length - 4} more albums
              </p>
              <p className="text-xs text-accent mt-1">Upgrade</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArtistProfile;