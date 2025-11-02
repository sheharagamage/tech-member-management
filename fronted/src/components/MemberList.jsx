import React, { useState } from 'react';

const MemberList = ({ members, onAdd, onEdit, onDelete }) => {
  // State for search functionality
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDivision, setFilterDivision] = useState('');

  // DS Divisions list
  const divisions = ['Colombo 1', 'Colombo 2', 'Colombo 3'];

  // Filter members based on search term and division
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.summary.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDivision = !filterDivision || member.dsDevision === filterDivision;
    
    return matchesSearch && matchesDivision;
  });

  return (
    <div className="px-4 accura-slide-up">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 text-accura-gradient mb-0">
          Member Directory
        </h2>
        <button 
          className="btn btn-accura-orange btn-lg"
          onClick={onAdd}
        >
          + Add New Member
        </button>
      </div>

      {/* Search and Filter Controls */}
      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <label className="form-label form-label-accura">
            Search Members
          </label>
          <input
            type="text"
            className="form-control form-control-accura"
            placeholder="Search by name or summary..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label form-label-accura">
            Filter by DS Division
          </label>
          <select
            className="form-select form-select-accura"
            value={filterDivision}
            onChange={(e) => setFilterDivision(e.target.value)}
          >
            <option value="">All DS Divisions</option>
            {divisions.map(division => (
              <option key={division} value={division}>{division}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2 mb-3">
          <label className="form-label form-label-accura d-block">
            &nbsp;
          </label>
          <button 
            className="btn btn-accura-outline w-100"
            onClick={() => {
              setSearchTerm('');
              setFilterDivision('');
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {/* Members Table */}
      {filteredMembers.length === 0 ? (
        <div className="text-center py-5">
          <div className="text-accura-muted">
            <h4 className="text-accura-light">No members found</h4>
            <p>Try adjusting your search criteria or add a new member.</p>
          </div>
        </div>
      ) : (
        <div className="table-container mx-auto" style={{maxWidth: '1200px'}}>
          <table className="table table-accura">
            <thead>
              <tr>
                <th style={{width: '20%'}}>First Name</th>
                <th style={{width: '20%'}}>Last Name</th>
                <th style={{width: '20%'}}>Date of Birth</th>
                <th style={{width: '20%'}}>DS Division</th>
                <th style={{width: '20%'}} className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map(member => (
                <tr key={member.id}>
                  <td className="fw-medium">{member.firstName}</td>
                  <td className="fw-medium">{member.lastName}</td>
                  <td className="fw-medium">
                    {member.dateOfBirth ? new Date(member.dateOfBirth).toLocaleDateString('en-CA') : 'Not specified'}
                  </td>
                  <td className="fw-medium">{member.dsDevision}</td>
                  <td className="text-center">
                    <div className="btn-group btn-group-sm" role="group">
                      <button
                        className="btn btn-accura-primary"
                        onClick={() => onEdit(member)}
                        title="Edit Member"
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-accura-danger"
                        onClick={() => onDelete(member.id)}
                        title="Delete Member"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Results Summary */}
      <div className="mt-4 d-flex justify-content-between align-items-center">
        <small className="text-accura-muted">
          Showing {filteredMembers.length} of {members.length} members
        </small>
        {filteredMembers.length > 0 && (
          <small className="text-accura-accent">
            Total Active Members: {members.length}
          </small>
        )}
      </div>
    </div>
  );
};

export default MemberList;