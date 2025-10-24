import { Player } from "@/types/player";
import Image from "next/image";

type playerProps = {
    player: Player;
}
export function PlayerItem({ player }: playerProps) {
    return (
        <div className="flex  max-w-5xl items-center justify-between gap-28  border rounded-lg shadow-md bg-linear-to-r from-cyan-200 to-cyan-400 px-2">
            <div className="w-9 flex justify-center">
                <p className="font-bold text-2xl text-cyan-900" >{player.ranking}#</p>
            </div>
            <div className="w-40 flex justify-start">
                <p className="font-bold text-lg text-cyan-900 w-auto">{player.name}</p>
            </div>
            <div className="w-9 flex justify-center">
                <p className="font-bold text-2xl text-cyan-900">{player.country}</p>
            </div>
            <div className="w-[110px] h-[177px] relative">
                <Image src={player.urlPhoto} alt={player.name} fill/>
            </div>
        </div>
    );
}