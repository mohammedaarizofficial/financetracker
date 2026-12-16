interface UpdateTransactionProps {
    onEdit: () => void;
}

function UpdateTransaction({ onEdit }: UpdateTransactionProps) {
    return (
        <button
            type="button"
            onClick={onEdit}
            className="link-line mono text-xs font-medium uppercase tracking-wider text-ink"
        >
            Edit
        </button>
    );
}

export default UpdateTransaction;
