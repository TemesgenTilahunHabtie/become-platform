import { Intercept } from '@/types/intercept';

export interface InterceptRepository {
  findAll(): Promise<Intercept[]>;
  findById(id: string): Promise<Intercept | null>;
  save(record: any): Promise<Intercept>;
  compileDashboardSnapshot(intercepts: Intercept[]): any;
}