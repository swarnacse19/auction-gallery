import React, { useEffect, useState } from 'react';
import { FaRegHeart } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import Table from './Table';
import { toast } from 'react-toastify';

function Auctions() {

  const [bids, setBids] = useState([]);
  const [marked, setMarked] = useState([]);
  const [amount, setAmount] = useState(0)

    useEffect(() => {
        fetch('bid.json')
        .then(res => res.json())
        .then(data => setBids(data));
    }, []);

    const handleMarked = (bid) =>{
      const isAlreadyMarked = marked.some(item => item.id === bid.id);
     
      if(!isAlreadyMarked) {
        setMarked([...marked, bid]); 
        handleAmount(bid.currentBidPrice);
      }
    }
    //console.log(marked.length);

    const handleAmount = (bal) =>{
      setAmount(amount + bal);
    }

    const handleRemoved = (mark) => {
      setMarked(marked.filter(item => item.id !== mark.id));
      minusAmount(mark.currentBidPrice);

      toast.warn("Item removed to your favorite list!", {
        position: "top-right",
        autoClose: 5000,
        closeOnClick: true,
      });
    }

    const minusAmount = (bal) =>
    {
      setAmount(amount - bal);
    }


  return (
    <div className='p-20 bg-sky-50'>
      <h1 className='text-[#0E2954] text-3xl font-medium mb-4'>Active Auctions</h1>
      <p className='text-neutral-400 text-2xl'>Discover and bid on extraordinary items</p>
      <div className='my-9 flex justify-between gap-5'>
      <div className="left-container w-[70%]">
          <Table bids={bids} handleMarked={handleMarked} marked={marked}></Table>
      </div>
      <div className="right-container w-[30%] bg-white rounded-xl self-start">
        <div className="flex justify-center items-center text-blue-400 gap-2 p-4">
        <FaRegHeart size={25}/>
        <h1 className="text-3xl font-semibold">Favorite Items</h1>
        </div>
        
        <div>
        {
          marked.length === 0 ? (
          <>
            <hr className='border-neutral-300'/>
            <div className='p-4'>
            <h1 className='text-2xl font-medium mb-3 text-center'>No favorites yet</h1>
            <p className='text-neutral-500 text-xl font-medium text-center'>
            Click the heart icon on any item to add it to your favorites
            </p>
            </div>
          </>
          ) : (<>
            {marked.map(mark => (
              <>
              <hr className='border-neutral-300'/>
              <div key={mark.id} className="flex gap-4 p-4">
              
              <div className="">
                <img src={mark.image} alt="" className="w-14 h-14 object-cover rounded" />
              </div>

              <div className="w-[70%]">
              <h1 className=" font-semibold overflow mb-2">{mark.title}</h1>
              <div className="flex gap-6 text-sm text-gray-600">
                <p>${mark.currentBidPrice}</p>
                <p>Bids: {mark.bidsCount}</p>
              </div>
            </div>

            <button onClick={() => handleRemoved(mark)} className="">
              <FiX size={25} className="text-red-500 cursor-pointer" />
            </button>
          </div>
              </>)
            )
          }
          </>)
        }
        </div>
        <hr className='border-neutral-300'/>
        <div className='flex justify-between p-6'>
          <h1 className='text-xl font-medium'>Total bids Amount</h1>
          <h1 className='text-xl font-medium'>${amount}</h1>
        </div>
        </div>
      </div>
    </div>
  );
}

export default Auctions;