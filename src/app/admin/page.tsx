'use client';

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { usePolicies } from '../../context/PoliciesContext';
import Breadcrumb from '../../components/Breadcrumb';
import StatusBadge from '../../components/StatusBadge';
import PolicyFormModal from '../../components/PolicyFormModal';
import { Policy } from '../../types';
import { Plus, Settings } from 'lucide-react';
import { tintForIndex } from '../../lib/cardTints';

export default function AdminPage() {
  const router = useRouter();
  const { policies, savePolicy, deletePolicy } = usePolicies();
  const [isAdminFormOpen, setIsAdminFormOpen] = useState(false);
  const [editingAdminPolicy, setEditingAdminPolicy] = useState<Policy | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pb-16 space-y-6 animate-fade-in">
      <Breadcrumb
        items={[
          { label: 'Archive Home', onClick: () => router.push('/') },
          { label: 'Administrative Desk' },
        ]}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink-900/10 pb-6">
        <div>
          <h1 className="font-headline uppercase text-3xl sm:text-4xl text-ink-900 tracking-tight flex items-center gap-3">
            <Settings className="w-7 h-7 text-brass-500" />
            <span>Administrative Registry Console</span>
          </h1>
          <p className="text-xs font-mono text-ink-500 mt-2 uppercase tracking-wide">
            Create, audit, update, and manage verified policy indices
          </p>
        </div>

        <button
          onClick={() => { setEditingAdminPolicy(null); setIsAdminFormOpen(true); }}
          className="flex items-center justify-center gap-1.5 bg-green-900 hover:bg-green-700 text-white font-sans font-bold text-xs px-5 py-3 rounded-full uppercase tracking-wide transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>INDEX NEW verified Gazette</span>
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className={`${tintForIndex(0)} p-4 rounded-2xl text-center`}>
          <span className="block font-mono text-xl font-extrabold text-green-900">{policies.length}</span>
          <span className="block text-[10px] font-mono text-ink-500 uppercase tracking-wider mt-0.5">Total Records</span>
        </div>
        <div className={`${tintForIndex(1)} p-4 rounded-2xl text-center`}>
          <span className="block font-mono text-xl font-extrabold text-grass-600">
            {policies.filter((p) => p.status === 'active').length}
          </span>
          <span className="block text-[10px] font-mono text-ink-500 uppercase tracking-wider mt-0.5">Active Statutes</span>
        </div>
        <div className={`${tintForIndex(2)} p-4 rounded-2xl text-center`}>
          <span className="block font-mono text-xl font-extrabold text-status-superseded">
            {policies.filter((p) => p.status === 'superseded').length}
          </span>
          <span className="block text-[10px] font-mono text-ink-500 uppercase tracking-wider mt-0.5">Superseded</span>
        </div>
        <div className={`${tintForIndex(3)} p-4 rounded-2xl text-center`}>
          <span className="block font-mono text-xl font-extrabold text-brass-500">
            {policies.reduce((acc, p) => acc + p.downloadCount, 0).toLocaleString()}
          </span>
          <span className="block text-[10px] font-mono text-ink-500 uppercase tracking-wider mt-0.5">Total Downloads</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead>
              <tr className="bg-ink-100 text-ink-500 font-bold uppercase tracking-wider">
                <th className="px-5 py-3.5">Ref Code</th>
                <th className="px-5 py-3.5">Statute Title</th>
                <th className="px-5 py-3.5">Agency</th>
                <th className="px-5 py-3.5">Sector</th>
                <th className="px-5 py-3.5">Year</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">DLs</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 text-ink-900">
              {policies.map((p) => (
                <tr key={p.id} className="hover:bg-ink-100/30 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-green-900">{p.referenceCode}</td>
                  <td className="px-5 py-3.5 font-sans font-medium max-w-xs truncate">{p.title}</td>
                  <td className="px-5 py-3.5 font-bold">{p.agency}</td>
                  <td className="px-5 py-3.5 text-ink-500">{p.sector}</td>
                  <td className="px-5 py-3.5 font-semibold">{p.year}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={p.status} size="sm" />
                  </td>
                  <td className="px-5 py-3.5 font-bold text-brass-500">{p.downloadCount}</td>
                  <td className="px-5 py-3.5 text-right space-x-2">
                    <button
                      onClick={() => router.push(`/policy/${p.id}`)}
                      className="text-grass-600 hover:text-green-900 hover:underline font-bold"
                      title="Preview Detail"
                    >
                      Read
                    </button>
                    <span>·</span>
                    <button
                      onClick={() => { setEditingAdminPolicy(p); setIsAdminFormOpen(true); }}
                      className="text-brass-500 hover:text-brass-500/80 font-bold"
                      title="Edit records"
                    >
                      Edit
                    </button>
                    <span>·</span>
                    <button
                      onClick={() => {
                        if (confirm(`Delete ${p.title} permanently from registry?`)) {
                          deletePolicy(p.id);
                        }
                      }}
                      className="text-status-superseded hover:text-status-superseded/80 font-bold"
                      title="Delete policy"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {policies.length === 0 && (
          <div className="text-center py-10 font-sans text-ink-500">
            No policy records currently in registry. Click "Index New Verified Gazette" to get started.
          </div>
        )}
      </div>

      <PolicyFormModal
        isOpen={isAdminFormOpen}
        onClose={() => { setIsAdminFormOpen(false); setEditingAdminPolicy(null); }}
        onSave={savePolicy}
        onDelete={deletePolicy}
        editingPolicy={editingAdminPolicy}
      />
    </div>
  );
}
