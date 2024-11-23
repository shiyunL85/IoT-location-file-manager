import fs from 'fs';
import Web3 from 'web3';
import dotenv from 'dotenv';
import express from 'express';
import { ethers } from 'ethers'; // 替代 require("ethers")

// 加载 .env 配置
dotenv.config();

// 读取 ABI 文件并配置合约地址
const ABI = JSON.parse(fs.readFileSync('build/contract_UserCIDManager_sol_UserInformation.abi', 'utf8'));
const addr = "0x154cf851d2894d0a99ecb63be0f443c1f2de9305"; // 合约地址

// 创建 Express 应用
const app = express();
app.use(express.json()); // 解析 JSON 请求

// 初始化以太坊提供商
const web3Provider = new ethers.providers.JsonRpcProvider(process.env.HOLESKY_RPC_URL); // 通过 .env 加载 RPC URL
const contractInstance = new ethers.Contract(addr, ABI, web3Provider.getSigner()); // 合约实例

// 获取 MetaMask 当前账户
async function getAccount() {
    try {
        // 请求 MetaMask 账户
        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts",
        });
        const account = accounts[0];
        console.log("Connected account:", account);
        return account;
    } catch (error) {
        console.error("Could not connect to MetaMask:", error);
        throw new Error("MetaMask connection failed.");
    }
}

// 添加或更新 CID
async function addCID(cidToAdd) {
    try {
        if (Web3.utils.isHexStrict(cidToAdd)) {
            // 添加 CID
            const tx = await contractInstance.addCID(Web3.utils.hexToUtf8(cidToAdd));
            await tx.wait();
            console.log("Added new user's information.");
        } else {
            console.log("CID format invalid or existing CID provided.");
            const cidToUpdate = ethers.utils.toUtf8String(cidToAdd);
            const tx = await contractInstance.updateCID(cidToUpdate);
            await tx.wait();
            console.log("Updated user's information.");
        }
    } catch (error) {
        console.error("Error updating or adding CID:", error);
        throw error;
    }
}

// 添加 CID 的 API 端点
app.post("/add_cid", async (req, res) => {
    const { cidToStore } = req.body;
    if (!cidToStore) {
        return res.status(400).json({ message: "CID is required." });
    }

    try {
        await addCID(cidToStore);
        res.status(200).json({ message: "CID processed successfully." });
    } catch (error) {
        res.status(500).json({ message: "Failed to process CID.", error: error.message });
    }
});

// 启动服务
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// 主入口
async function main() {
    try {
        const account = await getAccount();
        console.log(`Using account: ${account}`);
    } catch (error) {
        console.error("Error in main function:", error);
    }
}

main();