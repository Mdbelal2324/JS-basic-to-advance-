import React, { useState } from "react";

export default function CricketDashboard() {
  const matches = [
    {
      id: 1,
      teamA: "India",
      teamB: "Australia",
      score: "245/5",
      status: "LIVE",
      color: "bg-green-500",
      details: "India are batting strongly. Kohli is on crease."
    },
    {
      id: 2,
      teamA: "England",
      teamB: "Pakistan",
      score: "ENG Won",
      status: "COMPLETED",
      color: "bg-blue-500",
      details: "England won by 5 wickets."
    },
    {
      id: 3,
      teamA: "South Africa",
      teamB: "New Zealand",
      score: "Starts at 7 PM",
      status: "UPCOMING",
      color: "bg-orange-500",
      details: "Match will start in the evening."
    }
  ];

  const [selectedMatch, setSelectedMatch] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">🏏 Cricket Dashboard</h1>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {matches.map((match) => (
          <div
            key={match.id}
            onClick={() => setSelectedMatch(match)}
            className="bg-white p-5 rounded-xl shadow hover:shadow-xl cursor-pointer transition"
          >
            <h2 className="text-xl font-semibold mb-2">
              {match.teamA} vs {match.teamB}
            </h2>
            <p className="text-gray-700">Score: {match.score}</p>
            <span
              className={`inline-block mt-4 px-3 py-1 text-white text-sm rounded-full ${match.color}`}
            >
              {match.status}
            </span>
          </div>
        ))}
      </div>

      {/* Click Result Section */}
      {selectedMatch && (
        <div className="mt-10 bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-2">
            {selectedMatch.teamA} vs {selectedMatch.teamB}
          </h2>
          <p className="text-gray-700">Status: {selectedMatch.status}</p>
          <p className="mt-2">{selectedMatch.details}</p>
        </div>
      )}
    </div>
  );
}
