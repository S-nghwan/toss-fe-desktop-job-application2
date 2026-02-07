export interface JobCatalog {
  id: string;
  name: string;
}

const ALL_CATALOG: JobCatalog[] = [
  { id: 'JOB001', name: 'Frontend Developer' },
  { id: 'JOB002', name: 'Server Developer' },
  { id: 'JOB003', name: 'iOS Developer' },
  { id: 'JOB004', name: 'Android Developer' },
  { id: 'JOB005', name: 'DevOps Engineer' },
  { id: 'JOB006', name: 'Data Engineer' },
  { id: 'JOB007', name: 'Machine Learning Engineer' },
  { id: 'JOB008', name: 'Site Reliability Engineer' },
  { id: 'JOB009', name: 'Security Engineer' },
  { id: 'JOB010', name: 'QA Engineer' },
  { id: 'JOB011', name: 'Database Engineer' },
  { id: 'JOB012', name: 'System Engineer' },
  { id: 'JOB013', name: 'Network Engineer' },
  { id: 'JOB014', name: 'AI/ML Researcher' },
  { id: 'JOB015', name: 'Infrastructure Engineer' },
  { id: 'JOB016', name: 'Product Owner' },
  { id: 'JOB017', name: 'Product Designer' },
  { id: 'JOB018', name: 'Product Manager' },
  { id: 'JOB019', name: 'Data Analyst' },
];

export function allJobCatalogs() {
  return ALL_CATALOG.flat(Infinity) as JobCatalog[];
}
