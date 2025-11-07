import React from 'react';

const Stats = ({ data }) => {
  if (data.length === 0) return null;

  const getTotalRows = () => data.length;
  const getStartDate = () => new Date(data[0].Timestamp).toLocaleDateString();
  const getEndDate = () => new Date(data[data.length - 1].Timestamp).toLocaleDateString();
  const getMinPrice = () => Math.min(...data.map(d => d.Low));
  const getMaxPrice = () => Math.max(...data.map(d => d.High));

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Statistics</h2>
      <div className="grid grid-cols-2 gap-4 text-gray-700">
        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="font-semibold">Total Rows:</p>
          <p>{getTotalRows()}</p>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="font-semibold">Date Range:</p>
          <p>{getStartDate()} - {getEndDate()}</p>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="font-semibold">Min Price (Low):</p>
          <p>{getMinPrice()}</p>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="font-semibold">Max Price (High):</p>
          <p>{getMaxPrice()}</p>
        </div>
      </div>
    </div>
  );
};

export default Stats;