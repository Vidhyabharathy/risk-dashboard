import * as XLSX from 'xlsx';
import { processWorkbook } from './dataProcessor';

const FileUpload = ({ onFileProcessed }) => {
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

  return (
    <div className="file-upload">
      <input 
        type="file" 
        accept=".xlsx,.xls" 
        onChange={handleFileChange} 
      />
    </div>
  );
};

export default FileUpload;