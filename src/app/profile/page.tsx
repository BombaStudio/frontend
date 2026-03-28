'use client';

import React from 'react';
import { Navbar } from "@/components/Navbar";
import { GameCard } from "@/components/GameCard";
import { GAMES, GAME_STORE_ABI, GAME_STORE_ADDRESS } from "@/lib/constants";
import { useAccount, useReadContract } from 'wagmi';
import { Gamepad2, User } from 'lucide-react';

export default function ProfilePage() {
  const { address, isConnected } = useAccount();

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-12">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">My Profile</h1>
            <p className="text-muted-foreground font-mono text-sm">
              {address ? address : 'Please connect your wallet'}
            </p>
          </div>
        </div>

        <section>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold">My Games</h2>
            </div>
            <div className="h-px flex-1 bg-border mx-4" />
          </div>

          {!isConnected ? (
            <div className="text-center py-20 bg-secondary/20 rounded-3xl border border-dashed border-border">
              <p className="text-xl text-muted-foreground">Please connect your wallet to see your games.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {GAMES.map((game) => (
                <GameCardWithAccessCheck key={game.id} {...game} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

interface Game {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
}

function GameCardWithAccessCheck(game: Game) {
  const { address } = useAccount();
  const { data: hasAccess } = useReadContract({
    address: GAME_STORE_ADDRESS as `0x${string}`,
    abi: GAME_STORE_ABI,
    functionName: 'checkAccess',
    args: address ? [address, BigInt(game.id)] : undefined,
  });

  // Only show games the user has access to in the profile page
  if (!hasAccess) return null;

  return <GameCard {...game} />;
}
