import axios from 'axios';
import { pinataConfig } from './config.js'; // 确保包含 API Key 和 API Secret

async function uploadFileToPinata(file) {
    try {
        // 创建 FormData 实例
        const formData = new FormData();
        formData.append('file', file); // 直接将文件对象添加到 FormData

        // Pinata 的元数据配置
        const metadata = JSON.stringify({
            name: file.name || 'UploadedFile', // 文件名称
        });
        formData.append('pinataMetadata', metadata);

        // Pinata 的其他配置（可选）
        const pinataOptions = JSON.stringify({
            cidVersion: 1, // 默认使用 CID v1
        });
        formData.append('pinataOptions', pinataOptions);

        // 使用 axios 调用 Pinata 的上传接口
        const response = await axios.post(
            'https://api.pinata.cloud/pinning/pinFileToIPFS', // Pinata 文件上传 API 地址
            formData,
            {
                headers: {
                    pinata_api_key: pinataConfig.apiKey, // 从 config.js 中读取 API Key
                    pinata_secret_api_key: pinataConfig.apiSecret, // 从 config.js 中读取 Secret Key
                    'Content-Type': 'multipart/form-data', // 确保以多部分表单格式上传
                },
            }
        );

        // 返回上传成功后的 CID
        console.log('File uploaded to Pinata with CID:', response.data.IpfsHash);
        return response.data.IpfsHash;
    } catch (error) {
        console.error('Failed to upload file to Pinata:', error.response?.data || error.message);
        throw error;
    }
}

export default uploadFileToPinata;