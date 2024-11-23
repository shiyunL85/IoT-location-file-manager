const { Web3 } = require('web3');
const HttpProvider = require('web3-providers-http').HttpProvider;  // 确保导入 HttpProvider 构造函数

const config = {
  rpcUrl: 'https://mainnet.infura.io/v3/9d2f3d703bd649dda53930d26d5816d6'  // 这里替换为实际的 RPC URL
};


const web3 = new Web3(new HttpProvider(config.rpcUrl));

web3.eth.getBlockNumber()
  .then(blockNumber => {
    console.log("Latest block number:", blockNumber);
  })
  .catch(error => {
    console.error("Error connecting to the blockchain:", error);
  });