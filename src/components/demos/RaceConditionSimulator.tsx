import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, AlertTriangle, ShieldCheck, Zap, Layers } from 'lucide-react';
import { playSound } from '../../lib/utils';
import { Button } from '../ui/Button';

interface Order {
  id: string;
  user: string;
  qty: number;
  time: string;
  status: 'ACCEPTED' | 'REJECTED' | 'OVERALLOCATED';
}

interface Block {
  index: number;
  hash: string;
  prevHash: string;
  txCount: number;
}

export const RaceConditionSimulator: React.FC = () => {
  const [engineMode, setEngineMode] = useState<'naive' | 'cas'>('cas');
  const [inventory, setInventory] = useState<number>(100);
  const [running, setRunning] = useState<boolean>(false);
  const [overAllocatedCount, setOverAllocatedCount] = useState<number>(0);
  const [processedRequests, setProcessedRequests] = useState<number>(0);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ledger, setLedger] = useState<Block[]>([
    {
      index: 1,
      hash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
      prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
      txCount: 0,
    },
  ]);

  const reset = () => {
    setInventory(100);
    setRunning(false);
    setOverAllocatedCount(0);
    setProcessedRequests(0);
    setOrders([]);
    setLedger([
      {
        index: 1,
        hash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
        prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
        txCount: 0,
      },
    ]);
  };

  const fireSimulation = () => {
    if (running) return;
    playSound('click');
    setRunning(true);
    setInventory(100);
    setOverAllocatedCount(0);
    setProcessedRequests(0);

    const totalSimulated = 10000;
    const initialStock = 100;
    let currentStock = initialStock;
    let overCount = 0;
    const newOrders: Order[] = [];

    // Simulate batch execution
    const interval = setInterval(() => {
      setProcessedRequests((prev) => {
        const next = Math.min(prev + 1250, totalSimulated);
        const batchProgress = next / totalSimulated;

        if (engineMode === 'naive') {
          currentStock = Math.round(initialStock - batchProgress * (initialStock + 38));
          if (currentStock < 0) {
            overCount = Math.abs(currentStock);
            setOverAllocatedCount(overCount);
          }
          setInventory(currentStock);
        } else {
          currentStock = Math.max(0, Math.round(initialStock - batchProgress * initialStock));
          setInventory(currentStock);
        }

        if (newOrders.length < 5) {
          const isFilled = engineMode === 'cas' ? currentStock > 0 : true;
          newOrders.unshift({
            id: `ORD-#${Math.floor(1000 + Math.random() * 9000)}`,
            user: `retail_${Math.floor(100 + Math.random() * 900)}`,
            qty: 1,
            time: `${(performance.now() % 1000).toFixed(2)}ms`,
            status: isFilled ? (currentStock < 0 ? 'OVERALLOCATED' : 'ACCEPTED') : 'REJECTED',
          });
          setOrders([...newOrders.slice(0, 5)]);
        }

        if (next >= totalSimulated) {
          clearInterval(interval);
          setRunning(false);
          playSound(engineMode === 'cas' ? 'success' : 'switch');

          if (engineMode === 'cas') {
            const nextIdx = ledger.length + 1;
            const pseudoHash = Array.from({ length: 64 }, () =>
              Math.floor(Math.random() * 16).toString(16)
            ).join('');
            setLedger((prev) => [
              ...prev,
              {
                index: nextIdx,
                hash: pseudoHash,
                prevHash: prev[prev.length - 1].hash,
                txCount: 100,
              },
            ]);
          }
        }
        return next;
      });
    }, 60);
  };

  useEffect(() => {
    reset();
  }, [engineMode]);

  return (
    <div className="space-y-6 font-mono text-xs">
      {/* Engine Switcher Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl">
        <div className="flex items-center gap-2">
          <span className="text-slate-600 dark:text-gray-400 uppercase text-[11px] font-semibold">Engine Protocol:</span>
          <div className="inline-flex rounded-lg bg-white dark:bg-white/5 p-1 border border-slate-200 dark:border-white/10 shadow-sm">
            <button
              onClick={() => {
                setEngineMode('naive');
                playSound('switch');
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                engineMode === 'naive'
                  ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/40 shadow-sm'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Naive (No Locks)
            </button>
            <button
              onClick={() => {
                setEngineMode('cas');
                playSound('switch');
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                engineMode === 'cas'
                  ? 'bg-emerald-500/20 text-emerald-800 dark:text-accent-lime border border-emerald-500/40 dark:border-accent-lime/40 shadow-sm'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              CAS Engine (Atomic WAL)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="sm"
            variant={engineMode === 'cas' ? 'primary' : 'outline'}
            onClick={fireSimulation}
            disabled={running}
            icon={<Play size={14} className={running ? 'animate-spin' : ''} />}
          >
            {running ? 'Allocating...' : 'Fire 10,000 Requests'}
          </Button>

          <button
            onClick={reset}
            aria-label="Reset simulation"
            className="p-2 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg border border-slate-200 dark:border-white/10 transition-colors"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Real-Time Metrics Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Remaining Inventory Counter */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            inventory < 0
              ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-500/60 shadow-[0_0_20px_rgba(244,63,94,0.15)]'
              : 'bg-white dark:bg-black/30 border-slate-200 dark:border-white/10'
          }`}
        >
          <div className="text-slate-500 dark:text-gray-400 text-[11px] uppercase tracking-wider mb-1 flex items-center justify-between font-semibold">
            <span>Bond Inventory</span>
            <span className="text-[10px] text-slate-400 dark:text-gray-400">Total: 100</span>
          </div>
          <div
            className={`text-3xl font-bold ${
              inventory < 0
                ? 'text-rose-600 dark:text-rose-400 animate-pulse'
                : inventory === 0
                ? 'text-emerald-700 dark:text-accent-lime'
                : 'text-slate-900 dark:text-white'
            }`}
          >
            {inventory}
          </div>
          <div className="mt-2 text-[10px] text-slate-500 dark:text-gray-400">
            {inventory < 0
              ? `CRITICAL OVERALLOCATION: ${Math.abs(inventory)} duplicate bonds issued!`
              : inventory === 0
              ? 'Exact depletion: Zero bonds over-allocated'
              : 'Awaiting high-concurrency burst'}
          </div>
        </div>

        {/* Total Processed Requests */}
        <div className="p-4 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10">
          <div className="text-slate-500 dark:text-gray-400 text-[11px] uppercase tracking-wider mb-1 flex items-center justify-between font-semibold">
            <span>Requests Processed</span>
            <span className="text-sky-700 dark:text-sky-400 text-[10px]">25ms Window</span>
          </div>
          <div className="text-3xl font-bold text-sky-700 dark:text-sky-400">
            {processedRequests.toLocaleString()}
          </div>
          <div className="mt-2 text-[10px] text-slate-500 dark:text-gray-400">
            {running ? 'Throughput: ~165,000 req/sec' : '10,000 simulated parallel investor threads'}
          </div>
        </div>

        {/* State Invariant Audit */}
        <div className="p-4 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10">
          <div className="text-slate-500 dark:text-gray-400 text-[11px] uppercase tracking-wider mb-1 font-semibold">
            State Consistency Invariant
          </div>
          <div className="flex items-center gap-2 mt-1">
            {overAllocatedCount > 0 ? (
              <>
                <AlertTriangle size={24} className="text-rose-500 dark:text-rose-400 shrink-0" />
                <span className="text-sm font-bold text-rose-600 dark:text-rose-300">VIOLATED (-{overAllocatedCount})</span>
              </>
            ) : processedRequests > 0 ? (
              <>
                <ShieldCheck size={24} className="text-emerald-600 dark:text-accent-lime shrink-0" />
                <span className="text-sm font-bold text-emerald-700 dark:text-accent-lime">100% ATOMIC</span>
              </>
            ) : (
              <>
                <Zap size={24} className="text-slate-400 dark:text-gray-400 shrink-0" />
                <span className="text-sm text-slate-600 dark:text-gray-400">READY TO FIRE</span>
              </>
            )}
          </div>
          <div className="mt-2 text-[10px] text-slate-500 dark:text-gray-400">
            {engineMode === 'cas'
              ? 'Compare-And-Swap lock-free atomic consistency'
              : 'Dirty reads allowed; concurrent race condition'}
          </div>
        </div>
      </div>

      {/* Mini Order Book & Ledger Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Animated Order Book */}
        <div className="p-4 bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl space-y-3">
          <div className="flex items-center justify-between text-slate-500 dark:text-gray-400 text-[11px] uppercase pb-2 border-b border-slate-100 dark:border-white/10 font-semibold">
            <span>WebSocket Live Order Feed</span>
            <span>Latency</span>
          </div>
          <div className="space-y-1.5 min-h-[120px]">
            {orders.length === 0 ? (
              <div className="text-slate-400 dark:text-gray-500 text-center py-8">
                Press "Fire 10,000 Requests" to stream transactions
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  className="flex items-center justify-between text-[11px] p-1.5 bg-slate-50 dark:bg-white/[0.02] rounded border border-slate-200 dark:border-white/5"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-slate-900 dark:text-white font-semibold">{ord.id}</span>
                    <span className="text-slate-500 dark:text-gray-400">{ord.user}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                        ord.status === 'ACCEPTED'
                          ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                          : ord.status === 'OVERALLOCATED'
                          ? 'bg-rose-500/20 text-rose-800 dark:text-rose-300'
                          : 'bg-slate-200 dark:bg-gray-500/20 text-slate-600 dark:text-gray-400'
                      }`}
                    >
                      {ord.status}
                    </span>
                    <span className="text-slate-500 dark:text-gray-400">{ord.time}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* SHA-256 Ledger Hash Chain */}
        <div className="p-4 bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl space-y-3">
          <div className="flex items-center justify-between text-slate-500 dark:text-gray-400 text-[11px] uppercase pb-2 border-b border-slate-100 dark:border-white/10 font-semibold">
            <span className="flex items-center gap-1.5">
              <Layers size={13} className="text-emerald-600 dark:text-accent-lime" />
              Cryptographic Audit Chain (SHA-256)
            </span>
            <span className="text-emerald-700 dark:text-accent-lime font-bold">VERIFIED</span>
          </div>
          <div className="space-y-2 min-h-[120px] overflow-hidden">
            {ledger.slice(-2).map((blk) => (
              <div
                key={blk.index}
                className="p-2 bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 rounded text-[10px] space-y-1"
              >
                <div className="flex items-center justify-between text-slate-500 dark:text-gray-400">
                  <span className="text-emerald-700 dark:text-accent-lime font-bold">BLOCK #{blk.index}</span>
                  <span>Tx: {blk.txCount} commits</span>
                </div>
                <div className="text-slate-700 dark:text-gray-300 truncate">
                  <span className="text-slate-400 dark:text-gray-500">Hash: </span>
                  {blk.hash}
                </div>
                <div className="text-slate-500 dark:text-gray-500 truncate">
                  <span>Prev: </span>
                  {blk.prevHash}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
