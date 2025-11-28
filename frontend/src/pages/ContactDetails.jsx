import { useParams, useNavigate, Link } from 'react-router-dom';
import { useContacts } from '../context/ContactContext';
import Layout from '../components/Layout';

const ContactDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allContacts, deleteContact } = useContacts();
  
  const contact = allContacts.find(c => c._id === id);

  if (!contact) {
    return (
      <Layout>
        <div className="not-found">
          <h2>Contact not found</h2>
          <Link to="/" className="btn btn-primary">Go Home</Link>
        </div>
      </Layout>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      deleteContact(contact._id);
      navigate('/');
    }
  };

  return (
    <Layout>
      <div className="details-container">
        <div className="details-header">
          <Link to="/" className="back-link">
            <svg xmlns="http://www.w3.org/2000/svg" className="icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Contacts
          </Link>
          <div className="header-actions">
            <Link to={`/edit/${contact._id}`} className="btn btn-secondary">Edit</Link>
            <button onClick={handleDelete} className="btn btn-danger">Delete</button>
          </div>
        </div>

        <div className="card details-card">
          <div className="profile-header">
            <div className="avatar-lg">
              {contact.firstName[0]}{contact.lastName[0]}
            </div>
            <div className="profile-info">
              <h1>{contact.firstName} {contact.lastName}</h1>
              <p className="joined-date">Added on {new Date(contact.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <label>Email</label>
              <p>{contact.email}</p>
            </div>
            <div className="info-item">
              <label>Phone</label>
              <p>{contact.phone}</p>
            </div>
            <div className="info-item full-width">
              <label>Address</label>
              <p>{contact.address || 'No address provided'}</p>
            </div>
            <div className="info-item full-width">
              <label>Notes</label>
              <p className="notes">{contact.notes || 'No notes'}</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .details-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .details-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-lg);
        }

        .back-link {
          display: flex;
          align-items: center;
          color: var(--text-secondary);
          font-weight: 500;
          transition: color var(--transition-fast);
        }

        .back-link:hover {
          color: var(--primary-color);
        }

        .back-link .icon {
          width: 1.25rem;
          height: 1.25rem;
          margin-right: 0.5rem;
        }

        .header-actions {
          display: flex;
          gap: var(--spacing-sm);
        }

        .btn-danger {
          background-color: #fee2e2;
          color: var(--danger-color);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-md);
          font-weight: 500;
          border: none;
          transition: all var(--transition-fast);
        }

        .btn-danger:hover {
          background-color: #fecaca;
        }

        .details-card {
          padding: var(--spacing-xl);
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-xl);
          padding-bottom: var(--spacing-xl);
          border-bottom: 1px solid var(--border-color);
        }

        .avatar-lg {
          width: 6rem;
          height: 6rem;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 2.5rem;
          text-transform: uppercase;
        }

        .profile-info h1 {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .joined-date {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-xl);
        }

        .info-item label {
          display: block;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 0.25rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .info-item p {
          font-size: 1.125rem;
          color: var(--text-primary);
          font-weight: 500;
        }

        .full-width {
          grid-column: 1 / -1;
        }

        .notes {
          white-space: pre-wrap;
          line-height: 1.6;
        }

        @media (max-width: 640px) {
          .profile-header {
            flex-direction: column;
            text-align: center;
          }
          
          .info-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
          }
        }
      `}</style>
    </Layout>
  );
};

export default ContactDetails;
