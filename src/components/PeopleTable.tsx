import React from "react";
import { Person } from "./../types";

type Props = {
  data: Person[];
  sortKey: string;
  onSort: (key: string) => void;
};

const PeopleTable: React.FC<Props> = ({ data, sortKey, onSort }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-md shadow">
      <table className="min-w-full divide-y">
        <thead>
          <tr>
            <th
              className="px-4 py-2 text-left cursor-pointer"
              onClick={() => onSort("name")}
            >
              Name
            </th>
            <th
              className="px-4 py-2 text-left cursor-pointer"
              onClick={() => onSort("birth_year")}
            >
              Birth year
            </th>
            <th
              className="px-4 py-2 text-left cursor-pointer"
              onClick={() => onSort("gender")}
            >
              Gender
            </th>
            <th className="px-4 py-2 text-left">Height</th>
            <th className="px-4 py-2 text-left">Mass</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p.url} className="odd:bg-slate-50">
              <td className="px-4 py-3">{p.name}</td>
              <td className="px-4 py-3">{p.birth_year}</td>
              <td className="px-4 py-3">{p.gender}</td>
              <td className="px-4 py-3">{p.height}</td>
              <td className="px-4 py-3">{p.mass}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PeopleTable;
