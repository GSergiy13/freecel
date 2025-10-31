"use client"

import AboutImpact from "@/components/About/AboutImpact";
import AboutWhatMakes from "@/components/About/AboutWhatMakes";
import AboutHero from "@/components/About/AboutHero";
import AboutStory from "@/components/About/AboutStory";
import {useParams} from "next/navigation";

export default function About() {
	const {locale} = useParams();
	const isAr: string = locale === "ar" ? "rtl" : ""
	
  return (
		<div className={isAr}>
			<AboutHero />
			<AboutStory />
			<AboutWhatMakes />
			<AboutImpact />
		</div>
  )
}