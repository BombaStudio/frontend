import { Navbar } from "@/components/Navbar";
import { GameCard } from "@/components/GameCard";
import { GAMES } from "@/lib/constants";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-8">
        <section className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
            Welcome to Monadistan
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover, buy, and play the best games on the most performant L1. 
            All your games are owned by you on the Monad Testnet.
          </p>
        </section>

        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Featured Games</h2>
            <div className="h-px flex-1 bg-border mx-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {GAMES.map((game) => (
              <GameCard key={game.id} {...game} />
            ))}
          </div>
        </section>

        <section className="mt-20 py-16 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-secondary/30">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
              <span className="text-primary font-bold text-xl">1</span>
            </div>
            <h3 className="text-lg font-bold mb-2">Connect Wallet</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">Use MetaMask to connect to Monad Testnet.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-secondary/30">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
              <span className="text-primary font-bold text-xl">2</span>
            </div>
            <h3 className="text-lg font-bold mb-2">Buy with MON</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">Purchase games using native MON tokens on testnet.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-secondary/30">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
              <span className="text-primary font-bold text-xl">3</span>
            </div>
            <h3 className="text-lg font-bold mb-2">Full Ownership</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">Your games are assets tied to your wallet address.</p>
          </div>
        </section>
      </div>

      <footer className="border-t py-8 bg-muted/50">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2026 Monadistan. Built for Monad Hackathon.</p>
        </div>
      </footer>
    </main>
  );
}
