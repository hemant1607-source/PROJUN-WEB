import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Printer, ArrowLeft, ShieldCheck, Stethoscope } from 'lucide-react';
import { exportService } from '../../services/exportService';

interface DoctorReportViewProps {
  onBack: () => void;
}

export const DoctorReportView: React.FC<DoctorReportViewProps> = ({ onBack }) => {
  const {
    elderlyProfile,
    domainScores,
    pastSessions,
    reminders
  } = useAppData();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container" style={{ maxWidth: '840px', padding: 'var(--space-6) var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Top Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn btn-outline" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>Back to Clinical Hub</span>
        </button>
        <button className="btn btn-primary" onClick={handlePrint}>
          <Printer size={18} />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Formal Printable Document Card */}
      <div
        className="card"
        style={{
          backgroundColor: '#ffffff',
          color: '#0f172a',
          padding: 'var(--space-8)',
          border: '1px solid #cbd5e1',
          boxShadow: 'var(--shadow-md)',
          lineHeight: 1.5,
          borderRadius: 'var(--radius-lg)'
        }}
      >
        {/* Document Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #0D9488', paddingBottom: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0D9488', letterSpacing: '-0.02em' }}>
              PROJUN COGNITIVE ACTIVITY REPORT
            </h1>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
              Cognitive Stimulation, Memory Engagement & Daily Adherence Record
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569' }}>Date Generated:</span>
            <p style={{ fontSize: '0.9rem', fontWeight: 800 }}>{new Date().toLocaleDateString()}</p>
          </div>
        </div>

        {/* Patient Details */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)', backgroundColor: '#f8fafc', padding: 'var(--space-4)', borderRadius: '6px' }}>
          <div>
            <h4 style={{ fontSize: '0.85rem', color: '#64748b', textTransform: 'uppercase' }}>Patient Information</h4>
            <p style={{ fontSize: '1.1rem', fontWeight: 800 }}>{elderlyProfile.name}</p>
            <p style={{ fontSize: '0.85rem', color: '#334155' }}>
              Username: @{elderlyProfile.username} | Age: {elderlyProfile.age}
            </p>
            <p style={{ fontSize: '0.85rem', color: '#334155' }}>
              Emergency Contact: {elderlyProfile.emergencyContact.name} ({elderlyProfile.emergencyContact.phone})
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '0.85rem', color: '#64748b', textTransform: 'uppercase' }}>Engagement Status</h4>
            <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0D9488' }}>
              Mind Stage: {elderlyProfile.mindJourneyStage} ({elderlyProfile.mindJourneyProgress}%)
            </p>
            <p style={{ fontSize: '0.85rem', color: '#334155' }}>
              Daily Workout Streak: {elderlyProfile.streakDays} Consecutive Days
            </p>
          </div>
        </div>

        {/* Domain Scores Table */}
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
            Cognitive Domain Activity Breakdown
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#e2e8f0', color: '#334155' }}>
                <th style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>Domain</th>
                <th style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>Score</th>
                <th style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>Completed Tasks</th>
                <th style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>Trend</th>
              </tr>
            </thead>
            <tbody>
              {domainScores.map((ds) => (
                <tr key={ds.domain}>
                  <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', fontWeight: 600 }}>{ds.name}</td>
                  <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1', color: '#0D9488', fontWeight: 800 }}>{ds.currentScore}%</td>
                  <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>{ds.activitiesCompleted} sessions</td>
                  <td style={{ padding: '8px 12px', border: '1px solid #cbd5e1' }}>{ds.trend === 'improving' ? 'Improving (+)' : 'Stable (=)'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mandatory Non-Diagnostic Disclaimer */}
        <div style={{ borderTop: '2px solid #cbd5e1', paddingTop: 'var(--space-4)', marginTop: 'var(--space-4)', fontSize: '0.78rem', color: '#64748b', lineHeight: 1.4 }}>
          <strong>NON-DIAGNOSTIC MEDICAL DISCLAIMER:</strong> This report is generated by PROJUN for cognitive wellness, memory stimulation, and daily routine adherence tracking. It does not provide medical diagnoses, clinical staging, or therapeutic claims for Alzheimer&apos;s or dementia. Clinical interpretation should be conducted by accredited healthcare professionals in conjunction with standard clinical assessments.
        </div>
      </div>
    </div>
  );
};
