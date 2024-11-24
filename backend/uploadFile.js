import PinataSDK from '@pinata/sdk';
import fs from 'fs'; // 用于文件系统操作
import axios from 'axios';
import { pinataConfig } from '../config.js';

const pinata = new PinataSDK(pinataConfig.apiKey, pinataConfig.apiSecret);

async function uploadFile(filePath) {
    try {
        const readableStreamForFile = fs.createReadStream(filePath); // 读取文件

        const options = {
            pinataMetadata: {
                name: 'MyFile', // 文件名称，可以根据需要更改
            },
            pinataOptions: {
                cidVersion: 0, // CID 版本，默认值为 0
            }
        };

        // 上传文件到 Pinata
        const result = await pinata.pinFileToIPFS(readableStreamForFile, options);
        console.log('File uploaded to Pinata with CID:', result.IpfsHash);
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


async function readFileFromIPFS(cid) {
    try {
        // 通过 Pinata 公共网关访问 IPFS 上的内容
        const url = `https://gateway.pinata.cloud/ipfs/${cid}`;
        const response = await axios.get(url);
        
        // 显示文件内容
        console.log('File content from IPFS:', response.data);
    } catch (error) {
        console.error('Failed to read file from IPFS:', error);
    }
}

async function downloadEditUpload(cid) {
    const downloadedFilePath = await downloadFile(cid);
    
    if (downloadedFilePath) {
        console.log(`You can now edit the file at ${downloadedFilePath}`);
        // Pause here for editing, or add an editor integration
        
        // After editing, upload the edited file
        const newCid = await uploadEditedFile(downloadedFilePath);
        console.log(`Edited file available with new CID: ${newCid}`);
    }
}


(async () => {
    const cid = 'QmPswjuwZfG5JBLzVQraEWGNfZ3KBBWAQinqr1qcukXVDb'; // 替换为你想要读取的 CID
    await uploadFile(example.txt);
})();