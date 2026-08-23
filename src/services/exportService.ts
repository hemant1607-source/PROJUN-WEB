import { ElderlyProfile, DomainScore, GameSessionResult, ClinicalNote, Reminder } from '../types';

export const exportService = {
  printClinicalReport(
    profile: ElderlyProfile,
    domainScores: DomainScore[],
    sessions: GameSessionResult[],
    notes: ClinicalNote[],
    reminders: Reminder[]
  ) {
    window.print();
  }
};
