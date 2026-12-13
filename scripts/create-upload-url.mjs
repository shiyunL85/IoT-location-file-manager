const jwt = process.env.PINATA_JWT?.trim();
if (!jwt) {
  throw new Error('Set PINATA_JWT in your terminal before running this script.');
}

const response = await fetch('https://uploads.pinata.cloud/v3/files/sign', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${jwt}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    network: 'public',
    date: Math.floor(Date.now() / 1000),
    expires: 300,
  }),
});

if (!response.ok) {
  throw new Error(`Pinata could not sign an upload URL (HTTP ${response.status}). Check the JWT's file upload permissions.`);
}

const { data: url } = await response.json();
if (typeof url !== 'string' || !url.startsWith('https://uploads.pinata.cloud/v3/files?')) {
  throw new Error('Pinata did not return a signed upload URL.');
}
process.stdout.write(`${url}\n`);
