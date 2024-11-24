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

// 初始化以太坊提供商
const web3Provider = new ethers.providers.JsonRpcProvider(process.env.HOLESKY_RPC_URL); // 通过 .env 加载 RPC URL

// Express 应用
const app = express();
app.use(express.json()); // 解析 JSON 请求

// 获取 MetaMask 签名器
async function getSigner() {
    const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
    });
    const account = accounts[0];
    const signer = web3Provider.getSigner(account);
    return signer;
}

// 获取合约实例
async function getContract() {
    const signer = await getSigner();
    return new ethers.Contract(addr, ABI, signer);
}

// 添加 CID
async function addCID(cid) {
    try {
        const contract = await getContract();
        const tx = await contract.addCID(cid);
        await tx.wait();
        console.log("CID added successfully.");
    } catch (error) {
        console.error("Error adding CID:", error);
        throw error;
    }
}

// 更新 CID
async function updateCID(newCid) {
    try {
        const contract = await getContract();
        const tx = await contract.updateCID(newCid);
        await tx.wait();
        console.log("CID updated successfully.");
    } catch (error) {
        console.error("Error updating CID:", error);
        throw error;
    }
}

// 获取 CID
async function getCID() {
    try {
        const contract = await getContract();
        const cid = await contract.getCID();
        console.log("Retrieved CID:", cid);
        return cid;
    } catch (error) {
        console.error("Error retrieving CID:", error);
        throw error;
    }
}

// 删除 CID
async function removeCID() {
    try {
        const contract = await getContract();
        const tx = await contract.removeCID();
        await tx.wait();
        console.log("CID removed successfully.");
    } catch (error) {
        console.error("Error removing CID:", error);
        throw error;
    }
}

// 测试调用合约功能
async function testContractFunctions() {
    try {
        console.log("Adding CID...");
        await addCID("QmTestCID12345");

        console.log("Getting CID...");
        const retrievedCID = await getCID();
        console.log("Retrieved CID:", retrievedCID);

        console.log("Updating CID...");
        await updateCID("QmUpdatedCID67890");

        console.log("Removing CID...");
        await removeCID();
    } catch (error) {
        console.error("Error during contract function tests:", error);
    }
}

// 运行测试
testContractFunctions();