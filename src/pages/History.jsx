import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistoryData, getTotalStats } from '../utils/dataManager';
import './History.css';

const History = () => {
  const navigate = useNavigate();
  const [historyData, setHistoryData] = useState([]);
  const [totalStats, setTotalStats] = useState({
    totalFloors: 0,
    totalAltitude: 0,
    totalCalories: 0
  });

  // 初始化时获取历史数据和总统计数据
  useEffect(() => {
    const data = getHistoryData();
    setHistoryData(data);
    // 获取总统计数据
    const stats = getTotalStats();
    setTotalStats(stats);
  }, []);

  return (
    <div className="history">
      {/* 顶部导航栏 */}
      <div className="header">
        <div className="back-button" onClick={() => navigate('/')}>
          <img src="../../.figma/image/mmcxfc9i-jlaux1q.svg" alt="返回" />
        </div>
        <h1 className="header-title">历史记录</h1>
        <div className="placeholder"></div>
      </div>

      {/* 总统计数据 */}
      <div className="total-stats">
        <div className="stat-card">
          <p className="stat-label">总层数</p>
          <p className="stat-value">{totalStats.totalFloors}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">总海拔</p>
          <p className="stat-value">{totalStats.totalAltitude}m</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">总卡路里</p>
          <p className="stat-value">{totalStats.totalCalories}</p>
        </div>
      </div>

      {/* 历史记录列表 */}
      <div className="history-list">
        {historyData.map((day, index) => (
          <div key={index} className="day-section">
            <div className="day-header">
              <h2 className="day-date">{day.date}</h2>
            </div>
            {day.records.map((record, recordIndex) => (
              <div key={recordIndex} className="record-card">
                <div className="record-icon">
                  <div className="icon-circle">
                    <img src="../../.figma/image/mmcxfca0-ug5fneo.svg" alt="活动" />
                  </div>
                </div>
                <div className="record-content">
                  <div className="record-header">
                    <h3 className="record-floors">{record.floors} 层</h3>
                    <p className="record-time">{record.time}</p>
                  </div>
                  <div className="record-stats">
                    <div className="stat-item">
                      <img src="../../.figma/image/mmcxfca0-fklf4t2.svg" alt="卡路里" />
                      <span>{record.calories} 千卡</span>
                    </div>
                    <div className="stat-item">
                      <img src="../../.figma/image/mmcxfca0-m8htl0g.svg" alt="海拔" />
                      <span>{record.altitude}m</span>
                    </div>
                  </div>
                </div>
                <div className="record-arrow">
                  <img src="../../.figma/image/mmcxfca0-nz8okaz.svg" alt="箭头" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;