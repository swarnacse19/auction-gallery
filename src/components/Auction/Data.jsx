import React from 'react';
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";
import { toast } from 'react-toastify';

function Data({bid, handleMarked, marked}) {

  const isMarked = marked.some(item => item.id === bid.id);

  const handleClick = () => {
    handleMarked(bid);
    if (!isMarked) {
      toast.success("Item added to your favorite list!", {
        position: "top-right",
        autoClose: 5000,
        closeOnClick: true,
      });
    }
  }

  return (
    <tr key={bid.id} className="border-t border-neutral-400 hover:bg-gray-50 text-gray-700">
      <td className="p-4 flex items-center gap-4">
        <img src={bid.image} alt={bid.title} className="w-14 h-14 object-cover" />
        <span>{bid.title}</span>
      </td>
      <td className="text-center font-semibold text-gray-800">${bid.currentBidPrice}</td>
      <td className="text-center">{bid.timeLeft}</td>
      <td className="text-center">
      <button onClick={handleClick} >
          {isMarked ? (
            <IoMdHeart size={25} className="text-red-500 cursor-not-allowed" />
          ) : (
            <IoMdHeartEmpty size={25} className='cursor-pointer'/>
          )}
        </button>
      </td>
    </tr>
  );
}

export default Data;