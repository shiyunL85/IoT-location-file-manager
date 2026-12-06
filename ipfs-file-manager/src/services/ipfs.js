const pinataHost = 'uploads.pinata.cloud';
const ipfsGateway = 'https://ipfs.io/ipfs/';
const cidPattern = /^[a-zA-Z0-9]+$/;

export async function uploadFileToPinata(file, signedUrl, signal) {
  let url;
  try {
    url = new URL(signedUrl.trim());
  } catch {
    throw new Error('Enter a valid Pinata signed upload URL.');
  }
  if (url.origin !== `https://${pinataHost}` ||
      url.pathname !== '/v3/files' ||
      !url.search ||
      url.username ||
      url.password) {
    throw new Error('Enter a signed upload URL from Pinata.');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('network', 'public');

  const response = await fetch(url.href, {
    method: 'POST',
    body: formData,
    signal,
    redirect: 'error',
    referrerPolicy: 'no-referrer',
  });
  if (!response.ok) {
    throw new Error(`Pinata rejected the upload (HTTP ${response.status}). Check the URL and its expiration.`);
  }

  const { data } = await response.json();
  if (typeof data?.cid !== 'string' || !cidPattern.test(data.cid)) {
    throw new Error('Pinata did not return a valid CID.');
  }
  return data.cid;
}

export async function downloadFileInBrowser(cid, fileName) {
  if (typeof cid !== 'string' || !cidPattern.test(cid)) throw new Error('Invalid IPFS CID.');
  const response = await fetch(ipfsGateway + cid);
  if (!response.ok) {
    throw new Error(`The IPFS gateway returned HTTP ${response.status}.`);
  }

  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName || `downloaded_${cid}`;
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
