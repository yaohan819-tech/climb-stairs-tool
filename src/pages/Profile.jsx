import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAllData, getWeightHistory, checkAndSaveWeightChange } from '../utils/dataManager';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [weight, setWeight] = useState('75');
  const [weightHistory, setWeightHistory] = useState([]);

  // 初始化时获取体重历史记录
  useEffect(() => {
    const history = getWeightHistory();
    setWeightHistory(history);
  }, []);

  const handleResetData = () => {
    if (window.confirm('确定要清空所有历史数据吗？此操作无法撤销。')) {
      clearAllData();
      alert('所有数据已清空！');
    }
  };

  const handleLogout = () => {
    if (window.confirm('确定要退出登录吗？')) {
      alert('已退出登录！');
    }
  };

  return (
    <div className="profile">
      {/* 顶部导航栏 */}
      <div className="header">
        <div className="back-button" onClick={() => navigate('/')}>
          <img src="../../.figma/image/mmcxfc9i-jlaux1q.svg" alt="返回" />
        </div>
        <h1 className="header-title">个人中心 / 设置</h1>
        <div className="placeholder"></div>
      </div>

      {/* 用户信息 */}
      <div className="user-profile">
        <div className="user-avatar">
          <div className="avatar-circle">
            <img src="../../.figma/image/mmcxfcfe-omdhm1y.svg" alt="用户" />
          </div>
          <div className="avatar-edit">
            <img src="../../.figma/image/mmcxfcfe-7uumlkc.svg" alt="编辑" />
          </div>
        </div>
        <div className="user-info">
          <h2 className="user-name">用户</h2>
          <p className="user-desc">爬楼减脂</p>
        </div>
      </div>

      {/* 个人指标 */}
      <div className="section">
        <div className="section-header">
          <img src="../../.figma/image/mmcxfcfe-zl4wxwf.svg" alt="指标" />
          <h3 className="section-title">个人指标</h3>
        </div>
        <div className="section-content">
          <div className="input-group">
            <label className="input-label">体重 (kg)</label>
            <div className="input-field">
              <input
                type="text"
                className="input"
                value={weight}
                onChange={(e) => {
                  const newWeight = e.target.value;
                  setWeight(newWeight);
                  // 检查并保存体重变化
                  const updatedHistory = checkAndSaveWeightChange(newWeight);
                  setWeightHistory(updatedHistory);
                }}
              />
              <span className="input-unit">体重 (kg)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 体重历史记录 */}
      <div className="section">
        <div className="section-header">
          <img src="../../.figma/image/mmcxfcfe-zl4wxwf.svg" alt="历史" />
          <h3 className="section-title">体重历史记录</h3>
        </div>
        <div className="section-content">
          {weightHistory.length === 0 ? (
            <p className="no-data">暂无体重历史记录</p>
          ) : (
            <div className="weight-history-list">
              {weightHistory.map((item, index) => (
                <div key={index} className="weight-history-item">
                  <span className="weight-date">{item.date}</span>
                  <span className="weight-value">{item.weight} kg</span>
                </div>
              ))}
            </div>
          )}
          <button className="add-weight-button">
            添加体重记录
          </button>
        </div>
      </div>

      {/* 数据管理 */}
      <div className="section">
        <div className="section-header">
          <img src="../../.figma/image/mmcxfcfe-h36045s.svg" alt="数据" />
          <h3 className="section-title">数据管理</h3>
        </div>
        <div className="section-content">
          <p className="section-description">
            重置所有进度和卡路里追踪数据。此操作无法撤销。
          </p>
          <button className="reset-button" onClick={handleResetData}>
            <img src="../../.figma/image/mmcxfcfe-otp7mpt.svg" alt="重置" />
            <span>清空所有历史数据</span>
          </button>
        </div>
      </div>

      {/* 关于 / 反馈 */}
      <div className="section">
        <div className="section-header">
          <img src="../../.figma/image/mmcxfcfe-m4fpnwv.svg" alt="关于" />
          <h3 className="section-title">关于 / 反馈</h3>
        </div>
        <div className="section-content">
          <div className="menu-item">
            <div className="menu-left">
              <img src="../../.figma/image/mmcxfcfe-zguvozn.svg" alt="反馈" />
              <span>发送反馈</span>
            </div>
            <img src="../../.figma/image/mmcxfcfe-mllx5jl.svg" alt="箭头" />
          </div>
          <div className="menu-item">
            <div className="menu-left">
              <img src="../../.figma/image/mmcxfcfe-ehxr3ao.svg" alt="帮助" />
              <span>帮助中心</span>
            </div>
            <img src="../../.figma/image/mmcxfcfe-mllx5jl.svg" alt="箭头" />
          </div>
          <div className="menu-item">
            <div className="menu-left">
              <img src="../../.figma/image/mmcxfcfe-lqzyjjh.svg" alt="版本" />
              <span>版本号</span>
            </div>
            <span className="version">v2.4.0</span>
          </div>
        </div>
      </div>

      {/* 退出登录 */}
      <div className="logout-section">
        <button className="logout-button" onClick={handleLogout}>
          退出登录
        </button>
      </div>
    </div>
  );
};

export default Profile;