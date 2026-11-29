import type { WalletContextState } from '@solana/wallet-adapter-react';
import { emitirCertificadoNFT } from './certificadoCore';

export async function evaluarYEmitirReconocimiento(
  wallet: WalletContextState,
  clienteWallet: string,
  totalCompras: number,
  metadataUri: string,
  collectionAddress?: string
): Promise<{ emitido: boolean; mensaje: string; assetId?: string }> {
  // Meta: 1ra compra o múltiplos de 3 compras
  if (totalCompras === 1 || totalCompras % 3 === 0) {
    const titulo = `Reconocimiento por ${totalCompras} compra(s)`;
    const assetId = await emitirCertificadoNFT(
      wallet,
      clienteWallet,
      titulo,
      metadataUri,
      collectionAddress
    );

    return {
      emitido: true,
      mensaje: `¡Meta alcanzada (${totalCompras} compras)! Certificado NFT emitido: ${assetId}`,
      assetId,
    };
  }

  return {
    emitido: false,
    mensaje: `Venta registrada. El cliente lleva ${totalCompras} compra(s).`,
  };
}