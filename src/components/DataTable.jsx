import React, { useState } from 'react';

const DataTable = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  if (!data || data.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl text-center border border-gray-200">
        <p className="text-gray-500 text-lg">📭 No data to display</p>
      </div>
    );
  }

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(data.length / rowsPerPage);

  return (
    <div className="bg-gradient-to-br from-white via-blue-50 to-purple-50 p-4 md:p-6 rounded-2xl shadow-xl border border-blue-100">
      <h2 className="text-xl md:text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
        <span className="mr-2">📊</span> Data Table
      </h2>
      <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-300 bg-white">
          <thead className="bg-gradient-to-r from-blue-600 to-purple-600">
            <tr>
              {Object.keys(data[0]).map((key) => (
                <th key={key} className="px-4 py-3 text-left text-xs md:text-sm font-bold text-white uppercase tracking-wider">
                  {key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentRows.map((row, index) => (
              <tr key={index} className="hover:bg-blue-50 transition-colors duration-150">
                {Object.values(row).map((value, i) => (
                  <td key={i} className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 font-medium">
                    {typeof value === 'number' ? value.toLocaleString() : value.toString()}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      <div className="mt-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-sm text-gray-700 font-medium bg-white px-4 py-2 rounded-lg shadow-sm">
          Showing <span className="font-bold text-blue-600">{indexOfFirstRow + 1}</span> to{' '}
          <span className="font-bold text-blue-600">{Math.min(indexOfLastRow, data.length)}</span> of{' '}
          <span className="font-bold text-purple-600">{data.length}</span> results
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
              currentPage === 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-md hover:shadow-lg'
            }`}
          >
            ← Previous
          </button>
          <span className="px-4 py-2 bg-white rounded-lg shadow-sm font-bold text-gray-700">
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
              currentPage === totalPages
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700 shadow-md hover:shadow-lg'
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;