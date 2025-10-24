import { Input } from "@/components/ui/input";
import { Player } from "@/types/player";
import { useEffect, useState } from "react";

type FindPlayerProps = {
    playerSelected: (player: Player | null) => void
};

export function FindPlayer({ playerSelected }: FindPlayerProps) {

    const [query, setQuery] = useState("");
    const [players, setPlayers] = useState<Player[] | null>(null);

    async function getPlayer() {

        if (query.trim().length < 3) {
            setPlayers(null);
            return;
        }

        try {
            const response = await fetch(`https://longobuccodev.com.br/api/itatiba-open/atp-players-app/players/search?name=${query}`);
            const data = await response.json();
            setPlayers(data);
        } catch (error) {
            console.error("Erro ao buscar jogadores:", error);
            setPlayers(null);
        }
    }

    useEffect(() => {

        const timeoutId = setTimeout(() => {
            getPlayer();
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [query]);

    function clearSearch(player: Player) {
        playerSelected(player);
        setQuery("");
        setPlayers(null);
    }

    return (
        <div className="w-3xl h-20 bg-zinc-400 flex items-center justify-center p-4 rounded-2xl mt-4 relative">
            <p className="w-1/2 text-right italic text-lg text-zinc-100  font-bold pr-5">Buscar jogador:</p>
            <Input
                className="max-w-2xs bg-zinc-50"
                value={query}
                onChange={(e) => { setQuery(e.target.value); }}
                placeholder="Digite pelo menos 3 caracteres..."
            />

            {query.trim().length >= 3 && (
                <ul className="absolute bg-white border border-gray-300 left-[58%] top-16 w-1/3 max-h-60 overflow-y-auto rounded shadow-lg z-10">
                    {players && players.length > 0 ? (
                        players.map(p => (
                            <li key={p.id} className="border-b border-gray-200 last:border-b-0">
                                <button
                                    className="w-full text-left p-3 hover:bg-gray-100 transition-colors cursor-pointer"
                                    onClick={() => clearSearch(p)}
                                >
                                    {p.name}
                                </button>
                            </li>
                        ))
                    ) : (
                        <li className="p-3 text-gray-500 text-center">Nenhum encontrado</li>
                    )}
                </ul>
            )}
        </div>
    );
}