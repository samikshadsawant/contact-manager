import { Phone, Mail, MessageSquare, Clock } from 'lucide-react';

const ContactList = ({ contacts }) => {
    if (contacts.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500 bg-white rounded-lg shadow-sm border border-gray-100">
                <p>No contacts found. Add one above!</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Contacts ({contacts.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contacts.map((contact) => (
                    <div key={contact._id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-lg text-gray-900">{contact.name}</h3>
                            <span className="text-xs text-gray-400 flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {new Date(contact.createdAt).toLocaleDateString()}
                            </span>
                        </div>

                        <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                                <Mail className="w-4 h-4 mr-2 text-blue-500" />
                                <a href={`mailto:${contact.email}`} className="hover:text-blue-600">{contact.email}</a>
                            </div>
                            <div className="flex items-center">
                                <Phone className="w-4 h-4 mr-2 text-green-500" />
                                <a href={`tel:${contact.phone}`} className="hover:text-green-600">{contact.phone}</a>
                            </div>
                            {contact.message && (
                                <div className="flex items-start mt-2 pt-2 border-t border-gray-50">
                                    <MessageSquare className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                                    <p className="text-gray-500 italic">{contact.message}</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ContactList;
