import { useMemo, useState } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets';
import '@solana/wallet-adapter-react-ui/styles.css';

import { RegistroVenta } from './components/RegistroVenta';
import { Certificados } from './components/Certificados';

export function App() {
  const endpoint = 'https://api.devnet.solana.com';
  const wallets = useMemo(() => [new PhantomWalletAdapter(), new SolflareWalletAdapter()], []);

  const [vista, setVista] = useState<'ventas' | 'certificados'>('ventas');
  const [metadataUri, setMetadataUri] = useState('');
  const [collectionAddress, setCollectionAddress] = useState('');

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <div style={{ maxWidth: '680px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h1>Registro de Ventas + NFTs</h1>
              <WalletMultiButton />
            </header>

            <nav style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem' }}>
              <button onClick={() => setVista('ventas')}>Registro de Ventas</button>
              <button onClick={() => setVista('certificados')}>Certificados NFT</button>
            </nav>

            {vista === 'ventas' ? (
              <RegistroVenta
                metadataUri={metadataUri}
                collectionAddress={collectionAddress}
              />
            ) : (
              <Certificados
                metadataUri={metadataUri}
                setMetadataUri={setMetadataUri}
                collectionAddress={collectionAddress}
                setCollectionAddress={setCollectionAddress}
              />
            )}
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;