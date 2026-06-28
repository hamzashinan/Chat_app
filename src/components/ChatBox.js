function ChatBox() {
  return (
    <div className="chatbox">

      <div className="chat-header">
        <div className="chat-user">
          <div className="avatar">T</div>

          <div>
            <h3>text@gmail.com</h3>
            <span>Online</span>
          </div>
        </div>
      </div>

      <div className="messages">

        <div className="message received">
          Hello
        </div>

        <div className="message sent">
          Hi there!
        </div>

      </div>

      <div className="input-box">
        <input placeholder="Type a message..." />
        <button>Send</button>
      </div>

    </div>
  );
}

export default ChatBox;