import PinataSDK from '@pinata/sdk';

const pinata = new PinataSDK('03586855e23fb0cfdee9', 'd65b6bfe4f53f8a173cbcdd8b2a24f14ad201f113f3ae54d0e7761e42b6cfeee');

async function testPinataConnection() {
    try {
        const result = await pinata.testAuthentication();
        console.log('Pinata connected:', result);
    } catch (error) {
        console.error('Failed to connect to Pinata:', error);
    }
}

testPinataConnection();