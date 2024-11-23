import PinataSDK from '@pinata/sdk';
import fs from 'fs';
import axios from 'axios';
import { pinataConfig } from '../config.js'; // 使用相对路径指向项目根目录下的 config.js

class DataProcessor {
    constructor() {
        this.pinata = new PinataSDK(pinataConfig.apiKey, pinataConfig.apiSecret);
    }

    // 上传文件到 Pinata
    async uploadFile(filePath) {
        try {
            const readableStreamForFile = fs.createReadStream(filePath);
            const options = {
                pinataMetadata: {
                    name: 'MyFile',
                },
                pinataOptions: {
                    cidVersion: 0,
                },
            };

            const result = await this.pinata.pinFileToIPFS(readableStreamForFile, options);
            console.log('File uploaded to Pinata with CID:', result.IpfsHash);
            return result.IpfsHash;
        } catch (error) {
            console.error('Failed to upload file to Pinata:', error);
            return null;
        }
    }

    // 下载文件
    async downloadFile(cid) {
        try {
            const url = `https://gateway.pinata.cloud/ipfs/${cid}`;
            const response = await axios.get(url, { responseType: 'stream' });
            const outputPath = `downloaded_${cid}`;
            const writer = fs.createWriteStream(outputPath);

            response.data.pipe(writer);

            return new Promise((resolve, reject) => {
                writer.on('finish', () => {
                    console.log(`File downloaded successfully as ${outputPath}`);
                    resolve(outputPath);
                });
                writer.on('error', (error) => {
                    console.error('Failed to save file:', error);
                    reject(error);
                });
            });
        } catch (error) {
            console.error('Failed to download file:', error);
            return null;
        }
    }

    // 从 IPFS 读取文件内容
    async readFileFromIPFS(cid) {
        try {
            const url = `https://gateway.pinata.cloud/ipfs/${cid}`;
            const response = await axios.get(url);
            console.log('File content from IPFS:', response.data);
            return response.data;
        } catch (error) {
            console.error('Failed to read file from IPFS:', error);
            return null;
        }
    }

    // 下载、编辑并重新上传文件
    async downloadEditUpload(cid) {
        try {
            const downloadedFilePath = await this.downloadFile(cid);

            if (downloadedFilePath) {
                console.log(`You can now edit the file at ${downloadedFilePath}`);
                
                // 在此处实现文件编辑逻辑
                
                // 上传编辑后的文件
                const newCid = await this.uploadFile(downloadedFilePath);
                console.log(`Edited file uploaded with new CID: ${newCid}`);
                return newCid;
            }
        } catch (error) {
            console.error('Failed to download, edit, or upload file:', error);
            return null;
        }
    }
}

// 示例使用
(async () => {
    const dataProcessor = new DataProcessor();
    const cid = 'QmPswjuwZfG5JBLzVQraEWGNfZ3KBBWAQinqr1qcukXVDb';
    
    await dataProcessor.uploadFile('../test/example.txt');
    await dataProcessor.readFileFromIPFS(cid);
    await dataProcessor.downloadEditUpload(cid);
})();