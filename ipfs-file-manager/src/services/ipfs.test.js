import { downloadFileInBrowser, uploadFileToPinata } from './ipfs';

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
});

test('uploads with a signed URL and no credential header', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ data: { cid: 'bafyexample' } }),
  });
  const url = 'https://uploads.pinata.cloud/v3/files?signature=example';
  const file = new File(['hello'], 'example.txt');

  await expect(uploadFileToPinata(file, url)).resolves.toBe('bafyexample');

  const [endpoint, options] = global.fetch.mock.calls[0];
  expect(endpoint).toBe(url);
  expect(options.method).toBe('POST');
  expect(options.headers).toBeUndefined();
  expect(options.body.get('file').name).toBe('example.txt');
  expect(options.body.get('network')).toBe('public');
});

test('rejects uploading a file to a different host', async () => {
  global.fetch = jest.fn();
  const file = new File(['hello'], 'example.txt');
  await expect(uploadFileToPinata(file, 'https://example.com/v3/files?signature=example')).rejects.toThrow('Pinata');
  expect(global.fetch).not.toHaveBeenCalled();
});

test('reports gateway errors before starting a download', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 503 });
  await expect(downloadFileInBrowser('QmExample', 'example.txt')).rejects.toThrow('HTTP 503');
});
