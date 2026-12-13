# GeoChainDrive Web Client

The browser client uses React, Ant Design, and ethers.js. It connects to MetaMask, uploads to public IPFS through Pinata, and reads file records from the configured EVM deployment.

For initial setup, contract deployment, and signed uploads, see the [project quickstart](../README.md#quickstart). The client uses the chain ID and contract address from [`.env.example`](.env.example) copied to `.env.local`.

Run `npm start` from this directory to start the development server, `npm test` to run tests, and `npm run build` to generate static assets in `build/`.
