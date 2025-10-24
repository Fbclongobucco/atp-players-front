"use client";
import { useCallback, useEffect, useState } from "react";
import { PlayerItem } from "../player";
import { Player } from "@/types/player";
import { PlayerCard } from "../player-card";
import { FindPlayer } from "../find-player";
import { Button } from "@/components/ui/button";

export function ListRanking() {

    const [players, setPlayers] = useState<Player[]>([]);
    const [isCardVisible, setIsCardVisible] = useState(false);
    const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
    const [size, setSize] = useState(10)
    const [page, setPage] = useState(0);

    const fetchPlayers = useCallback(async () => {
        const response = await fetch(`https://longobuccodev.com.br/api/itatiba-open/atp-players-app/players?size=${size}&page=${page}`);
        const data = await response.json();
        setPlayers(data);
    }, [size, page]);

    function setCardVisibility(id: string) {

        const player = players.find(p => p.id === id) || null;
        setSelectedPlayer(player);
        setIsCardVisible(true);
    }

    function advancePage() {
        setPage((prevPage) => prevPage + 1);
    }

    function goBackPage() {
        setPage((prevPage) => Math.max(prevPage - 1, 0));
    }

    useEffect(() => {
        fetchPlayers();
    }, [fetchPlayers]);

    return (
        <div className="w-full h-full flex items-center flex-col justify-center">
            <PlayerCard isVisible={isCardVisible} player={selectedPlayer ?? undefined} closeCard={() => setIsCardVisible(false)} />
            <FindPlayer playerSelected={(player)=> {
                setSelectedPlayer(player);
                setIsCardVisible(true);
            }}/>
            <ul className="w-full h-full mt-4 flex flex-col items-center gap-4">
               <div className="flex justify-between w-2xl mb-4 px-4">
                <Button onClick={goBackPage} disabled={page === 0} className="bg-cyan-700">Voltar página</Button>
                <select
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="border border-zinc-400 rounded text-[12px] p-1 sm:px-4 sm:py-2 sm:text-[16px] bg-cyan-700 text-zinc-200 cursor-pointer"
                >
                    <option value={5}>Pagina {page+1} de 5</option>
                    <option value={10}>Pagina {page+1} de 10</option>
                    <option value={50}>Pagina {page+1} de 50</option>
                </select>
                <Button onClick={advancePage}  className="bg-cyan-700" >Próxima página</Button>
                </div>
                
                <div className="flex justify-between w-[450px] mr-52 text-lg italic font-semibold text-zinc-500" >
                    <span>rank</span>
                    <span className="mr-[70px]">nome</span>
                    <span className="mr-1">país</span>
                </div>
                {players.map((player) => (
                    <li key={player.id} className="mb-4 flex items-center justify-center">
                        <button
                            onClick={() => setCardVisibility(player.id)}
                            className="text-left flex justify-center hover:bg-gray-50 transition-colors
                             rounded-lg max-w-4xl cursor-pointer border border-gray-300 shadow-md px-2 py-2"
                        >
                            <PlayerItem player={player} />
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}