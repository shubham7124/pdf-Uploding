import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import FileList from './components/FileList';
import { getFiles } from './services/api';

function App() {
  const [files, setFiles] = useState([]);
  const fetchFiles = async () => setFiles(await getFiles());
  useEffect(() => { fetchFiles(); }, []);
  return (
    <div className="App">
      <h1>Patient Portal</h1>
      <FileUpload refresh={fetchFiles} />
      <FileList files={files} refresh={fetchFiles} />
    </div>
  );
}
export default App;
