import React, { useState } from 'react';
import { uploadFile } from '../services/api';

export default function FileUpload({ refresh }) {
  const [file, setFile] = useState(null);
  const handleUpload = async () => {
    if (!file || file.type !== 'application/pdf') return alert('Only PDFs allowed');
    await uploadFile(file);
    refresh();
  };
  return (
    <div>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
