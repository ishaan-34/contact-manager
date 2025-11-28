import { Routes, Route } from 'react-router-dom';
import ContactList from './pages/ContactList';
import ContactForm from './pages/ContactForm';
import ContactDetails from './pages/ContactDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<ContactList />} />
      <Route path="/add" element={<ContactForm />} />
      <Route path="/edit/:id" element={<ContactForm />} />
      <Route path="/contact/:id" element={<ContactDetails />} />
    </Routes>
  );
}

export default App;
