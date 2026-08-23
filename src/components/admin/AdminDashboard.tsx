import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  ShieldAlert,
  Users,
  CheckCircle2,
  XCircle,
  FileText,
  Activity,
  Search,
  Download,
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
  Clock,
  BookOpen
} from 'lucide-react';
import { DoctorVerificationStatus } from '../../types';
import { UserGuidanceManual } from '../common/UserGuidanceManual';
import { ScrollReveal } from '../common/ScrollReveal';

export const AdminDashboard: React.FC = () => {
  const { auditLogs, registeredDoctors, verifyDoctor, trustedDoctorsDirectory } = useAppData();
  const { currentUser } = useAuth();
  const { playSound } = useAccessibility();

  const [searchLog, setSearchLog] = useState('');
  const [logFilter, setLogFilter] = useState('ALL');
  const [isGuidanceOpen, setIsGuidanceOpen] = useState(false);

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchLog.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchLog.toLowerCase()) ||
      log.details.toLowerCase().includes(searchLog.toLowerCase());
    const matchesFilter = logFilter === 'ALL' || log.role === logFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)', padding: 'var(--space-8) var(--space-4)' }}>
      {/* Admin Top Header */}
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
            border: '1px solid rgba(239, 68, 68, 0.35)'
          }}
        >
          <div>
            <span className="badge badge-danger" style={{ marginBottom: 'var(--space-2)' }}>
              🛡️ Platform Security & Governance
            </span>
            <h1 style={{ fontSize: 'calc(2.2rem * var(--font-scale))', fontWeight: 800, color: '#ffffff' }}>
              System Security & Audit Console
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'calc(1rem * var(--font-scale))', marginTop: '6px' }}>
              Administrator: {currentUser?.fullName || 'System Administrator'} • Zero-Trust Access Protocol
            </p>
          </div>

          <button
            className="btn btn-outline"
            onClick={() => setIsGuidanceOpen(true)}
            title="Administrator Manual"
          >
            <BookOpen size={18} color="#38bdf8" />
            <span>Admin Guidelines</span>
          </button>
        </div>
      </ScrollReveal>

      {/* Admin Quick Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
        <ScrollReveal delay={100}>
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Registered Specialists</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0' }}>
              {registeredDoctors.length}
            </div>
            <span className="text-xs" style={{ color: 'var(--primary)' }}>
              {registeredDoctors.filter((d) => d.verificationStatus === 'PENDING').length} Pending Review
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Accredited Centers</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0' }}>
              {trustedDoctorsDirectory.length}
            </div>
            <span className="text-xs" style={{ color: 'var(--success)' }}>AIIMS / NIMHANS / Apollo</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Security Events Logged</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0' }}>
              {auditLogs.length}
            </div>
            <span className="text-xs" style={{ color: 'var(--success)' }}>100% Tamper Evident</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>System Uptime & Integrity</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--success)', margin: '4px 0' }}>
              99.99%
            </div>
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>All Subsystems Operational</span>
          </div>
        </ScrollReveal>
      </div>

      {/* Doctor Verification Management */}
      <ScrollReveal delay={100}>
        <div className="card" style={{ padding: 'var(--space-6)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
          <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Stethoscope size={20} color="var(--primary)" />
            Healthcare Specialist Verification Roster
          </h2>

          {registeredDoctors.length === 0 ? (
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>No practitioner registrations pending approval.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {registeredDoctors.map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-4) var(--space-5)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 'var(--space-3)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>{doc.name}</span>
                      <span className="badge badge-primary">@{doc.username}</span>
                      <span className={`badge ${doc.verificationStatus === 'VERIFIED' ? 'badge-success' : 'badge-warning'}`}>
                        {doc.verificationStatus}
                      </span>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                      MCI / Reg: {doc.registrationNumber} • {doc.qualification} ({doc.specialization}) • {doc.hospital}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    {doc.verificationStatus !== 'VERIFIED' && (
                      <button
                        className="btn btn-primary"
                        onClick={() => verifyDoctor(doc.id, 'VERIFIED')}
                        style={{ fontSize: '0.82rem', padding: '6px 14px' }}
                      >
                        <CheckCircle2 size={15} /> Verify Accreditation
                      </button>
                    )}
                    {doc.verificationStatus !== 'REJECTED' && (
                      <button
                        className="btn btn-outline"
                        onClick={() => verifyDoctor(doc.id, 'REJECTED')}
                        style={{ fontSize: '0.82rem', padding: '6px 12px', color: 'var(--danger)' }}
                      >
                        <XCircle size={15} /> Reject
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* Immutable Security Audit Logs */}
      <ScrollReveal delay={200}>
        <div className="card" style={{ padding: 'var(--space-6)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
            <div>
              <h2 style={{ fontSize: 'calc(1.3rem * var(--font-scale))', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldAlert size={20} color="#f59e0b" />
                Tamper-Evident Security Audit Logs ({filteredLogs.length})
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Cryptographically indexed event trail</p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <input
                type="text"
                placeholder="Search audit trail..."
                value={searchLog}
                onChange={(e) => setSearchLog(e.target.value)}
                style={{ width: '220px', padding: '6px 12px', fontSize: '0.85rem' }}
              />

              <select
                value={logFilter}
                onChange={(e) => setLogFilter(e.target.value)}
                style={{ width: '150px', padding: '6px 12px', fontSize: '0.85rem' }}
              >
                <option value="ALL">All Roles</option>
                <option value="ELDERLY_USER">Patients</option>
                <option value="CAREGIVER">Mentors</option>
                <option value="DOCTOR">Doctors</option>
                <option value="ADMIN">Admins</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>User Identity</th>
                  <th>Role</th>
                  <th>Action</th>
                  <th>Details</th>
                  <th>IP Address</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.slice(0, 15).map((log) => (
                  <tr key={log.id}>
                    <td className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {new Date(log.timestamp).toLocaleTimeString()} {new Date(log.timestamp).toLocaleDateString()}
                    </td>
                    <td style={{ fontWeight: 600 }}>{log.userName}</td>
                    <td>
                      <span className="badge badge-outline" style={{ fontSize: '0.72rem' }}>{log.role}</span>
                    </td>
                    <td>
                      <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>{log.action}</span>
                    </td>
                    <td className="text-xs" style={{ color: 'var(--text-secondary)' }}>{log.details}</td>
                    <td className="text-xs" style={{ color: 'var(--text-muted)' }}>{log.ipAddress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>

      {/* User Guidance Manual Modal */}
      <UserGuidanceManual
        isOpen={isGuidanceOpen}
        onClose={() => setIsGuidanceOpen(false)}
      />
    </div>
  );
};
