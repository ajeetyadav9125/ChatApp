import "./App.css";

function ChatListItem({ name, message, time, color }) {
  return (
    <div className="chat-item">
      <div className="avatar" style={{ backgroundColor: color }}>
        {name[0]}
      </div>
      <div className="chat-info">
        <h4>{name}</h4>
        <p>{message}</p>
      </div>
      <span className="time">{time}</span>
    </div>
  );
}

export default function App() {
  const chats = [
    { name: "Ajeet Yadav", message: "Let's finalize the screens today.", time: "21:41", color: "#f54b4b" },
    { name: "Himanshu Rai", message: "I'm working on it.", time: "21:41", color: "#28b0e3" },
    { name: "Abhishek Yadav", message: "Syntax error in the code.", time: "21:41", color: "#a6e22e" },
    { name: "Shivam Yadav", message: "what are you doing?", time: "21:41", color: "#1abc9c" },
    { name: "Vikram Singh", message: "where are you? .", time: "21:41", color: "#3498db" },
    { name: "Aayush Yadav", message: "How are you.", time: "21:41", color: "#e83e8c" },
    { name: "Amit Yadav", message: "Let's meet tomorrow.", time: "21:41", color: "#e74c3c" },
  ];

  return (
    <div className="chat-app">
      <div className="sidebar">
        <h3>Chats</h3>
        <input type="text" placeholder="Search people" className="search" />
        <div className="chat-list">
          {chats.map((c, i) => (
            <ChatListItem key={i} {...c} />
          ))}
        </div>
      </div>

      <div className="chat-window">
        <div className="chat-header">
          <div className="avatar large" style={{ backgroundColor: "#f54b4b" }}>AY</div>
          <div>
            <h3>Ajeet Yadav</h3>
            <span className="online">Online</span>
          </div>
        </div>

        <div className="messages">
          <div className="message left">
            <div className="bubble green">☕ Good morning, legend! The snooze button misses you already.</div>
          </div>
          <div className="message right">
            <div className="bubble purple"> Haha bro, that snooze button’s my true best friend! Morning, legend — let’s conquer the day 💪☀️😂</div>
          </div>
        </div>

        <div className="chat-input">
          <input type="text" placeholder="Write a message..." />
          <button>Send</button>
        </div>
      </div>
    </div>
  );
}
