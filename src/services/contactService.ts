import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ContactData } from '../context/ContactContext';

const COLLECTION_NAME = 'contacts';

export const contactService = {
  /**
   * Save or overwrite a contact record.
   */
  async saveContact(contact: ContactData): Promise<void> {
    if (!db) {
      console.warn('Mock saveContact: Firebase is not configured.');
      return Promise.resolve();
    }
    
    try {
      const contactRef = doc(db, COLLECTION_NAME, contact.id);
      await setDoc(contactRef, {
        ...contact,
        updatedAt: new Date().toISOString(),
      }, { merge: true });
    } catch (error) {
      console.error("Error saving contact to Firebase:", error);
      throw error;
    }
  },

  /**
   * Retrieve a contact by its ID.
   */
  async getContact(id: string): Promise<ContactData | null> {
    if (!db) {
      console.warn('Mock getContact: Firebase is not configured.');
      return null;
    }

    try {
      const contactRef = doc(db, COLLECTION_NAME, id);
      const docSnap = await getDoc(contactRef);

      if (docSnap.exists()) {
        return docSnap.data() as ContactData;
      } else {
        return null;
      }
    } catch (error) {
      console.error("Error getting contact from Firebase:", error);
      throw error;
    }
  }
};
