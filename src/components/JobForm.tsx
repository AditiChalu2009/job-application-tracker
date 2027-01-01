import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Job, JobStatus } from '../types';

interface JobFormProps {
  onAddJob: (job: Job) => void;
}

export const JobForm: React.FC<JobFormProps> = ({ onAddJob }) => {
  const navigate = useNavigate();
  const [company, setCompany] = useState<string>('');
  const [role, setRole] = useState<string>('');
  const [link, setLink] = useState<string>('');
  const [status, setStatus] = useState<JobStatus>('Applied');
  const [followUpDate, setFollowUpDate] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;

    const newJob: Job = {
      id: Date.now().toString(),
      company,
      role,
      link,
      status,
      appliedDate: new Date().toISOString().split('T')[0],
      followUpDate,
    };

    onAddJob(newJob);
    navigate('/');
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Add Job Application</h2>
      <div className="form-group">
        <label>Company Name *</label>
        <input
          type="text"
          placeholder="e.g. Google, Microsoft"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>Job Role *</label>
        <input
          type="text"
          placeholder="e.g. Frontend Intern"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label>Job Posting URL</label>
        <input
          type="url"
          placeholder="https://..."
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Pipeline Stage</label>
        <select value={status} onChange={(e) => setStatus(e.target.value as JobStatus)}>
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
      <div className="form-group">
        <label>Follow-up / Interview Date</label>
        <input
          type="date"
          value={followUpDate}
          onChange={(e) => setFollowUpDate(e.target.value)}
        />
      </div>
      <button className="btn-primary" type="submit">Save Job</button>
    </form>
  );
};