'use client';

import React from 'react';
import { useAccount, useConnect, useDisconnect, useSwitchChain, useChainId } from 'wagmi';
import { Gamepad2, LogOut, Wallet, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { monadTestnet } from '@/lib/wagmi';

export function Navbar() {
  const { address, isConnected } = useAccount();
  const { connectors, connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();
  const chainId = useChainId();

  const isWrongChain = isConnected && chainId !== monadTestnet.id;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Gamepad2 className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">Monadistan</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/profile" className="text-sm font-medium hover:text-primary transition-colors">
            My Profile
          </Link>
          
          {isWrongChain && (
            <Button 
              variant="destructive" 
              size="sm" 
              onClick={() => switchChain({ chainId: monadTestnet.id })}
              className="flex items-center gap-2"
            >
              <AlertCircle className="h-4 w-4" />
              Switch to Monad
            </Button>
          )}

          {isConnected ? (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground mr-2 font-mono">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => disconnect()}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Disconnect
              </Button>
            </div>
          ) : (
            <Button 
              onClick={() => connect({ connector: connectors[0] })}
              className="flex items-center gap-2"
            >
              <Wallet className="h-4 w-4" />
              Connect MetaMask
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
