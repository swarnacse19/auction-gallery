import React from 'react';
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";

function Data({bid, handleMarked, marked}) {

  const isMarked = marked.some(item => item.id === bid.id);

  return (
    <tr key={bid.id} className="border-t border-neutral-400 hover:bg-gray-50 text-gray-700">
      <td className="p-4 flex items-center gap-4">
        <img src={bid.image} alt={bid.title} className="w-14 h-14 object-cover" />
        <span>{bid.title}</span>
      </td>
      <td className="text-center font-semibold text-gray-800">${bid.currentBidPrice}</td>
      <td className="text-center">{bid.timeLeft}</td>
      <td className="text-center">
      <button onClick={() => handleMarked(bid)} className={`p-2 rounded-full ${
    isMarked && "cursor-not-allowed"
  }`}>
          {isMarked ? (
            <IoMdHeart size={25} className="text-red-500" />
          ) : (
            <IoMdHeartEmpty size={25} />
          )}
        </button>
      </td>
    </tr>
  );
}

export default Data;