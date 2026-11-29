import React from 'react';

export default function OptimizationSummaryCard({ summary }) {
  if (!summary) return null;

  const allocated = Number(summary.allocated_budget ?? 0);
  const maxBudget = Number(summary.max_allowed_budget ?? 500);
  const remaining = Number(summary.budget_remaining ?? Math.max(0, maxBudget - allocated));
  const hoursRecovered = Number(summary.expected_hours_recovered ?? 0);
  const riskWeight = Number(summary.delay_risk_weight ?? 0);

  const safeCap = maxBudget > 0 ? maxBudget : 500;
  const utilizationPct = Math.min(100, Math.max(0, (allocated / safeCap) * 100));

  return (
    <div
      style={{
        marginTop: '20px',
        backgroundColor: '#0B0F17',
        padding: '20px',
        borderRadius: '12px',
        border: '1px solid #1E293B',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '14px',
        }}
      >
        <div>
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#38BDF8', margin: 0 }}>
            HiGHS Linear Optimization Summary
          </h3>
          <p style={{ fontSize: '12px', color: '#94A3B8', margin: '4px 0 0 0' }}>
            Solver: <span style={{ color: '#E2E8F0' }}>{summary.solver || 'scipy.optimize.linprog (highs)'}</span>
            {' • '}
            Risk Weight: <span style={{ color: '#E2E8F0' }}>{riskWeight}</span>
          </p>
        </div>
        <span
          style={{
            fontSize: '11px',
            color: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '999px',
            padding: '4px 10px',
            fontWeight: 500,
          }}
        >
          {summary.recommended_action_id || 'REC-00'}
        </span>
      </div>

      <div
        style={{
          backgroundColor: '#161C28',
          padding: '12px 14px',
          borderRadius: '8px',
          border: '1px solid #1E293B',
          marginBottom: '16px',
        }}
      >
        <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>
          Recommended Optimal Action
        </div>
        <div style={{ fontSize: '14px', fontWeight: 500, color: '#F8FAFC', marginTop: '4px' }}>
          {summary.recommended_action_title || 'Standard Route Operating Optimally - No Action Required'}
        </div>
        {summary.solver_status && (
          <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '6px' }}>
            {summary.solver_status}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '14px' }}>
        <div style={{ backgroundColor: '#161C28', padding: '12px', borderRadius: '8px', border: '1px solid #1E293B' }}>
          <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>
            Allocated Budget
          </span>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#38BDF8', marginTop: '4px' }}>
            ${allocated.toFixed(1)}
          </div>
        </div>
        <div style={{ backgroundColor: '#161C28', padding: '12px', borderRadius: '8px', border: '1px solid #1E293B' }}>
          <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>
            Budget Remaining
          </span>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#10B981', marginTop: '4px' }}>
            ${remaining.toFixed(1)}
          </div>
        </div>
        <div style={{ backgroundColor: '#161C28', padding: '12px', borderRadius: '8px', border: '1px solid #1E293B' }}>
          <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>
            Hours Recovered
          </span>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#F8FAFC', marginTop: '4px' }}>
            {hoursRecovered.toFixed(1)} hrs
          </div>
        </div>
      </div>

      {/* Budget Cap Utilization Bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#94A3B8', marginBottom: '6px' }}>
          <span>Budget Cap Utilization ({utilizationPct.toFixed(1)}%)</span>
          <span>Cap: ${safeCap.toFixed(1)}</span>
        </div>
        <div style={{ width: '100%', height: '8px', backgroundColor: '#1E293B', borderRadius: '999px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${utilizationPct}%`,
              height: '100%',
              backgroundColor: utilizationPct > 90 ? '#F59E0B' : '#38BDF8',
              transition: 'width 0.25s ease',
            }}
          />
        </div>
      </div>
    </div>
  );
}
