import React from 'react';
import Data from './Data';

function Table({bids, handleMarked, marked}) {

  return (
    <div>
      <div className="bg-white rounded-xl shadow">
      <table className="text-left">
        <thead>
          <tr className="text-gray-600">
            <th className="p-6 w-[45%]">Items</th>
            <th className="p-6 text-center w-[15%]">Current Bid</th>
            <th className="p-6 text-center w-[20%]">Time Left</th>
            <th className="p-6 text-center w-[15%]">Bid Now</th>
          </tr>
        </thead>
        <tbody>
          {
            bids.map(bid => <Data key={bid.id} bid={bid} handleMarked={handleMarked} marked={marked}></Data> )
          }
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default Table;