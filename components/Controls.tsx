
import React from 'react';
import type { ClinicalNote } from '../types';
import { CSV_HEADERS } from '../constants';
import SparklesIcon from './icons/SparklesIcon';
import DownloadIcon from './icons/DownloadIcon';

interface ControlsProps {
  diseaseKeys: string[];
  selectedDisease: string;
  setSelectedDisease: (disease: string) => void;
  numberOfNotes: number;
  setNumberOfNotes: (count: number) => void;
  onGenerate: () => void;
  isLoading: boolean;
  generatedData: ClinicalNote[];
}

const Controls: React.FC<ControlsProps> = ({
  diseaseKeys,
  selectedDisease,
  setSelectedDisease,
  numberOfNotes,
  setNumberOfNotes,
  onGenerate,
  isLoading,
  generatedData,
}) => {
  const handleDownload = () => {
    if (generatedData.length === 0) return;

    const csvRows = [CSV_HEADERS.join(',')];
    generatedData.forEach(note => {
      const values = CSV_HEADERS.map(header => {
        const value = String(note[header] ?? '');
        // Quote fields containing commas or quotes
        if (value.includes(',') || value.includes('"')) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      });
      csvRows.push(values.join(','));
    });

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    const fileName = `${selectedDisease.replace(/\s+/g, '_')}_${generatedData.length}_notes.csv`;
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 sm:p-6 bg-white shadow-md rounded-lg border border-slate-200">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="flex flex-col">
          <label htmlFor="disease-select" className="mb-1 font-semibold text-slate-700">
            Dermatitis Type
          </label>
          <select
            id="disease-select"
            value={selectedDisease}
            onChange={(e) => setSelectedDisease(e.target.value)}
            disabled={isLoading}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition disabled:bg-slate-100 disabled:cursor-not-allowed"
          >
            {diseaseKeys.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="note-count" className="mb-1 font-semibold text-slate-700">
            Number of Notes
          </label>
          <input
            id="note-count"
            type="number"
            value={numberOfNotes}
            onChange={(e) => setNumberOfNotes(Math.max(1, parseInt(e.target.value, 10)))}
            min="1"
            max="500"
            disabled={isLoading}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition disabled:bg-slate-100 disabled:cursor-not-allowed"
          />
        </div>
        <div className="flex flex-col lg:col-span-2 lg:flex-row lg:justify-end gap-3">
            <button
              onClick={onGenerate}
              disabled={isLoading}
              className="w-full lg:w-auto flex items-center justify-center gap-2 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition disabled:bg-indigo-300 disabled:cursor-wait"
            >
              <SparklesIcon className="w-5 h-5" />
              {isLoading ? 'Generating...' : 'Generate Notes'}
            </button>
            <button
                onClick={handleDownload}
                disabled={isLoading || generatedData.length === 0}
                className="w-full lg:w-auto flex items-center justify-center gap-2 px-6 py-2 bg-slate-600 text-white font-semibold rounded-md shadow-sm hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              <DownloadIcon className="w-5 h-5" />
              Download CSV
            </button>
        </div>
      </div>
    </div>
  );
};

export default Controls;
