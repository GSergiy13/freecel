'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import {useParams} from "next/navigation";
import {useTranslations} from "next-intl";

type TopicItems = {
	title: string
	body: string
}

const topicItems: TopicItems[] = [
	{title: "t1", body: "b1"},
	{title: "t2", body: "b2"},
	{title: "t3", body: "b3"},
	{title: "t4", body: "b4"},
	{title: "t5", body: "b5"},
	{title: "t6", body: "b6"},
	{title: "t7", body: "b7"},
	{title: "t8", body: "b8"},
	{title: "t9", body: "b9"},
	{title: "t10", body: "b10"},
	{title: "t11", body: "b11"},
	{title: "t12", body: "b12"},
	{title: "t13", body: "b13"},
	{title: "t14", body: "b14"},
	{title: "t15", body: "b15"},
	{title: "t16", body: "b16"}
]

export default function FAQ() {
	const {locale} = useParams();
	const [tab, setTab] = useState<number | null>(null)
	
	const t = useTranslations("FAQ");
	const isAr: string = locale === "ar" ? "rtl" : "";

	const bodyPRef = useRef<(HTMLParagraphElement | null)[]>([])

	return (
		<section className={`relative overflow-hidden ${isAr}`}>
			<div className='max-w-[780px] mx-auto'>
				<ul className='flex flex-col gap-2 pt-[60px] pb-20'>
					{topicItems.map((item, index) => (
						<li
							key={index}
							className="bg-[#FFFFFF99] p-5 rounded-[30px] border-2 border-white"
						>
							<button
								className={`flex items-center justify-between w-full gap-4`}
								onClick={() => setTab(tab === index + 1 ? null : index + 1)}
							>
								<h3
									className="text-left text-[28px] font-bold text-dark-blue leading-[114%] max-md:text-xl">
									{t(item.title)}
								</h3>
								<Image
									src='/icons/plus-circle.webp'
									alt='Plus'
									width={40}
									height={40}
									className={`transition min-w-10 h-10 duration-300 transform origin-center ${tab === index + 1 ? 'rotate-0' : 'rotate-45'}`}
								/>
							</button>
							
							<p
								ref={el => {
									bodyPRef.current[index] = el
								}}
								className={`flex flex-col gap-2 transition-all duration-300 text-black/80 overflow-hidden
								${tab === index + 1 ? "pt-5" : ""}`}
								style={{
									height:
										tab === index + 1
											? `${(bodyPRef.current[index]?.scrollHeight || 0) + 20}px`
											: '0px'
								}}
							>
								{t(item.body)}
							</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
