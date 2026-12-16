interface LogoProps {
    inverted?: boolean;
}

function Logo({ inverted = false }: LogoProps) {
    return (
        <span className={`inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tighter ${inverted ? 'text-bone' : 'text-ink'}`}>
            <span className="h-3.5 w-3.5 rounded-full bg-expense" />
            finance/tracker
        </span>
    );
}

export default Logo;
