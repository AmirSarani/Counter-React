import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col justify-center items-center  w-full h-[600px]">
        <h1 className="text-[#0b579d] text-[64px]">counter</h1>

        <span
          className={`text-[96px] ${
            count > 0
              ? "text-green-700"
              : count < 0
              ? "text-red-600"
              : "text-black"
          }`}
        >
          {count}
        </span>

        <div className="flex flex-row justify-center items-center gap-[15px]">
          <div
            className="cursor-pointer px-[20px] py-[8px] text-[20px] border-1 border-black rounded-[20px] hover:bg-black hover:text-white"
            onClick={() => {
              setCount(count - 1);
            }}
          >
            decrease
          </div>

          <div
            className="cursor-pointer px-[20px] py-[8px] text-[20px] border-1 border-black rounded-[20px] hover:bg-black hover:text-white"
            onClick={() => {
              setCount(0);
            }}
          >
            reset
          </div>

          <div
            className="cursor-pointer px-[20px] py-[8px] text-[20px] border-1 border-black rounded-[20px] hover:bg-black hover:text-white "
            onClick={() => {
              setCount(count + 1);
            }}
          >
            increase
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
