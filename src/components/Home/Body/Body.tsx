import Block1 from "@/components/Home/Body/Block1";
import Block2 from "@/components/Home/Body/Block2";
import Block3 from "@/components/Home/Body/Block3";
import Block4 from "@/components/Home/Body/Block4";
import Latest from "@/components/Home/Body/Latest/Latest";
import Block5 from "@/components/Home/Body/Block5";
// import Block6 from "@/components/Home/Body/Block6";
import Block7 from "@/components/Home/Body/Block7";
import { Locale } from '@/app/[locale]/types'
import BlockGames from "@/components/Home/Body/BlockGames";

export default function Body({ locale }: { locale: Locale }) {
	const rtl: string = locale === 'ar' ? 'rtl' : ''
	
	return (
		<div className={rtl}>
			<Block1 />
			<Block2 />
			<Block3 />
			<Block4 />
			<Latest locale={locale} />
			<Block5 />
			{/*<Block6 />*/}
			<BlockGames />
			<Block7 />
		</div>
	)
}
