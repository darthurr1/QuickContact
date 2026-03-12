import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { contactService } from '../services/contactService';

export interface ContactData {
  firstName: string;
  lastName: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  id: string; // Used for the QR code unique link
  profilePicUrl?: string; // Links to Firebase Storage
}

interface ContactContextType {
  contact: ContactData;
  setContact: React.Dispatch<React.SetStateAction<ContactData>>;
  hasSetContact: boolean;
  setHasSetContact: React.Dispatch<React.SetStateAction<boolean>>;
  isLoading: boolean;
  saveContactToCloud: (newContactData: ContactData) => Promise<void>;
}

const defaultContact: ContactData = {
  firstName: '',
  lastName: '',
  title: '',
  company: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  portfolio: '',
  id: 'demo-card-id-123',
};

const ContactContext = createContext<ContactContextType | undefined>(undefined);

export const ContactProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [contact, setContact] = useState<ContactData>(defaultContact);
  const [hasSetContact, setHasSetContact] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Attempt to hydrate state from Firestore on initial mount if available
  useEffect(() => {
    const fetchContact = async () => {
      try {
        const fetched = await contactService.getContact(defaultContact.id);
        if (fetched) {
          setContact(fetched);
          setHasSetContact(true);
        }
      } catch (e) {
        console.error("Failed to fetch contact from DB, using fallback", e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchContact();
  }, []);

  const saveContactToCloud = async (newContactData: ContactData) => {
    setIsLoading(true);
    try {
      await contactService.saveContact(newContactData);
      setContact(newContactData);
      setHasSetContact(true);
    } catch (e) {
      console.error("Database Save Failed", e);
      throw e;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ContactContext.Provider value={{ contact, setContact, hasSetContact, setHasSetContact, isLoading, saveContactToCloud }}>
      {children}
    </ContactContext.Provider>
  );
};

export const useContact = () => {
  const context = useContext(ContactContext);
  if (context === undefined) {
    throw new Error('useContact must be used within a ContactProvider');
  }
  return context;
};
