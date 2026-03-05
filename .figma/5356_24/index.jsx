import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.headerTopNavigation}>
      <div className={styles.container2}>
        <img src="../image/mmcxfc41-c3yaurm.svg" className={styles.container} />
      </div>
      <div className={styles.heading2}>
        <p className={styles.text}>首页 (今日进度)</p>
      </div>
      <div className={styles.container4}>
        <div className={styles.button}>
          <img src="../image/mmcxfc41-8sxtzv1.svg" className={styles.container3} />
        </div>
      </div>
    </div>
  );
}

export default Component;
