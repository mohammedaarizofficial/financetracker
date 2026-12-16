import { Pencil } from "lucide-react";
interface ExpenseProps{
    id:string,
    type:string,
    setIsModalOpen:React.Dispatch<React.SetStateAction<boolean>>;
    setSelectedId:React.Dispatch<React.SetStateAction<string>>;
    setTransactionType:React.Dispatch<React.SetStateAction<string>>;
}

function UpdateTransaction({ id,type, setIsModalOpen,setSelectedId,setTransactionType }: ExpenseProps) {
  return (
    <button
      type="button"
      className="icon-btn"
      aria-label="Edit transaction"
      onClick={() => {
        setSelectedId(id);
        setIsModalOpen(true);
        setTransactionType(type);
      }}
    >
      <Pencil size={16} strokeWidth={1.5} />
    </button>
  );
}

export default UpdateTransaction;
