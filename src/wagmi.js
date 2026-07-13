import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { http } from 'wagmi'
import { base, mainnet, sepolia } from 'wagmi/chains'
import { defineChain } from 'viem'

/**
 * Optional Robinhood Chain — set VITE_ROBINHOOD_CHAIN_ID + VITE_ROBINHOOD_RPC_URL
 * when public endpoints are available. Until then, Base is the primary network.
 */
export const robinhoodChain = defineChain({
  id: Number(import.meta.env.VITE_ROBINHOOD_CHAIN_ID || 999001),
  name: 'Robinhood Chain',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: {
      http: [import.meta.env.VITE_ROBINHOOD_RPC_URL || 'https://ethereum.publicnode.com'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Explorer',
      url: import.meta.env.VITE_ROBINHOOD_EXPLORER || 'https://etherscan.io',
    },
  },
})

const projectId =
  import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || '00000000000000000000000000000000'

const enableRobinhood = Boolean(import.meta.env.VITE_ROBINHOOD_RPC_URL)

const chains = enableRobinhood
  ? [base, mainnet, sepolia, robinhoodChain]
  : [base, mainnet, sepolia]

const transports = {
  [base.id]: http(),
  [mainnet.id]: http(),
  [sepolia.id]: http(),
}

if (enableRobinhood) {
  transports[robinhoodChain.id] = http(import.meta.env.VITE_ROBINHOOD_RPC_URL)
}

export const config = getDefaultConfig({
  appName: '$NOISE — Attention Economy',
  projectId,
  chains,
  transports,
  ssr: false,
})
