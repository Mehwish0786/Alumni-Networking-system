import React, { useEffect, useState } from "react";
import { Search, MapPin, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";

function AlumniDirectory() {

  const [alumni, setAlumni] = useState([]);
  const [filteredAlumni, setFilteredAlumni] = useState([]);
  const [search, setSearch] = useState("");
  const [batch, setBatch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Fetch Alumni Data
  useEffect(() => {

    fetch("http://localhost:5000/api/alumni/all")
      .then(res => res.json())
      .then(data => {
        setAlumni(data);
        setFilteredAlumni(data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });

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


            {/* Button */}

            <button
              onClick={()=>navigate(`/profile/${a._id}`)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >

              View Profile

            </button>

          </div>

        ))}

      </div>


      {/* No Results */}

      {!loading && filteredAlumni.length === 0 && (

        <p className="text-center text-gray-500 mt-10">
          No alumni found.
        </p>

      )}

    </div>

  );

}

export default AlumniDirectory;