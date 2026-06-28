import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import "../App.css";

function Chats() {
  return (
    <div className="chat-page">
      <Sidebar />
      <ChatBox />
    </div>
  );
}

export default Chats;