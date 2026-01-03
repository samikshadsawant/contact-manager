import { useState, useEffect } from 'react';
import axios from 'axios';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

function App() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchContacts = async () => {
        try {
            const res = await axios.get('/api/contacts');
            setContacts(res.data);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch contacts. Is the backend running?');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const handleContactAdded = (newContact) => {
        setContacts(prev => [newContact, ...prev]);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <header className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-gray-900">Contact Manager</h1>
                    <p className="mt-2 text-gray-600">Keep track of your friends and colleagues</p>
                </header>

                <ContactForm onContactAdded={handleContactAdded} />

                {loading ? (
                    <div className="text-center py-10">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-500">Loading contacts...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 text-red-700 p-4 rounded-lg text-center">
                        {error}
                    </div>
                ) : (
                    <ContactList contacts={contacts} />
                )}
            </div>
        </div>
    );
}

export default App;
