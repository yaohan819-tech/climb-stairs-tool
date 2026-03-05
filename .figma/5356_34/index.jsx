import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.main}>
      <div className={styles.heroProgressCard}>
        <div className={styles.overlayBlur} />
        <div className={styles.container7}>
          <div className={styles.container3}>
            <div className={styles.container2}>
              <div className={styles.container}>
                <p className={styles.text}>今日活跃</p>
              </div>
              <p className={styles.text2}>继续攀登！</p>
            </div>
            <img src="../image/mmcxfc8p-sk0xyc0.svg" className={styles.icon} />
          </div>
          <div className={styles.container6}>
            <div className={styles.container4}>
              <div className={styles.margin}>
                <img
                  src="../image/mmcxfc8p-51bj6nc.svg"
                  className={styles.overlay}
                />
              </div>
              <p className={styles.text3}>层数</p>
              <p className={styles.text4}>50</p>
            </div>
            <div className={styles.border}>
              <div className={styles.margin2}>
                <img
                  src="../image/mmcxfc8p-ixvn2sc.svg"
                  className={styles.overlay2}
                />
              </div>
              <p className={styles.text3}>海拔</p>
              <p className={styles.text5}>7.5m</p>
            </div>
            <div className={styles.container5}>
              <div className={styles.margin3}>
                <img
                  src="../image/mmcxfc8p-4ppdpjc.svg"
                  className={styles.overlay3}
                />
              </div>
              <p className={styles.text6}>卡路里</p>
              <p className={styles.text7}>300</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.activityFeedStatsSum}>
        <div className={styles.container8}>
          <p className={styles.text8}>今日目标</p>
          <p className={styles.text9}>75% 已完成</p>
        </div>
        <div className={styles.container9}>
          <div className={styles.background2}>
            <div className={styles.background} />
          </div>
          <p className={styles.text10}>50/75 层</p>
        </div>
      </div>
      <div className={styles.sectionAddActivityFo}>
        <div className={styles.overlayShadow}>
          <div className={styles.heading2}>
            <img
              src="../image/mmcxfc8p-qtzexcz.svg"
              className={styles.container10}
            />
            <p className={styles.text11}>记录新活动</p>
          </div>
          <div className={styles.container20}>
            <div className={styles.floorsInput}>
              <p className={styles.text12}>爬升层数</p>
              <div className={styles.input}>
                <div className={styles.container11}>
                  <p className={styles.text13}>e.g. 15</p>
                </div>
                <div className={styles.container12}>
                  <p className={styles.text14}>stairs</p>
                </div>
              </div>
              <div className={styles.container13}>
                <div className={styles.button}>
                  <p className={styles.text15}>10 层</p>
                </div>
                <div className={styles.button}>
                  <p className={styles.text15}>20 层</p>
                </div>
                <div className={styles.button}>
                  <p className={styles.text15}>30 层</p>
                </div>
              </div>
            </div>
            <div className={styles.stepHeightInput}>
              <div className={styles.container16}>
                <p className={styles.text12}>阶梯高度 (米)</p>
                <div className={styles.input2}>
                  <div className={styles.container14}>
                    <p className={styles.a015}>0.15</p>
                  </div>
                  <div className={styles.container15}>
                    <p className={styles.text14}>straighten</p>
                  </div>
                </div>
              </div>
              <div className={styles.container18}>
                <p className={styles.text12}>预计海拔 (米)</p>
                <div className={styles.container17}>
                  <p className={styles.text16}>-- 米</p>
                </div>
              </div>
            </div>
            <div className={styles.saveButton}>
              <div className={styles.saveButtonShadow}>
                <img
                  src="../image/mmcxfc8p-rv9op7c.svg"
                  className={styles.container19}
                />
                <p className={styles.text17}>保存记录</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.motivatorSection}>
        <div className={styles.background3}>
          <img src="../image/mmcxfc8p-1k7k3ko.svg" className={styles.container21} />
        </div>
        <div className={styles.container23}>
          <div className={styles.container22}>
            <p className={styles.text18}>每日里程碑</p>
          </div>
          <p className={styles.text19}>再爬 5 层即可达到个人最高纪录！</p>
        </div>
      </div>
    </div>
  );
}

export default Component;
