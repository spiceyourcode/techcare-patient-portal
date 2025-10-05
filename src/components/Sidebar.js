const Sidebar = () =>{
    return(
        <aside className="sidebar">
            <nav className="sidebar-nav">
                <ul>
                    <li className="nav-item active">
                        <span>🏠</span>
                        <span>Dashboard</span>
                    </li>
                    <li className="nav-item">
                        <span>🏥</span>
                        <span>Patients</span>
                    </li>
                    <li className="nav-item">
                        <span>📅</span>
                        <span>Schedule</span>
                    </li>
                    <li className="nav-item">
                        <span>💊</span>
                        <span>Medications</span>
                    </li>
                    <li className="nav-item">
                        <span>📊</span>
                        <span>Analytics</span>
                    </li>
                    <li className="nav-item">
                        <span>📩</span>
                        <span>Settings</span>
                    </li>
                </ul>
            </nav>
        </aside>
    )
}

export default Sidebar;