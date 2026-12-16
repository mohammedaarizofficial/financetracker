interface SectionHeadProps {
    index: string;
    title: string;
    aside?: string;
}

function SectionHead({ index, title, aside }: SectionHeadProps) {
    return (
        <div className="mb-5 flex items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-4">
                <span className="mono text-xs text-mute">{index}</span>
                <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
            </div>
            {aside && <span className="label">{aside}</span>}
        </div>
    );
}

export default SectionHead;
