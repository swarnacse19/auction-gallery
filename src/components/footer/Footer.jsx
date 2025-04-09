import React from 'react';

function Footer() {
  return (
    <div className='h-[444px] flex justify-center items-center'>
      <div className='text-center'>
      <h1 className='text-blue-500 text-3xl'>Auction<span className='text-orange-300 font-bold'>Gallery</span></h1>
      <div className='flex justify-center gap-4 font-medium mt-4'>
        <p>Bid.</p>
        <p>Win.</p>
        <p>Own.</p>
      </div>
      <div className='flex justify-between gap-5 mt-4'>
    <h1>Home</h1>
    <h1>Auction</h1>
    <h1>Categories</h1>
    <h1>How to works</h1>
  </div>
  <h1 className='font-normal mt-4'>&copy; 2025 AuctionHub. All rights reserved.</h1>
      </div>
    </div>
  );
}

export default Footer;