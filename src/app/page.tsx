"use client";

import Link from 'next/link';
import { Mail, User, HelpCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-4 bg-black">
      <img
        src="https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2071&auto=format&fit=crop"
        alt="Futuristic background"
        className="absolute inset-0 w-full h-full object-cover -z-10 opacity-50"
        data-ai-hint="futuristic abstract"
      />
      <div className="absolute inset-0 bg-black/60 -z-10"></div>
      
      <div className="relative w-full max-w-2xl aspect-square">
        {/* Neon X structure */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Main X shape */}
              <path
                d="M10,10 L50,50 L10,90"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                fill="none"
                filter="url(#glow)"
                strokeLinecap="round"
              />
              <path
                d="M90,10 L50,50 L90,90"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                fill="none"
                filter="url(#glow)"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-pink-500 rounded-full blur-[3px]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-pink-400 rounded-full"></div>
          </div>
        </div>

        {/* Outer Frame */}
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-4">
          <div className="bg-white/5 border border-white/10 rounded-3xl clip-path-top-left"></div>
          <div className="bg-white/5 border border-white/10 rounded-3xl clip-path-top-right"></div>
          <div className="bg-white/5 border border-white/10 rounded-3xl clip-path-bottom-left"></div>
          <div className="bg-white/5 border border-white/10 rounded-3xl clip-path-bottom-right"></div>
        </div>

        {/* Content Quadrants */}
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-8 p-4 text-white">
          {/* Top-left: Rizz AI */}
          <Link href="/rizz" className="flex flex-col items-center justify-center h-full text-center rounded-lg cursor-pointer group">
              <div className="bg-pink-500 p-3 rounded-lg mb-3 transition-transform group-hover:scale-110">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold">Rizz AI</h2>
          </Link>

          {/* Top-right: Coming Soon */}
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-10 h-10 mb-2 text-gray-500"
            >
              <path d="M18.8 6.2a2.4 2.4 0 0 0-1.8-1.2h-12a2.4 2.4 0 0 0-1.8 1.2l-2 4.4a2.4 2.4 0 0 0 0 2.8l2 4.4a2.4 2.4 0 0 0 1.8 1.2h12a2.4 2.4 0 0 0 1.8-1.2l2-4.4a2.4 2.4 0 0 0 0-2.8Z" />
              <path d="m12 12 4-2.2" />
              <path d="m12 12-4-2.2" />
              <path d="M12 12v4.4" />
              <path d="m16 9.8-4 2.2" />
              <path d="m8 9.8 4 2.2" />
            </svg>
            <p>Coming Soon</p>
          </div>

          {/* Bottom-left: Coming Soon */}
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
            <User className="w-8 h-8 mb-3 text-gray-500" />
            <p>Coming Soon</p>
          </div>

          {/* Bottom-right: Coming Soon */}
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
            <HelpCircle className="w-8 h-8 mb-3 text-gray-500" />
            <p>Coming Soon</p>
          </div>
        </div>
      </div>
      <style jsx>{`
        .clip-path-top-left {
          clip-path: polygon(0 0, 100% 0, 100% 50%, 50% 100%, 0 100%);
        }
        .clip-path-top-right {
          clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 100%, 0% 50%);
        }
        .clip-path-bottom-left {
            clip-path: polygon(0 0, 50% 0, 100% 50%, 100% 100%, 0 100%);
        }
        .clip-path-bottom-right {
            clip-path: polygon(50% 0, 100% 0, 100% 100%, 0 100%, 0 50%);
        }
      `}</style>
    </div>
  );
}
