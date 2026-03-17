import React, { useState, useEffect, useContext } from "react";
import { Plus, X } from "lucide-react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const JobsPage = () => {
  const { user } = useContext(AuthContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [jobs, setJobs] = useState([]);
  
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newJob, setNewJob] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    link: ""
  });

  const fetchJobs = async (pageNumber = 1) => {
    try {
      const { data } = await api.get(`/jobs?page=${pageNumber}&limit=6`);
      if (pageNumber === 1) {
        setJobs(data.jobs);
      } else {
        setJobs(prev => [...prev, ...data.jobs]);
      }
      setPage(data.page);
      setTotalPages(data.pages);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handlePostJob = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/jobs', newJob);
      setShowModal(false);
      setNewJob({ title: "", company: "", location: "", description: "", link: "" });
      fetchJobs();
    } catch (err) {
      console.error("Failed to post job:", err);
      // fallback basic error handling 
      alert(err.response?.data?.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    return (
      (job.title?.toLowerCase().includes(search.toLowerCase()) || 
       job.company?.toLowerCase().includes(search.toLowerCase())) &&
      (filter === "All" || job.type === filter) // Add specific type property filtering when fully implemented
    );
  });

  const canPostJob = user && ['Admin', 'Faculty', 'Alumni'].includes(user.role);

  return (
    <div className="bg-gray-50 min-h-screen relative">

      {/* HERO */}
      <div className="bg-blue-900 text-white py-16 text-center px-4">
        <h1 className="text-4xl font-bold mb-3">Alumni Job Portal</h1>
        <p className="text-blue-100 mb-6">
          Explore career opportunities shared by alumni and partner companies
        </p>
        
        {canPostJob && (
          <button 
            onClick={() => setShowModal(true)}
            className="bg-white text-blue-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 flex items-center justify-center gap-2 mx-auto"
          >
            <Plus size={20} />
            Post a Job
          </button>
        )}
      </div>

      {/* SEARCH + FILTER */}
      <div className="max-w-6xl mx-auto p-4 md:p-10">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded-lg w-full outline-none focus:border-blue-500"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border p-3 rounded-lg outline-none focus:border-blue-500"
          >
            <option value="All">All Types</option>
            <option value="In Office">In Office</option>
            <option value="Work From Home">Work From Home</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        {/* JOB LIST */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div key={job._id || job.id} className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
              <div className="flex items-center gap-4 mb-4 border-b pb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl">
                  {job.company?.charAt(0) || 'C'}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                  <p className="text-gray-600">{job.company}</p>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <p className="text-sm text-gray-600">📍 {job.location || 'Not Specified'}</p>
                {job.package && <p className="text-sm text-gray-600">💰 {job.package}</p>}
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{job.description || 'No description provided.'}</p>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-gray-400">
                  Posted by: {job.postedBy?.name || 'System'}
                </span>
                
                <a 
                  href={job.link || '#'} 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
                  onClick={(e) => {
                    if(!job.link) {
                      e.preventDefault();
                      alert('No application link provided by poster.');
                    }
                  }}
                >
                  Apply Now
                </a>
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500">
              No jobs found.
            </div>
          )}
        </div>
        
        {/* LOAD MORE */}
        {page < totalPages && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => fetchJobs(page + 1)}
              className="bg-white border-2 border-blue-600 text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="bg-blue-900 text-white text-center py-6 mt-12">
        <p>© {new Date().getFullYear()} Vignan University | Alumni Job Portal</p>
      </div>

      {/* JOB POSTING MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[9999]">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
            >
              <X size={24} />
            </button>
            
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Post a Job</h2>
            
            <form onSubmit={handlePostJob} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                <input required type="text" value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Software Engineer" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                <input required type="text" value={newJob.company} onChange={e => setNewJob({...newJob, company: e.target.value})} className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Google" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                <input required type="text" value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Remote, Hyderabad" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Application Link / Email</label>
                <input type="text" value={newJob.link} onChange={e => setNewJob({...newJob, link: e.target.value})} className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://careers.google.com/..." />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Description</label>
                <textarea required value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} rows="4" className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Details about role, requirements, package..."></textarea>
              </div>
              
              <button disabled={loading} type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 mt-4 disabled:opacity-50">
                {loading ? 'Posting...' : 'Post Job'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default JobsPage;