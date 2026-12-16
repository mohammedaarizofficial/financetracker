import { Loader2 } from "lucide-react";

function Loader(){
    return(
        <div className="flex min-h-screen items-center justify-center bg-page p-6" role="status">
            <div className="flex flex-col items-center text-center">
                <Loader2 size={24} strokeWidth={1.5} className="animate-spin text-accent-ink" />
                <h2 className="mt-4 text-[15px] font-medium">Starting the server</h2>
                <p className="mt-1 text-sm text-fg-2">It sleeps when idle, so the first load can take a moment</p>
            </div>
        </div>
    )
}

export default Loader;
