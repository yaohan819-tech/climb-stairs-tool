import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Stats.css';

const Stats = () => {
  const navigate = useNavigate();

  return (
    <div className="stats">
      {/* 顶部导航栏 */}
      <div className="header">
        <div className="back-button" onClick={() => navigate('/')}>
          <img src="../../.figma/image/mmcxfc9i-jlaux1q.svg" alt="返回" />
        </div>
        <h1 className="header-title">统计数据</h1>
        <div className="placeholder"></div>
      </div>

      {/* 统计卡片 */}
      <div className="stats-container">
        <div className="stat-card">
          <p className="stat-label">总层数</p>
          <p className="stat-value">1,240</p>
          <div className="stat-bar"></div>
        </div>
        <div className="stat-card">
          <p className="stat-label">总海拔</p>
          <div className="stat-value-with-unit">
            <span className="stat-value">450</span>
            <span className="stat-unit">m</span>
          </div>
          <div className="stat-bar"></div>
        </div>
        <div className="stat-card">
          <p className="stat-label">总卡路里</p>
          <div className="stat-value-with-unit">
            <span className="stat-value">3.5</span>
            <span className="stat-unit">k</span>
          </div>
          <div className="stat-bar"></div>
        </div>
      </div>

      {/* 图表区域 */}
      <div className="chart-section">
        <h2 className="chart-title">活动趋势</h2>
        <div className="chart-placeholder">
          {/* 这里可以添加图表组件 */}
          <p>活动趋势图表</p>
        </div>
      </div>
    </div>
  );
};

export default Stats;