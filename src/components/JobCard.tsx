import React from 'react';
import type { Job, JobStatus } from '../types';

interface JobCardProps {
  job: Job;
  onStatusChange: (id: string, newStatus: JobStatus) => void;
  onDelete: (id: string) => void;
}

const STATUSES: JobStatus[] = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

export const JobCard: React.FC<JobCardProps> = ({ job, onStatusChange, onDelete }) => {
  return (
    <div className="job-card">
      <h4 className="job-role">{job.role}</h4>
      <p className="job-company">{job.company}</p>
      {job.followUpDate && (
        <span className="job-followup">Follow-up: {job.followUpDate}</span>
      )}
      <div className="job-actions">
        <select
          className="status-select"
          value={job.status}
          onChange={(e) => onStatusChange(job.id, e.target.value as JobStatus)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button className="btn-delete" onClick={() => onDelete(job.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};