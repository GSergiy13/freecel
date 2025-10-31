import Image from "next/image";

export default function LatestNav() {
  return (
	  <div className="flex items-center gap-8 max-md:order-3 max-md:justify-end max-md:pt-6">
		  <button
			  className="pbsh flex justify-center items-center border border-dark-blue rounded-full
							w-[46px] h-[46px] bg-white transition duration-300 hover:bg-white/0"
		  >
			  <Image src={"/icons/swiper-left.svg"} alt={"Prev"} width={24} height={24}/>
		  </button>
		  <button
			  className="nbsh flex justify-center items-center border border-dark-blue rounded-full
							w-[46px] h-[46px] bg-white transition duration-300 hover:bg-white/0"
		  >
			  <Image src={"/icons/swiper-right.svg"} alt={"Next"} width={24} height={24}/>
		  </button>
	  </div>
  )
}