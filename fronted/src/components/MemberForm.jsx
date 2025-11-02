import React, { useState, useEffect } from 'react';

const MemberForm = ({ memberToEdit, onSave, onCancel }) => {
  // Form data state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    dsDevision: '',
    summary: ''
  });

  // Validation errors state
  const [errors, setErrors] = useState({});

  // DS Divisions list
  const divisions = ['Colombo 1', 'Colombo 2', 'Colombo 3'];

  // Initialize form with editing member data
  useEffect(() => {
    if (memberToEdit) {
      setFormData({
        firstName: memberToEdit.firstName || '',
        lastName: memberToEdit.lastName || '',
        dateOfBirth: memberToEdit.dateOfBirth || '',
        dsDevision: memberToEdit.dsDevision || '',
        summary: memberToEdit.summary || ''
      });
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        dsDevision: '',
        summary: ''
      });
    }
    setErrors({});
  }, [memberToEdit]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear validation error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle form reset
  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      dsDevision: '',
      summary: ''
    });
    setErrors({});
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};

    // First name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.length > 100) {
      newErrors.firstName = 'First name must be less than 100 characters';
    }

    // Last name validation
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.length > 150) {
      newErrors.lastName = 'Last name must be less than 150 characters';
    }

    // Date of Birth validation (now required)
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const selectedDate = new Date(formData.dateOfBirth);
      const today = new Date();
      const minDate = new Date('1900-01-01');
      
      if (selectedDate > today) {
        newErrors.dateOfBirth = 'Date of birth cannot be in the future';
      } else if (selectedDate < minDate) {
        newErrors.dateOfBirth = 'Please enter a valid date of birth';
      }
    }

    // DS Division validation
    if (!formData.dsDevision) {
      newErrors.dsDevision = 'DS Division is required';
    }

    // Summary validation (now optional - no validation needed)
    // Summary is optional, so no validation required

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Prepare member data for saving
    const memberData = {
      ...formData,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      summary: formData.summary.trim()
    };

    // Add ID if editing existing member
    if (memberToEdit) {
      memberData.id = memberToEdit.id;
    }

    // Client-side enforcement: append ACCURA to last name if summary contains ACCURA
    if (memberData.summary.toUpperCase().includes('ACCURA') && 
        !memberData.lastName.toUpperCase().includes('ACCURA')) {
      memberData.lastName = `${memberData.lastName} ACCURA`;
    }

    onSave(memberData);
  };

  const isEditing = !!memberToEdit;

  return (
    <div className="container" style={{maxWidth: '800px'}}>
      <div className="px-4 py-5 accura-slide-up">
        {/* Simple Back Button */}
        <div className="mb-4">
          <button 
            className="btn btn-accura-outline"
            onClick={onCancel}
          >
            ← Back to Directory
          </button>
        </div>

        {/* Page Title */}
        <h2 className="h3 text-accura-gradient mb-4">
          {isEditing ? 'Edit Member' : 'Add New Member'}
        </h2>

        {/* Special requirement notice */}
        <div className="alert alert-accura-success mb-4">
          <strong>Note:</strong> If you enter "ACCURA" in the summary field, 
          "ACCURA" will be automatically appended to the last name.
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* First Name */}
            <div className="col-md-6 mb-3">
              <label htmlFor="firstName" className="form-label form-label-accura">
              First Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={`form-control form-control-accura ${errors.firstName ? 'is-invalid' : ''}`}
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter first name"
              maxLength="100"
            />
            {errors.firstName && (
              <div className="invalid-feedback">
                {errors.firstName}
              </div>
            )}
          </div>

          {/* Last Name */}
          <div className="col-md-6 mb-3">
            <label htmlFor="lastName" className="form-label form-label-accura">
              Last Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className={`form-control form-control-accura ${errors.lastName ? 'is-invalid' : ''}`}
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter last name"
              maxLength="150"
            />
            {errors.lastName && (
              <div className="invalid-feedback">
                {errors.lastName}
              </div>
            )}
          </div>
        </div>

        {/* Date of Birth */}
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="dateOfBirth" className="form-label form-label-accura">
              Date of Birth <span className="text-danger">*</span>
            </label>
            <input
              type="date"
              className={`form-control form-control-accura ${errors.dateOfBirth ? 'is-invalid' : ''}`}
              id="dateOfBirth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
            {errors.dateOfBirth && (
              <div className="invalid-feedback">
                {errors.dateOfBirth}
              </div>
            )}
          </div>
        </div>

        {/* DS Division */}
        <div className="mb-3">
          <label htmlFor="dsDevision" className="form-label form-label-accura">
            DS Division <span className="text-danger">*</span>
          </label>
          <select
            className={`form-select form-select-accura ${errors.dsDevision ? 'is-invalid' : ''}`}
            id="dsDevision"
            name="dsDevision"
            value={formData.dsDevision}
            onChange={handleChange}
          >
            <option value="">Select DS Division</option>
            {divisions.map(division => (
              <option key={division} value={division}>
                {division}
              </option>
            ))}
          </select>
          {errors.dsDevision && (
            <div className="invalid-feedback">
              {errors.dsDevision}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="mb-4">
          <label htmlFor="summary" className="form-label form-label-accura">
            Summary (Optional)
          </label>
          <textarea
            className={`form-control form-control-accura ${errors.summary ? 'is-invalid' : ''}`}
            id="summary"
            name="summary"
            rows="4"
            value={formData.summary}
            onChange={handleChange}
            placeholder="Enter member summary or description (optional)..."
          ></textarea>
          {errors.summary && (
            <div className="invalid-feedback">
              {errors.summary}
            </div>
          )}
          <div className="form-text text-accura-muted">
            Special: If you include "ACCURA" in this summary, it will be automatically 
            appended to the last name.
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-3">
          <button 
            type="submit" 
            className="btn btn-accura-primary btn-lg"
          >
            {isEditing ? 'Update Member' : 'Save Member'}
          </button>
          <button 
            type="button" 
            className="btn btn-accura-secondary btn-lg"
            onClick={handleReset}
          >
            Reset
          </button>
          <button 
            type="button" 
            className="btn btn-accura-outline btn-lg"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
      </div>
    </div>
  );
};

export default MemberForm;