import React from 'react';

export default function BrandLogo({ darkText = true, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>

      {/* <img src="/RT-logo-withoutbg.png" alt="" className='size-40'/> */}

      <span className="text-xl font-extrabold tracking-tight font-display">
        <span className={darkText ? 'text-brand-ink' : 'text-white'}>Reach</span>
        <span className="text-brand-teal">Tonic</span>
      </span>
    </div>
  );
}