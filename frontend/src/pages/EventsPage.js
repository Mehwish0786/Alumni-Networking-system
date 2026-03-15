import React, { useState } from "react";

const EventsPage = () => {

  const [feedback, setFeedback] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);

  const upcomingEvents = [
    {
      id: 1,
      title: "Vignan Alumni Grand Meet 2026",
      date: "10 April 2026",
      location: "Vignan University Main Auditorium"
    },
    {
      id: 2,
      title: "IT Department Alumni Tech Talk",
      date: "25 May 2026",
      location: "IT Seminar Hall"
    }
  ];

  const handleFeedback = () => {
    if (feedback !== "") {
      setFeedbackList([...feedbackList, feedback]);
      setFeedback("");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}

      <div className="bg-blue-900 text-white py-16 text-center">

        <h1 className="text-4xl font-bold mb-4">
          Alumni Events
        </h1>

        <p className="text-blue-100">
          Stay connected with alumni meetups, technical events and networking opportunities.
        </p>

      </div>


      {/* UPCOMING EVENTS */}

      <div className="max-w-6xl mx-auto p-10">

        <h2 className="text-3xl font-bold mb-8">
          Upcoming Events
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {upcomingEvents.map((event) => (

            <div key={event.id} className="bg-white shadow-md rounded-lg p-6">

              <h3 className="text-xl font-bold mb-2">
                {event.title}
              </h3>

              <p className="text-gray-600">
                📅 Date: {event.date}
              </p>

              <p className="text-gray-600 mb-4">
                📍 Location: {event.location}
              </p>

              <button className="bg-blue-700 text-white px-5 py-2 rounded hover:bg-blue-800">
                Register
              </button>

            </div>

          ))}

        </div>

      </div>


      {/* PAST EVENTS PHOTOS */}

      <div className="bg-white py-16">

        <div className="max-w-6xl mx-auto px-10">

          <h2 className="text-3xl font-bold mb-10">
            Past Events Gallery
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <img
              src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
              alt="event"
              className="rounded-lg shadow"
            />

            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="event"
              className="rounded-lg shadow"
            />

            <img
              src="https://images.unsplash.com/photo-1515169067868-5387ec356754"
              alt="event"
              className="rounded-lg shadow"
            />

          </div>

        </div>

      </div>


      {/* EVENT VIDEOS */}

      <div className="bg-gray-100 py-16">

        <div className="max-w-6xl mx-auto px-10">

          <h2 className="text-3xl font-bold mb-10">
            Event Videos
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <iframe
              className="w-full h-80 rounded-lg"
              src="https://www.youtube.com/embed/tgbNymZ7vqY"
              title="Event Video"
              frameBorder="0"
              allowFullScreen
            ></iframe>

            <iframe
              className="w-full h-80 rounded-lg"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Event Video"
              frameBorder="0"
              allowFullScreen
            ></iframe>

          </div>

        </div>

      </div>


      {/* FEEDBACK SECTION */}

      <div className="max-w-4xl mx-auto py-16">

        <h2 className="text-3xl font-bold mb-6">
          Alumni Feedback
        </h2>

        <div className="bg-white p-6 rounded shadow">

          <textarea
            className="w-full border p-3 rounded mb-4"
            placeholder="Share your feedback about the events..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          ></textarea>

          <button
            onClick={handleFeedback}
            className="bg-blue-700 text-white px-5 py-2 rounded"
          >
            Submit Feedback
          </button>

          <div className="mt-6">

            {feedbackList.map((item, index) => (

              <p key={index} className="border-b py-2">
                {item}
              </p>

            ))}

          </div>

        </div>

      </div>


      {/* FOOTER */}

      <div className="bg-blue-900 text-white text-center py-6">

        <p>
          © {new Date().getFullYear()} Vignan University | Alumni Events Portal
        </p>

      </div>

    </div>
  );
};

export default EventsPage;