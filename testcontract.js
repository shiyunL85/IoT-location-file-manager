import { ethers } from "ethers";
import fs from "fs";
import dotenv from "dotenv";

// 加载 .env 配置
dotenv.config();

// 合约 ABI 和地址
const ABI = JSON.parse(fs.readFileSync("build/contract_UserInfoManager_sol_UserFileManager.abi", "utf8"));
const CONTRACT_ADDRESS = "0x79781f3dcf60d9a1113027add8997e4f1df04418"; // 替换为实际的合约地址

// RPC 和钱包私钥
const RPC_URL = process.env.INFURA_RPC_URL; // Holesky 测试链的 RPC URL
const PRIVATE_KEY = process.env.PRIVATE_KEY; // 部署者或测试账户的私钥

// 初始化提供商和钱包
const provider = new ethers.JsonRpcProvider(RPC_URL);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

// 创建合约实例
const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

async function testContract() {
  try {
    console.log("Starting contract tests...");

    // **1. 添加文件**
    console.log("Adding a file...");
    const addTx = await contract.addFile("test_file.txt", "QmExampleCID123", "New York");
    console.log("Transaction hash for addFile:", addTx.hash);

    // 等待交易完成
    await addTx.wait();
    console.log("File added successfully!");

    // **2. 获取用户的所有文件信息**
    console.log("Fetching user files...");
    const [names, timestamps, cids, locations] = await contract.getUserFiles();

    const files = names.map((name, index) => ({
        name,
        cid: cids[index],
        uploadDate: new Date(Number(timestamps[index]) * 1000).toISOString(), // 转换时间戳
        location: locations[index],
    }));

    console.log("User files:", files);

    // **3. 删除文件**
    if (files.length > 0) {
      console.log("Removing the first file...");
      const removeTx = await contract.removeFile(0); // 删除第一个文件
      console.log("Transaction hash for removeFile:", removeTx.hash);

      await removeTx.wait();
      console.log("File removed successfully!");
    } else {
      console.log("No files to remove.");
    }
  } catch (error) {
    console.error("Error during contract tests:", error);
  }
}

// 执行测试
testContract();