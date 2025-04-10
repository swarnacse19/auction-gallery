import React from 'react';
import { IoMdHeartEmpty } from "react-icons/io";

function Data({bid, handleMarked}) {
  return (
    <tr key={bid.id} className="border-t border-neutral-400 hover:bg-gray-50 text-gray-700">
      <td className="p-4 flex items-center gap-4">
        <img src={bid.image} alt={bid.title} className="w-14 h-14 rounded object-cover" />
        <span>{bid.title}</span>
      </td>
      <td className="text-center font-semibold text-gray-800">${bid.currentBidPrice}</td>
      <td className="text-center">{bid.timeLeft}</td>
      <td className="text-center">
        <button onClick={() => handleMarked(bid)}>
          <IoMdHeartEmpty size={25} />
        </button>
      </td>
    </tr>
  );
}

export default Data;