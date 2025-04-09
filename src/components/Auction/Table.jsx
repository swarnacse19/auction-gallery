import React, { useEffect, useState } from 'react';

function Table() {

    const [bids, setBids] = useState([]);

    useEffect(() => {
        fetch('bid.json')
        .then(res => res.json())
        .then(data => setBids(data));
    }, []);

  return (
    <div className="bg-white rounded-xl shadow">
      <table className="w-full table-auto text-left">
        <thead>
          <tr className="border-b text-gray-600">
            <th className="p-6 w-[45%]">Items</th>
            <th className="p-6 text-right w-[15%]">Current Bid</th>
            <th className="p-6 text-center w-[20%]">Time Left</th>
            <th className="p-6 text-center w-[15%]">Bid Now</th>
          </tr>
        </thead>
        <tbody>
          {bids.map(item => (
            <tr key={item.id} className="border-t hover:bg-gray-50 transition">
              <td className="p-4 flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-14 h-14 rounded object-cover" />
                <span>{item.title}</span>
              </td>
              <td className="text-center font-semibold text-gray-800">${item.currentBidPrice.toLocaleString()}</td>
              <td className='text-center text-gray-700'>{item.timeLeft}</td>
              <td className="text-center">
                <button className="text-blue-600 hover:text-blue-800">♡</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;