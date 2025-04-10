import React from 'react';

function Navbar() {
  return (
    <div className=''>
      <div className="navbar bg-base-100 shadow-sm justify-between px-20">
  <div className="">
    <h1 className='text-blue-500 text-2xl'>Auction<span className='text-orange-300 font-bold'>Gallery</span></h1>
  </div>
  <div className='flex justify-between gap-7 font-medium'>
    <h1>Home</h1>
    <h1>Auction</h1>
    <h1>Categories</h1>
    <h1>How to works</h1>
  </div>
  <div className='flex justify-between gap-4 items-center'>
  <div className="">
      <div role="button" className="btn btn-ghost btn-circle bg-[#EBF0F5]">
        <div className="indicator">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
</svg>

          <span className="indicator-item bg-[#0E2954] text-white rounded-xl w-4 h-4 text-[11px]">9</span>
        </div>
      </div>
    </div>
    <div className="">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://i.ibb.co.com/Nnd26Wy0/user-2.png" />
        </div>
      </div>
    </div>
  </div>
</div>
    </div>
  );
}

export default Navbar;