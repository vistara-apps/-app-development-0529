import React from 'react'
import { Play, ExternalLink } from 'lucide-react'

const Recommendations = ({ recommendations, onSongSelect }) => {
  if (!recommendations || recommendations.length === 0) {
    return null
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Recommended for you</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((song, index) => (
          <div
            key={index}
            className="card cursor-pointer hover:shadow-lg transition-all duration-250"
            onClick={() => onSongSelect(song)}
          >
            <div className="space-y-3">
              <img 
                src={song.albumArt} 
                alt={song.title}
                className="w-full h-40 object-cover rounded-lg"
              />
              
              <div>
                <h3 className="font-semibold text-gray-900 truncate">{song.title}</h3>
                <p className="text-gray-600 truncate">{song.artist}</p>
                <p className="text-sm text-gray-500 truncate">{song.album}</p>
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {song.genre}
                </span>
                <Play className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Recommendations