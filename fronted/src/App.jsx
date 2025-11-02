import React, { useState } from 'react';
import './App.css';
import MemberList from './components/MemberList';
import MemberForm from './components/MemberForm';
import NotificationComponent from './components/Notification';

// Initial sample data
const INITIAL_MEMBERS = [
  {
    id: 1,
    firstName: 'Saman',
    lastName: 'Gamage',
    dateOfBirth: '1985-03-15',
    dsDevision: 'Colombo 1',
    summary: 'Test member for ACCURA'
  },
  {
    id: 2,
    firstName: 'Nimal',
    lastName: 'Rathnayake',
    dateOfBirth: '1990-07-22',
    dsDevision: 'Colombo 2',
    summary: 'Another test member'
  },
  {
    id: 3,
    firstName: 'Sumudu',
    lastName: 'Bandara',
    dateOfBirth: '1988-12-08',
    dsDevision: 'Colombo 3',
    summary: 'Senior member'
  }
];

const App = () => {
  // State for managing the current view (page)
  const [currentPage, setCurrentPage] = useState('MemberList');

  // State for storing the list of members, initialized with sample data
  const [members, setMembers] = useState(INITIAL_MEMBERS);

  // State for the member currently being edited
  const [editingMember, setEditingMember] = useState(null);

  // State for displaying notifications (success/error messages)
  const [notification, setNotification] = useState(null);

  // Handler to switch to the "Add Member" form
  const handleAddMember = () => {
    setEditingMember(null);
    setCurrentPage('MemberForm');
  };

  // Handler to switch to the "Edit Member" form
  const handleEditMember = (member) => {
    setEditingMember(member);
    setCurrentPage('MemberForm');
  };

  // Handler for saving a new or updated member
  const handleSaveMember = (memberData) => {
    try {
      // Logic for updating an existing member
      if (memberData.id) {
        setMembers(prevMembers =>
          prevMembers.map(m => (m.id === memberData.id ? { ...m, ...memberData } : m))
        );
        showNotification('Member updated successfully!', 'success');
      } else { 
        // Logic for creating a new member
        const newMember = {
          ...memberData,
          id: Date.now(), // Generate a unique ID
        };
        // Special requirement: Append "ACCURA" to last name if summary contains "ACCURA"
        if (newMember.summary.toUpperCase().includes('ACCURA')) {
          newMember.lastName = `${newMember.lastName} ACCURA`;
        }
        setMembers(prevMembers => [...prevMembers, newMember]);
        showNotification('Member added successfully!', 'success');
      }
      setCurrentPage('MemberList');
    } catch (error) {
      showNotification('An error occurred while saving.', 'error');
    }
  };

  // Handler for deleting a member
  const handleDeleteMember = (id) => {
    // A simple confirmation dialog before deleting
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        setMembers(prevMembers => prevMembers.filter(m => m.id !== id));
        showNotification('Member deleted successfully.', 'success');
      } catch (error) {
        showNotification('Failed to delete member.', 'error');
      }
    }
  };

  // Handler to return to the member list view from the form
  const handleCancel = () => {
    setCurrentPage('MemberList');
    setEditingMember(null);
  };

  // Helper function to display a notification
  const showNotification = (message, type) => {
    setNotification({ message, type });
  };

  return (
    <div className="min-vh-100 bg-accura-theme">
      <div className="w-100">
        {/* Show header only on Member List page */}
        {currentPage === 'MemberList' && (
          <header className="accura-header text-center">
            <div className="w-100 accura-fade-in px-4">
              <div className="d-flex align-items-center justify-content-center mb-3">
                <h1 className="display-4 fw-bold text-white mb-0 me-3">
                  accura-tech
                </h1>
                <div className="badge badge-accura-teal">
                  20 YEARS
                </div>
              </div>
              <h2 className="h2 text-white mb-3">
                Member Management System
              </h2>
              <p className="lead text-white opacity-90 mb-0">
                A Journey of Excellence • Professional Member Directory
              </p>
            </div>
          </header>
        )}

        <div className="w-100 pb-5">
          {notification && (
            <div className="accura-slide-up mb-4">
              <NotificationComponent
                message={notification.message}
                type={notification.type}
                onClose={() => setNotification(null)}
              />
            </div>
          )}

          <main className="accura-fade-in">
            {currentPage === 'MemberList' ? (
              <MemberList
                members={members}
                onAdd={handleAddMember}
                onEdit={handleEditMember}
                onDelete={handleDeleteMember}
              />
            ) : (
              <MemberForm
                memberToEdit={editingMember}
                onSave={handleSaveMember}
                onCancel={handleCancel}
              />
            )}
          </main>

          <footer className="accura-footer text-center mt-5 w-100">
            <div className="w-100 px-4">
              <p className="text-accura-muted mb-2">
                © {new Date().getFullYear()} Accura-Tech Accurate Technologies. All rights reserved.
              </p>
              <p className="text-accura-accent mb-0">
                Celebrating 20 Years in {new Date().getFullYear()} • Built with React & Laravel
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default App;