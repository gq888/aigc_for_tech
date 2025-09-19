import React from 'react';
import styles from './ThumbnailsToggle.module.css';

interface ThumbnailsToggleProps {
  // 需要使用revealInstance参数来直接调用缩略图切换方法
  revealInstance?: any;
}

/**
 * 缩略图切换按钮组件
 * 使用reveal.js API直接控制缩略图显示和隐藏
 */
const ThumbnailsToggle: React.FC<ThumbnailsToggleProps> = ({ revealInstance }) => {
  // 切换缩略图显示状态的函数
  const toggleThumbnails = () => {
    try {
      // 最佳方式：直接使用revealInstance访问overview控制器的toggle方法
      // 这是与用户按下'o'键或ESC键完全相同的内部实现
      if (revealInstance && revealInstance.overview && typeof revealInstance.overview.toggle === 'function') {
        revealInstance.overview.toggle();
      }
      // 备选方案：如果overview不可用，尝试触发键盘事件
      else {
        // 从keyboard.js源码中我们知道'o'键的keyCode是79
        // 可以直接使用keyboard控制器的triggerKey方法
        if (revealInstance && revealInstance.keyboard && typeof revealInstance.keyboard.triggerKey === 'function') {
          revealInstance.keyboard.triggerKey(79); // 79是'o'键的keyCode
        }
        // 最备选方案：使用KeyboardEvent（之前的方法）
        else {
          const event = new KeyboardEvent('keydown', {
            keyCode: 79, // 'o'键的keyCode
            bubbles: true,
            cancelable: true,
            view: window
          });
          document.dispatchEvent(event);
        }
      }
    } catch (error) {
      console.error('切换缩略图失败:', error);
    }
  };

  return (
    <button
      className={styles.thumbnailsButton}
      onClick={toggleThumbnails}
      title="切换缩略图视图 (O键)"
      aria-label="切换缩略图视图"
    >
      <span className={styles.icon}>◎</span>
      <span className={styles.label}>缩略图视图</span>
    </button>
  );
};

export default ThumbnailsToggle;