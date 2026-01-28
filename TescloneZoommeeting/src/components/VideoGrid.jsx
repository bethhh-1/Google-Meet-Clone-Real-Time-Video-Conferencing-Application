import { useSelector } from "react-redux";

export default function VideoGrid() {
  const { cameraOn, participants } = useSelector((state) => state.meeting);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 h-full">
      {/* Your own video */}
      <div className="bg-gray-800 rounded-xl overflow-hidden relative aspect-video flex items-center justify-center">
        {cameraOn ? (
          <div className="text-gray-400">Your camera feed here</div>
        ) : (
          <div className="flex flex-col items-center text-gray-500">
            <svg className="w-16 h-16 mb-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 10.5V7c0-.83-.67-1.5-1.5-1.5h-11c-.17 0-.34.03-.5.08L3.38 3.5 2 4.88l18 18 1.38-1.38-3.12-3.12c.16-.16.24-.36.24-.58v-3.5l4 4v-11l-4 4zM5 17V7.12l9.88 9.88H5.5c-.28 0-.5-.22-.5-.5z" />
            </svg>
            <span>Camera is off</span>
          </div>
        )}
        <div className="absolute bottom-3 left-3 bg-black/60 px-3 py-1 rounded-full text-sm">
          You
        </div>
      </div>

      {/* Other participants */}
      {participants.slice(1).map((p, i) => (
        <div
          key={i}
          className="bg-gray-800 rounded-xl overflow-hidden relative aspect-video flex items-center justify-center"
        >
          <div className="text-gray-400">{p.name}'s video</div>
          <div className="absolute bottom-3 left-3 bg-black/60 px-3 py-1 rounded-full text-sm">
            {p.name}
          </div>
        </div>
      ))}
    </div>
  );
}