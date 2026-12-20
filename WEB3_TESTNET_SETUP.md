# SPACE IMPACT Web3 testnet setup

This repository contains an early, **testnet-only** Web3 integration.

## Current status

- Game remains playable without a wallet.
- The Crypto panel can request a MetaMask-compatible wallet connection.
- The network switch targets Ethereum Sepolia (chain ID 11155111).
- The panel can read an SPI ERC-20 balance after a test contract address is entered.
- `contracts/SpaceImpactToken.sol` is a capped, owner-mintable SPI token starter contract.
- **No token contract is deployed by this repository.** No real SPI rewards, USDC payments, NFT purchases, or withdrawals are active.

## Deploy SPI to Sepolia (test token only)

Use a wallet you control. Never share a seed phrase or private key with anyone, including this project.

1. Install/open MetaMask and create a separate test wallet. Keep real funds out of it.
2. Switch MetaMask to **Sepolia**. Obtain Sepolia test ETH only from a reputable Sepolia faucet linked by the official Ethereum developer documentation.
3. Open [Remix IDE](https://remix.ethereum.org/) and create a file named `SpaceImpactToken.sol`.
4. Copy the complete source from `contracts/SpaceImpactToken.sol`.
5. In Remix, compile with Solidity compiler **0.8.20** or a compatible 0.8.x compiler.
6. In Deploy & Run Transactions, choose **Injected Provider - MetaMask** and confirm the wallet is on Sepolia.
7. Deploy `SpaceImpactToken`. Confirm the deployment in MetaMask. This creates a testnet token only.
8. Copy the deployed contract address from Remix.
9. Open the game, tap **CRYPTO**, connect the same wallet, switch to Sepolia, paste the contract address into the SPI field, then tap **CHECK SPI BALANCE**.

The deployer wallet becomes the token owner. Only that wallet can mint, up to the 100,000,000 SPI cap. Keep owner control secure. Do not mint or promise rewards until token distribution, eligibility rules, funding, and abuse prevention have been designed.

## Important security and product limitations

- This starter contract is **not audited** and must not be treated as production-ready.
- The browser game must never contain a seed phrase, private key, or server secret.
- The current SPI token contract is not a reward-claim system. A secure reward flow needs server-side validation, anti-cheat controls, rate limits, and a separate claim contract or carefully controlled mint process.
- USDC purchases are intentionally disabled. Before enabling purchases, choose a supported chain and verify the official USDC contract for that chain; build and audit a shop contract that checks payments and delivers items safely.
- Testnet tokens have no intended monetary value. Do not ask players to pay real money during testing.
- Public launch requires independent smart-contract/security review and review of applicable laws and platform rules.

## Suggested next implementation stages

1. Deploy SPI on Sepolia and enter the public contract address in the game.
2. Add a secure, server-verified mission reward/claim flow.
3. Add a testnet-only USDC checkout and item delivery contract after security review.
4. Consider mainnet only after audits, legal review, and a transparent token/reward policy.
