import type React from "react";

export const Table = ({ children }: { children: React.ReactNode }) => {
  return (
    <table className="w-full border-collapse text-left text-sm">
      {children}
    </table>
  );
};

export const TableHeader = ({ cells }: { cells: any[] }) => {
  return (
    <thead>
      <tr>
        {cells.map((c, key) => (
          <th
            className="px-4 py-3 font-semibold text-red-300 uppercase text-xs tracking-wide"
            key={key}
          >
            {c}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export const TableBody = ({ data, cells }: { data: any[]; cells: any[] }) => {
  return (
    <tbody>
      {data.map((row, rowIndex) => (
        <tr key={rowIndex}>
          {cells.map((c, key) => (
            <td className="px-4 py-3" key={key}>
              {row[c]}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};
