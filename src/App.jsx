import React, { useState, useEffect } from 'react';
import { History, Search, Music } from 'lucide-react';
import Header from './components/Header';
import AudioRecorder from './components/AudioRecorder';
import SongCard from './components/SongCard';
import ArtistProfile from './components/ArtistProfile';
import RecognitionHistory from './components/RecognitionHistory';
import PaymentModal from './components/PaymentModal';
import { mockRecognitionService } from './services/mockRecognitionService';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [currentSong, setCurrentSong] = useState(null);
  const [currentArtist, setCurrentArtist] = useState(null);
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [premiumFeature, setPremiumFeature] = useState('');
  const [recognitionHistory, setRecognitionHistory] = useLocalStorage('tunefinder-history', []);
  const [isPremium, setIsPremium] = useLocalStorage('tunefinder-premium', false);

  const handleAudioRecognition = async (audioBlob) => {
    setIsRecognizing(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const result = await mockRecognitionService.recognizeSong(audioBlob);
      setRecognition(result);
      setCurrentSong(result.song);
      setCurrentView('song');
      
      // Add to history
      const historyItem = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        song: result.song,
        artist: result.artist,
        album: result.album
      };
      setRecognitionHistory(prev => [historyItem, ...prev.slice(0, 9)]);
      
    } catch (error) {
      console.error('Recognition failed:', error);
    } finally {
      setIsRecognizing(false);
    }
  };

  const handleArtistClick = (artist) => {
    setCurrentArtist(artist);
    setCurrentView('artist');
  };

  const handlePremiumFeature = (feature) => {
    if (!isPremium) {
      setPremiumFeature(feature);
      setShowPayment(true);
    }
  };

  const handlePaymentSuccess = () => {
    setIsPremium(true);
    setShowPayment(false);
    // Enable the premium feature that was requested
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'song':
        return (
          <SongCard 
            song={currentSong}
            artist={recognition?.artist}
            album={recognition?.album}
            lyrics={recognition?.lyrics}
            recommendations={recognition?.recommendations}
            onArtistClick={handleArtistClick}
            onPremiumFeature={handlePremiumFeature}
            isPremium={isPremium}
          />
        );
      case 'artist':
        return (
          <ArtistProfile 
            artist={currentArtist}
            onSongClick={(song) => {
              setCurrentSong(song);
              setCurrentView('song');
            }}
            onPremiumFeature={handlePremiumFeature}
            isPremium={isPremium}
          />
        );
      case 'history':
        return (
          <RecognitionHistory 
            history={recognitionHistory}
            onItemClick={(item) => {
              setCurrentSong(item.song);
              setRecognition({
                song: item.song,
                artist: item.artist,
                album: item.album
              });
              setCurrentView('song');
            }}
            onPremiumFeature={handlePremiumFeature}
            isPremium={isPremium}
          />
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
            <div className="text-center mb-xl max-w-md">
              <Music className="w-16 h-16 text-primary mx-auto mb-lg" />
              <h1 className="text-display mb-md text-gray-800">TuneFinder</h1>
              <p className="text-body text-gray-600 mb-xl">
                Instantly identify any song and dive into its universe
              </p>
            </div>
            
            <AudioRecorder 
              onRecognition={handleAudioRecognition}
              isRecognizing={isRecognizing}
            />
            
            {recognitionHistory.length > 0 && (
              <div className="mt-xl w-full max-w-md">
                <h3 className="text-heading mb-md text-gray-800">Recent Discoveries</h3>
                <div className="space-y-sm">
                  {recognitionHistory.slice(0, 3).map((item) => (
                    <div 
                      key={item.id}
                      className="card cursor-pointer hover:shadow-lg transition-all duration-250"
                      onClick={() => {
                        setCurrentSong(item.song);
                        setRecognition({
                          song: item.song,
                          artist: item.artist,
                          album: item.album
                        });
                        setCurrentView('song');
                      }}
                    >
                      <div className="flex items-center space-x-md">
                        <img 
                          src={item.album?.albumArtUrl || '/placeholder-album.jpg'} 
                          alt={item.album?.title}
                          className="w-12 h-12 rounded-md object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-800 truncate">{item.song?.title}</p>
                          <p className="text-caption text-gray-600 truncate">{item.artist?.name}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        currentView={currentView}
        onViewChange={setCurrentView}
        hasHistory={recognitionHistory.length > 0}
        isPremium={isPremium}
      />
      
      <main className="container mx-auto px-4 py-lg max-w-4xl">
        {renderCurrentView()}
      </main>
      
      {showPayment && (
        <PaymentModal
          feature={premiumFeature}
          onClose={() => setShowPayment(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

export default App;