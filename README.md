# GeoChainDrive

**Location-aware file management for public IPFS and Ethereum.**

GeoChainDrive organizes files by the city they were uploaded from. File contents are pinned through Pinata, and a Solidity contract records the filename, content identifier (CID), city, and block timestamp for each wallet. The React client uses MetaMask to read records and sign changes, so it can run on a static host.

[Quickstart](#quickstart) · [Architecture](#architecture) · [Development](#development) · [Security and privacy](#security-and-privacy)

## Features

- Browse files by city and filter by name, city, or upload date.
- Retrieve files through a public IPFS gateway with their original filenames.
- Remove entries by stable record ID. Reordering the on-chain list leaves the remaining IDs intact.
- Retry a rejected wallet transaction with the CID already returned by Pinata while the file selection stays open.

## Quickstart

Use Node.js and npm, a browser with MetaMask, and an EVM deployment. Local development was verified with Node.js 22, npm 10, and Anvil. Bring a Pinata JWT with file-write permission to enable uploads.

### Deploy the contract

Start Anvil in a separate terminal. Anvil and Cast are included in [Foundry](https://www.getfoundry.sh/).

```sh
anvil --host 127.0.0.1 --chain-id 31337
```

From the repository root, replace the placeholder with a funded address printed by Anvil and deploy the included bytecode.

```sh
DEPLOYER_ADDRESS=0xYOUR_ANVIL_ACCOUNT_ADDRESS
cast send --rpc-url http://127.0.0.1:8545 \
  --from "$DEPLOYER_ADDRESS" --unlocked \
  --create "0x$(cat build/contract_UserInfoManager_sol_UserFileManager.bin)"
```

Copy `contractAddress` from the receipt. Add the local network to MetaMask with RPC URL `http://127.0.0.1:8545` and chain ID `31337`, then import one of Anvil's local test accounts. Anvil's default keys are publicly known and suitable only for local testing.

### Start the client

```sh
npm ci --prefix ipfs-file-manager
cp ipfs-file-manager/.env.example ipfs-file-manager/.env.local
```

Edit `ipfs-file-manager/.env.local` with the deployment values.

| Variable | Value |
| --- | --- |
| `REACT_APP_CHAIN_ID` | Decimal chain ID. The local example uses `31337`. |
| `REACT_APP_CONTRACT_ADDRESS` | Address of `UserFileManager` on that chain. |

```sh
npm --prefix ipfs-file-manager start
```

Open [localhost:3000](http://localhost:3000) and select **Connect MetaMask**. Use the same chain in your wallet and client configuration. Restart the development server after changing either environment variable.

### Upload a file

Generate a signed upload URL in a Bash-compatible terminal from the repository root.

```sh
printf 'Pinata JWT: '
read -rs pinata_jwt
printf '\n'
PINATA_JWT="$pinata_jwt" node scripts/create-upload-url.mjs
unset pinata_jwt
```

The helper prints a URL with a five-minute lifetime. Select a file, paste the URL into **Pinata signed upload URL**, and select **Upload File**. Allow browser location access or enter a city manually when prompted, then confirm the registration transaction in MetaMask. The list refreshes when the transaction confirms. [Pinata signed upload documentation](https://docs.pinata.cloud/files/uploading-files#client-side-uploads)

## Architecture

```mermaid
flowchart LR
    CLI["Upload URL helper"] -->|"JWT-authenticated URL request"| Pinata
    CLI -.->|"Short-lived upload URL"| Browser["GeoChainDrive browser client"]
    Browser -->|"File and signed URL"| Pinata
    Pinata -->|"Content addressed by CID"| IPFS[("Public IPFS")]
    Browser -->|"Read and sign"| Wallet["MetaMask"]
    Wallet -->|"RPC and signed transactions"| Contract["UserFileManager on EVM"]
    Browser -->|"Download by CID"| Gateway["Public IPFS gateway"]
    Gateway --> IPFS
```

A CID identifies the file contents. A record ID identifies an entry within the wallet's list, so separate entries can reference the same CID. The client submits metadata after Pinata returns the CID. The registry uses the block timestamp as the upload time. Account or network changes cause the client to reload the active wallet's records.

The current deployment exposes an ID-based interface for writes. If the client points to a legacy deployment with the original list interface, it supports browsing and downloading in read-only mode. Deploying a new contract creates a separate list at its new address.

## Development

Run these commands from the repository root.

```sh
CI=true npm --prefix ipfs-file-manager test -- --watchAll=false --runInBand
npm --prefix ipfs-file-manager run build
```

The production client is written to `ipfs-file-manager/build/` and can be served as a static site. Set the chain ID and contract address before building. The project includes tests for wallet switching, upload retry behavior, and IPFS gateway errors.

After editing the Solidity source, regenerate the deployment artifacts and sync the ABI used by the browser.

```sh
npx --yes --package solc@0.8.28 solcjs --bin --abi --optimize \
  -o build contract/UserInfoManager.sol
cp build/contract_UserInfoManager_sol_UserFileManager.abi ipfs-file-manager/public/
```

| Path | Purpose |
| --- | --- |
| [`contract/UserInfoManager.sol`](contract/UserInfoManager.sol) | Wallet-scoped file registry |
| [`build/`](build/) | Compiled contract ABI and deployment bytecode |
| [`ipfs-file-manager/`](ipfs-file-manager/) | React client, public ABI, and browser tests |
| [`scripts/create-upload-url.mjs`](scripts/create-upload-url.mjs) | Local helper for short-lived Pinata upload URLs |

## Security and privacy

- **Uploads are public.** Files are uploaded without encryption. Use public test data even when the contract runs locally. On public networks, filenames, cities, CIDs, and timestamps are public contract data.
- **Location data.** If you grant browser location access, the client sends coordinates to OpenStreetMap Nominatim to resolve a city. You can also enter the city manually. The client caches the city locally for up to 30 minutes.
- **Credentials stay outside the client build.** Keep the Pinata JWT in your terminal and share a signed upload URL only with its intended uploader. Rotate credentials previously used by the prototype and migrate assets or permissions held by its deployment wallet.
- **Removing a record updates the active list.** Chain history, Pinata pins, and copies held by IPFS peers can remain accessible.
