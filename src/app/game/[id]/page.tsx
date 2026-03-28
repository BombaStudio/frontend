'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from "@/components/Navbar";
import { GAMES } from "@/lib/constants";
import { Button } from '@/components/ui/button';
import { Gamepad2, Play, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import Image from 'next/image';

export default function GamePage() {
  const { id } = useParams();
  const game = GAMES.find((g) => g.id === Number(id));

  if (!game) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Game Not Found</h1>
          <Button asChild>
            <Link href="/">Back Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center">
        <div className="max-w-4xl w-full">
          <Link href="/profile" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Profile
          </Link>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-secondary/20 rounded-3xl p-8 border border-border">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <Image 
                src={game.image} 
                alt={game.title} 
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity z-10">
                 <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-lg">
                   <Play className="w-10 h-10 fill-current text-white ml-1" />
                 </div>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-primary mb-2">
                <Gamepad2 className="w-5 h-5" />
                <span className="text-sm font-bold tracking-wider uppercase">In-Game</span>
              </div>
              <h1 className="text-4xl font-extrabold mb-4">{game.title}</h1>
              <p className="text-lg text-muted-foreground mb-8">
                {game.description}
              </p>
              
              <div className="mt-auto">
                <div className="p-8 rounded-2xl bg-black/30 border border-border text-center">
                   <h2 className="text-xl font-bold mb-2">Game Launch System</h2>
                   <p className="text-sm text-muted-foreground mb-6"> This game is currently in development for the hackathon.</p>
                   <Button size="lg" className="w-full h-14 text-lg font-bold" disabled>
                     <Play className="w-5 h-5 mr-2" />
                     Launch {game.title}
                   </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
