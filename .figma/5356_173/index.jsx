import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <div className={styles.overlayBorder}>
          <p className={styles.text}>总层数</p>
          <p className={styles.a1240}>1,240</p>
          <div className={styles.background} />
        </div>
        <div className={styles.overlayBorder2}>
          <p className={styles.text}>总海拔</p>
          <div className={styles.paragraph}>
            <p className={styles.text2}>450</p>
            <p className={styles.text3}>m</p>
          </div>
          <div className={styles.background} />
        </div>
        <div className={styles.overlayBorder3}>
          <p className={styles.text}>总卡路里</p>
          <div className={styles.paragraph2}>
            <p className={styles.text4}>3.5</p>
            <p className={styles.text5}>k</p>
          </div>
          <div className={styles.background} />
        </div>
      </div>
      <div className={styles.section}>
        <div className={styles.heading2}>
          <p className={styles.text6}>今天, 10月24日</p>
        </div>
        <div className={styles.container14}>
          <div className={styles.background2}>
            <div className={styles.overlay}>
              <img
                src="../image/mmcxfca0-ug5fneo.svg"
                className={styles.container2}
              />
            </div>
            <div className={styles.container9}>
              <div className={styles.container3}>
                <p className={styles.text7}>45 层</p>
                <p className={styles.text8}>上午 10:45</p>
              </div>
              <div className={styles.container8}>
                <div className={styles.container5}>
                  <img
                    src="../image/mmcxfca0-fklf4t2.svg"
                    className={styles.container4}
                  />
                  <p className={styles.text9}>120 千卡</p>
                </div>
                <div className={styles.container7}>
                  <img
                    src="../image/mmcxfca0-m8htl0g.svg"
                    className={styles.container6}
                  />
                  <p className={styles.text10}>150m</p>
                </div>
              </div>
            </div>
            <img
              src="../image/mmcxfca0-nz8okaz.svg"
              className={styles.container10}
            />
          </div>
          <div className={styles.backgroundHorizontal}>
            <div className={styles.overlay}>
              <img
                src="../image/mmcxfca0-ug5fneo.svg"
                className={styles.container2}
              />
            </div>
            <div className={styles.container13}>
              <div className={styles.container3}>
                <p className={styles.text7}>12 层</p>
                <p className={styles.text8}>上午 10:45</p>
              </div>
              <div className={styles.container12}>
                <div className={styles.container5}>
                  <img
                    src="../image/mmcxfca0-fklf4t2.svg"
                    className={styles.container4}
                  />
                  <p className={styles.text9}>120 千卡</p>
                </div>
                <div className={styles.container11}>
                  <img
                    src="../image/mmcxfca0-m8htl0g.svg"
                    className={styles.container6}
                  />
                  <p className={styles.text11}>40m</p>
                </div>
              </div>
            </div>
            <img
              src="../image/mmcxfca0-nz8okaz.svg"
              className={styles.container10}
            />
          </div>
        </div>
      </div>
      <div className={styles.section2}>
        <div className={styles.heading2}>
          <p className={styles.text6}>昨天, 10月23日</p>
        </div>
        <div className={styles.background3}>
          <div className={styles.overlay}>
            <img
              src="../image/mmcxfca0-ug5fneo.svg"
              className={styles.container2}
            />
          </div>
          <div className={styles.container16}>
            <div className={styles.container15}>
              <p className={styles.text12}>102 层</p>
              <p className={styles.text8}>下午 06:30</p>
            </div>
            <div className={styles.container8}>
              <div className={styles.container5}>
                <img
                  src="../image/mmcxfca0-fklf4t2.svg"
                  className={styles.container4}
                />
                <p className={styles.text9}>120 千卡</p>
              </div>
              <div className={styles.container7}>
                <img
                  src="../image/mmcxfca0-m8htl0g.svg"
                  className={styles.container6}
                />
                <p className={styles.text10}>340m</p>
              </div>
            </div>
          </div>
          <img src="../image/mmcxfca0-nz8okaz.svg" className={styles.container10} />
        </div>
      </div>
      <div className={styles.section3}>
        <div className={styles.heading2}>
          <p className={styles.text6}>10月22日</p>
        </div>
        <div className={styles.background2}>
          <div className={styles.overlay}>
            <img
              src="../image/mmcxfca0-ug5fneo.svg"
              className={styles.container2}
            />
          </div>
          <div className={styles.container9}>
            <div className={styles.container3}>
              <p className={styles.text7}>60 层</p>
              <p className={styles.text8}>下午 12:10</p>
            </div>
            <div className={styles.container8}>
              <div className={styles.container5}>
                <img
                  src="../image/mmcxfca0-fklf4t2.svg"
                  className={styles.container4}
                />
                <p className={styles.text9}>120 千卡</p>
              </div>
              <div className={styles.container7}>
                <img
                  src="../image/mmcxfca0-m8htl0g.svg"
                  className={styles.container6}
                />
                <p className={styles.text10}>200m</p>
              </div>
            </div>
          </div>
          <img src="../image/mmcxfca0-nz8okaz.svg" className={styles.container10} />
        </div>
      </div>
    </div>
  );
}

export default Component;
