import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DataStructureId } from '../types/execution';
import {
  buildSampleBST,
  insertBST,
  layoutBST,
  searchBST,
  traverseInorder,
  traversePostorder,
  traversePreorder,
  type BSTNode,
} from '../dataStructures/bst';
import { parseSingleInteger } from '../utils/validation';
import { useProgress } from '../hooks/useProgress';

const TABS: { id: DataStructureId; label: string }[] = [
  { id: 'array', label: 'Arrays' },
  { id: 'linkedList', label: 'Linked List' },
  { id: 'stack', label: 'Stack' },
  { id: 'queue', label: 'Queue' },
  { id: 'tree', label: 'BST Tree' },
];

const CIRCULAR_CAP = 6;

export const DataStructuresLab: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initialDs = (params.get('ds') as DataStructureId) || 'array';
  const validDs: DataStructureId = ['array', 'linkedList', 'stack', 'queue', 'tree'].includes(initialDs)
    ? initialDs
    : 'array';

  const [ds, setDs] = useState<DataStructureId>(validDs);
  const [valueInput, setValueInput] = useState('42');
  const [indexInput, setIndexInput] = useState('1');
  const [message, setMessage] = useState('Select an operation below to manipulate the live structure.');
  const [error, setError] = useState<string | null>(null);

  // Array state
  const [arr, setArr] = useState<number[]>([12, 24, 36, 48, 60]);
  const [arrActive, setArrActive] = useState<number | null>(null);

  // Linked List state
  const [list, setList] = useState<{ id: number; value: number }[]>([
    { id: 1, value: 10 },
    { id: 2, value: 25 },
    { id: 3, value: 40 },
    { id: 4, value: 55 },
  ]);
  const listSeq = useRef(5);
  const [listActiveId, setListActiveId] = useState<number | null>(null);

  // Stack state
  const [stack, setStack] = useState<number[]>([15, 30, 45]);
  const [stackHighlight, setStackHighlight] = useState<number | null>(null);

  // Queue state (supports Linear and Circular mode)
  const [queueMode, setQueueMode] = useState<'linear' | 'circular'>('linear');
  const [linearQueue, setLinearQueue] = useState<number[]>([10, 20, 30]);
  const [circBuf, setCircBuf] = useState<(number | null)[]>([10, 20, 30, null, null, null]);
  const [circFront, setCircFront] = useState(0);
  const [circRear, setCircRear] = useState(2);
  const [circCount, setCircCount] = useState(3);

  // BST state
  const [bstRoot, setBstRoot] = useState<BSTNode>(() => buildSampleBST());
  const [bstHighlight, setBstHighlight] = useState<number[]>([]);
  const [traversalOrder, setTraversalOrder] = useState<number[]>([]);
  const [traversalLabel, setTraversalLabel] = useState('');
  const animTimerRef = useRef<number | null>(null);

  const { recordExploration, recordCompletion } = useProgress();

  useEffect(() => {
    const p = params.get('ds') as DataStructureId;
    if (p && ['array', 'linkedList', 'stack', 'queue', 'tree'].includes(p)) {
      setDs(p);
    }
  }, [params]);

  useEffect(() => {
    const labels: Record<DataStructureId, string> = {
      array: 'Arrays',
      linkedList: 'Linked Lists',
      stack: 'Stack (LIFO)',
      queue: 'Queue & Circular Queue',
      tree: 'Binary Search Tree',
    };
    recordExploration(`ds-${ds}`, labels[ds], 'data-structure', `/data-structures?ds=${ds}`, 'Interactive structure lab');
  }, [ds, recordExploration]);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) window.clearInterval(animTimerRef.current);
    };
  }, []);

  const stopTimer = () => {
    if (animTimerRef.current) {
      window.clearInterval(animTimerRef.current);
      animTimerRef.current = null;
    }
  };

  const animateSequence = (ids: number[], onStep: (id: number, idx: number) => void, onDone: () => void) => {
    stopTimer();
    let idx = 0;
    if (ids.length === 0) {
      onDone();
      return;
    }
    onStep(ids[0], 0);
    idx = 1;
    animTimerRef.current = window.setInterval(() => {
      if (idx >= ids.length) {
        stopTimer();
        onDone();
        return;
      }
      onStep(ids[idx], idx);
      idx++;
    }, 520);
  };

  const readVal = () => {
    const res = parseSingleInteger(valueInput, -999, 999);
    if (res.error || res.value === null) {
      setError(res.error);
      return null;
    }
    setError(null);
    return res.value;
  };

  const readIdx = (max: number) => {
    const res = parseSingleInteger(indexInput, 0, max);
    if (res.error || res.value === null) {
      setError(`Enter a valid index between 0 and ${max}.`);
      return null;
    }
    setError(null);
    return res.value;
  };

  // Array handlers
  const handleArrAccess = () => {
    if (arr.length === 0) return setError('Array is empty.');
    const i = readIdx(arr.length - 1);
    if (i === null) return;
    setArrActive(i);
    setMessage(`O(1) Access: arr[${i}] = ${arr[i]}.`);
    recordCompletion('ds-array');
  };
  const handleArrUpdate = () => {
    if (arr.length === 0) return setError('Array is empty.');
    const i = readIdx(arr.length - 1);
    const v = readVal();
    if (i === null || v === null) return;
    const prev = arr[i];
    setArr((cur) => cur.map((x, idx) => (idx === i ? v : x)));
    setArrActive(i);
    setMessage(`Updated arr[${i}] from ${prev} to ${v}.`);
    recordCompletion('ds-array');
  };
  const handleArrInsert = () => {
    if (arr.length >= 12) return setError('Maximum display size is 12 elements.');
    const i = readIdx(arr.length);
    const v = readVal();
    if (i === null || v === null) return;
    setArr((cur) => [...cur.slice(0, i), v, ...cur.slice(i)]);
    setArrActive(i);
    setMessage(`Inserted ${v} at index ${i} (shifted ${arr.length - i} element(s) right).`);
    recordCompletion('ds-array');
  };
  const handleArrDelete = () => {
    if (arr.length === 0) return setError('Array is already empty.');
    const i = readIdx(arr.length - 1);
    if (i === null) return;
    const removed = arr[i];
    setArr((cur) => cur.filter((_, idx) => idx !== i));
    setArrActive(null);
    setMessage(`Deleted ${removed} at index ${i} (shifted remaining elements left).`);
    recordCompletion('ds-array');
  };
  const handleArrTraverse = () => {
    if (arr.length === 0) return setError('Array is empty.');
    animateSequence(
      arr.map((_, i) => i),
      (i) => {
        setArrActive(i);
        setMessage(`Traversing index ${i} → value ${arr[i]}.`);
      },
      () => {
        setMessage(`Traversal complete across ${arr.length} elements.`);
        recordCompletion('ds-array');
      }
    );
  };

  // Linked List handlers
  const handleListInsertHead = () => {
    if (list.length >= 9) return setError('Keep list at 9 nodes or fewer for clear layout.');
    const v = readVal();
    if (v === null) return;
    const node = { id: listSeq.current++, value: v };
    setList((cur) => [node, ...cur]);
    setListActiveId(node.id);
    setMessage(`O(1) Insert at Head: new HEAD points to ${v}.`);
    recordCompletion('ds-linkedList');
  };
  const handleListInsertTail = () => {
    if (list.length >= 9) return setError('Keep list at 9 nodes or fewer for clear layout.');
    const v = readVal();
    if (v === null) return;
    const node = { id: listSeq.current++, value: v };
    setList((cur) => [...cur, node]);
    setListActiveId(node.id);
    setMessage(`Inserted ${v} at Tail and linked previous node's next pointer.`);
    recordCompletion('ds-linkedList');
  };
  const handleListDelete = () => {
    const v = readVal();
    if (v === null) return;
    const found = list.find((n) => n.value === v);
    if (!found) {
      setError(`Node with value ${v} not found.`);
      return;
    }
    setList((cur) => cur.filter((n) => n.id !== found.id));
    setListActiveId(null);
    setMessage(`Deleted first node with value ${v} and re-linked pointers.`);
    recordCompletion('ds-linkedList');
  };
  const handleListSearch = () => {
    const v = readVal();
    if (v === null) return;
    if (list.length === 0) return setError('List is empty.');
    animateSequence(
      list.map((n) => n.id),
      (id, idx) => {
        const node = list.find((n) => n.id === id);
        setListActiveId(id);
        if (node?.value === v) {
          stopTimer();
          setMessage(`Found ${v} at node position ${idx} after ${idx + 1} step(s).`);
          recordCompletion('ds-linkedList');
        } else {
          setMessage(`Checking node ${idx}: ${node?.value} != ${v}.`);
        }
      },
      () => setMessage(`Value ${v} not found after traversing ${list.length} node(s).`)
    );
  };
  const handleListTraverse = () => {
    if (list.length === 0) return setError('List is empty.');
    animateSequence(
      list.map((n) => n.id),
      (id, idx) => {
        const node = list.find((n) => n.id === id);
        setListActiveId(id);
        setMessage(`Visiting node ${idx}: value = ${node?.value}.`);
      },
      () => {
        setMessage(`Reached null after visiting ${list.length} node(s).`);
        recordCompletion('ds-linkedList');
      }
    );
  };

  // Stack handlers
  const handlePush = () => {
    if (stack.length >= 8) return setError('Stack display limit reached (8 items).');
    const v = readVal();
    if (v === null) return;
    setStack((cur) => [...cur, v]);
    setStackHighlight(stack.length);
    setMessage(`O(1) Push: placed ${v} at TOP (index ${stack.length}).`);
    recordCompletion('ds-stack');
  };
  const handlePop = () => {
    if (stack.length === 0) return setError('Stack Underflow — stack is empty.');
    const popped = stack[stack.length - 1];
    setStack((cur) => cur.slice(0, -1));
    setStackHighlight(null);
    setMessage(`O(1) Pop: removed ${popped} from TOP.`);
    recordCompletion('ds-stack');
  };
  const handlePeek = () => {
    if (stack.length === 0) return setError('Stack is empty — nothing to peek.');
    setStackHighlight(stack.length - 1);
    setMessage(`O(1) Peek: TOP element is ${stack[stack.length - 1]} (not removed).`);
    recordCompletion('ds-stack');
  };
  const handleIsEmpty = () => {
    setError(null);
    setMessage(stack.length === 0 ? 'isEmpty() → true (stack has 0 elements).' : `isEmpty() → false (size = ${stack.length}).`);
  };

  // Queue handlers
  const handleEnqueue = () => {
    const v = readVal();
    if (v === null) return;
    if (queueMode === 'linear') {
      if (linearQueue.length >= 8) return setError('Queue display limit reached (8 items).');
      setLinearQueue((cur) => [...cur, v]);
      setMessage(`O(1) Enqueue: added ${v} at REAR.`);
    } else {
      if (circCount >= CIRCULAR_CAP) return setError(`Circular queue is full (capacity ${CIRCULAR_CAP}).`);
      const nextRear = circCount === 0 ? 0 : (circRear + 1) % CIRCULAR_CAP;
      const nextFront = circCount === 0 ? 0 : circFront;
      const copy = [...circBuf];
      copy[nextRear] = v;
      setCircBuf(copy);
      setCircFront(nextFront);
      setCircRear(nextRear);
      setCircCount((c) => c + 1);
      setMessage(`Circular Enqueue: stored ${v} at slot ${nextRear} (wraparound with % ${CIRCULAR_CAP}).`);
    }
    recordCompletion('ds-queue');
  };
  const handleDequeue = () => {
    if (queueMode === 'linear') {
      if (linearQueue.length === 0) return setError('Queue is empty — cannot dequeue.');
      const val = linearQueue[0];
      setLinearQueue((cur) => cur.slice(1));
      setMessage(`O(1) Dequeue: removed ${val} from FRONT.`);
    } else {
      if (circCount === 0) return setError('Circular queue is empty.');
      const val = circBuf[circFront];
      const copy = [...circBuf];
      copy[circFront] = null;
      const nextFront = (circFront + 1) % CIRCULAR_CAP;
      setCircBuf(copy);
      setCircFront(circCount === 1 ? 0 : nextFront);
      if (circCount === 1) setCircRear(-1);
      setCircCount((c) => c - 1);
      setMessage(`Circular Dequeue: removed ${val} from slot ${circFront}.`);
    }
    recordCompletion('ds-queue');
  };
  const handleQueuePeek = () => {
    if (queueMode === 'linear') {
      if (linearQueue.length === 0) return setError('Queue is empty.');
      setMessage(`Peek FRONT → ${linearQueue[0]}.`);
    } else {
      if (circCount === 0) return setError('Circular queue is empty.');
      setMessage(`Peek FRONT (slot ${circFront}) → ${circBuf[circFront]}.`);
    }
  };

  // BST handlers
  const bstNodes = useMemo(() => layoutBST(bstRoot, 760, 74), [bstRoot]);

  const handleBstInsert = () => {
    const v = readVal();
    if (v === null) return;
    if (bstNodes.length >= 15) return setError('Reset tree to keep layout clear (max 15 nodes).');
    const res = insertBST(bstRoot, v);
    if (res.duplicate) {
      setBstHighlight(res.path);
      setMessage(`Value ${v} already exists in BST (duplicates skipped).`);
      return;
    }
    setBstRoot(res.root);
    setTraversalOrder([]);
    setTraversalLabel('');
    animateSequence(
      res.path,
      (id) => setBstHighlight([id]),
      () => {
        setMessage(`Inserted ${v} following BST property (left < node < right).`);
        recordCompletion('ds-tree');
      }
    );
  };
  const handleBstSearch = () => {
    const v = readVal();
    if (v === null) return;
    const res = searchBST(bstRoot, v);
    animateSequence(
      res.path,
      (id) => setBstHighlight((prev) => [...prev.slice(-1), id]),
      () => {
        setBstHighlight(res.foundId ? [res.foundId] : []);
        setMessage(
          res.foundId
            ? `Found ${v} in ${res.path.length} comparison(s)!`
            : `Value ${v} not found after checking ${res.path.length} node(s).`
        );
        recordCompletion('ds-tree');
      }
    );
  };
  const handleBstTraverse = (type: 'inorder' | 'preorder' | 'postorder') => {
    const res =
      type === 'inorder'
        ? traverseInorder(bstRoot)
        : type === 'preorder'
        ? traversePreorder(bstRoot)
        : traversePostorder(bstRoot);
    setTraversalLabel(type.charAt(0).toUpperCase() + type.slice(1));
    setTraversalOrder([]);
    animateSequence(
      res.ids,
      (id, idx) => {
        setBstHighlight([id]);
        setTraversalOrder(res.values.slice(0, idx + 1));
        setMessage(`${type} step ${idx + 1}: visited ${res.values[idx]}.`);
      },
      () => {
        setMessage(`${type} complete: [${res.values.join(', ')}].`);
        recordCompletion('ds-tree');
      }
    );
  };

  const selectTab = (id: DataStructureId) => {
    stopTimer();
    setDs(id);
    setError(null);
    setParams({ ds: id });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Data Structure Visualization Lab</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
            {TABS.find((t) => t.id === ds)?.label}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Every operation updates the real underlying data structure immediately.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shrink-0">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => selectTab(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                ds === t.id
                  ? 'bg-violet-600 text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="surface-panel rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="ds-val" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
              Value
            </label>
            <input
              id="ds-val"
              value={valueInput}
              onChange={(e) => setValueInput(e.target.value)}
              className="w-24 h-9 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] font-mono text-xs text-[var(--text-primary)]"
            />
          </div>

          {ds === 'array' && (
            <div>
              <label htmlFor="ds-idx" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                Index
              </label>
              <input
                id="ds-idx"
                value={indexInput}
                onChange={(e) => setIndexInput(e.target.value)}
                className="w-20 h-9 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] font-mono text-xs text-[var(--text-primary)]"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {ds === 'array' && (
              <>
                <button type="button" onClick={handleArrAccess} className="px-3 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium cursor-pointer">Access</button>
                <button type="button" onClick={handleArrUpdate} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Update</button>
                <button type="button" onClick={handleArrInsert} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Insert</button>
                <button type="button" onClick={handleArrDelete} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Delete</button>
                <button type="button" onClick={handleArrTraverse} className="px-3 h-9 rounded-lg border border-cyan-500/40 text-cyan-600 dark:text-cyan-400 text-xs font-medium cursor-pointer">Traverse</button>
              </>
            )}

            {ds === 'linkedList' && (
              <>
                <button type="button" onClick={handleListInsertHead} className="px-3 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium cursor-pointer">Insert Head</button>
                <button type="button" onClick={handleListInsertTail} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Insert Tail</button>
                <button type="button" onClick={handleListDelete} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Delete Value</button>
                <button type="button" onClick={handleListSearch} className="px-3 h-9 rounded-lg border border-cyan-500/40 text-cyan-600 dark:text-cyan-400 text-xs font-medium cursor-pointer">Search</button>
                <button type="button" onClick={handleListTraverse} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Traverse</button>
              </>
            )}

            {ds === 'stack' && (
              <>
                <button type="button" onClick={handlePush} className="px-3.5 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium cursor-pointer">Push</button>
                <button type="button" onClick={handlePop} className="px-3.5 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Pop</button>
                <button type="button" onClick={handlePeek} className="px-3.5 h-9 rounded-lg border border-cyan-500/40 text-cyan-600 dark:text-cyan-400 text-xs font-medium cursor-pointer">Peek</button>
                <button type="button" onClick={handleIsEmpty} className="px-3.5 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Is Empty</button>
              </>
            )}

            {ds === 'queue' && (
              <>
                <button type="button" onClick={handleEnqueue} className="px-3.5 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium cursor-pointer">Enqueue</button>
                <button type="button" onClick={handleDequeue} className="px-3.5 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Dequeue</button>
                <button type="button" onClick={handleQueuePeek} className="px-3.5 h-9 rounded-lg border border-cyan-500/40 text-cyan-600 dark:text-cyan-400 text-xs font-medium cursor-pointer">Peek</button>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                  {(['linear', 'circular'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setQueueMode(m)}
                      className={`px-2.5 py-1 text-xs rounded-md capitalize cursor-pointer ${
                        queueMode === m ? 'bg-cyan-600 text-white font-medium' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </>
            )}

            {ds === 'tree' && (
              <>
                <button type="button" onClick={handleBstInsert} className="px-3 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium cursor-pointer">Insert</button>
                <button type="button" onClick={handleBstSearch} className="px-3 h-9 rounded-lg border border-cyan-500/40 text-cyan-600 dark:text-cyan-400 text-xs font-medium cursor-pointer">Search</button>
                <button type="button" onClick={() => handleBstTraverse('inorder')} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Inorder</button>
                <button type="button" onClick={() => handleBstTraverse('preorder')} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Preorder</button>
                <button type="button" onClick={() => handleBstTraverse('postorder')} className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer">Postorder</button>
                <button
                  type="button"
                  onClick={() => {
                    stopTimer();
                    setBstRoot(buildSampleBST());
                    setBstHighlight([]);
                    setTraversalOrder([]);
                    setTraversalLabel('');
                    setMessage('Reset to balanced sample BST.');
                  }}
                  className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] cursor-pointer"
                >
                  Reset
                </button>
              </>
            )}
          </div>
        </div>
        {error ? (
          <p className="text-xs text-rose-500">{error}</p>
        ) : (
          <p className="text-xs text-[var(--text-secondary)]">{message}</p>
        )}
      </div>

      {/* Live Visualization Stage */}
      <div className="surface-panel rounded-xl p-6 min-h-[300px] flex flex-col justify-center">
        {ds === 'array' && (
          <div className="space-y-4">
            <div className="flex flex-wrap justify-center gap-3">
              <AnimatePresence mode="popLayout">
                {arr.map((v, i) => (
                  <motion.div
                    layout
                    key={`${i}-${v}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`w-20 rounded-xl border p-3 text-center transition-colors ${
                      arrActive === i
                        ? 'bg-cyan-500/20 border-cyan-400'
                        : 'bg-[var(--bg-secondary)] border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="font-mono text-lg font-bold tabular-nums">{v}</p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] mt-1">index {i}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {arr.length === 0 && <p className="text-center text-sm text-[var(--text-muted)]">Array is empty. Insert a value to begin.</p>}
          </div>
        )}

        {ds === 'linkedList' && (
          <div className="overflow-x-auto py-4">
            <div className="flex items-center justify-center gap-2 min-w-max mx-auto px-2">
              <span className="font-mono text-xs text-cyan-500 font-semibold mr-1">HEAD →</span>
              {list.map((node) => (
                <React.Fragment key={node.id}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex rounded-xl border overflow-hidden ${
                      listActiveId === node.id
                        ? 'border-cyan-400 bg-cyan-500/15'
                        : 'border-[var(--border-strong)] bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <div className="px-4 py-3 font-mono text-sm font-bold tabular-nums border-r border-[var(--border-subtle)]">
                      {node.value}
                    </div>
                    <div className="px-2.5 py-3 text-[10px] font-mono text-[var(--text-muted)] flex items-center">
                      next
                    </div>
                  </motion.div>
                  <ArrowRight className="w-4 h-4 text-violet-500 shrink-0" />
                </React.Fragment>
              ))}
              <span className="font-mono text-xs text-[var(--text-muted)]">null</span>
            </div>
          </div>
        )}

        {ds === 'stack' && (
          <div className="flex flex-col items-center gap-2 py-4">
            {stack.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)]">Stack is empty (TOP = -1).</p>
            ) : (
              <div className="w-56 flex flex-col-reverse gap-2 border-x-2 border-b-2 border-[var(--border-strong)] rounded-b-xl p-3 bg-[var(--bg-secondary)]/40">
                <AnimatePresence>
                  {stack.map((val, idx) => {
                    const isTop = idx === stack.length - 1;
                    return (
                      <motion.div
                        key={`${idx}-${val}`}
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        className={`px-4 py-3 rounded-lg border flex items-center justify-between font-mono text-sm ${
                          stackHighlight === idx || isTop
                            ? 'bg-violet-600/20 border-violet-400 text-[var(--text-primary)]'
                            : 'bg-[var(--bg-panel)] border-[var(--border-subtle)]'
                        }`}
                      >
                        <span className="font-bold tabular-nums">{val}</span>
                        <span className="text-[10px] text-cyan-500">{isTop ? 'TOP ←' : `[${idx}]`}</span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}

        {ds === 'queue' && queueMode === 'linear' && (
          <div className="overflow-x-auto py-4">
            <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
              <span className="font-mono text-xs text-emerald-500 font-semibold">FRONT →</span>
              {linearQueue.length === 0 ? (
                <span className="px-6 py-4 rounded-xl border border-dashed border-[var(--border-strong)] text-xs text-[var(--text-muted)]">
                  Empty Queue
                </span>
              ) : (
                linearQueue.map((val, idx) => (
                  <motion.div
                    layout
                    key={`${idx}-${val}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`w-20 py-4 rounded-xl border text-center font-mono text-sm font-bold tabular-nums ${
                      idx === 0
                        ? 'border-emerald-400 bg-emerald-500/15'
                        : idx === linearQueue.length - 1
                        ? 'border-violet-400 bg-violet-500/15'
                        : 'border-[var(--border-strong)] bg-[var(--bg-secondary)]'
                    }`}
                  >
                    {val}
                  </motion.div>
                ))
              )}
              <span className="font-mono text-xs text-violet-500 font-semibold">← REAR</span>
            </div>
          </div>
        )}

        {ds === 'queue' && queueMode === 'circular' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 max-w-2xl mx-auto">
              {circBuf.map((slot, idx) => {
                const isFront = circCount > 0 && idx === circFront;
                const isRear = circCount > 0 && idx === circRear;
                return (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 text-center transition-colors ${
                      slot !== null
                        ? isFront || isRear
                          ? 'bg-cyan-500/15 border-cyan-400'
                          : 'bg-[var(--bg-secondary)] border-[var(--border-strong)]'
                        : 'bg-[var(--bg-secondary)]/40 border-dashed border-[var(--border-subtle)]'
                    }`}
                  >
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">slot {idx}</p>
                    <p className="font-mono text-lg font-bold tabular-nums my-1">
                      {slot === null ? '—' : slot}
                    </p>
                    <p className="font-mono text-[10px] text-cyan-500 h-3">
                      {[isFront ? 'FRONT' : '', isRear ? 'REAR' : ''].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="text-center font-mono text-xs text-[var(--text-muted)]">
              count = {circCount} / {CIRCULAR_CAP} · next slot = (REAR + 1) % {CIRCULAR_CAP}
            </p>
          </div>
        )}

        {ds === 'tree' && (
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <svg viewBox="0 0 760 320" className="w-full min-w-[460px] max-h-[340px]">
                {bstNodes.map((n) =>
                  n.parentX !== null && n.parentY !== null ? (
                    <line
                      key={`edge-${n.id}`}
                      x1={n.parentX}
                      y1={n.parentY}
                      x2={n.x}
                      y2={n.y}
                      stroke="rgba(148,163,184,0.45)"
                      strokeWidth="1.75"
                    />
                  ) : null
                )}
                {bstNodes.map((n) => {
                  const active = bstHighlight.includes(n.id);
                  return (
                    <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
                      <circle
                        r={21}
                        fill={active ? '#0891B2' : '#0F172A'}
                        stroke={active ? '#22D3EE' : '#8B5CF6'}
                        strokeWidth={active ? 2.5 : 1.75}
                      />
                      <text
                        textAnchor="middle"
                        y={5}
                        fill="#F8FAFC"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {n.value}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            {traversalOrder.length > 0 && (
              <div className="px-4 py-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-mono flex flex-wrap items-center gap-2">
                <span className="text-cyan-500 font-semibold">{traversalLabel}:</span>
                {traversalOrder.map((v, idx) => (
                  <span key={`${v}-${idx}`}>{v}{idx < traversalOrder.length - 1 ? ' → ' : ''}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
