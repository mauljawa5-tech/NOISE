import { ConnectButton } from '@rainbow-me/rainbowkit'
import './ConnectWallet.css'

/**
 * Real wallet connect via RainbowKit (MetaMask, WalletConnect, Coinbase, etc.)
 */
export default function ConnectWallet({ className = '', label = 'Connect Wallet' }) {
  return (
    <div className={`connect-wallet ${className}`}>
      <ConnectButton.Custom>
        {({
          account,
          chain,
          openAccountModal,
          openChainModal,
          openConnectModal,
          authenticationStatus,
          mounted,
        }) => {
          const ready = mounted && authenticationStatus !== 'loading'
          const connected =
            ready &&
            account &&
            chain &&
            (!authenticationStatus || authenticationStatus === 'authenticated')

          return (
            <div
              {...(!ready && {
                'aria-hidden': true,
                style: {
                  opacity: 0,
                  pointerEvents: 'none',
                  userSelect: 'none',
                },
              })}
            >
              {(() => {
                if (!connected) {
                  return (
                    <button
                      type="button"
                      onClick={openConnectModal}
                      className="btn btn-primary connect-btn"
                    >
                      {label}
                    </button>
                  )
                }

                if (chain.unsupported) {
                  return (
                    <button
                      type="button"
                      onClick={openChainModal}
                      className="btn btn-outline connect-btn connect-btn-warn"
                    >
                      Wrong network
                    </button>
                  )
                }

                return (
                  <div className="connect-connected">
                    <button
                      type="button"
                      onClick={openChainModal}
                      className="connect-chain"
                      title={chain.name}
                    >
                      {chain.hasIcon && chain.iconUrl ? (
                        <img
                          alt={chain.name ?? 'Chain'}
                          src={chain.iconUrl}
                          style={{ background: chain.iconBackground }}
                        />
                      ) : (
                        <span className="chain-dot" />
                      )}
                      <span className="chain-name">{chain.name}</span>
                    </button>
                    <button
                      type="button"
                      onClick={openAccountModal}
                      className="btn btn-primary connect-btn connect-account"
                    >
                      {account.displayName}
                      {account.displayBalance ? ` · ${account.displayBalance}` : ''}
                    </button>
                  </div>
                )
              })()}
            </div>
          )
        }}
      </ConnectButton.Custom>
    </div>
  )
}
