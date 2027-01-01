import React from 'react';
import type { Job, JobStatus } from '../types';
import { JobCard } from './JobCard';

interface PipelineColumnProps {
  status: JobStatus;
  jobs: Job[];
  onStatusChange: (id: string, newStatus: JobStatus) => void;
  onDelete: (id: string) => void;
}

export const PipelineColumn: React.FC<PipelineColumnProps> = ({
  status,
  jobs,
  onStatusChange,
  onDelete,
}) => {
  return (
    <div className="pipeline-column">
      <div className="column-header">
        <h3>{status}</h3>
        <span className="badge-count">{jobs.length}</span>
      </div>
      {jobs.length === 0 ? (
        <p className="empty-state">No applications</p>
      ) : (
        jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};