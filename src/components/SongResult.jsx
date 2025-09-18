import React, { useState } from 'react'
import { ExternalLink, Heart, Share2, Play, ArrowLeft, User, Album } from 'lucide-react'

const SongResult = ({ song, recommendations, onNewSearch }) => {
  const [showLyrics, setShowLyrics] = useState(false)
  const [activeTab, setActiveTab] = useState('details')

  const streamingServices = [
    { name: 'Spotify', color: 'bg-green-500', url: song.streamingLinks?.spotify },
    { name: 'Apple Music', color: 'bg-gray-900', url: song.streamingLinks?.appleMusic },
    { name: 'YouTube Music', color: 'bg-red-500', url: song.streamingLinks?.youtube },
    { name: 'Amazon Music', color: 'bg-blue-600', url: song.streamingLinks?.amazon },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onNewSearch}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>New Search</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-600 hover:text-red-500 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Song Card */}
      <div className="card">
        <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
          <img 
            src={song.albumArt} 
            alt={song.title}
            className="w-full sm:w-32 h-64 sm:h-32 object-cover rounded-lg shadow-md"
          />
          
          <div className="flex-1 space-y-3">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{song.title}</h1>
              <p className="text-lg text-gray-600">{song.artist}</p>
              <p className="text-sm text-gray-500">{song.album} • {song.year}</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                {song.genre}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                {song.duration}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Streaming Services */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Listen on</h3>
        <div className="grid grid-cols-2 gap-3">
          {streamingServices.map((service, index) => (
            <a
              key={index}
              href={service.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className={`${service.color} text-white p-3 rounded-lg font-medium text-center transition-all duration-250 hover:opacity-90 active:scale-95 flex items-center justify-center space-x-2`}
            >
              <Play className="w-4 h-4" />
              <span>{service.name}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="flex space-x-4 border-b border-gray-200 mb-4">
          {[
            { id: 'details', label: 'Details', icon: Album },
            { id: 'artist', label: 'Artist', icon: User },
            { id: 'lyrics', label: 'Lyrics', icon: null }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 pb-2 px-1 transition-colors ${
                activeTab === tab.id 
                  ? 'border-b-2 border-primary text-primary' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.icon && <tab.icon className="w-4 h-4" />}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'details' && (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Album Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Album:</span>
                  <span className="text-gray-900">{song.album}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Release Date:</span>
                  <span className="text-gray-900">{song.releaseDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Label:</span>
                  <span className="text-gray-900">{song.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Producers:</span>
                  <span className="text-gray-900">{song.producers}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'artist' && (
          <div className="space-y-4">
            <div className="flex items-start space-x-4">
              <img 
                src={song.artistImage} 
                alt={song.artist}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{song.artist}</h4>
                <p className="text-sm text-gray-600 mt-2">{song.artistBio}</p>
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-gray-900 mb-2">Popular Songs</h5>
              <div className="space-y-2">
                {song.popularSongs?.map((popularSong, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-sm text-gray-900">{popularSong}</span>
                    <Play className="w-4 h-4 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'lyrics' && (
          <div className="space-y-4">
            {song.lyrics ? (
              <div className="bg-gray-50 p-4 rounded-lg">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono leading-relaxed">
                  {song.lyrics}
                </pre>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">Lyrics not available for this song</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">You might also like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <img 
                  src={rec.albumArt} 
                  alt={rec.title}
                  className="w-12 h-12 rounded-md object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{rec.title}</p>
                  <p className="text-sm text-gray-600 truncate">{rec.artist}</p>
                </div>
                <Play className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SongResult