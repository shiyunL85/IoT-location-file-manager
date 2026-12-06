import React, { useEffect, useId, useRef, useState } from 'react';
import { App, Button, Input, Space } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { uploadFileToPinata } from '../../services/ipfs';
import { verifyWallet, waitForFileTransaction } from '../../services/ethservice';
import { getLocation } from '../../services/location';

export default function FileUpload({ contract, wallet, disabled, onChanged }) {
  const { message } = App.useApp();
  const urlId = useId();
  const fileInput = useRef(null);
  const operation = useRef(null);
  const [file, setFile] = useState(null);
  const [signedUrl, setSignedUrl] = useState('');
  const [registration, setRegistration] = useState(null);
  const [pendingTransaction, setPendingTransaction] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => () => operation.current?.abort(), []);

  function selectFile(nextFile) {
    setFile(nextFile);
    setRegistration(null);
  }

  function reset() {
    selectFile(null);
    setSignedUrl('');
    setPendingTransaction(null);
    if (fileInput.current) fileInput.current.value = '';
  }

  async function handleUpload() {
    if (disabled || !file || operation.current) return;
    const request = new AbortController();
    operation.current = request;
    setUploading(true);

    try {
      let transaction = pendingTransaction;
      if (!transaction) {
        await verifyWallet(wallet);
        if (request.signal.aborted) return;
        let record = registration;
        if (!record) {
          const { cityName, source } = await getLocation();
          if (source === 'default') throw new Error('Enter your city to continue.');
          if (request.signal.aborted) return;
          const cid = await uploadFileToPinata(file, signedUrl, request.signal);
          record = { cid, cityName };
          setRegistration(record);
          setSignedUrl('');
        }

        await verifyWallet(wallet);
        if (request.signal.aborted) return;
        transaction = await contract.addFile(file.name, record.cid, record.cityName);
        setPendingTransaction(transaction);
      }

      await waitForFileTransaction(transaction);
      if (request.signal.aborted) return;
      message.success(`${file.name} uploaded successfully.`);
      reset();
      onChanged();
    } catch (error) {
      if (request.signal.aborted) return;
      if (error.code === 'CALL_EXCEPTION' || error.code === 'TRANSACTION_REPLACED') {
        setPendingTransaction(null);
      }
      message.error(error.shortMessage || error.message || 'Upload failed.');
    } finally {
      operation.current = null;
      if (!request.signal.aborted) setUploading(false);
    }
  }

  const fileLocked = disabled || uploading || Boolean(pendingTransaction);
  let actionLabel = 'Upload File';
  if (registration) actionLabel = 'Save File Record';
  if (pendingTransaction) actionLabel = 'Check Transaction';

  return (
    <Space direction="vertical" style={{ display: 'flex', marginBottom: 24 }}>
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          if (!fileLocked && event.dataTransfer.files[0]) selectFile(event.dataTransfer.files[0]);
        }}
        style={{ border: '2px dashed #d9d9d9', borderRadius: 4, padding: 20, textAlign: 'center' }}
      >
        Drag and drop a file or
        <Button type="link" disabled={fileLocked} onClick={() => fileInput.current.click()}>
          Select File
        </Button>
      </div>
      <input
        aria-label="Select file"
        type="file"
        ref={fileInput}
        hidden
        disabled={fileLocked}
        onChange={(event) => selectFile(event.target.files[0] || null)}
      />
      {file && <span>Selected file: {file.name}</span>}
      {file && !registration && (
        <>
          <label htmlFor={urlId}>Pinata signed upload URL</label>
          <Input.Password
            id={urlId}
            visibilityToggle={false}
            value={signedUrl}
            onChange={(event) => setSignedUrl(event.target.value)}
            autoComplete="off"
            disabled={fileLocked}
          />
        </>
      )}
      {registration && <span>IPFS CID: {registration.cid}</span>}
      <Space>
        <Button
          type="primary"
          icon={<UploadOutlined aria-hidden="true" />}
          onClick={handleUpload}
          loading={uploading}
          disabled={disabled || !file || (!registration && !signedUrl.trim())}
        >
          {actionLabel}
        </Button>
        {file && <Button disabled={fileLocked} onClick={reset}>Cancel</Button>}
      </Space>
    </Space>
  );
}
