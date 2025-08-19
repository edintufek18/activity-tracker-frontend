import { useEffect, useState } from 'react';
import ActivityItem from './ActivityItem';
import '../styles/ActivityList.css'

const ActivityList = ({ activities, onDelete, onEdit }) => {
  const [filteredActivities, setFilteredActivities] = useState(activities);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    let result = activities;
    
    if (searchTerm) {
      result = result.filter(activity => 
        activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (categoryFilter !== 'all') {
      result = result.filter(activity => activity.category === categoryFilter);
    }
    
    setFilteredActivities(result);
  }, [activities, searchTerm, categoryFilter]);

  return (
    <div className="activity-list">
      <div className="filters">
        <input
          type="text"
          placeholder="Search activities..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="hobby">Hobby</option>
          <option value="sport">Sport</option>
          <option value="reading">Reading</option>
          <option value="cooking">Cooking</option>
          <option value="other">Other</option>
        </select>
      </div>
      
      {filteredActivities.length === 0 ? (
        <p className="no-activities">No activities found</p>
      ) : (
        <ul>
          {filteredActivities.map(activity => (
            <ActivityItem 
              key={activity.id} 
              activity={activity}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default ActivityList;