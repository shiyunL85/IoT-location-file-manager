import axios from 'axios';

async function downloadFileInBrowser(cid) {
    try {
        const url = `https://ipfs.io/ipfs/${cid}`;
        console.log(url);
        const response = await axios.get(url, { responseType: 'blob' });

        const blob = new Blob([response.data]); // 创建 Blob 对象
        const downloadUrl = URL.createObjectURL(blob); // 创建下载链接
        
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `downloaded_${cid}`; // 文件名
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log('File downloaded successfully.');
    } catch (error) {
        console.error('Failed to download file:', error);
    }
}

export default downloadFileInBrowser;