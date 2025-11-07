import Layout from '../components/Layout';
import styles from '../styles/Dashboard.module.css';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Populate dashboard with local mock data (no backend required)
    const mockData = {
      user: {
        name: 'Friend',
        streak: 3,
        xpPoints: 120
      },
      moodStats: {
        recent: [
          { moodScore: 6, timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000) },
          { moodScore: 7, timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
          { moodScore: 5, timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) },
          { moodScore: 8, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
          { moodScore: 6, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
          { moodScore: 7, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
          { moodScore: 6, timestamp: new Date() }
        ]
      },
      recommendations: [
        { _id: 'rec-1', title: '5-minute breathing', description: 'Short breathing exercise to reset.' },
        { _id: 'rec-2', title: 'Evening journaling', description: 'Reflect on today and note gratitude.' }
      ]
    };

    setData(mockData);
    setLoading(false);
  }, []);

  return (
    <Layout title="Dashboard">
      <div className={styles.container}>
        <h1 className={styles.title}>Welcome back{data?.user?.name ? `, ${data.user.name}` : ''}!</h1>
        
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <h3>Current Streak</h3>
            <div className={styles.statValue}>{data?.user?.streak ?? 0} days</div>
            <p>Keep it going!</p>
          </div>
          
          <div className={styles.statCard}>
            <h3>XP Points</h3>
            <div className={styles.statValue}>{data?.user?.xpPoints ?? 0}</div>
            <div className={styles.progressBar}>
              <div 
                className={styles.progress} 
                style={{ width: `${((data?.user?.xpPoints ?? 0) / 500) * 100}%` }}
              ></div>
            </div>
            <p>{500 - (data?.user?.xpPoints ?? 0)} XP to next level</p>
          </div>
          
          <div className={styles.statCard}>
            <h3>Level</h3>
            <div className={styles.statValue}>{Math.floor(((data?.user?.xpPoints ?? 0) / 500)) + 1}</div>
            <p>Wellbeing Explorer</p>
          </div>
        </div>
        
        <div className={styles.dashboardGrid}>
          <div className={styles.moodChart}>
            <h2>Your Mood This Week</h2>
            <div className={styles.chartContainer}>
              {(data?.moodStats?.recent || []).map((m, index) => (
                <div key={index} className={styles.chartColumn}>
                  <div 
                    className={styles.chartBar} 
                    style={{ height: `${(m.moodScore || 0) * 10}%` }}
                  ></div>
                  <div className={styles.chartLabel}>{new Date(m.timestamp).toLocaleDateString(undefined, { weekday: 'short' })}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className={styles.recommendationsCard}>
            <h2>Recommended For You</h2>
            <div className={styles.recommendationsList}>
              {(data?.recommendations || []).map((ex) => (
                <div key={ex._id} className={styles.recommendationItem}>
                  <h4>{ex.title}</h4>
                  <p>{ex.description}</p>
                  <button className={styles.actionButton}>Start Now</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}