import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.frame}>
      <div className={styles.header}>
        <p className={styles.text}>统计报告</p>
        <div className={styles.button}>
          <img src="../image/mmcxdy26-zq1fsj4.svg" className={styles.container} />
        </div>
      </div>
      <div className={styles.autoWrapper2}>
        <div className={styles.visualElementDecorat} />
        <div className={styles.overlayBlur} />
        <div className={styles.mainContent}>
          <div className={styles.summaryCards}>
            <div className={styles.autoWrapper}>
              <div className={styles.backgroundBorderShad}>
                <p className={styles.text2}>总楼层</p>
                <div className={styles.paragraph}>
                  <p className={styles.text3}>1,250</p>
                  <img
                    src="../image/mmcxdy25-78ae23m.svg"
                    className={styles.icon}
                  />
                </div>
                <div className={styles.container3}>
                  <img
                    src="../image/mmcxdy25-f13rxjl.svg"
                    className={styles.container2}
                  />
                  <p className={styles.text4}>12%</p>
                </div>
              </div>
              <div className={styles.backgroundBorderShad2}>
                <p className={styles.text2}>总步数</p>
                <div className={styles.paragraph2}>
                  <p className={styles.text5}>84.2k</p>
                  <img
                    src="../image/mmcxdy25-7f42x8d.svg"
                    className={styles.icon2}
                  />
                </div>
                <div className={styles.container4}>
                  <img
                    src="../image/mmcxdy25-f13rxjl.svg"
                    className={styles.container2}
                  />
                  <p className={styles.text6}>5%</p>
                </div>
              </div>
            </div>
            <div className={styles.backgroundBorderShad3}>
              <div className={styles.container5}>
                <p className={styles.text7}>消耗热量</p>
                <div className={styles.overlay}>
                  <p className={styles.text8}>本周最佳</p>
                </div>
              </div>
              <div className={styles.paragraph3}>
                <p className={styles.text9}>12,580</p>
                <p className={styles.text10}>kcal</p>
              </div>
            </div>
          </div>
          <div className={styles.sectionWeeklyTrendsC}>
            <div className={styles.container7}>
              <div className={styles.container6}>
                <div className={styles.heading3}>
                  <p className={styles.text11}>周爬楼趋势</p>
                </div>
                <p className={styles.text12}>最近7天完成情况</p>
              </div>
              <div className={styles.paragraph4}>
                <p className={styles.text13}>320</p>
                <img src="../image/mmcxdy25-78ae23m.svg" className={styles.icon3} />
              </div>
            </div>
            <div className={styles.container10}>
              <div className={styles.container8}>
                <p className={styles.text14}>周一</p>
              </div>
              <div className={styles.container8}>
                <p className={styles.text14}>周二</p>
              </div>
              <div className={styles.container8}>
                <p className={styles.text14}>周三</p>
              </div>
              <div className={styles.container9}>
                <p className={styles.text15}>周四</p>
              </div>
              <div className={styles.container8}>
                <p className={styles.text14}>周五</p>
              </div>
              <div className={styles.container8}>
                <p className={styles.text14}>周六</p>
              </div>
              <div className={styles.container8}>
                <p className={styles.text14}>周日</p>
              </div>
            </div>
          </div>
          <div className={styles.achievementsSection}>
            <div className={styles.bottomNavigationBar}>
              <div className={styles.link}>
                <img
                  src="../image/mmcxdy26-o60hehp.svg"
                  className={styles.container11}
                />
                <p className={styles.text14}>首页</p>
              </div>
              <div className={styles.link2}>
                <img
                  src="../image/mmcxdy26-ptq0nsc.svg"
                  className={styles.container12}
                />
                <p className={styles.text14}>历史</p>
              </div>
              <div className={styles.link3}>
                <img
                  src="../image/mmcxdy26-93xsjis.svg"
                  className={styles.container13}
                />
                <p className={styles.text16}>统计</p>
              </div>
              <div className={styles.link4}>
                <img
                  src="../image/mmcxdy26-rf0qyel.svg"
                  className={styles.container13}
                />
                <p className={styles.text14}>我的</p>
              </div>
            </div>
            <div className={styles.container21}>
              <div className={styles.container15}>
                <div className={styles.overlayBorder}>
                  <img
                    src="../image/mmcxdy26-6f685vp.svg"
                    className={styles.container14}
                  />
                </div>
                <p className={styles.text17}>百层勇士</p>
              </div>
              <div className={styles.container17}>
                <div className={styles.background}>
                  <div className={styles.overlayShadow}>
                    <img
                      src="../image/mmcxdy26-j8hzrfz.svg"
                      className={styles.container16}
                    />
                  </div>
                </div>
                <p className={styles.text17}>珠峰挑战</p>
              </div>
              <div className={styles.container19}>
                <div className={styles.overlayBorder2}>
                  <img
                    src="../image/mmcxdy26-ruic2jf.svg"
                    className={styles.container18}
                  />
                </div>
                <p className={styles.text17}>极速攀爬</p>
              </div>
              <div className={styles.container20}>
                <div className={styles.background2}>
                  <img
                    src="../image/mmcxdy26-61rh643.svg"
                    className={styles.container14}
                  />
                </div>
                <p className={styles.text17}>千层王者</p>
              </div>
            </div>
          </div>
          <div className={styles.container23}>
            <img
              src="../image/mmcxdy26-jycm1at.svg"
              className={styles.background3}
            />
            <div className={styles.container22}>
              <div className={styles.heading4}>
                <p className={styles.text18}>训练建议</p>
              </div>
              <p className={styles.text19}>
                你本周的攀爬高度已超过 85% 的同龄用户。建议明
                <br />
                天适当休息，保持匀速呼吸。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component;
