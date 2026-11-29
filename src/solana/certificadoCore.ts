import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import { walletAdapterIdentity } from '@metaplex-foundation/umi-signer-wallet-adapters';
import {
  mplCore,
  createCollection,
  create,
  fetchAssetsByOwner,
} from '@metaplex-foundation/mpl-core';
import { generateSigner, publicKey } from '@metaplex-foundation/umi';
import type { WalletContextState } from '@solana/wallet-adapter-react';

const RPC_DEVNET = 'https://api.devnet.solana.com';

export function getUmi(wallet: WalletContextState) {
  const umi = createUmi(RPC_DEVNET).use(mplCore());
  if (wallet.publicKey) {
    umi.use(walletAdapterIdentity(wallet));
  }
  return umi;
}

export async function crearColeccionNFT(
  wallet: WalletContextState,
  nombre: string,
  uri: string
) {
  const umi = getUmi(wallet);
  const collectionSigner = generateSigner(umi);

  await createCollection(umi, {
    collection: collectionSigner,
    name: nombre,
    uri,
  }).sendAndConfirm(umi);

  return collectionSigner.publicKey.toString();
}

export async function emitirCertificadoNFT(
  wallet: WalletContextState,
  clienteWallet: string,
  nombreNFT: string,
  uri: string,
  collectionAddress?: string
) {
  const umi = getUmi(wallet);
  const assetSigner = generateSigner(umi);

  await create(umi, {
    asset: assetSigner,
    name: nombreNFT,
    uri,
    owner: publicKey(clienteWallet),
    ...(collectionAddress
      ? { collection: { publicKey: publicKey(collectionAddress) } }
      : {}),
  }).sendAndConfirm(umi);

  return assetSigner.publicKey.toString();
}

export async function obtenerCertificadosCliente(
  wallet: WalletContextState,
  clienteWallet: string
) {
  const umi = getUmi(wallet);
  const assets = await fetchAssetsByOwner(umi, publicKey(clienteWallet));
  return assets.map((asset) => ({
    address: asset.publicKey.toString(),
    name: asset.name,
    uri: asset.uri,
  }));
}