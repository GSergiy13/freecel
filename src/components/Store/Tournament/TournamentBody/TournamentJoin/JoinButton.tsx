import Image from "next/image";
import {useTranslations} from "next-intl";

export default function JoinButton({onJoinClick}:{onJoinClick: () => void}) {
	const t = useTranslations("Store")

  return (
    <button
	    onClick={onJoinClick}
	    className='flex items-center gap-3.5 rounded-[50px] h-[60px] p-1.5 min-w-[198px] ml-auto
				transition duration-300 active:scale-95 bg-[rgba(250,144,37,0.10)] hover:bg-[rgba(250,144,37,0.20)]
				max-sm:mx-auto max-sm:w-full max-sm:max-w-[335px]'
    >
	    <div
		    className='rounded-full flex items-center justify-center min-w-[50px] h-[50px] bg-orange'
		    style={{boxShadow: "0 -6px 4px 0 rgba(250, 182, 40, 0.60) inset, 0 25px 50px 0 rgba(250, 144, 37, 0.25), 0 10px 30px 0 rgba(250, 144, 37, 0.21)"}}
	    >
		    <Image
			    src='/store/play.svg'
			    alt=''
			    width={24}
			    height={24}
		    />
	    </div>
	    <span className='font-bold text-lg text-orange w-full -translate-x-3.5 tran text-center'>
				{t("Join now")}
			</span>
    </button>
  )
}