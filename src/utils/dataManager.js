// 数据管理工具

// 生成今天的日期字符串（YYYY-MM-DD）
const getTodayDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

// 保存活动记录
export const saveActivity = (floors, stepHeight) => {
  const date = getTodayDate();
  const altitude = parseFloat(floors) * parseFloat(stepHeight);
  const calories = Math.round(parseFloat(floors) * 3); // 假设每层消耗3卡路里
  
  // 从localStorage获取现有数据
  const existingData = JSON.parse(localStorage.getItem('stairClimbingData') || '{}');
  
  // 初始化当天数据
  if (!existingData[date]) {
    existingData[date] = {
      totalFloors: 0,
      totalAltitude: 0,
      totalCalories: 0,
      records: []
    };
  }
  
  // 创建新记录
  const newRecord = {
    id: Date.now(),
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    floors: parseInt(floors),
    altitude: parseFloat(altitude.toFixed(1)),
    calories: calories
  };
  
  // 更新当天累计数据
  existingData[date].totalFloors += newRecord.floors;
  existingData[date].totalAltitude += newRecord.altitude;
  existingData[date].totalCalories += newRecord.calories;
  existingData[date].records.push(newRecord);
  
  // 保存回localStorage
  localStorage.setItem('stairClimbingData', JSON.stringify(existingData));
  
  return newRecord;
};

// 获取当天累计数据
export const getTodayData = () => {
  const date = getTodayDate();
  const existingData = JSON.parse(localStorage.getItem('stairClimbingData') || '{}');
  
  return existingData[date] || {
    totalFloors: 0,
    totalAltitude: 0,
    totalCalories: 0,
    records: []
  };
};

// 获取历史数据（按日期排序）
export const getHistoryData = () => {
  const existingData = JSON.parse(localStorage.getItem('stairClimbingData') || '{}');
  
  // 转换为数组并按日期排序（最新的在前）
  return Object.entries(existingData)
    .map(([date, data]) => ({
      date: formatDate(date),
      originalDate: date,
      ...data
    }))
    .sort((a, b) => new Date(b.originalDate) - new Date(a.originalDate));
};

// 格式化日期显示
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (dateString === getTodayDate()) {
    return `今天, ${date.getMonth() + 1}月${date.getDate()}日`;
  } else if (dateString === yesterday.toISOString().split('T')[0]) {
    return `昨天, ${date.getMonth() + 1}月${date.getDate()}日`;
  } else {
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }
};

// 清空所有数据
export const clearAllData = () => {
  localStorage.removeItem('stairClimbingData');
  localStorage.removeItem('stairClimbingHighest');
  localStorage.removeItem('stairClimbingStepHeight');
  localStorage.removeItem('stairClimbingWeightHistory');
};

// 获取体重历史记录
export const getWeightHistory = () => {
  const history = localStorage.getItem('stairClimbingWeightHistory');
  return history ? JSON.parse(history) : [];
};

// 保存体重记录
export const saveWeightRecord = (weight) => {
  const history = getWeightHistory();
  const newRecord = {
    id: Date.now(),
    date: new Date().toLocaleDateString('zh-CN'),
    weight: weight
  };
  history.push(newRecord);
  // 按日期倒序排序
  history.sort((a, b) => new Date(b.date) - new Date(a.date));
  localStorage.setItem('stairClimbingWeightHistory', JSON.stringify(history));
  return history;
};

// 检查并保存体重变化
export const checkAndSaveWeightChange = (newWeight) => {
  const history = getWeightHistory();
  // 如果没有历史记录或者最新记录的体重不同，则保存新记录
  if (history.length === 0 || history[0].weight !== newWeight) {
    return saveWeightRecord(newWeight);
  }
  return history;
};

// 获取默认阶梯高度
export const getDefaultStepHeight = () => {
  const stepHeight = localStorage.getItem('stairClimbingStepHeight');
  return stepHeight ? stepHeight : '2.8'; // 默认阶梯高度为2.8米
};

// 保存默认阶梯高度
export const saveDefaultStepHeight = (stepHeight) => {
  localStorage.setItem('stairClimbingStepHeight', stepHeight);
};

// 获取最高层数
export const getHighestFloors = () => {
  const highest = localStorage.getItem('stairClimbingHighest');
  return highest ? parseInt(highest) : 50; // 默认最高层数为50
};

// 更新最高层数
export const updateHighestFloors = (floors) => {
  const currentHighest = getHighestFloors();
  if (floors > currentHighest) {
    localStorage.setItem('stairClimbingHighest', floors.toString());
    return floors;
  }
  return currentHighest;
};

// 获取总统计数据
export const getTotalStats = () => {
  const existingData = JSON.parse(localStorage.getItem('stairClimbingData') || '{}');
  
  return Object.values(existingData).reduce((total, dayData) => {
    return {
      totalFloors: total.totalFloors + dayData.totalFloors,
      totalAltitude: total.totalAltitude + dayData.totalAltitude,
      totalCalories: total.totalCalories + dayData.totalCalories
    };
  }, {
    totalFloors: 0,
    totalAltitude: 0,
    totalCalories: 0
  });
};