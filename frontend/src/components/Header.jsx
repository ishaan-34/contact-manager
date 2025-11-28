import { Link, useLocation } from 'react-router-dom';
import { useContacts } from '../context/ContactContext';

const Header = () => {
  const { searchQuery, setSearchQuery } = useContacts();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          Contact<span className="logo-highlight">Manager</span>
        </Link>
        
        {isHomePage && (
          <div className="search-bar">
            <svg xmlns="http://www.w3.org/2000/svg" className="search-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        )}

        <Link to="/add" className="btn btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" className="icon-sm" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          New Contact
        </Link>
      </div>
      
      <style>{`
        .header {
          background-color: var(--surface-color);
          border-bottom: 1px solid var(--border-color);
          padding: var(--spacing-md) 0;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        
        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.025em;
        }
        
        .logo-highlight {
          color: var(--primary-color);
        }
        
        .search-bar {
          position: relative;
          width: 100%;
          max-width: 400px;
          margin: 0 var(--spacing-lg);
        }
        
        .search-bar input {
          width: 100%;
          padding: 0.5rem 1rem 0.5rem 2.5rem;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background-color: var(--background-color);
          color: var(--text-primary);
          transition: all var(--transition-fast);
        }
        
        .search-bar input:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
          background-color: var(--surface-color);
        }
        
        .search-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          width: 1.25rem;
          height: 1.25rem;
          color: var(--text-secondary);
        }
        
        .icon-sm {
          width: 1.25rem;
          height: 1.25rem;
          margin-right: 0.25rem;
        }

        @media (max-width: 640px) {
          .header-content {
            flex-direction: column;
            gap: var(--spacing-md);
          }
          
          .search-bar {
            margin: 0;
            order: 3;
          }
          
          .btn {
            width: 100%;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
