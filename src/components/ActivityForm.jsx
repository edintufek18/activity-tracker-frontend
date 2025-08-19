import { useState, useEffect } from 'react';
import '../styles/ActivityForm.css';

const ActivityForm = ({ onSave, initialData = null, onCancel, isEditing }) => {
  const [activity, setActivity] = useState({
    name: '',
    description: '',
    category: 'hobby',
    date: new Date().toISOString().split('T')[0],
    durationMinutes: 30
  });
  const [errors, setErrors] = useState({});

  // Initialize form with activity data when editing
  useEffect(() => {
    if (initialData) {
      setActivity({
        name: initialData.name,
        description: initialData.description || '',
        category: initialData.category,
        date: initialData.date,
        durationMinutes: initialData.durationMinutes
      });
    }
  }, [initialData]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!activity.name.trim()) {
      newErrors.name = 'Activity name is required';
    }
    
    if (activity.durationMinutes <= 0) {
      newErrors.durationMinutes = 'Duration must be positive';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave(activity);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setActivity(prev => ({
      ...prev,
      [name]: name === 'durationMinutes' ? parseInt(value) || 0 : value
    }));
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="activity-form">
      <div className="form-group">
        <label htmlFor="name">Activity Name*</label>
        <input
          id="name"
          name="name"
          type="text"
          value={activity.name}
          onChange={handleChange}
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>
      
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={activity.description}
          onChange={handleChange}
        />
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={activity.category}
            onChange={handleChange}
          >
            <option value="hobby">Hobby</option>
            <option value="sport">Sport</option>
            <option value="reading">Reading</option>
            <option value="cooking">Cooking</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={activity.date}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="durationMinutes">Duration (minutes)*</label>
          <input
            id="durationMinutes"
            name="durationMinutes"
            type="number"
            min="1"
            value={activity.durationMinutes}
            onChange={handleChange}
            className={errors.durationMinutes ? 'error' : ''}
          />
          {errors.durationMinutes && (
            <span className="error-message">{errors.durationMinutes}</span>
          )}
        </div>
      </div>
      
      <div className="form-actions">
        {isEditing && (
          <button 
            type="button" 
            onClick={onCancel}
            className="cancel-btn"
          >
            Cancel
          </button>
        )}
        <button type="submit" className="submit-btn">
          {isEditing ? 'Update Activity' : 'Add Activity'}
        </button>
      </div>
    </form>
  );
};

export default ActivityForm;