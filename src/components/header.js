function Header(){
    return(
        <>
        <p>This is the header please render</p>
        <header className="header">
            <div className="header-left">
                <h1 className="clinic-name"> 
                    Tech.Care
                </h1>
            </div>
            <div className="header-right">
                <button className = "search-btn">
                    <i className="search-icon">🔍</i>
                </button>
                <button className = "notification-btn">
                    <i className="notification-icon">🔔</i>
                </button>
                <button className = "settings-btn">
                    <i className="settings-icon">⚙️</i>
                </button>
            </div>
        </header>
        </>
    );
}

export default Header;

