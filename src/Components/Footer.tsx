import {memo} from 'react';

function Footer() {
  return (
    <>
      <div className="h-[70px] w-full bg-slate-700 text-[15px] text-white flex items-center justify-around  ">
        <h1>Copyright 2026</h1>
        <h1>Powered by React</h1>
      </div>
    </>
  );
}

export default memo(Footer);