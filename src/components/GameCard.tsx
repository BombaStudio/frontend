'use client';

import React from 'react';
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
  useChainId,
  useSwitchChain
} from 'wagmi';
import { GAME_STORE_ABI, GAME_STORE_ADDRESS } from '../lib/constants';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Lock, ShoppingCart, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { parseEther } from 'viem';

interface GameCardProps {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
}

export function GameCard({ id, title, description, price, image }: GameCardProps) {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChainAsync, isPending: isSwitching } = useSwitchChain();

  // ÇÖZÜM: writeContract yerine writeContractAsync kullanıyoruz
  const { writeContractAsync, data: hash, isPending: isWriting } = useWriteContract();

  const { data: hasAccess, refetch: refetchAccess } = useReadContract({
    address: GAME_STORE_ADDRESS as `0x${string}`,
    abi: GAME_STORE_ABI,
    functionName: 'checkAccess',
    args: address ? [address, BigInt(id)] : undefined,
    query: {
      enabled: isConnected && !!address,
    }
  });

  const { isLoading: isWaitingForTransaction } = useWaitForTransactionReceipt({
    hash,
    query: {
      enabled: !!hash,
    }
  });

  React.useEffect(() => {
    if (!isWaitingForTransaction && hash) {
      refetchAccess();
    }
  }, [isWaitingForTransaction, hash, refetchAccess]);

  const handleBuy = async () => {
    if (!isConnected) return;

    try {
      if (chainId !== 10143 && switchChainAsync) {
        await switchChainAsync({ chainId: 10143 });
      }

      // writeContractAsync ile işlemi bekliyor ve olası hataları doğrudan catch bloğuna düşürüyoruz
      const txHash = await writeContractAsync({
        address: GAME_STORE_ADDRESS as `0x${string}`,
        abi: GAME_STORE_ABI,
        functionName: 'buyGame',
        args: [BigInt(id)],
        value: parseEther(price),
      });

      console.log('İşlem başarılı, Hash:', txHash);

    } catch (error: unknown) {
      console.error('Satın alma işlemi başarısız oldu:', error);

      // Kullanıcıya (ve sana) hatanın nedenini gösteren bir uyarı ekliyoruz
      // Viem hatalarında asıl sebep genelde error.shortMessage içindedir
      const errorWithFallback = error as { shortMessage?: string; message?: string };
      const errorMessage = errorWithFallback?.shortMessage || errorWithFallback?.message || "Bilinmeyen bir hata oluştu";
      alert(`İşlem iptal edildi veya başarısız: ${errorMessage}`);
    }
  };

  const isProcessing = isWriting || isWaitingForTransaction || isSwitching;

  return (
    <Card className="overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-300 bg-card/50 backdrop-blur">
      <div className="relative aspect-square w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        {isConnected && hasAccess && (
          <Badge className="absolute top-3 right-3 bg-green-500 hover:bg-green-600">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Owned
          </Badge>
        )}
      </div>
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-bold">{title}</CardTitle>
          <span className="text-primary font-mono font-bold">{price} MON</span>
        </div>
        <CardDescription className="line-clamp-2 mt-2">
          {description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto pt-4">
        {isConnected ? (
          hasAccess ? (
            <Button className="w-full bg-secondary text-secondary-foreground" asChild>
              <a href={`/game/${id}`}>Launch Game</a>
            </Button>
          ) : (
            <Button
              className="w-full"
              onClick={handleBuy}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Buy Now
                </>
              )}
            </Button>
          )
        ) : (
          <Button variant="outline" className="w-full" disabled>
            <Lock className="w-4 h-4 mr-2" />
            Connect to Buy
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}