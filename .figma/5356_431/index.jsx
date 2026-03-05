import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.frame}>
      <div className={styles.container7}>
        <div className={styles.link}>
          <div className={styles.container2}>
            <img src="../image/mmcxfcfd-aws3bge.svg" className={styles.container} />
          </div>
          <p className={styles.text}>首页</p>
        </div>
        <div className={styles.link2}>
          <div className={styles.container4}>
            <img
              src="../image/mmcxfcfd-ktzzl8k.svg"
              className={styles.container3}
            />
          </div>
          <p className={styles.text}>历史</p>
        </div>
        <div className={styles.link2}>
          <div className={styles.container4}>
            <img
              src="../image/mmcxfcfd-5stfy86.svg"
              className={styles.container3}
            />
          </div>
          <p className={styles.text}>统计</p>
        </div>
        <div className={styles.link3}>
          <div className={styles.container6}>
            <img
              src="../image/mmcxfcfe-j4dttm0.svg"
              className={styles.container5}
            />
          </div>
          <p className={styles.text2}>我的</p>
        </div>
      </div>
      <div className={styles.container8}>
        <div className={styles.button}>
          <img src="../image/mmcxfcfe-nec2v8g.svg" className={styles.container5} />
        </div>
        <div className={styles.heading2}>
          <p className={styles.text3}>个人中心 / 设置</p>
        </div>
      </div>
      <div className={styles.main}>
        <div className={styles.userProfileSection}>
          <div className={styles.overlayBorder}>
            <img
              src="../image/mmcxfcfe-omdhm1y.svg"
              className={styles.container9}
            />
            <div className={styles.button2}>
              <div className={styles.buttonShadow}>
                <img
                  src="../image/mmcxfcfe-7uumlkc.svg"
                  className={styles.container10}
                />
              </div>
            </div>
          </div>
          <div className={styles.container12}>
            <div className={styles.container11}>
              <p className={styles.text4}>用户</p>
            </div>
            <p className={styles.text5}>爬楼减脂</p>
          </div>
        </div>
        <div className={styles.sectionPersonalMetri}>
          <div className={styles.container14}>
            <img
              src="../image/mmcxfcfe-zl4wxwf.svg"
              className={styles.container13}
            />
            <p className={styles.text6}>个人指标</p>
          </div>
          <div className={styles.backgroundBorderShad}>
            <div className={styles.label}>
              <p className={styles.text7}>体重 (kg)</p>
              <div className={styles.input}>
                <div className={styles.container15}>
                  <p className={styles.text8}>75</p>
                </div>
                <p className={styles.text9}>体重 (kg)</p>
              </div>
            </div>
            <div className={styles.label2}>
              <p className={styles.text7}>默认阶梯高度 (m)</p>
              <div className={styles.input2}>
                <div className={styles.container16}>
                  <p className={styles.text10}>0.15</p>
                </div>
                <img
                  src="../image/mmcxfcfe-vtlnk9r.svg"
                  className={styles.container17}
                />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.sectionDataManagemen}>
          <div className={styles.container18}>
            <img
              src="../image/mmcxfcfe-h36045s.svg"
              className={styles.container3}
            />
            <p className={styles.text6}>数据管理</p>
          </div>
          <div className={styles.backgroundBorderShad2}>
            <p className={styles.text11}>
              重置所有进度和卡路里追踪数据。此操作无法撤销。
            </p>
            <div className={styles.button3}>
              <img
                src="../image/mmcxfcfe-otp7mpt.svg"
                className={styles.container19}
              />
              <p className={styles.text12}>清空所有历史数据</p>
            </div>
          </div>
        </div>
        <div className={styles.sectionAboutFeedback}>
          <div className={styles.container21}>
            <img
              src="../image/mmcxfcfe-m4fpnwv.svg"
              className={styles.container20}
            />
            <p className={styles.text13}>关于 / 反馈</p>
          </div>
          <div className={styles.backgroundBorderShad3}>
            <div className={styles.button4}>
              <div className={styles.container22}>
                <img
                  src="../image/mmcxfcfe-zguvozn.svg"
                  className={styles.container20}
                />
                <p className={styles.text14}>发送反馈</p>
              </div>
              <img
                src="../image/mmcxfcfe-mllx5jl.svg"
                className={styles.container23}
              />
            </div>
            <div className={styles.button5}>
              <div className={styles.container24}>
                <img
                  src="../image/mmcxfcfe-ehxr3ao.svg"
                  className={styles.container3}
                />
                <p className={styles.text14}>帮助中心</p>
              </div>
              <img
                src="../image/mmcxfcfe-mllx5jl.svg"
                className={styles.container23}
              />
            </div>
            <div className={styles.overlay}>
              <div className={styles.container26}>
                <img
                  src="../image/mmcxfcfe-lqzyjjh.svg"
                  className={styles.container25}
                />
                <p className={styles.text15}>版本号</p>
              </div>
              <p className={styles.text16}>v2.4.0</p>
            </div>
          </div>
        </div>
        <div className={styles.logoutPlaceholderBut}>
          <p className={styles.text17}>退出登录</p>
        </div>
      </div>
    </div>
  );
}

export default Component;
