import React, { useState, useEffect, useContext } from "react";
import { Plus, X } from "lucide-react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const EventsPage = () => {
  const { user } = useContext(AuthContext);

  const [feedback, setFeedback] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    location: "",
    description: ""
  });

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events');
      setUpcomingEvents(data);
    } catch (err) {
      console.error('Failed to fetch events:', err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleFeedback = () => {
    if (feedback !== "") {
      setFeedbackList([...feedbackList, feedback]);
      setFeedback("");
    }
  };

  const handlePostEvent = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/events', newEvent);
      setShowModal(false);
      setNewEvent({ title: "", date: "", location: "", description: "" });
      fetchEvents();
    } catch (err) {
      console.error("Failed to post event:", err);
      alert(err.response?.data?.message || "Failed to post event");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    try {
      // Just an API stub for demo
      alert("Registration successful for this event!");
    } catch (err) {
      alert("Failed to register.");
    }
  }

  const handleDelete = async (eventId) => {
    if(window.confirm('Are you sure you want to delete this event?')) {
      try {
        await api.delete(`/events/${eventId}`);
        fetchEvents();
      } catch (err) {
        alert("Failed to delete event");
      }
    }
  }

  const canPostEvent = user && ['Admin', 'Faculty'].includes(user.role);

  return (
    <div className="bg-gray-50 min-h-screen relative">
      {/* HERO SECTION */}
      <div className="bg-blue-900 text-white py-16 text-center px-4">
        <h1 className="text-4xl font-bold mb-4">Alumni Events</h1>
        <p className="text-blue-100 mb-6">
          Stay connected with alumni meetups, technical events and networking opportunities.
        </p>

        {canPostEvent && (
          <button 
            onClick={() => setShowModal(true)}
            className="bg-white text-blue-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 flex items-center justify-center gap-2 mx-auto"
          >
            <Plus size={20} />
            Create Event
          </button>
        )}
      </div>

      {/* UPCOMING EVENTS */}
      <div className="max-w-6xl mx-auto p-4 md:p-10">
        <h2 className="text-3xl font-bold mb-8">Upcoming Events</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {upcomingEvents.map((event) => (
            <div key={event._id || event.id} className="bg-white shadow-md border rounded-2xl p-6 relative hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-2 text-gray-900">{event.title}</h3>
              <p className="text-gray-600">📅 Date: {new Date(event.date).toLocaleDateString()}</p>
              <p className="text-gray-600 mb-4">📍 Location: {event.location}</p>
              
              {event.description && <p className="text-sm text-gray-500 mb-4 line-clamp-3">{event.description}</p>}

              <div className="flex gap-2 mt-auto">
                <button 
                  onClick={() => handleRegister(event._id || event.id)}
                  className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition shadow-sm"
                >
                  Register
                </button>

                {canPostEvent && (
                  <button 
                    onClick={() => handleDelete(event._id || event.id)}
                    className="border border-red-200 text-red-600 hover:bg-red-50 px-5 py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}

          {upcomingEvents.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-2xl border border-dashed">
              No upcoming events found. Create one!
            </div>
          )}
        </div>
      </div>

      {/* PAST EVENTS GLOBALS */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-10">
          <h2 className="text-3xl font-bold mb-10">Past Events Gallery</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678" alt="event" className="rounded-xl shadow aspect-video object-cover" />
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" alt="event" className="rounded-xl shadow aspect-video object-cover" />
            <img src="https://images.unsplash.com/photo-1515169067868-5387ec356754" alt="event" className="rounded-xl shadow aspect-video object-cover" />
          </div>
        </div>
      </div>

      {/* EVENT VIDEOS */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-10">
          <h2 className="text-3xl font-bold mb-10">Event Videos</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <iframe className="w-full h-80 rounded-xl shadow-sm bg-white" src="https://www.youtube.com/embed/tgbNymZ7vqY" title="Event Video" frameBorder="0" allowFullScreen></iframe>
            <iframe className="w-full h-80 rounded-xl shadow-sm bg-white" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Event Video" frameBorder="0" allowFullScreen></iframe>
          </div>
        </div>
      </div>

      {/* FEEDBACK SECTION */}
      <div className="max-w-4xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold mb-6">Alumni Feedback</h2>
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border">
          <textarea
            className="w-full border p-4 rounded-xl mb-4 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Share your feedback about the events..."
            rows="4"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          ></textarea>
          <button
            onClick={handleFeedback}
            className="bg-blue-700 text-white font-bold px-6 py-3 rounded-xl shadow hover:bg-blue-800 transition"
          >
            Submit Feedback
          </button>
          
          <div className="mt-8 space-y-4">
            {feedbackList.map((item, index) => (
              <div key={index} className="bg-gray-50 border p-4 rounded-xl text-gray-700">
                "{item}"
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="bg-blue-900 text-white text-center py-6 mt-8">
        <p>© {new Date().getFullYear()} Vignan University | Alumni Events Portal</p>
      </div>

      {/* EVENT POSTING MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[9999]">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
            >
              <X size={24} />
            </button>
            
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Create Event</h2>
            
            <form onSubmit={handlePostEvent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
                <input required type="text" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Annual Alumni Meetup" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input required type="date" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                <input required type="text" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Main Auditorium, Campus" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} rows="4" className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Details about event, dress code, schedule..."></textarea>
              </div>
              
              <button disabled={loading} type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 mt-4 disabled:opacity-50 transition">
                {loading ? 'Creating...' : 'Create Event'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default EventsPage;