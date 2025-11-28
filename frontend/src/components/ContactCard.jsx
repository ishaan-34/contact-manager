import { Link } from 'react-router-dom';
import { useContacts } from '../context/ContactContext';

const ContactCard = ({ contact }) => {
  const { deleteContact } = useContacts();

  const handleDelete = (e) => {
    e.preventDefault();
    if (window.confirm('Are you sure you want to delete this contact?')) {
      deleteContact(contact._id);
    }
  };

  return (
    <Link to={`/contact/${contact._id}`} className="contact-card">
      <div className="card-content">
        <div className="avatar">
          {contact.firstName[0]}{contact.lastName[0]}
        </div>
        <div className="info">
          <h3>{contact.firstName} {contact.lastName}</h3>
          <p className="email">{contact.email}</p>
          <p className="phone">{contact.phone}</p>
        </div>
      </div>
      <div className="actions">
        <Link to={`/edit/${contact._id}`} className="btn-icon" onClick={(e) => e.stopPropagation()}>
          <svg xmlns="http://www.w3.org/2000/svg" className="icon" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </Link>
        <button className="btn-icon danger" onClick={handleDelete}>
          <svg xmlns="http://www.w3.org/2000/svg" className="icon" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 000-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      <style>{`
        .contact-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: var(--surface-color);
          padding: var(--spacing-md);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-color);
          transition: all var(--transition-fast);
          text-decoration: none;
          color: inherit;
        }

        .contact-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-color);
        }

        .card-content {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .avatar {
          width: 3rem;
          height: 3rem;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.125rem;
          text-transform: uppercase;
        }

        .info h3 {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.125rem;
        }

        .info p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.25;
        }

        .actions {
          display: flex;
          gap: var(--spacing-xs);
          opacity: 0;
          transition: opacity var(--transition-fast);
        }

        .contact-card:hover .actions {
          opacity: 1;
        }

        .icon {
          width: 1.25rem;
          height: 1.25rem;
        }

        .danger {
          color: var(--text-secondary);
        }
        
        .danger:hover {
          color: var(--danger-color);
          background-color: #fee2e2;
        }

        @media (max-width: 640px) {
          .actions {
            opacity: 1;
          }
        }
      `}</style>
    </Link>
  );
};

export default ContactCard;
