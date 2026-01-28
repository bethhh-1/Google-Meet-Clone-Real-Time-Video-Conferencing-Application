import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import VideoGrid from "../components/VideoGrid";
import { toggleMic, toggleCamera, addParticipant } from "../features/meeting/meetingSlice";

export default function Meeting() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { micOn, cameraOn } = useSelector((state) => state.meeting);

  // Local state for screen sharing
  const [isSharingScreen, setIsSharingScreen] = useState(false);

  useEffect(() => {
    // Add yourself as participant
    dispatch(addParticipant({ name: "You", role: "Host" }));
    
    
  }, [dispatch]);

  const handleLeaveMeeting = () => {
    navigate("/");
  };

  const toggleScreenShare = () => {
    setIsSharingScreen(prev => !prev);
    if (!isSharingScreen) {
      alert("Screen sharing started (placeholder)");
    } else {
      alert("Screen sharing stopped (placeholder)");
    }
  };

  return (
    <div className="h-screen w-screen bg-gray-950 text-white flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 p-4 overflow-auto">
          <VideoGrid />
        </div>

        {/* Bottom controls */}
        <div className="h-20 bg-gray-900/80 backdrop-blur-sm border-t border-gray-800 flex items-center justify-between px-6">

          {/* Left side - meeting info */}
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>Meeting • 42:18</span>
          </div>

          {/* Center - main controls */}
          <div className="flex items-center gap-5">
            {/* Mic */}
            <button
              onClick={() => dispatch(toggleMic())}
              className={`p-4 rounded-full transition-all ${
                micOn ? "bg-gray-700 hover:bg-gray-600" : "bg-red-600/80 hover:bg-red-700"
              }`}
              title={micOn ? "Mute" : "Unmute"}
            >
              {micOn ? (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zM17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.46 6 6.93V21h2v-3.07c3.39-.47 6-3.4 6-6.93h-2z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 11h-1.7c0 2.76-2.24 5-5 5s-5-2.24-5-5H6c0 3.53 2.61 6.46 6 6.93V21h2v-3.07c3.39-.47 6-3.4 6-6.93zM12 2C9.79 2 8 3.79 8 6v5c0 2.21 1.79 4 4 4s4-1.79 4-4V6c0-2.21-1.79-4-4-4z" />
                  <path stroke="currentColor" strokeWidth="2" d="M3 3l18 18" />
                </svg>
              )}
            </button>

            {/* Camera */}
            <button
              onClick={() => dispatch(toggleCamera())}
              className={`p-4 rounded-full transition-all ${
                cameraOn ? "bg-gray-700 hover:bg-gray-600" : "bg-red-600/80 hover:bg-red-700"
              }`}
              title={cameraOn ? "Stop video" : "Start video"}
            >
              {cameraOn ? (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 10.5V7c0-.83-.67-1.5-1.5-1.5h-11C4.67 5.5 4 6.17 4 7v10c0 .83.67 1.5 1.5 1.5h11c.83 0 1.5-.67 1.5-1.5v-3.5l4 4v-11l-4 4z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 6.5l-4 4v-3c0-.83-.67-1.5-1.5-1.5h-11c-.83 0-1.5.67-1.5 1.5v10c0 .83.67 1.5 1.5 1.5h11c.83 0 1.5-.67 1.5-1.5v-3l4 4v-11z" />
                </svg>
              )}
            </button>

            {/* Screen Share */}
            <button
              onClick={toggleScreenShare}
              className={`p-4 rounded-full transition-all ${
                isSharingScreen
                  ? "bg-green-600/80 hover:bg-green-700 ring-2 ring-green-400/50"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
              title={isSharingScreen ? "Stop sharing" : "Share screen"}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h6v-2h5c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM8 17h8v-2H8v2z" />
              </svg>
            </button>
          </div>

          {/* Right side - Leave button */}
          <button
            onClick={handleLeaveMeeting}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-lg font-medium text-white shadow-md transition-all flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
            </svg>
            Leave
          </button>
        </div>
      </div>

      {/* Chat */}
      <ChatBox />
    </div>
  );
}