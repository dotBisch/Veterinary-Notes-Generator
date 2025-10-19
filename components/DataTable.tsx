
import React from 'react';
import type { ClinicalNote } from '../types';
import { CSV_HEADERS } from '../constants';

interface DataTableProps {
  data: ClinicalNote[];
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  if (data.length === 0) {
    return (
        <div className="text-center p-8 bg-white rounded-lg shadow-md border border-slate-200">
            <p className="text-slate-500">No data generated yet. Configure the options above and click "Generate Notes".</p>
        </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                <tr>
                    {CSV_HEADERS.map((header) => (
                    <th
                        key={header}
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap"
                    >
                        {header.replace(/_/g, ' ')}
                    </th>
                    ))}
                </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                {data.map((note, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                    {CSV_HEADERS.map((header) => (
                        <td key={header} className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                            <div className="max-w-xs overflow-hidden text-ellipsis" title={String(note[header] ?? '')}>
                                {String(note[header] ?? '')}
                            </div>
                        </td>
                    ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default DataTable;
