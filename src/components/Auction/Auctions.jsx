import React from 'react';
import Table from './Table';

function Auctions() {
  return (
    <div className='p-[140px] bg-sky-50'>
      <h1 className='text-[#0E2954] text-3xl font-medium mb-4'>Active Auctions</h1>
      <p className='text-neutral-400 text-2xl'>Discover and bid on extraordinary items</p>
      <div className='my-9'>
        <div className="left-container">
            <Table></Table>
        </div>
        <div className="right-container">

        </div>
      </div>
    </div>
  );
}

export default Auctions;