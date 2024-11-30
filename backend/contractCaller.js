import fs from 'fs';
import Web3 from 'web3';
import dotenv from 'dotenv';

// 加载 .env 配置
dotenv.config();

// 配置合约 ABI 和地址
const ABI = JSON.parse(fs.readFileSync('build/contract_UserInfoManager_sol_UserInformation.abi', 'utf8'));
const addr = "0xa306518b9835b279d83e55cc7bf699d7acd5a53b"; // 合约地址

// 配置 Web3 和合约实例
const web3 = new Web3(new Web3.providers.HttpProvider(process.env.HOLESKY_RPC_URL));
const contract = new web3.eth.Contract(ABI, addr);

// 获取当前账户地址
async function getCurrentAccount() {
    try {
        const accounts = await web3.eth.getAccounts();
        if (accounts.length === 0) {
            throw new Error("No accounts found. Please connect to a wallet.");
        }
        return accounts[0];
    } catch (error) {
        console.error("Error getting account:", error);
        throw error;
    }
}

// 添加文件信息到合约
async function addFile(fileName, cid, location) {
    try {
        const account = await getCurrentAccount();
        const tx = await contract.methods.addFile(fileName, cid, location).send({
            from: account,
            gas: 3000000, // 设置合理的 gas 限制
        });
        console.log("File added successfully:", tx.transactionHash);
    } catch (error) {
        console.error("Error adding file:", error);
        throw error;
    }
}

// 获取用户的所有文件信息
async function getUserFiles() {
    try {
        const account = await getCurrentAccount();
        const files = await contract.methods.getUserFiles().call({ from: account });

        if (files.length === 0) {
            console.log("No files found for the current user.");
            return [];
        }

        files.forEach((file, index) => {
            console.log(`File ${index + 1}:`);
            console.log(`  Name: ${file.fileName}`);
            console.log(`  CID: ${file.cid}`);
            console.log(`  Upload Date: ${new Date(file.uploadDate * 1000).toLocaleString()}`);
            console.log(`  Location: ${file.location}`);
        });

        return files;
    } catch (error) {
        console.error("Error fetching user files:", error);
        throw error;
    }
}

// 示例：调用合约功能
(async () => {
    try {
        // 示例添加文件
        await addFile("example.txt", "QmExampleCID123", "New York, USA");

        // 示例获取用户文件
        const files = await getUserFiles();
        console.log("Fetched files:", files);
    } catch (error) {
        console.error("Error in contract interactions:", error);
    }
})();