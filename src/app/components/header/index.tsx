 import { Roboto } from "next/font/google";
 
 const roboto = Roboto({
    weight: ["400", "700"],
    subsets: ["latin"],
  });
export function Header() {
    return (
        <header className="w-full h-28 bg-cyan-950 flex items-center justify-center shadow-2xl border-b-4 border-cyan-700">
            <div className="w-full sm:max-w-5xl h-full bg-cyan-800">
                <h1 className={`${roboto.className} text-4xl font-bold italic! text-cyan-100 text-center flex items-center justify-center h-full`}>
                    ATP PLAYERS
                </h1>
            </div>
        </header>
    );
}