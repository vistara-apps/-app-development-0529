import React, { useState } from 'react';
import { X, Crown, CreditCard, Loader2 } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PaymentModal = ({ feature, onClose, onSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  const featureDetails = {
    'lyrics': {
      title: 'Unlock Lyrics',
      description: 'View lyrics for all identified songs',
      benefits: ['Full lyrics display', 'Sing along feature', 'Synchronized lyrics (coming soon)']
    },
    'recommendations': {
      title: 'Smart Recommendations', 
      description: 'Get personalized music suggestions',
      benefits: ['AI-powered recommendations', 'Discovery playlists', 'Similar artists suggestions']
    },
    'unlimited-history': {
      title: 'Unlimited History',
      description: 'Access your complete recognition history',
      benefits: ['Unlimited song saves', 'Advanced search filters', 'Export your data']
    },
    'full-discography': {
      title: 'Full Artist Access',
      description: 'Explore complete artist discographies',
      benefits: ['Full album collections', 'Rare tracks access', 'Artist timeline view']
    }
  };

  const details = featureDetails[feature] || featureDetails['lyrics'];

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      await createSession();
      onSuccess();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-modal max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-lg">
          {/* Header */}
          <div className="flex items-center justify-between mb-lg">
            <div className="flex items-center space-x-2">
              <Crown className="w-6 h-6 text-accent" />
              <h2 className="text-heading text-gray-800">Upgrade to Premium</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Feature Details */}
          <div className="space-y-lg">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{details.title}</h3>
              <p className="text-body text-gray-600">{details.description}</p>
            </div>

            {/* Benefits */}
            <div className="space-y-md">
              <h4 className="font-semibold text-gray-800">What you'll get:</h4>
              <ul className="space-y-2">
                {details.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-body text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing */}
            <div className="bg-accent bg-opacity-10 rounded-lg p-lg text-center">
              <div className="text-3xl font-bold text-accent mb-1">$0.001</div>
              <p className="text-caption text-gray-600">One-time micro-payment</p>
            </div>

            {/* Wallet Connection */}
            <div className="space-y-md">
              <div className="flex justify-center">
                <ConnectButton />
              </div>
              
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full flex items-center justify-center space-x-2 bg-accent text-white py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    <span>Pay $0.001</span>
                  </>
                )}
              </button>
            </div>

            {/* Fine Print */}
            <div className="text-center space-y-2">
              <p className="text-xs text-gray-500">
                Secure payment powered by blockchain technology
              </p>
              <p className="text-xs text-gray-500">
                One-time payment unlocks this feature forever
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;