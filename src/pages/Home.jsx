import React, { useState, useEffect } from 'react';
import { getTodayData, saveActivity, getHighestFloors, updateHighestFloors, getDefaultStepHeight } from '../utils/dataManager';
import './Home.css';

const Home = () => {
  const [floors, setFloors] = useState('');
  const [stepHeight, setStepHeight] = useState('2.8');
  const [estimatedAltitude, setEstimatedAltitude] = useState('-- 米');
  const [todayData, setTodayData] = useState({
    totalFloors: 0,
    totalAltitude: 0,
    totalCalories: 0
  });
  const [highestFloors, setHighestFloors] = useState(50);

  // 初始化时获取当天数据、最高层数和默认阶梯高度
  useEffect(() => {
    const data = getTodayData();
    setTodayData({
      totalFloors: data.totalFloors,
      totalAltitude: data.totalAltitude,
      totalCalories: data.totalCalories
    });
    // 获取最高层数
    const highest = getHighestFloors();
    setHighestFloors(highest);
    // 获取默认阶梯高度
    const defaultStepHeight = getDefaultStepHeight();
    setStepHeight(defaultStepHeight);
  }, []);

  const handleFloorsChange = (value) => {
    setFloors(value);
    if (value) {
      const altitude = (parseFloat(value) * parseFloat(stepHeight)).toFixed(1);
      setEstimatedAltitude(`${altitude} 米`);
    } else {
      setEstimatedAltitude('-- 米');
    }
  };

  const handleStepHeightChange = (value) => {
    setStepHeight(value);
    if (floors) {
      const altitude = (parseFloat(floors) * parseFloat(value)).toFixed(1);
      setEstimatedAltitude(`${altitude} 米`);
    }
  };

  const handleSave = () => {
    if (floors) {
      // 保存记录
      saveActivity(floors, stepHeight);
      // 重新获取当天数据
      const data = getTodayData();
      setTodayData({
        totalFloors: data.totalFloors,
        totalAltitude: data.totalAltitude,
        totalCalories: data.totalCalories
      });
      // 更新最高层数
      if (data.totalFloors > highestFloors) {
        const newHighest = updateHighestFloors(data.totalFloors);
        setHighestFloors(newHighest);
      }
      alert('记录已保存！');
      setFloors('');
      setEstimatedAltitude('-- 米');
    } else {
      alert('请输入爬升层数');
    }
  };

  return (
    <div className="home">
      {/* 顶部导航栏 */}
      <div className="header">
        <div className="menu-button">
          <img src="../../.figma/image/mmcxfc41-c3yaurm.svg" alt="菜单" />
        </div>
        <h1 className="header-title">首页</h1>
        <div className="user-button">
          <img src="../../.figma/image/mmcxfc41-8sxtzv1.svg" alt="用户" />
        </div>
      </div>

      {/* 今日活跃卡片 */}
      <div className="hero-card">
        <div className="hero-content">
          <div className="hero-header">
            <div>
              <h2 className="hero-title">今日活跃</h2>
              <p className="hero-subtitle">继续攀登！</p>
            </div>
            <img src="../../.figma/image/mmcxfc8p-sk0xyc0.svg" alt="箭头" className="hero-arrow" />
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <img src="../../.figma/image/mmcxfc8p-51bj6nc.svg" alt="层数" className="stat-icon" />
              <p className="stat-label">层数</p>
              <p className="stat-value">{todayData.totalFloors}</p>
            </div>
            <div className="stat-item">
              <img src="../../.figma/image/mmcxfc8p-ixvn2sc.svg" alt="海拔" className="stat-icon" />
              <p className="stat-label">海拔</p>
              <p className="stat-value">{todayData.totalAltitude}m</p>
            </div>
            <div className="stat-item">
              <img src="../../.figma/image/mmcxfc8p-4ppdpjc.svg" alt="卡路里" className="stat-icon" />
              <p className="stat-label">卡路里</p>
              <p className="stat-value">{todayData.totalCalories}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 记录新活动 */}
      <div className="activity-section">
        <div className="activity-card">
          <div className="activity-header">
            <img src="../../.figma/image/mmcxfc8p-qtzexcz.svg" alt="加号" />
            <h3 className="activity-title">记录新活动</h3>
          </div>
          <div className="activity-form">
            <div className="form-group">
              <label className="form-label">爬升层数</label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 15"
                  value={floors}
                  onChange={(e) => handleFloorsChange(e.target.value)}
                />
                <span className="input-unit">stairs</span>
              </div>
              <div className="quick-buttons">
                <button className="quick-button" onClick={() => handleFloorsChange('10')}>10 层</button>
                <button className="quick-button" onClick={() => handleFloorsChange('20')}>20 层</button>
                <button className="quick-button" onClick={() => handleFloorsChange('30')}>30 层</button>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group half">
                <label className="form-label">阶梯高度 (米)</label>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-input"
                    value={stepHeight}
                    onChange={(e) => handleStepHeightChange(e.target.value)}
                  />
                  <span className="input-unit">米</span>
                </div>
              </div>
              <div className="form-group half">
                <label className="form-label">预计海拔 (米)</label>
                <div className="estimated-altitude">
                  {estimatedAltitude}
                </div>
              </div>
            </div>
            <button className="save-button" onClick={handleSave}>
              <img src="../../.figma/image/mmcxfc8p-rv9op7c.svg" alt="保存" />
              <span>保存记录</span>
            </button>
          </div>
        </div>
      </div>

      {/* 每日里程碑 */}
      <div className="milestone-section">
        <div className="milestone-card">
          <div className="milestone-icon">
            <img src="../../.figma/image/mmcxfc8p-1k7k3ko.svg" alt="里程碑" />
          </div>
          <div className="milestone-content">
            <h4 className="milestone-title">每日里程碑</h4>
            <p className="milestone-text">
              {todayData.totalFloors >= highestFloors 
                ? `恭喜！您已达到个人最高纪录 ${highestFloors} 层！` 
                : `再爬 ${highestFloors - todayData.totalFloors} 层即可达到个人最高纪录 ${highestFloors} 层！`
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;