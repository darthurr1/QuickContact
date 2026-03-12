import React, { useState, useEffect, useRef } from 'react';
import { useContact } from '../context/ContactContext';
import { storageService } from '../services/storageService';
import './CreateContact.css';

const CreateContact: React.FC = () => {
  const { contact, saveContactToCloud, hasSetContact, isLoading: isContextLoading } = useContact();
  
  // Local form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    title: '',
    company: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: ''
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (hasSetContact) {
      setFormData({
        firstName: contact.firstName,
        lastName: contact.lastName,
        title: contact.title,
        company: contact.company,
        email: contact.email,
        phone: contact.phone,
        location: contact.location,
        linkedin: contact.linkedin,
        portfolio: contact.portfolio
      });
      if (contact.profilePicUrl) {
        setImagePreview(contact.profilePicUrl);
      }
    }
  }, [hasSetContact, contact]);

  // Handle text inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  // Handle file input
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      let finalProfilePicUrl = contact.profilePicUrl || '';

      // Upload image if a new one was selected
      if (imageFile) {
        finalProfilePicUrl = await storageService.uploadProfileImage(imageFile, contact.id);
      }

      await saveContactToCloud({
        ...contact,
        ...formData,
        profilePicUrl: finalProfilePicUrl
      });
      
      setToastMessage('Contact saved successfully to Firebase!');
      setTimeout(() => setToastMessage(null), 3000);
    } catch (error) {
      console.error(error);
      setToastMessage('Failed to save contact.');
      setTimeout(() => setToastMessage(null), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isContextLoading && !hasSetContact) {
    return (
      <div className="create-contact-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Loading contact data...</p>
      </div>
    );
  }

  return (
    <div className="create-contact-page">
      <header className="page-header">
        <h1>Create Contact</h1>
      </header>

      {toastMessage && (
        <div className="toast-notification" style={{ backgroundColor: toastMessage.includes('Failed') ? '#ef4444' : '#10b981' }}>
          <span className="material-symbols-outlined">{toastMessage.includes('Failed') ? 'error' : 'check_circle'}</span>
          {toastMessage}
        </div>
      )}

      <form className="form-container" onSubmit={handleSubmit}>
        {/* Profile Photo */}
        <section className="form-section">
          <div className="photo-upload-area">
            <div className="photo-placeholder" style={{ overflow: 'hidden', backgroundColor: imagePreview ? 'transparent' : '' }}>
              {imagePreview ? (
                <img src={imagePreview} alt="Profile Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span className="material-symbols-outlined">add_photo_alternate</span>
              )}
            </div>
            <div className="photo-info">
              <h3>Profile Photo</h3>
              <p>JPG, PNG or GIF. Max 5MB</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/jpeg, image/png, image/gif" 
                style={{ display: 'none' }} 
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleUploadClick}>
                {imagePreview ? 'Change Photo' : 'Upload'}
              </button>
            </div>
          </div>
        </section>

        {/* Basic Information */}
        <section className="form-section">
          <h2 className="section-heading">Basic Information</h2>
          <div className="form-row">
            <div className="input-group">
              <label>First Name</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="e.g. Marcus" required disabled={isSubmitting} />
            </div>
            <div className="input-group">
              <label>Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="e.g. Sterling" required disabled={isSubmitting} />
            </div>
          </div>
          <div className="input-group">
            <label>Job Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Senior Strategy Consultant" required disabled={isSubmitting} />
          </div>
          <div className="input-group">
            <label>Company</label>
            <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="e.g. Lumina Strategic Partners" disabled={isSubmitting} />
          </div>
        </section>

        {/* Contact Details */}
        <section className="form-section">
          <h2 className="section-heading">Contact Details</h2>
          <div className="input-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <span className="material-symbols-outlined">mail</span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="e.g. marcus@example.com" required disabled={isSubmitting} />
            </div>
          </div>
          <div className="input-group">
            <label>Phone Number (Optional)</label>
            <div className="input-with-icon">
              <span className="material-symbols-outlined">phone</span>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" disabled={isSubmitting} />
            </div>
          </div>
          <div className="input-group">
            <label>Location</label>
            <div className="input-with-icon">
              <span className="material-symbols-outlined">location_on</span>
              <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Greater London, UK" disabled={isSubmitting} />
            </div>
          </div>
        </section>

        {/* Social Links */}
        <section className="form-section">
          <h2 className="section-heading">Social Links</h2>
          <div className="input-group">
            <label>LinkedIn</label>
            <div className="input-with-icon">
              <span className="material-symbols-outlined">work</span>
              <input type="text" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="linkedin.com/in/username" disabled={isSubmitting} />
            </div>
          </div>
          <div className="input-group">
            <label>Portfolio / Website</label>
            <div className="input-with-icon">
              <span className="material-symbols-outlined">language</span>
              <input type="url" name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="https://www.example.com" disabled={isSubmitting} />
            </div>
          </div>
        </section>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Saving to Firebase...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateContact;
