
import React, { useState, useCallback } from 'react';
import { generateClinicalNotes } from './services/geminiService';
import { DISEASE_PROFILES, CSV_HEADERS } from './constants';
import type { ClinicalNote } from './types';
import Header from './components/Header';
import Controls from './components/Controls';
import DataTable from './components/DataTable';
import LoadingSpinner from './components/LoadingSpinner';

const diseaseKeys = Object.keys(DISEASE_PROFILES);

const parseCSV = (csvString: string): ClinicalNote[] => {
    const lines = csvString.trim().split('\n');
    const headerLine = lines.shift()?.trim();
    
    if (!headerLine) return [];

    // Simple validation that we got something that looks like our CSV
    const headers = headerLine.split(',').map(h => h.trim());
    if (headers.length !== CSV_HEADERS.length) {
        console.error("CSV header mismatch", { expected: CSV_HEADERS, received: headers });
        // Fallback to simple split if headers don't match, assuming order is correct
    }

    const records: ClinicalNote[] = [];
    const regex = /(?:"([^"]*(?:""[^"]*)*)"|([^,]*))(?:,|$)/g;

    for (const line of lines) {
      if (!line.trim()) continue;
      
      const values: string[] = [];
      let match;
      while ((match = regex.exec(line))) {
        // If it's a quoted field, use group 1 (and unescape double quotes). Otherwise use group 2.
        values.push(match[1] ? match[1].replace(/""/g, '"') : match[2]);
      }
      
      // Remove trailing empty field if line ends with a comma
      if (line.endsWith(',') && values.length > CSV_HEADERS.length) {
         values.pop();
      }

      if (values.length === CSV_HEADERS.length) {
        const record = CSV_HEADERS.reduce((obj, header, index) => {
          obj[header] = values[index] || '';
          return obj;
        }, {} as ClinicalNote);
        records.push(record);
      } else {
        console.warn("Skipping malformed CSV line:", line);
      }
    }
    return records;
};

const App: React.FC = () => {
  const [selectedDisease, setSelectedDisease] = useState<string>(diseaseKeys[0]);
  const [numberOfNotes, setNumberOfNotes] = useState<number>(210);
  const [generatedData, setGeneratedData] = useState<ClinicalNote[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedData([]);

    try {
      const diseaseProfile = DISEASE_PROFILES[selectedDisease];
      const csvResponse = await generateClinicalNotes(diseaseProfile, numberOfNotes);
      const parsedData = parseCSV(csvResponse);
      if(parsedData.length === 0 && csvResponse.length > 0) {
        throw new Error("Failed to parse the generated CSV data. The format may be invalid.");
      }
      setGeneratedData(parsedData);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [selectedDisease, numberOfNotes]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 space-y-6">
        <Controls
          diseaseKeys={diseaseKeys}
          selectedDisease={selectedDisease}
          setSelectedDisease={setSelectedDisease}
          numberOfNotes={numberOfNotes}
          setNumberOfNotes={setNumberOfNotes}
          onGenerate={handleGenerate}
          isLoading={isLoading}
          generatedData={generatedData}
        />

        {error && (
          <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-md" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <DataTable data={generatedData} />
        )}
      </main>
      <footer className="text-center p-4 text-sm text-slate-500">
        <p>Powered by Google Gemini. For educational and simulation purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
