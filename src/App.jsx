import { useState, useEffect } from 'react';
import ActivityForm from './components/ActivityForm.jsx';
import ActivityList from './components/ActivityList.jsx';
import Stats from './components/Stats.jsx';
import { 
  fetchActivities, 
  addActivity, 
  updateActivity, 
  deleteActivity 
} from './services/activityServices.js';
import './App.css';

function App() {
  const [activities, setActivities] = useState([]);
  const [editingActivity, setEditingActivity] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadActivities = async () => {
      try {
        setIsLoading(true);
        const data = await fetchActivities();
        setActivities(data);
        setError(null);
      } catch (err) {
        setError('Failed to load activities. Please try again later.');
        console.error('Error loading activities:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadActivities();
  }, []);

  const handleSaveActivity = async (activityData) => {
    try {
      setIsLoading(true);
      if (editingActivity) {
        // Update existing activity
        const updatedActivity = await updateActivity(editingActivity.id, activityData);
        setActivities(activities.map(activity => 
          activity.id === updatedActivity.id ? updatedActivity : activity
        ));
        setEditingActivity(null);
      } else {
        // Add new activity
        const newActivity = await addActivity(activityData);
        setActivities([...activities, newActivity]);
      }
      setError(null);
    } catch (err) {
      setError('Failed to save activity. Please try again.');
      console.error('Error saving activity:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteActivity = async (id) => {
    try {
      setIsLoading(true);
      await deleteActivity(id);
      setActivities(activities.filter(activity => activity.id !== id));
      // If deleting the activity being edited, clear the form
      if (editingActivity && editingActivity.id === id) {
        setEditingActivity(null);
      }
      setError(null);
    } catch (err) {
      setError('Failed to delete activity. Please try again.');
      console.error('Error deleting activity:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditActivity = (activity) => {
    setEditingActivity(activity);
    // Scroll to form for better UX
    document.getElementById('activity-form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingActivity(null);
  };

  return (
    <div className="app">
      <header>
        <h1>Activity Tracker</h1>
        {error && <div className="error-message">{error}</div>}
        {isLoading && <div className="loading-indicator">Loading...</div>}
      </header>
      
      <main>
        <div className="content-container">
          <section id="activity-form-section" className="form-section">
            <h2>{editingActivity ? 'Edit Activity' : 'Add New Activity'}</h2>
            <ActivityForm 
              key={editingActivity ? editingActivity.id : 'create'} // Reset form when switching between add/edit
              onSave={handleSaveActivity} 
              onCancel={editingActivity ? handleCancelEdit : null}
              initialData={editingActivity}
              isEditing={!!editingActivity}
            />
          </section>
          
          <section className="list-section">
            <h2>Your Activities</h2>
            {activities.length === 0 && !isLoading ? (
              <p className="no-activities">No activities yet. Add your first activity!</p>
            ) : (
              <ActivityList 
                activities={activities} 
                onDelete={handleDeleteActivity}
                onEdit={handleEditActivity}
              />
            )}
          </section>
          
          <section className="stats-section">
            <h2>Statistics</h2>
            <Stats activities={activities} />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;