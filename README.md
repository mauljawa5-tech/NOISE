# $NOISE — The Attention Economy Protocol

Futuristic Web3 landing page for **$NOISE** with real wallet connect, heavy motion, and English UI.

## Stack

- React + Vite
- RainbowKit + wagmi + viem (wallet connect)
- Framer Motion (section animations)
- Canvas particle field + audio waveforms
- Primary color `#C6F700`

## Setup

```bash
npm install
cp .env.example .env
# set VITE_WALLETCONNECT_PROJECT_ID from https://cloud.walletconnect.com
npm run dev
```

## Wallet Connect

- **MetaMask / injected** works out of the box
- **WalletConnect / Coinbase / mobile** need a free project ID:

```env
VITE_WALLETCONNECT_PROJECT_ID=your_project_id
```

Default networks: **Base**, **Ethereum**, **Sepolia**.

Optional Robinhood Chain (when RPC is public):

```env
VITE_ROBINHOOD_CHAIN_ID=...
VITE_ROBINHOOD_RPC_URL=https://...
VITE_ROBINHOOD_EXPLORER=https://...
```

## Deploy (Vercel)

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo in the Vercel dashboard and set env vars there.

Build command: `npm run build`  
Output: `dist`

## Scripts

```bash
npm run dev      # local
npm run build    # production
npm run preview  # preview dist
```
