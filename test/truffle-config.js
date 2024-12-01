require('dotenv').config();
const HDWalletProvider = require('@truffle/hdwallet-provider');

// 使用环境变量
const infuraUrl = process.env.INFURA_PROJECT_URL;
const privateKey = process.env.PRIVATE_KEY;

module.exports = {
  networks: {
    goerli: {
      provider: () => new HDWalletProvider(privateKey, infuraUrl),
      network_id: 5,       // Goerli 测试网络 ID
      gas: 5500000,        // Gas limit
      confirmations: 2,    // 等待多少个确认
      timeoutBlocks: 200,  // 等待多少个区块的时间
      skipDryRun: true     // 跳过 Dry Run 部署
    },
    // 可以添加更多网络配置
  },
  compilers: {
    solc: {
      version: "0.8.0"    // 选择与合约匹配的 Solidity 编译器版本
    }
  }
};