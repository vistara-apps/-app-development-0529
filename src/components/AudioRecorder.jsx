import React, { useState, useRef } from 'react';
import { Mic, Upload, Square } from 'lucide-react';

const AudioRecorder = ({ onRecognition, isRecognizing }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const fileInputRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        onRecognition(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= 10) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);

    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Please allow microphone access to record audio');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('audio/')) {
      onRecognition(file);
    }
  };

  if (isRecognizing) {
    return (
      <div className="flex flex-col items-center space-y-md">
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-primary bg-opacity-20 flex items-center justify-center animate-pulse-ring">
            <div className="w-24 h-24 rounded-full bg-primary bg-opacity-40 flex items-center justify-center animate-listening">
              <Mic className="w-12 h-12 text-primary" />
            </div>
          </div>
        </div>
        <p className="text-body text-gray-600 text-center">
          Finding Music...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-lg w-full max-w-md">
      <div className="relative">
        <button
          onClick={isRecording ? stopRecording : startRecording}
          className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-250 ${
            isRecording 
              ? 'bg-red-500 animate-pulse' 
              : 'bg-primary hover:bg-opacity-90 hover:scale-105'
          }`}
          disabled={isRecognizing}
        >
          {isRecording ? (
            <Square className="w-12 h-12 text-white" />
          ) : (
            <Mic className="w-12 h-12 text-white" />
          )}
        </button>
        
        {isRecording && (
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {recordingTime}s
            </div>
          </div>
        )}
      </div>
      
      <div className="text-center">
        <p className="text-body text-gray-800 font-medium mb-2">
          {isRecording ? 'Recording...' : 'Tap to identify'}
        </p>
        <p className="text-caption text-gray-600">
          {isRecording 
            ? `Recording for ${10 - recordingTime} more seconds` 
            : 'Record a short audio snippet'
          }
        </p>
      </div>
      
      <div className="flex items-center space-x-md w-full">
        <div className="flex-1 h-px bg-gray-300"></div>
        <span className="text-caption text-gray-500 px-md">or</span>
        <div className="flex-1 h-px bg-gray-300"></div>
      </div>
      
      <button
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center space-x-2 bg-surface border-2 border-gray-300 border-dashed rounded-lg px-lg py-md w-full justify-center hover:border-primary hover:bg-primary hover:bg-opacity-5 transition-all duration-250"
        disabled={isRecognizing || isRecording}
      >
        <Upload className="w-5 h-5 text-gray-600" />
        <span className="text-body text-gray-600">Upload audio file</span>
      </button>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};

export default AudioRecorder;