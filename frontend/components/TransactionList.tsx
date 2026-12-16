import DeleteTransaction from './DeleteTransaction';
import UpdateTransaction from './UpdateTransaction';
import { formatCurrency, formatDate } from '../src/lib/utils';

interface Transaction {
  id: string;
  type: "income" | "expense";
  description: string;
  category: string;
  amount: number;
  date: Date;
}

interface TransactionListProps {
  transactions: Transaction[],
  setSelectedId:React.Dispatch<React.SetStateAction<string>>,
  setIsModalOpen:React.Dispatch<React.SetStateAction<boolean>>;
  setTransactionType:React.Dispatch<React.SetStateAction<string>>;
}

function TransactionList({ transactions,setSelectedId, setIsModalOpen,setTransactionType }: TransactionListProps) {
  
  const sorted = [...transactions].sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="panel">
      <h2 className="panel-title border-b border-line px-5 py-4">Recent transactions</h2>

      {sorted.length === 0 && (
        <p className="px-5 py-12 text-center text-sm text-fg-3">No transactions yet</p>
      )}

      <div className="max-h-[480px] divide-y divide-line overflow-y-auto">
        {sorted.map((t) => (
          <div
            key={t.id}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-5 pb-1 transition-colors duration-150 hover:bg-raised/40 sm:grid-cols-[104px_minmax(0,1fr)_auto_auto] sm:gap-x-4 sm:pb-0"
          >
            <span className="hidden self-stretch border-r border-line font-mono text-xs text-fg-3 sm:flex sm:items-center">
              {formatDate(t.date)}
            </span>

            <div className="min-w-0 py-3">
              <div className="truncate text-sm text-fg">{t.description}</div>
              <div className="text-xs leading-4 text-fg-3">
                {t.category}<span className="sm:hidden"> · {formatDate(t.date)}</span>
              </div>
            </div>

            <span className={`text-right font-mono text-[13px] tabular-nums ${t.type === "income" ? "text-positive" : "text-negative"}`}>
              {t.type === "income" ? "+" : "−"}{formatCurrency(t.amount)}
            </span>

            <div className="col-span-2 flex items-center justify-end gap-0.5 sm:col-span-1">
              <UpdateTransaction id={t.id} type={t.type} setIsModalOpen={setIsModalOpen} setSelectedId={setSelectedId} setTransactionType={setTransactionType}/>
              <DeleteTransaction id={t.id} type={t.type}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransactionList;
