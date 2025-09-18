import React from 'react'
import { Trash2, Play, Calendar } from 'lucide-react'

const History = ({ history, onSongSelect, onClearHistory }) => {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const groupedHistory = history.reduce((groups, song) => {
    const date = new Date(song.timestamp).toDateString()
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(song)
    return groups
  }, {})

  if (history.length === 0) {
    return (
      <div className="card text-center py-12">
        <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No History Yet</h2>
        <p className="text-gray-600">Start identifying songs to build your history</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Recognition History</h1>
        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {Object.entries(groupedHistory).map(([date, songs]) => (
        <div key={date} className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700 sticky top-20 bg-bg py-2">
            {new Date(date).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </h3>
          
          <div className="space-y-3">
            {songs.map((song, index) => (
              <div
                key={index}
                className="card cursor-pointer hover:shadow-lg transition-all duration-250"
                onClick={() => onSongSelect(song)}
              >
                <div className="flex items-center space-x-4">
                  <img 
                    src={song.albumArt} 
                    alt={song.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 truncate">{song.title}</h4>
                    <p className="text-gray-600 truncate">{song.artist}</p>
                    <p className="text-sm text-gray-500">{song.album}</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{formatDate(song.timestamp)}</p>
                    <Play className="w-5 h-5 text-gray-400 ml-auto mt-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default History