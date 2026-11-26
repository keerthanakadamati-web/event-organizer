'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { formatCurrency } from '@/lib/utils';

interface Event {
  id: string; code: string; title: string; eventType: string;
  customerName: string; customerPhone: string; customerEmail?: string;
  date: string; venue: string; guestCount: number; budgetPaise: number;
  notes?: string; status: string; createdAt: string;
}

interface Task { id: string; title: string; done: boolean; category: string; }
interface BudgetItem { name: string; estimatedPaise: number; paidPaise: number; category: string; }

const DEFAULT_TASKS: Task[] = [
  { id: '1', title: 'Book venue and confirm dates', done: true, category: 'Venue' },
  { id: '2', title: 'Finalize catering menu', done: false, category: 'Catering' },
  { id: '3', title: 'Book photographer & videographer', done: false, category: 'Media' },
  { id: '4', title: 'Arrange floral decoration', done: false, category: 'Decor' },
  { id: '5', title: 'Confirm DJ & sound system', done: false, category: 'Entertainment' },
  { id: '6', title: 'Send invitations', done: false, category: 'Communication' },
  { id: '7', title: 'Arrange transportation', done: false, category: 'Logistics' },
  { id: '8', title: 'Confirm guest RSVP count', done: false, category: 'Communication' },
];

const DEFAULT_BUDGET: BudgetItem[] = [
  { name: 'Venue', estimatedPaise: 0, paidPaise: 0, category: 'Venue' },
  { name: 'Catering', estimatedPaise: 0, paidPaise: 0, category: 'Catering' },
  { name: 'Decoration', estimatedPaise: 0, paidPaise: 0, category: 'Decor' },
  { name: 'Photography', estimatedPaise: 0, paidPaise: 0, category: 'Media' },
  { name: 'Entertainment', estimatedPaise: 0, paidPaise: 0, category: 'Entertainment' },
  { name: 'Miscellaneous', estimatedPaise: 0, paidPaise: 0, category: 'Other' },
];

type Tab = 'overview' | 'tasks' | 'budget' | 'vendors';

const STATUS_COLORS: Record<string, string> = {
  PLANNING: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  ACTIVE: 'bg-green-500/20 text-green-300 border-green-500/30',
  COMPLETED: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  CANCELLED: 'bg-red-500/20 text-red-300 border-red-500/30',
};

export default function EventWorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [tab, setTab] = useState<Tab>('overview');
  const [tasks, setTasks] = useState<Task[]>(DEFAULT_TASKS);
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>(DEFAULT_BUDGET);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('murthy_events_list') || '[]');
    const found = list.find((e: Event) => e.id === id);
    if (found) {
      setEvent(found);
      // Set budget based on event budget
      if (found.budgetPaise) {
        const perItem = Math.round(found.budgetPaise / 6);
        setBudgetItems(DEFAULT_BUDGET.map(item => ({ ...item, estimatedPaise: perItem })));
      }
    }
  }, [id]);

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, done: !t.done } : t));
  };

  if (!event) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-slate-400 mb-4">Event not found</p>
        <button onClick={() => router.push('/organizer/events')}
          className="text-purple-400 hover:text-white">← Back to Events</button>
      </div>
    </div>
  );

  const totalEstimated = budgetItems.reduce((s, i) => s + i.estimatedPaise, 0);
  const totalPaid = budgetItems.reduce((s, i) => s + i.paidPaise, 0);
  const remaining = event.budgetPaise - totalPaid;
  const doneTasks = tasks.filter(t => t.done).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
      {/* Header */}
      <div className="bg-slate-800/60 border-b border-slate-700 px-6 py-4">
        <button onClick={() => router.push('/organizer/events')}
          className="text-purple-300 hover:text-white text-sm mb-3 flex items-center gap-2">
          ← All Events
        </button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-slate-400 text-sm font-mono">{event.code}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${STATUS_COLORS[event.status] || STATUS_COLORS.PLANNING}`}>
                {event.status}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white">{event.title}</h1>
            <p className="text-slate-400 text-sm mt-1">
              📅 {new Date(event.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              &nbsp;&nbsp;📍 {event.venue}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-400">{formatCurrency(event.budgetPaise)}</div>
            <div className="text-slate-400 text-sm">Total Budget</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4 p-6">
        {[
          { label: 'Guest Count', value: `${event.guestCount} pax`, icon: '👥' },
          { label: 'Event Type', value: event.eventType, icon: '🎉' },
          { label: 'Tasks Done', value: `${doneTasks}/${tasks.length}`, icon: '✅' },
          { label: 'Budget Left', value: formatCurrency(remaining), icon: '💰' },
        ].map(stat => (
          <div key={stat.label} className="bg-slate-800/60 border border-slate-700 rounded-xl p-4">
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-white font-semibold">{stat.value}</div>
            <div className="text-slate-400 text-xs">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="px-6">
        <div className="flex gap-1 bg-slate-800/40 rounded-xl p-1 w-fit mb-6">
          {(['overview', 'tasks', 'budget', 'vendors'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-6 py-2 rounded-lg text-sm font-medium capitalize transition ${
                tab === t ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
              }`}>{t}</button>
          ))}
        </div>

        {/* Overview Tab */}
        {tab === 'overview' && (
          <div className="grid grid-cols-2 gap-6 pb-8">
            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Customer Details</h3>
              <div className="space-y-3">
                <InfoRow icon="👤" label="Name" value={event.customerName} />
                <InfoRow icon="📱" label="Mobile" value={event.customerPhone} />
                {event.customerEmail && <InfoRow icon="📧" label="Email" value={event.customerEmail} />}
              </div>
            </div>
            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Event Notes</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {event.notes || 'No notes added yet.'}
              </p>
            </div>
            <div className="col-span-2 bg-slate-800/60 border border-slate-700 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Progress Overview</h3>
              <div className="flex items-center gap-4 mb-2">
                <div className="flex-1 bg-slate-700 rounded-full h-3">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all"
                    style={{ width: `${Math.round((doneTasks / tasks.length) * 100)}%` }} />
                </div>
                <span className="text-white font-semibold">{Math.round((doneTasks / tasks.length) * 100)}%</span>
              </div>
              <p className="text-slate-400 text-sm">{doneTasks} of {tasks.length} tasks completed</p>
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {tab === 'tasks' && (
          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 pb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white font-semibold">Task Checklist</h3>
              <span className="text-slate-400 text-sm">{doneTasks}/{tasks.length} done</span>
            </div>
            <div className="space-y-3">
              {tasks.map(task => (
                <div key={task.id} onClick={() => toggleTask(task.id)}
                  className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition border ${
                    task.done ? 'border-green-500/30 bg-green-500/10' : 'border-slate-600 bg-slate-700/40 hover:bg-slate-700/60'
                  }`}>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
                    task.done ? 'bg-green-500 border-green-500' : 'border-slate-500'
                  }`}>
                    {task.done && <span className="text-white text-xs">✓</span>}
                  </div>
                  <div className="flex-1">
                    <span className={`text-sm font-medium ${task.done ? 'line-through text-slate-500' : 'text-white'}`}>
                      {task.title}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 bg-slate-700 px-2 py-1 rounded-full">{task.category}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Budget Tab */}
        {tab === 'budget' && (
          <div className="space-y-4 pb-8">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-center">
                <div className="text-green-400 font-bold text-lg">{formatCurrency(event.budgetPaise)}</div>
                <div className="text-slate-400 text-xs">Total Budget</div>
              </div>
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-center">
                <div className="text-blue-400 font-bold text-lg">{formatCurrency(totalEstimated)}</div>
                <div className="text-slate-400 text-xs">Estimated Spend</div>
              </div>
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-center">
                <div className={`font-bold text-lg ${remaining >= 0 ? 'text-purple-400' : 'text-red-400'}`}>{formatCurrency(remaining)}</div>
                <div className="text-slate-400 text-xs">Remaining</div>
              </div>
            </div>
            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Budget Breakdown</h3>
              <div className="space-y-3">
                {budgetItems.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-700/40 rounded-lg">
                    <span className="text-slate-300 text-sm">{item.name}</span>
                    <div className="flex gap-6 text-sm">
                      <div className="text-right">
                        <div className="text-slate-400 text-xs">Estimated</div>
                        <div className="text-white">{formatCurrency(item.estimatedPaise)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-slate-400 text-xs">Paid</div>
                        <div className="text-green-400">{formatCurrency(item.paidPaise)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Vendors Tab */}
        {tab === 'vendors' && (
          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 pb-8 text-center">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-white font-semibold mb-2">Vendor Assignments</h3>
            <p className="text-slate-400 text-sm mb-6">Assign vendors from the marketplace to this event</p>
            <button onClick={() => router.push('/marketplace')}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:opacity-90 transition">
              Browse Marketplace
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <div>
        <div className="text-slate-400 text-xs">{label}</div>
        <div className="text-white text-sm font-medium">{value}</div>
      </div>
    </div>
  );
}
