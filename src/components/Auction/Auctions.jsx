import React, { useEffect, useState } from 'react';
import Table from './Table';

function Auctions() {

  const [bids, setBids] = useState([]);
  const [marked, setMarked] = useState([])

    useEffect(() => {
        fetch('bid.json')
        .then(res => res.json())
        .then(data => setBids(data));
    }, []);

    const handleMarked = (bid) =>{
      //setBookmarked([...bookmarked, blog]);
      console.log(bid);
    }

  return (
    <div className='p-20 bg-sky-50'>
      <h1 className='text-[#0E2954] text-3xl font-medium mb-4'>Active Auctions</h1>
      <p className='text-neutral-400 text-2xl'>Discover and bid on extraordinary items</p>
      <div className='my-9'>
        <div className="left-container w-[70%]">
            <Table bids={bids} handleMarked={handleMarked}></Table>
        </div>
        <div className="right-container w-[30%]">

        </div>
      </div>
    </div>
  );
}

export default Auctions;