import React from "react";

function StatCard({ title, value, icon, color }) {

  return (

    <div className="bg-white border p-6 rounded-xl shadow-sm flex items-center gap-4">

      <div className={`w-12 h-12 ${color} flex items-center justify-center rounded-full`}>
        {icon}
      </div>

      <div>

        <p className="text-gray-500 text-sm">
          {title}
        </p>

        <h3 className="text-2xl font-bold">
          {value}
        </h3>

      </div>

    </div>

  );

}

export default StatCard;