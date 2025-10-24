import { Player } from "@/types/player";
import { LoaderIcon, X } from "lucide-react";
import Image from "next/image";

type PlayercardProps = {
    isVisible: boolean;
    player?: Player;
    closeCard: () => void;
}

export function PlayerCard({ isVisible, player, closeCard }: PlayercardProps) {

    return (
        <div className={`${isVisible ? 'block' : 'hidden'} w-1/2 h-1/2  top-1/2 left-1/2 transform -translate-x-1/2 
        -translate-y-1/2 bg-linear-to-l from-cyan-950 to-cyan-800 p-4 border rounded-lg shadow-md fixed z-50`}>
            <div className="w-full flex">
                <h2 className="text-2xl italic mb-4 text-cyan-300">Detalhes do jogador</h2>
                <X className="ml-auto cursor-pointer w-6 h-6 rounded bg-cyan-100" color="#0b4a63" onClick={closeCard} />
            </div>
            {player ? (
                <div className="flex justify-between">
                    <div className="flex flex-col text-cyan-100 gap-2 p-5 text-3xl">
                        <div className="space-y-2">
                            <p>
                                <span className="font-bold text-shadow-gray-300 mr-5">Nome:</span>
                                <span className="text-cyan-200">{player.name}</span>
                            </p>

                            <p>
                                <span className="font-bold text-shadow-gray-300 mr-5">Ranking:</span>
                                <span className="text-cyan-200">#{player.ranking}</span>
                            </p>

                            <p>
                                <span className="font-bold text-shadow-gray-300 mr-5">País:</span>
                                <span className="text-cyan-200">{player.country}</span>
                            </p>

                            <p>
                                <span className="font-bold text-shadow-gray-300 mr-5">Forehand:</span>
                                <span className="text-cyan-200 capitalize">{player.forehand}</span>
                            </p>

                            <p>
                                <span className="font-bold text-shadow-gray-300 mr-5">Backhand:</span>
                                <span className="text-cyan-200 capitalize">{player.backhand}</span>
                            </p>

                            <p>
                                <span className="font-bold text-shadow-gray-300 mr-5">Data de Nascimento:</span>
                                <span className="text-cyan-200">{player.birthDate}</span>
                            </p>

                            <p>
                                <span className="font-bold text-shadow-gray-300 mr-5">Altura:</span>
                                <span className="text-cyan-200">{player.height} cm</span>
                            </p>

                            <p>
                                <span className="font-bold text-shadow-gray-300 mr-5">Peso:</span>
                                <span className="text-cyan-200">{player.weight} kg</span>
                            </p>
                        </div>
                    
                    </div>
                    <div className="bg-cyan-100 p-2 rounded-lg relative w-1/3 h-96">
                        <Image src={player.urlPhoto} alt={player.name}  fill style={{ objectFit: "contain" }}/>
                        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-linear-to-t from-cyan-100 to-transparent rounded-b-lg"></div>
                    </div>
                </div>
            ) : (
                <p><LoaderIcon className="animate-spin" /> Carregando...</p>
            )}
        </div>
    );
}           