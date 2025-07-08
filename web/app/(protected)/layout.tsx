import { WalletGuard } from "@/components/wallet-guard";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <WalletGuard>
      <main className="w-full max-w-screen-xl mx-auto py-8">
        {children}
      </main>
    </WalletGuard>
  );
} 