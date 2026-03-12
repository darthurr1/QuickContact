import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '../lib/firebase';

export const storageService = {
  /**
   * Upload an image to Firebase storage and return the public URL.
   */
  async uploadProfileImage(file: File, contactId: string, onProgress?: (progress: number) => void): Promise<string> {
    if (!storage) {
      console.warn('Mock uploadProfileImage: Firebase is not configured.');
      // Return a fake URL for demo purposes if no config exists
      return Promise.resolve(URL.createObjectURL(file));
    }

    return new Promise((resolve, reject) => {
      // Create a reference to the file path (e.g. profile_images/contact123.jpg)
      const fileExt = file.name.split('.').pop();
      const storageRef = ref(storage!, `profile_images/${contactId}.${fileExt}`);

      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          if (onProgress) onProgress(progress);
        },
        (error) => {
          console.error("Error uploading image to Firebase Storage:", error);
          reject(error);
        },
        async () => {
          // Handle successful uploads on complete
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(downloadURL);
          } catch (error) {
            reject(error);
          }
        }
      );
    });
  }
};
