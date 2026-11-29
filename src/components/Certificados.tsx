import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { crearColeccionNFT, obtenerCertificadosCliente } from '../solana/certificadoCore';

interface Props {
  metadataUri: string;
  setMetadataUri: (v: string) => void;
  collectionAddress: string;
  setCollectionAddress: (v: string) => void;
}

export function Certificados({
  metadataUri,
  setMetadataUri,
  collectionAddress,
  setCollectionAddress,
}: Props) {
  const wallet = useWallet();
  const [nombreColeccion, setNombreColeccion] = useState('Reconocimientos Tienda');
  const [walletConsulta, setWalletConsulta] = useState('');
  const [listaNfts, setListaNfts] = useState<any[]>([]);
  const [estado, setEstado] = useState('');

  const handleCrearColeccion = async () => {
    if (!wallet.connected || !metadataUri) return;
    try {
      setEstado('Creando colección en Metaplex Core...');
      const addr = await crearColeccionNFT(wallet, nombreColeccion, metadataUri);
      setCollectionAddress(addr);
      setEstado(`Colección creada: ${addr}`);
    } catch (e: any) {
      setEstado(`Error al crear colección: ${e.message}`);
    }
  };

  const handleBuscarNfts = async () => {
    if (!walletConsulta) return;
    try {
      setEstado('Consultando NFTs en Devnet...');
      const nfts = await obtenerCertificadosCliente(wallet, walletConsulta.trim());
      setListaNfts(nfts);
      setEstado(`Se encontraron ${nfts.length} certificado(s).`);
    } catch (e: any) {
      setEstado(`Error al consultar: ${e.message}`);
    }
  };

  return (
    <div style={{ border: '1px solid #444', padding: '1.5rem', borderRadius: '8px' }}>
      <h2>Configuración y Certificados NFT</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        <label>URI de Metadata (GitHub Raw JSON):</label>
        <input
          type="text"
          placeholder="https://raw.githubusercontent.com/.../metadata.json"
          value={metadataUri}
          onChange={(e) => setMetadataUri(e.target.value)}
        />

        <label>Nombre de Colección:</label>
        <input
          type="text"
          value={nombreColeccion}
          onChange={(e) => setNombreColeccion(e.target.value)}
        />
        <button onClick={handleCrearColeccion} disabled={!wallet.connected || !metadataUri}>
          Crear Colección Base (Opcional)
        </button>

        {collectionAddress && (
          <small>Collection Address guardada: <code>{collectionAddress}</code></small>
        )}
      </div>

      <hr />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
        <h3>Consultar Certificados de un Cliente</h3>
        <input
          type="text"
          placeholder="Wallet del cliente"
          value={walletConsulta}
          onChange={(e) => setWalletConsulta(e.target.value)}
        />
        <button onClick={handleBuscarNfts}>Buscar Certificados</button>

        {estado && <p>{estado}</p>}

        <ul>
          {listaNfts.map((nft) => (
            <li key={nft.address} style={{ marginBottom: '8px' }}>
              <strong>{nft.name}</strong> —{' '}
              <a
                href={`https://core.metaplex.com/explorer/${nft.address}?env=devnet`}
                target="_blank"
                rel="noreferrer"
              >
                Ver en Metaplex Explorer (Devnet)
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}