# Solana Loyalty Mint

Sistema de registro de ventas descentralizado en **Solana (Devnet)** que automatiza la fidelización de clientes mediante la emisión de **certificados y medallas NFT** con **Metaplex Core** al alcanzar metas de compra.

---

## Descripción

**Solana Loyalty Mint** integra un programa inteligente desarrollado en **Rust (Anchor)** con una interfaz web en **React + TypeScript**. Cada venta registrada actualiza el historial on-chain del cliente en una **PDA** (*Program Derived Address*); al cumplirse las condiciones de recompensa, la aplicación firma y transfiere un activo digital único directamente a la wallet del comprador.

---

## Funcionalidades

* **Registro de ventas on-chain:** Almacena producto, monto acumulado y conteo de compras por cliente en Solana Devnet.
* **Emisión automática de recompensas NFT:** Genera certificados digitales mediante **Metaplex Core** y **Umi** al completar hitos de compra (primera compra o múltiplos de 3 compras).
* **Gestión de colecciones y metadata:** Permite vincular una colección base y metadata alojada de forma pública.
* **Explorador de certificados:** Consulta en tiempo real los NFTs emitidos a cualquier wallet y enlaza directamente con el explorador oficial de Metaplex en Devnet.

---

## Arquitectura y tecnologías

| Capa | Tecnología |
| :--- | :--- |
| **Smart Contract** | Rust, Anchor Framework (Solana Devnet) |
| **Estándar NFT** | Metaplex Core (`@metaplex-foundation/mpl-core`) + Umi |
| **Frontend** | React, TypeScript, Vite |
| **Conexión Web3** | `@solana/web3.js`, Solana Wallet Adapter (Phantom / Solflare) |

---

## Información de despliegue (Devnet)

* **Red:** Solana Devnet
* **Program ID:** `REEMPLAZA_CON_TU_PROGRAM_ID`
* **Metadata URI:** `REEMPLAZA_CON_TU_URL_RAW_DE_METADATA_JSON`

---

## Estructura del repositorio

```text
solana-loyalty-mint/
├── program/
│   └── lib.rs                   # Smart contract en Anchor (Rust)
├── src/
│   ├── idl/
│   │   └── idl.json             # Interfaz IDL del programa desplegado
│   ├── solana/
│   │   ├── certificadoCore.ts   # Minteo y consulta con Metaplex Core + Umi
│   │   └── reconocimientos.ts   # Reglas de metas de compra
│   ├── components/
│   │   ├── RegistroVenta.tsx    # Formulario de registro y emisión de NFT
│   │   └── Certificados.tsx     # Configuración de colección y galería
│   └── App.tsx
├── vite.config.ts
└── package.json
