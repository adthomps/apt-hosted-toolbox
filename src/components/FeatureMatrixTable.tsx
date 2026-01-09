import React from 'react';
import data from '@/content/feature-matrix.json';

const columns = [
  { key: 'feature', label: 'Feature / Capability' },
  { key: 'sim', label: 'SIM (Server Integration Method)' },
  { key: 'dpm', label: 'DPM (Direct Post Method)' },
  { key: 'simpleCheckout', label: 'Simple Checkout' },
  { key: 'invoicing', label: 'Invoicing' },
];

const FeatureMatrixTable: React.FC = () => {
  return (
    <div className="w-full">
      <div className="mb-4">
        <br />
        <div className="text-xl font-bold">Authorize.net Integration Feature Matrix</div>
        <div className="text-muted-foreground text-sm mt-1">
          Compare capabilities, PCI posture, and recommended use cases for each Accept Suite integration method.
        </div>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="min-w-full border border-border bg-background text-sm rounded-lg">
          <thead className="bg-muted sticky top-0 z-10">
            <tr>
              {columns.map(col => (
                <th
                  key={col.key}
                  className="px-3 py-2 font-semibold text-primary border-b border-border text-left whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="even:bg-muted/30">
                {columns.map(col => (
                  <td
                    key={col.key}
                    className="px-3 py-2 border-b border-border text-muted-foreground align-top whitespace-pre-line"
                  >
                    {row[col.key]}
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

export default FeatureMatrixTable;
