'use client'

import { SkeletonTournament } from './SkeletonItemTournament'
import {useEffect, useState} from "react";
import {TournamentData} from "@/types/tournament.types";
import {useParams} from "next/navigation";
import TournamentBody from "@/components/Store/Tournament/TournamentBody/TournamentBody";

export default function Tournament() {
	const [tournaments, setTournaments] = useState<TournamentData[] | null>([])
	const [loading, setLoading] = useState(false)
	
	const { locale } = useParams();
	
	useEffect(() => {
		(async() => {
			setLoading(true);
			
			try {
				const results = await fetch(`/api/tournament/get-tournaments?lang=${locale}`);
				
				if (!results.ok) {
					console.log("Error fetching tournaments list: ", results.status);
					return;
				}
				
				const data = await results.json()
				setTournaments(data?.tournaments?.reverse())
			} catch (err) {
				setTournaments(null)
				console.log("Error fetching tournaments list: ", err)
			} finally {
				setLoading(false)
			}
		})();
	}, [locale])
	
	if (loading) return <SkeletonTournament />
	
	return (
		<ul className="flex flex-col gap-6 w-full pt-[60px] max-lg:pt-3.5">
			{tournaments?.map((tournament) => (
				<li key={tournament.id}>
					<TournamentBody tournament={tournament} />
				</li>
			))}
		</ul>
	)
}