import {useEffect, useRef, useState} from "react";
import {Countdown} from "@/components/Store/Tournament/TournamentBody/Countdown";
import {TournamentInfo} from "@/components/Store/Tournament/TournamentBody/TournamentInfo";
import {TournamentJoin} from "@/components/Store/Tournament/TournamentBody/TournamentJoin/TournamentJoin";
import {LeaderboardTable} from "@/components/Store/Tournament/TournamentBody/Leaderboard/LeaderboardTable";
import {JoinTournament} from "@/components/Store/Tournament/TournamentBody/JoinModal";
import {Leaderboard, TournamentData, Winners} from "@/types/tournament.types";

interface TournamentBodyProps {
	tournament: TournamentData;
}

export default function TournamentBody({tournament}: TournamentBodyProps) {
	const [showModal, setShowModal] = useState<boolean>(false);
	const [joined, setJoined] = useState<boolean>(false);
	const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);
	
	const refMe = useRef<HTMLDivElement>(null!)
	const isClosed = tournament?.status === 'closed';
	const isFuture = tournament?.status === 'future';
	
	const toggleLeaderboard = () => setShowLeaderboard(!showLeaderboard);
	
	const leaderboard: Leaderboard[] | null = Boolean(tournament?.leaderboard?.length) ? tournament?.leaderboard : null;
	const winners: Winners[] | null = Boolean(tournament?.winners?.length) ? tournament.winners : null;
	
	useEffect(() => {
		if (tournament) setJoined(!!tournament.joined)
	}, [tournament])
	
	useEffect(() => {
		if (showModal) {
			document.body.style.overflow = "hidden"
		} else {
			document.body.style.overflow = ""
		}
	}, [showModal]); // BLOCK PAGE MODAL

  return (
    <div className='max-w-[640px] w-full mx-auto max-lg:max-w-full'>
	    <div className="bg-white rounded-[20px] overflow-hidden border-b-[1.5px] border-white/40">
		    <Countdown endTime={tournament?.endTime} startTime={tournament?.startTime} isFuture={isFuture} isClosed={isClosed} />
		    
		    <TournamentInfo
			    image={tournament.image}
			    title={tournament.title}
			    description={tournament.description}
			    rewardAmount={tournament.rewardAmount}
			    isClosed={isClosed}
		    />
		    
		    <div className="bg-white">
			    {!isClosed && (
				    <TournamentJoin
					    entryFee={tournament.entryFee}
					    joined={joined}
					    isFuture={isFuture}
					    leaderboard={leaderboard || winners}
					    onJoinClick={() => setShowModal(true)}
				    />
			    )}
			    
			    <LeaderboardTable
				    leaderboard={leaderboard || winners}
				    refMe={refMe}
				    showLeaderboard={showLeaderboard}
				    toggleLeaderboardAction={toggleLeaderboard}
				    isClosed={isClosed}
			    />
		    </div>
	    </div>
	    
	    {showModal && !isClosed && (
		    <JoinTournament
			    id={tournament.id}
			    entryFee={tournament.entryFee ?? 0}
			    setShowModalAction={setShowModal}
			    onSuccessAction={() => setJoined(true)}
		    />
	    )}
    </div>
  )
}