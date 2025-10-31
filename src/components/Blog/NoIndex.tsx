"use client"

import {useTranslations} from "next-intl";
import {useParams} from "next/navigation";

export default function NoIndex() {
	const {locale} = useParams();
	const t = useTranslations();
	
	const ar = locale === "ar";
	
	return (
		<div className={`container !px-4 !pt-5 !pb-10 text-center flex flex-col h-full justify-center ${ar ? "rtl !text-center" : ""}`}>
			<h1 className=" text-2xl">
				{t("Sorry this content")}
			</h1>
			<p className="pt-4 text-black/40 text-lg">
				{t("Please return")}
			</p>
		</div>
	)
}