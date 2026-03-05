import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.frame}>
      <div className={styles.bottomNavigationBar}>
        <div className={styles.link}>
          <img src="../image/mmcxdy3k-ybuzb7t.svg" className={styles.container} />
          <p className={styles.text}>首页</p>
        </div>
        <div className={styles.link2}>
          <img src="../image/mmcxdy3k-arf6534.svg" className={styles.container2} />
          <p className={styles.text2}>历史</p>
        </div>
        <div className={styles.link3}>
          <img src="../image/mmcxdy3k-j83gcoi.svg" className={styles.container3} />
          <p className={styles.text2}>统计</p>
        </div>
        <div className={styles.link3}>
          <img src="../image/mmcxdy3k-pm0w0lr.svg" className={styles.container3} />
          <p className={styles.text2}>我的</p>
        </div>
      </div>
      <div className={styles.headerTopNavigation}>
        <div className={styles.container5}>
          <img src="../image/mmcxdy3k-ojhbvqb.svg" className={styles.container4} />
        </div>
        <div className={styles.heading2}>
          <p className={styles.text3}>首页 (今日进度)</p>
        </div>
        <div className={styles.container6}>
          <div className={styles.button}>
            <img
              src="../image/mmcxdy3k-c1jj35g.svg"
              className={styles.container3}
            />
          </div>
        </div>
      </div>
      <div className={styles.main}>
        <div className={styles.heroProgressCard}>
          <div className={styles.overlayBlur} />
          <div className={styles.container13}>
            <div className={styles.container9}>
              <div className={styles.container8}>
                <div className={styles.container7}>
                  <p className={styles.text4}>今日活跃</p>
                </div>
                <p className={styles.text5}>继续攀登！</p>
              </div>
              <img src="../image/mmcxdy3k-69jr4md.svg" className={styles.icon} />
            </div>
            <div className={styles.container12}>
              <div className={styles.container10}>
                <div className={styles.margin}>
                  <img
                    src="../image/mmcxdy3k-trtyt5b.svg"
                    className={styles.overlay}
                  />
                </div>
                <p className={styles.text6}>层数</p>
                <p className={styles.text7}>50</p>
              </div>
              <div className={styles.border}>
                <div className={styles.margin2}>
                  <img
                    src="../image/mmcxdy3l-uh7wlpp.svg"
                    className={styles.overlay2}
                  />
                </div>
                <p className={styles.text6}>海拔</p>
                <p className={styles.text8}>7.5m</p>
              </div>
              <div className={styles.container11}>
                <div className={styles.margin3}>
                  <img
                    src="../image/mmcxdy3l-xxmm8fm.svg"
                    className={styles.overlay3}
                  />
                </div>
                <p className={styles.text9}>卡路里</p>
                <p className={styles.text10}>300</p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.activityFeedStatsSum}>
          <div className={styles.container14}>
            <p className={styles.text11}>今日目标</p>
            <p className={styles.text12}>75% 已完成</p>
          </div>
          <div className={styles.container15}>
            <div className={styles.background2}>
              <div className={styles.background} />
            </div>
            <p className={styles.text13}>50/75 层</p>
          </div>
        </div>
        <div className={styles.sectionAddActivityFo}>
          <div className={styles.overlayShadow}>
            <div className={styles.heading22}>
              <img
                src="../image/mmcxdy3l-y67kbpb.svg"
                className={styles.container16}
              />
              <p className={styles.text14}>记录新活动</p>
            </div>
            <div className={styles.container26}>
              <div className={styles.floorsInput}>
                <p className={styles.text15}>爬升层数</p>
                <div className={styles.input}>
                  <div className={styles.container17}>
                    <p className={styles.text16}>e.g. 15</p>
                  </div>
                  <div className={styles.container18}>
                    <p className={styles.text17}>stairs</p>
                  </div>
                </div>
                <div className={styles.container19}>
                  <div className={styles.button2}>
                    <p className={styles.text18}>10 层</p>
                  </div>
                  <div className={styles.button2}>
                    <p className={styles.text18}>20 层</p>
                  </div>
                  <div className={styles.button2}>
                    <p className={styles.text18}>30 层</p>
                  </div>
                </div>
              </div>
              <div className={styles.stepHeightInput}>
                <div className={styles.container22}>
                  <p className={styles.text15}>阶梯高度 (米)</p>
                  <div className={styles.input2}>
                    <div className={styles.container20}>
                      <p className={styles.a015}>0.15</p>
                    </div>
                    <div className={styles.container21}>
                      <p className={styles.text17}>straighten</p>
                    </div>
                  </div>
                </div>
                <div className={styles.container24}>
                  <p className={styles.text15}>预计海拔 (米)</p>
                  <div className={styles.container23}>
                    <p className={styles.text19}>-- 米</p>
                  </div>
                </div>
              </div>
              <div className={styles.saveButton}>
                <div className={styles.saveButtonShadow}>
                  <img
                    src="../image/mmcxdy3l-73x5ig0.svg"
                    className={styles.container25}
                  />
                  <p className={styles.text20}>保存记录</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.motivatorSection}>
          <div className={styles.background3}>
            <img
              src="../image/mmcxdy3l-t9ose26.svg"
              className={styles.container27}
            />
          </div>
          <div className={styles.container29}>
            <div className={styles.container28}>
              <p className={styles.text21}>每日里程碑</p>
            </div>
            <p className={styles.text22}>再爬 5 层即可达到个人最高纪录！</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component;
