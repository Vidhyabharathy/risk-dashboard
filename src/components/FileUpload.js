import * as XLSX from 'xlsx';
import { processWorkbook } from './dataProcessor';
// Import your sample file. The path might vary, e.g., '../assets/sample-data.xlsx'
import sampleWorkbook from '../assets/sample-data.xlsx';

const FileUpload = ({ onFileProcessed }) => {
  
  // Original handler for file input
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const processedData = processWorkbook(workbook);
      onFileProcessed(processedData);
    } catch (error) {
      console.error('Error processing file:', error);
    }
  };

  // New handler for the Sample Data button
  const handleLoadSample = async () => {
    try {
      // Fetch the sample file from the public URL (see important note below)
      const response = await fetch(sampleWorkbook);
      // Check if the fetch was successful
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      // Get the file data as an ArrayBuffer
      const data = await response.arrayBuffer();
      // Read the workbook using XLSX
      const workbook = XLSX.read(data);
      // Process the workbook using your existing function
      const processedData = processWorkbook(workbook);
      // Send the processed data up to the parent component
      onFileProcessed(processedData);
    } catch (error) {
      console.error('Error loading sample data:', error);
    }
  };

  return (
    <div className="file-upload">
      <h3>Load Your Data</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexDirection: 'column' }}>
        {/* Original File Input */}
        <input 
          type="file" 
          accept=".xlsx,.xls" 
          onChange={handleFileChange} 
          id="file-input"
        />
        {/* Divider */}
        <span>or</span>
        {/* New Sample Data Button */}
        <button onClick={handleLoadSample}>
          Load Sample Data
        </button>
      </div>
    </div>
  );
};

export default FileUpload;