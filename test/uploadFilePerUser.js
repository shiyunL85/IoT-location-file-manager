import PinataSDK from '@pinata/sdk';
import fs from 'fs';
import axios from 'axios';
import { pinataConfig } from '../config.js';

const pinata = new PinataSDK(pinataConfig.apiKey, pinataConfig.apiSecret);

async function uploadFile(filePath, userAddress) {
    try {
        // 生成用户文件夹名称
        const userFolderName = `User_${userAddress}`;
        
        const readableStreamForFile = fs.createReadStream(filePath);

        const options = {
            pinataMetadata: {
                name: `${userFolderName}_File`, // 文件命名为用户文件夹内的文件
                keyvalues: {
                    userFolder: userFolderName // 用于在Pinata的MetaData中标识用户文件夹
                }
            },
            pinataOptions: {
                cidVersion: 0,
            }
        };

        // 上传文件到 Pinata
        const result = await pinata.pinFileToIPFS(readableStreamForFile, options);
        console.log(`File uploaded to Pinata under user folder ${userFolderName} with CID:`, result.IpfsHash);

        // 上传成功后立即下载文件
        await downloadFile(result.IpfsHash);
    } catch (error) {
        console.error('Failed to upload file to Pinata:', error);
    }
}

async function downloadFile(cid) {
    try {
        const url = `https://gateway.pinata.cloud/ipfs/${cid}`;
        const response = await axios.get(url, { responseType: 'stream' });
        
        const outputPath = `downloaded_${cid}`;
        const writer = fs.createWriteStream(outputPath);

        response.data.pipe(writer);

        writer.on('finish', () => {
            console.log(`File downloaded successfully as ${outputPath}`);
        });

        writer.on('error', (error) => {
            console.error('Failed to save file:', error);
        });
    } catch (error) {
        console.error('Failed to download file:', error);
    }
}

(async () => {
    const userAddress = '0x1234...'; // 假设的用户钱包地址，应该通过真实连接获得
    const filePath = './example.txt';
    
    // 上传文件到用户文件夹，并在上传后下载
    await uploadFile(filePath, userAddress);
})();