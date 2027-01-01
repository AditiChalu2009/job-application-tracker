export type JobStatus = 'Saved' | 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export interface Job {
  id: string;
  company: string;
  role: string;
  link: string;
  status: JobStatus;
  appliedDate: string;
  followUpDate: string;
}