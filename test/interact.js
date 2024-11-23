import Web3 from 'web3';
import fs from 'fs';
import dotenv from 'dotenv';

// Infura 的 Holesky 网络地址
const holeskyUrl = process.env.HOLESKY_URL;
const web3 = new Web3(new Web3.providers.HttpProvider(holeskyUrl));

// 合约地址和私钥
const contractAddress = '0x9b9323b8f6dedc6b6d21cb578de5343f7d285d70';
const privateKey = process.env.PRIVATE_KEY;

// 读取并解析 ABI 文件
const contractABI = JSON.parse(fs.readFileSync('./build/Demo_sol_Demo.abi', 'utf8'));

// 创建合约实例
const contract = new web3.eth.Contract(contractABI, contractAddress);

// 调用 echo 方法并监听 Echo 事件
async function callEchoFunction(message) {
    try {
        const account = web3.eth.accounts.privateKeyToAccount(privateKey);
        web3.eth.accounts.wallet.add(account);
        web3.eth.defaultAccount = account.address;

        // 设置交易参数
        const tx = contract.methods.echo(message);
        const gas = await tx.estimateGas({ from: account.address });
        const gasPrice = await web3.eth.getGasPrice();

        // 发送交易
        const receipt = await tx.send({
            from: account.address,
            gas,
            gasPrice
        });

        console.log(`Transaction successful with hash: ${receipt.transactionHash}`);
        
        // 监听 Echo 事件
        contract.events.Echo({ fromBlock: 'latest' })
            .on('data', (event) => {
                console.log('Echo event received:', event.returnValues.message);
            })
            .on('error', (error) => {
                console.error('Error in event listener:', error);
            });
        
    } catch (error) {
        console.error('Failed to call echo function:', error);
    }
}

// 发送消息并监听事件
callEchoFunction('Hello, Holesky!');