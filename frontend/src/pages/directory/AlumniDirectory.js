import React, { useEffect, useState } from "react";
import { Search, MapPin, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function AlumniDirectory() {

  const [alumni, setAlumni] = useState([]);
  const [filteredAlumni, setFilteredAlumni] = useState([]);
  const [search, setSearch] = useState("");
  const [batch, setBatch] = useState("");
  const [loading, setLoading] = useState(true);
  
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  // Fetch Alumni Data
  const fetchDirectory = async (pageNumber = 1) => {
    try {
      const { data } = await api.get(`/alumni/all?page=${pageNumber}&limit=6`);
      if (pageNumber === 1) {
        setAlumni(data.alumni);
        // Initially set filtered to results 
        // Note: Real client-side filtering mixed with pagination is tricky. 
        // For a true implementation, search should be passed to the backend API.
        // We will just append for now.
        setFilteredAlumni(data.alumni);
      } else {
        setAlumni(prev => [...prev, ...data.alumni]);
      }
      setPage(data.page);
      setTotalPages(data.pages);
    } catch (err) {
      console.error("Failed to fetch alumni directory:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDirectory();
  }, []);


  // Search + Filter
  useEffect(() => {

    let results = [...alumni];

    if (search) {
      results = results.filter(a =>
        a.name?.toLowerCase().includes(search.toLowerCase()) ||
        a.company?.toLowerCase().includes(search.toLowerCase()) ||
        a.location?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (batch) {
      results = results.filter(a => a.batch === batch);
    }

    setFilteredAlumni(results);

  }, [search, batch, alumni]);


  // Get Unique Batches
  const batches = [...new Set(alumni.map(a => a.batch))];


  return (

    <div className="max-w-7xl mx-auto p-8">

      {/* Title */}

      <h1 className="text-3xl font-bold mb-6">
        Alumni Directory
      </h1>


      {/* Search + Filter */}

      <div className="flex flex-col md:flex-row gap-4 mb-8">

        {/* Search */}

        <div className="flex items-center border rounded-lg px-3 py-2 w-full">

          <Search size={18} className="text-gray-400"/>

          <input
            type="text"
            placeholder="Search alumni by name, company or location..."
            className="outline-none ml-2 w-full"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>


        {/* Batch Filter */}

        <select
          className="border rounded-lg px-3 py-2"
          value={batch}
          onChange={(e)=>setBatch(e.target.value)}
        >

          <option value="">All Batches</option>

          {batches.map((b,index)=>(
            <option key={index} value={b}>
              Batch {b}
            </option>
          ))}

        </select>

      </div>


      {/* Loading */}

      {loading && (
        <p className="text-center text-gray-500">
          Loading alumni...
        </p>
      )}


      {/* Alumni Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        {filteredAlumni.map((a)=> (

          <div
            key={a._id}
            className="bg-white border rounded-xl p-6 hover:shadow-lg transition"
          >

            {/* Avatar */}

            <div className="w-14 h-14 bg-blue-100 text-blue-600 flex items-center justify-center rounded-full text-xl font-bold overflow-hidden">

              {a.profileImage ? (

                <img
                  src={a.profileImage}
                  alt={a.name}
                  className="w-full h-full object-cover"
                />

              ) : (

                a.name?.charAt(0)

              )}

            </div>


            {/* Info */}

            <h2 className="mt-3 font-bold text-lg">
              {a.name}
            </h2>

            <p className="text-sm text-gray-500">
              Batch {a.batch || "N/A"}
            </p>


            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">

              <Briefcase size={16}/>

              {a.company || "Company not updated"}

            </div>


            <div className="flex items-center gap-2 text-sm text-gray-600">

              <MapPin size={16}/>

              {a.location || "Location not available"}

            </div>


            {/* Action Buttons */}

            <div className="flex gap-2 mt-4">
              <button
                onClick={()=>navigate(`/profile/${a._id}`)}
                className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 font-medium transition"
              >
                Profile
              </button>

              <button
                onClick={()=>navigate(`/chat?userId=${a._id}`)}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium transition"
              >
                Message
              </button>
            </div>

          </div>

        ))}

      </div>


      {/* No Results */}

      {!loading && filteredAlumni.length === 0 && (

        <p className="text-center text-gray-500 mt-10">
          No alumni found.
        </p>

      )}

      {/* LOAD MORE */}
      {!loading && page < totalPages && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => fetchDirectory(page + 1)}
            className="bg-white border-2 border-blue-600 text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition"
          >
            Load More Alumni
          </button>
        </div>
      )}

    </div>

  );

}

export default AlumniDirectory;