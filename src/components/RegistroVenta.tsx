import { useState } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { Program, AnchorProvider, BN } from '@coral-xyz/anchor';
import { PublicKey, SystemProgram } from '@solana/web3.js';
import idl from '../idl/idl.json';
import { evaluarYEmitirReconocimiento } from '../solana/reconocimientos';

interface Props {
  metadataUri: string;
  collectionAddress: string;
}

export function RegistroVenta({ metadataUri, collectionAddress }: Props) {
  const { connection } = useConnection();
  const wallet = useWallet();

  const [clienteAddress, setClienteAddress] = useState('');
  const [producto, setProducto] = useState('');
  const [monto, setMonto] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [mensajeReconocimiento, setMensajeReconocimiento] = useState('');

  const ejecutarVenta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wallet.publicKey || !wallet.signTransaction) {
      setMensaje('Conecta tu wallet primero.');
      return;
    }

    try {
      setCargando(true);
      setMensaje('');
      setMensajeReconocimiento('');

      const provider = new AnchorProvider(connection, wallet as any, {
        commitment: 'confirmed',
      });
      const program = new Program(idl as any, provider);

      const clientePubkey = new PublicKey(clienteAddress.trim());
      const [perfilPda] = PublicKey.findProgramAddressSync(
        [Buffer.from('perfil'), clientePubkey.toBuffer()],
        program.programId
      );

      // 1. Registrar venta on-chain
      await program.methods
        .registrarVenta(producto, new BN(Number(monto)))
        .accounts({
          perfilCliente: perfilPda,
          cliente: clientePubkey,
          vendedor: wallet.publicKey,
          systemProgram: SystemProgram.programId,
        })
        .rpc();

      // 2. Consultar total de compras acumuladas del cliente
      const perfilData: any = await (program.account as any).perfilCliente.fetch(perfilPda);
      const totalCompras = perfilData.totalCompras.toNumber();

      setMensaje(`Operación confirmada: ${producto} ($${monto}) registrado.`);

      // 3. Evaluar meta y emitir certificado NFT con Metaplex Core
      if (metadataUri) {
        const resNft = await evaluarYEmitirReconocimiento(
          wallet,
          clientePubkey.toBase58(),
          totalCompras,
          metadataUri,
          collectionAddress || undefined
        );
        setMensajeReconocimiento(resNft.mensaje);
      }
    } catch (err: any) {
      console.error(err);
      setMensaje(`Error: ${err.message || 'No se pudo completar la operación'}`);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ border: '1px solid #444', padding: '1.5rem', borderRadius: '8px' }}>
      <h2>Registrar Venta</h2>
      <form onSubmit={ejecutarVenta} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="text"
          placeholder="Wallet del cliente (Base58)"
          value={clienteAddress}
          onChange={(e) => setClienteAddress(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Producto vendido"
          value={producto}
          onChange={(e) => setProducto(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Importe"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          required
        />
        <button type="submit" disabled={cargando || !wallet.connected}>
          {cargando ? 'Procesando...' : 'Registrar Venta'}
        </button>
      </form>

      {mensaje && <p style={{ marginTop: '12px', color: '#4ade80' }}><strong>{mensaje}</strong></p>}
      {mensajeReconocimiento && (
        <p style={{ marginTop: '8px', color: '#38bdf8' }}><strong>{mensajeReconocimiento}</strong></p>
      )}
    </div>
  );
}