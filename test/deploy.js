import Web3 from 'web3';
import dotenv from 'dotenv';
import fs from 'fs';
dotenv.config();

// 初始化Web3实例
const web3 = new Web3(new Web3.providers.HttpProvider(process.env.INFURA_RPC_URL));

// 获取私钥并初始化账户
const privateKey = process.env.PRIVATE_KEY;
const account = web3.eth.accounts.privateKeyToAccount(privateKey);
web3.eth.accounts.wallet.add(account);

async function deployContract() {
    try {
        // 读取字节码并添加 "0x" 前缀
        const bytecode = '0x' + fs.readFileSync('build/contract_UserInfoManager_sol_UserFileManager.bin').toString();
        const gasEstimate = await web3.eth.estimateGas({ data: bytecode });

        // 获取当前 gas 价格信息
        const gasPrice = await web3.eth.getGasPrice();

        // 创建交易对象，设置 gas 费率
        const tx = {
            from: account.address,
            data: bytecode,
            gas: gasEstimate,
            maxFeePerGas: parseInt(gasPrice) + 1000000000, // baseFee + 1 gwei
            maxPriorityFeePerGas: 1000000000, // 1 gwei
        };

        // 签署交易
        const signedTx = await web3.eth.accounts.signTransaction(tx, privateKey);

        // 发送签名的交易
        const receipt = await web3.eth.sendSignedTransaction(signedTx.rawTransaction);
        console.log('Contract deployed at address:', receipt.contractAddress);
    } catch (error) {
        console.error('Failed to deploy contract:', error);
    }
}

deployContract();