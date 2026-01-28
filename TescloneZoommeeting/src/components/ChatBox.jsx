    import { useState } from "react";
    import { useSelector } from "react-redux";

    export default function ChatBox() {
      const [messages, setMessages] = useState([]);
      const [input, setInput] = useState("");
      const user = useSelector(state => state.auth.user);

  const sendMessage = () => {
    if (input.trim()) {
      setMessages([...messages, { text: input, sender: user?.name || "You" }]);
      setInput("");
    }
  };

  return (
    <div className="w-80 bg-gray-900 border-l border-gray-800 flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <h2 className="text-lg font-semibold">Chat</h2>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.length === 0 ? (
          <p className="text-gray-400 text-center mt-10">No messages yet</p>
        ) : (
          messages.map((msg, i) => (
            <div key={i} className="bg-gray-800 p-2 rounded">
              <div className="text-sm font-medium">{msg.sender}</div>
              <div className="text-sm">{msg.text}</div>
            </div>
          ))
        )}
      </div>
      <div className="p-3 border-t border-gray-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 px-3 py-2 bg-gray-800 rounded text-white"
            placeholder="Type a message..."
          />
          <button 
            onClick={sendMessage}
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
