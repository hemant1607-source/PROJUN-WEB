import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import {
  Stethoscope,
  ShieldCheck,
  Award,
  FileText,
  Calendar,
  Building,
  MapPin,
  ExternalLink,
  Plus,
  Printer,
  Sparkles,
  Users,
  BookOpen
} from 'lucide-react';
import { UserGuidanceManual } from '../common/UserGuidanceManual';
import { ScrollReveal } from '../common/ScrollReveal';

interface DoctorDashboardProps {
  onOpenNewNote: () => void;
  onOpenScheduleApt: () => void;
  onOpenFullReport: () => void;
}

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({
  onOpenNewNote,
  onOpenScheduleApt,
  onOpenFullReport
}) => {
  const { currentUser } = useAuth();
  const {
    trustedDoctorsDirectory,
    registeredDoctors,
    elderlyProfile,
    domainScores,
    pastSessions
  } = useAppData();

  const [activeDirectoryTab, setActiveDirectoryTab] = useState<'trusted' | 'registered'>('trusted');
  const [isGuidanceOpen, setIsGuidanceOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      {/* Doctor Header Banner */}
      <ScrollReveal>
        <div
          className="card card-hero"
          style={{
            padding: 'var(--space-8)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
            border: '1px solid rgba(99, 102, 241, 0.35)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-2)' }}>
              <span className="badge badge-primary">
                🩺 Healthcare Workspace
              </span>
              <span className="badge badge-success">
                <ShieldCheck size={14} /> Clinical Accreditation Active
              </span>
            </div>
            <h1 style={{ fontSize: 'calc(2.2rem * var(--font-scale))', fontWeight: 800, color: '#ffffff' }}>
              Specialist Clinical Portal
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1rem * var(--font-scale))', marginTop: '6px' }}>
              Longitudinal Cognitive Activity Overview • Non-Diagnostic Cognitive Wellness Platform
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              className="btn btn-outline"
              onClick={() => setIsGuidanceOpen(true)}
              title="Clinical Guidelines & Manual"
            >
              <BookOpen size={18} color="#38bdf8" />
              <span>Specialist Guide</span>
            </button>

            <button
              className="btn btn-primary"
              onClick={onOpenFullReport}
              style={{ gap: '8px' }}
            >
              <Printer size={18} />
              <span>Print Clinical Summary Report</span>
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Authorized Patient Cognitive Activity Summary */}
      <ScrollReveal delay={100}>
        <div className="card" style={{ padding: 'var(--space-6)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            <div>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800 }}>
                Authorized Patient: {elderlyProfile.name} (@{elderlyProfile.username})
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Age: {elderlyProfile.age} • Stage: {elderlyProfile.mindJourneyStage} ({elderlyProfile.mindJourneyProgress}%) • Daily Consistency: {elderlyProfile.streakDays} Days
              </p>
            </div>
            <button className="btn btn-outline" onClick={onOpenNewNote} style={{ fontSize: '0.85rem' }}>
              <Plus size={16} /> Add Clinical Consultation Note
            </button>
          </div>

          {/* 6-Domain Skill Radar Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-3)' }}>
            {domainScores.map((ds) => (
              <div
                key={ds.domain}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-3)'
                }}
              >
                <span className="text-xs" style={{ color: 'var(--text-muted)', display: 'block' }}>{ds.name}</span>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#a5b4fc', margin: '2px 0' }}>
                  {ds.currentScore}%
                </div>
                <span className="text-xs" style={{ color: ds.trend === 'improving' ? 'var(--success)' : 'var(--text-secondary)' }}>
                  {ds.trend === 'improving' ? '↑ Improving' : '→ Consistent'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Real-World Trusted Medical Centers & Certified Specialists Directory */}
      <div>
        <ScrollReveal delay={200}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            <div>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Building size={20} color="var(--primary)" />
                Cognitive Neurology & Memory Specialist Network
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '2px' }}>
                Recognized healthcare institutions and accredited medical specialists across India.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--surface)', padding: '3px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <button
                className={`btn ${activeDirectoryTab === 'trusted' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setActiveDirectoryTab('trusted')}
                style={{ fontSize: '0.82rem', padding: '6px 12px' }}
              >
                🏥 Recognized Institutions
              </button>
              <button
                className={`btn ${activeDirectoryTab === 'registered' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setActiveDirectoryTab('registered')}
                style={{ fontSize: '0.82rem', padding: '6px 12px' }}
              >
                🩺 Registered Specialists ({registeredDoctors.length})
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Tab 1: Real World Trusted Centers */}
        {activeDirectoryTab === 'trusted' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
            {trustedDoctorsDirectory.map((inst, idx) => (
              <ScrollReveal key={inst.id} delay={100 + idx * 100}>
                <div
                  className="card card-interactive"
                  style={{
                    padding: 'var(--space-6)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 'var(--space-3)',
                    border: '1px solid rgba(99, 102, 241, 0.25)',
                    height: '100%'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-2)' }}>
                      <span className="badge badge-primary">{inst.specialty}</span>
                      <span className="badge badge-success">Accredited</span>
                    </div>

                    <h3 style={{ fontSize: 'calc(1.15rem * var(--font-scale))', fontWeight: 800 }}>{inst.name}</h3>
                    <h4 style={{ fontSize: '0.92rem', color: '#38bdf8', fontWeight: 600, marginTop: '2px' }}>
                      {inst.institution}
                    </h4>
                    <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={12} /> {inst.city}
                    </p>

                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 'var(--space-3)', lineHeight: 1.5 }}>
                      {inst.title}
                    </p>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--space-3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{inst.accreditation}</span>
                    <span className="badge badge-outline" style={{ fontSize: '0.75rem' }}>{inst.contactInfo}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Tab 2: Registered Doctors via Registration */}
        {activeDirectoryTab === 'registered' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
            {registeredDoctors.length === 0 ? (
              <div className="card" style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)' }}>
                No newly registered specialists on platform yet. Registered practitioners appear here with accreditation status.
              </div>
            ) : (
              registeredDoctors.map((doc, idx) => (
                <ScrollReveal key={doc.id} delay={100 + idx * 100}>
                  <div className="card" style={{ padding: 'var(--space-6)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{doc.name}</h3>
                        <span className="badge badge-primary">@{doc.username}</span>
                      </div>
                      <span className={`badge ${doc.verificationStatus === 'VERIFIED' ? 'badge-success' : 'badge-warning'}`}>
                        {doc.verificationStatus}
                      </span>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
                      Reg: {doc.registrationNumber} • {doc.qualification} • {doc.specialization}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
                      Hospital: {doc.hospital} ({doc.location})
                    </p>
                  </div>
                </ScrollReveal>
              ))
            )}
          </div>
        )}
      </div>

      {/* User Guidance Manual Modal */}
      <UserGuidanceManual
        isOpen={isGuidanceOpen}
        onClose={() => setIsGuidanceOpen(false)}
      />
    </div>
  );
};
