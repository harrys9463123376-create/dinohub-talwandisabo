import React from 'react';
import { Coffee } from 'lucide-react';

export default function LoadingScreen({ message = 'Brewing your experience...' }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#140c08] text-[#f8f1e6]">
      {/* Animated glowing aura */}
      <div className="relative flex flex-col items-center">
        <div className="relative mb-6 flex h-28 w-28 items-center justify-center rounded-full border border-[#d4a44d]/30 bg-[#261710]/80 shadow-[0_0_60px_-10px_rgba(212,164,77,0.4)]">
          {/* Steam wisps */}
          <div className="absolute -top-6 flex gap-2">
            <span className="h-6 w-1 rounded-full bg-[#ecc97b]/60 animate-steam" style={{ animationDelay: '0s' }} />
            <span className="h-8 w-1 rounded-full bg-[#ecc97b]/70 animate-steam" style={{ animationDelay: '0.4s' }} />
            <span className="h-6 w-1 rounded-full bg-[#ecc97b]/50 animate-steam" style={{ animationDelay: '0.8s' }} />
          </div>

          {/* Pouring cup vessel */}
          <div className="relative h-14 w-14 overflow-hidden rounded-b-2xl rounded-t-md border-2 border-[#d4a44d] bg-[#1a100b]">
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#3b2316] via-[#7c4d32] to-[#d4a44d] animate-pour" />
            <div className="relative z-10 flex h-full items-center justify-center">
              <Coffee className="h-6 w-6 text-[#fffaf2]/90" />
            </div>
          </div>
          {/* Handle */}
          <div className="absolute right-4 top-1/2 h-6 w-3 -translate-y-1/2 rounded-r-full border-2 border-l-0 border-[#d4a44d]" />
        </div>

        <h2 className="font-display text-3xl font-semibold tracking-wider gold-gradient-text">
          DINE-O-HUB
        </h2>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[#b88a63]">
          {message}
        </p>

        <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-[#3b2316]">
          <div
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#d4a44d] to-transparent"
            style={{ animation: 'shimmer 1.4s infinite linear', backgroundSize: '200% 100%' }}
          />
        </div>
      </div>
    </div>
  );
}
