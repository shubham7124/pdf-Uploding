import React from 'react';
import { downloadFile, deleteFile } from '../services/api';

export default function FileList({ files, refresh }) {
  return (
    <ul>
      {files.map(f => (
        <li key={f.id}>
          {f.filename}
          <button onClick={() => downloadFile(f.id)}>Download</button>
          <button onClick={async () => { await deleteFile(f.id); refresh(); }}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
