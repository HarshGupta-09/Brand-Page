import React from "react";

const Hero = () => {
  return (
    <>
      <main className="flex max-w-[1280px] m-auto  items-center h-[calc(100vh-72px)]">
        <div className="flex flex-col gap-[36px] ">
          <h1 className="text-[108px] font-[800] leading-[102px]">YOUR FEET DESERVE THE BEST</h1>
          <p className="font-[600] max-w-[400px] text-[#5A5959]">
            YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.
          </p>
          <div className="flex gap-[40px] items-center">
            <button className="cursor-pointer bg-[#D01C28]  text-white font-[500]  px-[1rem] text-[24px] py-[8px]">Shop Now</button>
            <button className="cursor-pointer bg-transparent text-[#000000] border-[1px] py-[6px] px-[16px] text-[24px]">Category</button>
          </div>
          <div className="shopping">
            <p className="text-[14px] mb-[8px]" >Also available on</p>
            <div className="flex gap-[16px]">
                <img src="./public/amazon.png" alt="" />
                <img src="./public/flipkart.png" alt="" />
            </div>

          </div>
          
        </div>
        <div className="hero-img">
              <img className="w-[1100px] h-[500px]" src="./public/shoe_image.png" alt="" />
        </div>
      </main>
    </>
  );
};

export default Hero;
