import { useEffect, useState } from 'react';
import '../styles/Stats.css';

const Stats = ({ activities }) => {
  const [dailyStats, setDailyStats] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);
  const [selectedView, setSelectedView] = useState('daily'); // 'daily' or 'category'

  useEffect(() => {
    if (activities.length === 0) return;

    // Calculate daily stats
    const daily = activities.reduce((acc, activity) => {
      const date = activity.date;
      if (!acc[date]) {
        acc[date] = 0;
      }
      acc[date] += activity.durationMinutes;
      return acc;
    }, {});

    setDailyStats(
      Object.entries(daily)
        .map(([date, minutes]) => ({ date, minutes }))
        .sort((a, b) => new Date(b.date) - new Date(a.date))
    );

    // Calculate category stats
    const category = activities.reduce((acc, activity) => {
      const category = activity.category;
      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += activity.durationMinutes;
      return acc;
    }, {});

    setCategoryStats(
      Object.entries(category)
        .map(([category, minutes]) => ({ category, minutes }))
        .sort((a, b) => b.minutes - a.minutes)
    );
  }, [activities]);

  const formatDate = (dateString) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours > 0 ? `${hours}h ` : ''}${mins}m`;
  };

  return (
    <div className="stats-container">
      <div className="stats-header">
        <h3>Activity Statistics</h3>
        <div className="view-toggle">
          <button
            className={selectedView === 'daily' ? 'active' : ''}
            onClick={() => setSelectedView('daily')}
          >
            Daily
          </button>
          <button
            className={selectedView === 'category' ? 'active' : ''}
            onClick={() => setSelectedView('category')}
          >
            By Category
          </button>
        </div>
      </div>

      {selectedView === 'daily' ? (
        <div className="daily-stats">
          {dailyStats.length === 0 ? (
            <p className="no-stats">No activity data available</p>
          ) : (
            <ul>
              {dailyStats.map((stat, index) => (
                <li key={index} className="stat-item">
                  <div className="stat-date">{formatDate(stat.date)}</div>
                  <div className="stat-bar-container">
                    <div 
                      className="stat-bar" 
                      style={{ width: `${Math.min(100, (stat.minutes / 60) * 10)}%` }}
                    ></div>
                  </div>
                  <div className="stat-value">{formatTime(stat.minutes)}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="category-stats">
          {categoryStats.length === 0 ? (
            <p className="no-stats">No activity data available</p>
          ) : (
            <ul>
              {categoryStats.map((stat, index) => (
                <li key={index} className="stat-item">
                  <div className="stat-category">{stat.category}</div>
                  <div className="stat-bar-container">
                    <div 
                      className="stat-bar" 
                      style={{ width: `${Math.min(100, (stat.minutes / 60) * 5)}%` }}
                    ></div>
                  </div>
                  <div className="stat-value">{formatTime(stat.minutes)}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {activities.length > 0 && (
        <div className="total-stats">
          <div className="total-item">
            <span>Total Activities:</span>
            <span>{activities.length}</span>
          </div>
          <div className="total-item">
            <span>Total Time:</span>
            <span>
              {formatTime(activities.reduce((sum, activity) => sum + activity.durationMinutes, 0))}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stats;