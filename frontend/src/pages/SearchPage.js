import React, { useState } from 'react';
import { Search as SearchIcon, Users, Briefcase, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    try {
      // Create search params based on filter
      // Alternatively, assuming we have a global search endpoint, but since we don't, 
      // let's fetch based on filter and do client side filtering or mock it for now.
      
      let searchResults = [];
      
      if (filter === "All" || filter === "Alumni") {
        const res = await api.get('/alumni/all');
        const alumni = res.data.alumni.filter(a => 
          a.name?.toLowerCase().includes(query.toLowerCase()) || 
          a.company?.toLowerCase().includes(query.toLowerCase())
        ).map(a => ({ ...a, type: 'Alumni' }));
        searchResults = [...searchResults, ...alumni];
      }

      if (filter === "All" || filter === "Jobs") {
        const res = await api.get('/jobs');
        const jobs = res.data.jobs.filter(j => 
          j.title?.toLowerCase().includes(query.toLowerCase()) || 
          j.company?.toLowerCase().includes(query.toLowerCase())
        ).map(j => ({ ...j, type: 'Job' }));
        searchResults = [...searchResults, ...jobs];
      }

      if (filter === "All" || filter === "Events") {
        const res = await api.get('/events');
        const events = res.data.filter(e => 
          e.title?.toLowerCase().includes(query.toLowerCase()) || 
          e.location?.toLowerCase().includes(query.toLowerCase())
        ).map(e => ({ ...e, type: 'Event' }));
        searchResults = [...searchResults, ...events];
      }

      setResults(searchResults);
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 min-h-[80vh]">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Global Search</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Search across alumni profiles, job postings, and upcoming events in one place.
        </p>
      </div>

      <form onSubmit={handleSearch} className="max-w-3xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex items-center border-2 border-primary/20 rounded-xl px-4 py-3 bg-white focus-within:border-primary transition-colors hover:shadow-sm">
            <SearchIcon className="text-gray-400 mr-3" size={24} />
            <input
              type="text"
              placeholder="Search for people, jobs, or events..."
              className="w-full outline-none text-lg bg-transparent"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select
              className="border-2 border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-primary text-gray-700 font-medium"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Alumni">Alumni</option>
              <option value="Jobs">Jobs</option>
              <option value="Events">Events</option>
            </select>
            <button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-bold transition whitespace-nowrap"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </div>
      </form>

      <div className="max-w-4xl mx-auto space-y-4">
        {results.length > 0 && (
          <p className="text-sm font-medium text-gray-500 mb-6 border-b pb-2">
            Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
          </p>
        )}

        {results.length === 0 && !loading && query && (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">No results found. Try a different search term.</p>
          </div>
        )}

        {results.map((item, idx) => (
          <div key={idx} className="bg-white border p-5 rounded-2xl hover:shadow-md transition-shadow flex items-start sm:items-center flex-col sm:flex-row gap-4">
            
            <div className="w-12 h-12 shrink-0 rounded-xl bg-gray-50 flex items-center justify-center">
              {item.type === 'Alumni' && <Users className="text-blue-500" />}
              {item.type === 'Job' && <Briefcase className="text-green-500" />}
              {item.type === 'Event' && <Calendar className="text-orange-500" />}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                  item.type === 'Alumni' ? 'bg-blue-50 text-blue-600' : 
                  item.type === 'Job' ? 'bg-green-50 text-green-600' : 
                  'bg-orange-50 text-orange-600'
                }`}>
                  {item.type}
                </span>
              </div>
              
              {item.type === 'Alumni' && (
                <>
                  <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.company} • {item.jobTitle}</p>
                </>
              )}
              
              {item.type === 'Job' && (
                <>
                  <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.company} • {item.location}</p>
                </>
              )}

              {item.type === 'Event' && (
                <>
                  <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.date} • {item.location}</p>
                </>
              )}
            </div>

            <button 
              onClick={() => {
                if (item.type === 'Alumni') navigate(`/profile/${item._id}`);
                if (item.type === 'Job') navigate('/jobs');
                if (item.type === 'Event') navigate('/events');
              }}
              className="mt-4 sm:mt-0 px-4 py-2 border rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors w-full sm:w-auto text-center"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
