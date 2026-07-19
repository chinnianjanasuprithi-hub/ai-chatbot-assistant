import "../styles/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <button className="new-chat">
        + New Chat
      </button>

      <div className="chat-list">
        <p>Chat 1</p>
        <p>Chat 2</p>
        <p>Chat 3</p>
      </div>

    </aside>
  );
}

export default Sidebar;