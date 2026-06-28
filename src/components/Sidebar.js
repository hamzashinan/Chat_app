function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Chat App</h2>
      </div>

      <div className="current-user">
        <div className="avatar">H</div>

        <div>
          <h4>hamzashinan@gmail.com</h4>
          <span className="online">● Online</span>
        </div>
      </div>

      <input
        className="search"
        placeholder="Search users..."
      />

      <div className="users">
        {/* Render users here */}
      </div>
    </div>
  );
}

export default Sidebar;