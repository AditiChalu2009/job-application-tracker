import { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Link } from 'react-router-dom';
import type { Job, JobStatus } from './types';
import { PipelineColumn } from './components/PipelineColumn';
import { JobForm } from './components/JobForm';

const INITIAL_JOBS: Job[] = [
  { id: '1', company: 'TechNova', role: 'Frontend Intern', link: '', status: 'Applied', appliedDate: '2026-12-20', followUpDate: '2027-01-05' },
  { id: '2', company: 'CloudSync', role: 'React Developer', link: '', status: 'Interview', appliedDate: '2026-12-18', followUpDate: '2027-01-04' },
  { id: '3', company: 'DataWave', role: 'UI Engineer', link: '', status: 'Saved', appliedDate: '2026-12-28', followUpDate: '' },
];

const STAGES: JobStatus[] = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function App() {
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);

  const handleAddJob = (newJob: Job) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const handleStatusChange = (id: string, newStatus: JobStatus) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, status: newStatus } : job))
    );
  };

  const handleDelete = (id: string) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const upcomingReminders = jobs
    .filter((job) => job.followUpDate)
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));

  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="navbar">
          <Link to="/" className="nav-brand">JobTracker</Link>
          <div className="nav-links">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Pipeline Board
            </NavLink>
            <NavLink to="/add" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              + Add Job
            </NavLink>
            <NavLink to="/reminders" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Reminders ({upcomingReminders.length})
            </NavLink>
          </div>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="page-header">
                  <h2>Job Application Pipeline</h2>
                  <span className="badge-count">{jobs.length} Total</span>
                </div>
                <div className="pipeline-board">
                  {STAGES.map((stage) => (
                    <PipelineColumn
                      key={stage}
                      status={stage}
                      jobs={jobs.filter((j) => j.status === stage)}
                      onStatusChange={handleStatusChange}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </>
            }
          />
          <Route path="/add" element={<JobForm onAddJob={handleAddJob} />} />
          <Route
            path="/reminders"
            element={
              <div>
                <div className="page-header">
                  <h2>Upcoming Reminders</h2>
                  <span className="badge-count">{upcomingReminders.length} Scheduled</span>
                </div>
                {upcomingReminders.length === 0 ? (
                  <p className="empty-state">No reminders scheduled.</p>
                ) : (
                  <div className="reminders-list">
                    {upcomingReminders.map((job) => (
                      <div className="reminder-item" key={job.id}>
                        <div>
                          <div className="job-role">{job.role}</div>
                          <div className="job-company" style={{ margin: 0 }}>
                            {job.company} &bull; {job.status}
                          </div>
                        </div>
                        <span className="reminder-date">{job.followUpDate}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}