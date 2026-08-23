import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Stethoscope, ShieldCheck, FileText, Printer, Award, AlertCircle, Building, MapPin, Activity, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';

export const ForDoctorsPage: React.FC = () => {
  const { trustedDoctorsDirectory } = useAppData();

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      <ScrollReveal>
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>Clinical Specialty & Institutional Network</span>
          <h1 style={{ fontSize: 'calc(2.4rem * var(--font-scale))', fontWeight: 800 }}>Accredited Cognitive Health Centers & Protocols</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1.05rem * var(--font-scale))', marginTop: 'var(--space-2)' }}>
            Recognized national healthcare institutions, memory clinic divisions, and certified geriatric neurology centers.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div className="card" style={{ backgroundColor: 'rgba(99, 102, 241, 0.08)', borderLeft: '4px solid var(--primary)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
            <AlertCircle size={22} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              <strong>Clinical Practice Integration & Guidelines:</strong> PROJUN provides observational, non-diagnostic longitudinal data on cognitive engagement, reaction velocity, and daily care routine adherence. It operates in synergy with established clinical batteries (e.g. MMSE, MoCA, ACE-III) without making automated diagnostic claims.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Clinical Workflow Highlights */}
      <ScrollReveal delay={200}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <Activity size={24} color="#38bdf8" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: '8px' }}>Longitudinal Trends</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px', lineHeight: 1.5 }}>
              Track 6-domain cognitive metrics across months to evaluate stability, participation consistency, and velocity changes.
            </p>
          </div>

          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <FileText size={24} color="#a855f7" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: '8px' }}>Care Coordination Notes</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px', lineHeight: 1.5 }}>
              Log observation notes and personalized cognitive exercises that sync directly with authorized family caregivers.
            </p>
          </div>

          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <ShieldCheck size={24} color="#34d399" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: '8px' }}>Patient Consent Sovereignty</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px', lineHeight: 1.5 }}>
              All specialist data access requires explicit, active patient authorization and can be revoked at any time.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Recognized Medical Institutions */}
      <div>
        <ScrollReveal>
          <h2 style={{ fontSize: 'calc(1.4rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Building size={20} color="var(--primary)" />
            National Centers of Excellence & Memory Divisions
          </h2>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
          {trustedDoctorsDirectory.map((inst, index) => (
            <ScrollReveal key={inst.id} delay={index * 100}>
              <div
                className="card card-interactive"
                style={{
                  padding: 'var(--space-6)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 'var(--space-4)',
                  height: '100%',
                  border: '1px solid rgba(99, 102, 241, 0.25)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-2)', flexWrap: 'wrap', gap: '4px' }}>
                    <span className="badge badge-primary">{inst.specialty}</span>
                    <span className="badge badge-success">Accredited</span>
                  </div>

                  <h3 style={{ fontSize: 'calc(1.2rem * var(--font-scale))', fontWeight: 800, marginTop: '4px' }}>{inst.name}</h3>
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

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--space-3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{inst.accreditation}</span>
                  <span className="badge badge-outline" style={{ fontSize: '0.75rem' }}>{inst.contactInfo}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};
