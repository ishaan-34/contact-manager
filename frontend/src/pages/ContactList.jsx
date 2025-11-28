import { useContacts } from '../context/ContactContext';
import ContactCard from '../components/ContactCard';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

const ContactList = () => {
  const { contacts } = useContacts();

  return (
    <Layout>
      <div className="contact-list-page">
        <div className="list-header">
          <h2>Contacts ({contacts.length})</h2>
        </div>
        
        {contacts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3>No contacts found</h3>
            <p>Get started by adding your first contact.</p>
            <Link to="/add" className="btn btn-primary">Add Contact</Link>
          </div>
        ) : (
          <div className="contact-grid">
            {contacts.map((contact) => (
              <ContactCard key={contact._id} contact={contact} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        .list-header {
          margin-bottom: var(--spacing-lg);
        }

        .list-header h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--spacing-md);
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          background-color: var(--surface-color);
          border-radius: var(--radius-lg);
          border: 1px dashed var(--border-color);
        }

        .empty-icon {
          width: 4rem;
          height: 4rem;
          margin: 0 auto var(--spacing-md);
          color: var(--text-secondary);
          opacity: 0.5;
        }

        .empty-state h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: var(--spacing-sm);
        }

        .empty-state p {
          color: var(--text-secondary);
          margin-bottom: var(--spacing-lg);
        }
      `}</style>
    </Layout>
  );
};

export default ContactList;
