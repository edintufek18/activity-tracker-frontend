import '../styles/ActivityItem.css'

const ActivityItem = ({ activity, onDelete, onEdit }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <li className="activity-item">
      <div className="activity-info">
        <h3>{activity.name}</h3>
        <p className="activity-meta">
          <span className="category-badge">{activity.category}</span>
          <span>{formatDate(activity.date)}</span>
          <span>{activity.durationMinutes} minutes</span>
        </p>
        {activity.description && (
          <p className="activity-description">{activity.description}</p>
        )}
      </div>
      
      <div className="activity-actions">
        <button onClick={() => onEdit(activity)} className="edit-btn">
          Edit
        </button>
        <button onClick={() => onDelete(activity.id)} className="delete-btn">
          Delete
        </button>
      </div>
    </li>
  );
};

export default ActivityItem;