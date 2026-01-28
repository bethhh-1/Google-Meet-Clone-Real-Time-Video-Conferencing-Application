import { useSelector } from "react-redux";

export default function Sidebar() {
  const participants = useSelector((state) => state.meeting.participants);

  return (
    <div className="w-72 bg-gray-900 border-r border-gray-800 flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <h2 className="text-lg font-semibold">Participants ({participants.length})</h2>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        {participants.length === 0 ? (
          <p className="text-gray-400 text-center mt-10">No participants yet</p>
        ) : (
          participants.map((p, i) => (
            <div key={i} className="p-3 hover:bg-gray-800 rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                {p.name?.[0] || "?"}
              </div>
              <div>
                <div className="font-medium">{p.name || "User"}</div>
                <div className="text-xs text-gray-400">{p.role || "Participant"}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}