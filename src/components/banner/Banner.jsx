import React from 'react';

function Banner() {
  return (
    <div>
      <div className='bg-[url(https://i.ibb.co.com/35RBs8Vx/Banner-min1.jpg)] bg-cover bg-no-repeat h-[630px] text-white flex items-center'>
        <div className='mx-20'>
        <h1 className='font-semibold text-5xl mb-5'>Bid on Unique Items from <br /> Around the World</h1>
        <p className='text-2xl font-light mb-5 text-neutral-400'>Discover rare collectibles, luxury goods, and vintage <br /> treasures in our curated auctions</p>
        <button className='btn w-[238px] h-[57px] rounded-[35px] text-[20px]'>Explore Auctions</button>
        </div>
      </div>
    </div>
  );
}

export default Banner;