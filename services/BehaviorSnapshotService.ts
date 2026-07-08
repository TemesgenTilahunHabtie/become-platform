import { AIAnalysis } from '@/types/intercept';

export class BehaviorSnapshotService {
  public static formatAnalysis(activeAnalysisProfile: any): { activeAnalysisProfile: AIAnalysis | null } {
    return {
      activeAnalysisProfile: (activeAnalysisProfile || null) as AIAnalysis | null,
    };
  }
}