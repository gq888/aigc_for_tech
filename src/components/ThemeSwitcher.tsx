import React, { useState, useEffect } from 'react';
import styles from './ThemeSwitcher.module.css';

// 声明Vite的import.meta.glob类型
declare global {
  interface ImportMeta {
    glob(pattern: string, options?: {
      eager?: boolean;
      as?: 'url' | 'raw' | 'default';
    }): Record<string, any>;
  }
}

// 定义Reveal.js可用的主题类型
type Theme = 
  | 'white'
  | 'black'
  | 'league'
  | 'beige'
  | 'sky'
  | 'night'
  | 'serif'
  | 'simple'
  | 'solarized'
  | 'blood'
  | 'moon';

interface ThemeSwitcherProps {
  // 可选的初始主题
  initialTheme?: Theme;
}

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ initialTheme = 'white' }) => {
  // 主题状态
  const [currentTheme, setCurrentTheme] = useState<Theme>(initialTheme);
  // 控制下拉菜单的显示/隐藏
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // 使用Vite的import.meta.glob预加载所有主题CSS文件
  // 这是处理Vite中动态加载node_modules CSS的推荐方式
  const themeModules = import.meta.glob('/node_modules/reveal.js/dist/theme/*.css', { eager: true, as: 'url' });

  // 从预加载的模块中获取特定主题的URL
  const getThemeUrl = (theme: Theme): string => {
    const key = `/node_modules/reveal.js/dist/theme/${theme}.css`;
    return themeModules[key] as string || '';
  };

  // 可用主题列表及其显示名称
  const themes: { value: Theme; label: string }[] = [
    { value: 'white', label: '白色主题' },
    { value: 'black', label: '黑色主题' },
    { value: 'league', label: '联盟主题' },
    { value: 'beige', label: '米色主题' },
    { value: 'sky', label: '天空主题' },
    { value: 'night', label: '夜晚主题' },
    { value: 'serif', label: '衬线主题' },
    { value: 'simple', label: '简约主题' },
    { value: 'solarized', label: '太阳能主题' },
    { value: 'blood', label: '血液主题' },
    { value: 'moon', label: '月亮主题' },
  ];

  // 初始化和从localStorage加载主题
  useEffect(() => {
    const savedTheme = localStorage.getItem('reveal-theme') as Theme | null;
    if (savedTheme) {
      setCurrentTheme(savedTheme);
      switchTheme(savedTheme);
    } else {
      switchTheme(initialTheme);
    }
  }, [initialTheme, getThemeUrl]);

  // 主题切换函数
  const switchTheme = (theme: Theme) => {
    try {
      // 获取主题URL
      const themeUrl = getThemeUrl(theme);
      
      if (!themeUrl) {
        console.error(`无法获取主题 ${theme} 的URL`);
        applyFallbackStyles(theme);
        return;
      }

      // 移除旧的主题CSS链接
      const oldLink = document.getElementById('reveal-theme');
      if (oldLink) {
        document.head.removeChild(oldLink);
      }

      // 创建新的主题CSS链接
      const newLink = document.createElement('link');
      newLink.rel = 'stylesheet';
      newLink.href = themeUrl;
      newLink.id = 'reveal-theme';
      document.head.appendChild(newLink);

      // 更新状态
      setCurrentTheme(theme);
      localStorage.setItem('reveal-theme', theme);
      console.log(`成功加载主题: ${theme}, URL: ${themeUrl}`);

      // 降级方案：如果CSS加载失败，应用基础样式
      newLink.onerror = () => {
        console.warn(`主题CSS加载失败，应用基础样式`);
        applyFallbackStyles(theme);
      };

    } catch (error) {
      console.error(`加载主题 ${theme} 时出错:`, error);
      // 应用基础样式作为降级方案
      applyFallbackStyles(theme);
    }
  };

  // 应用基础样式作为降级方案
  const applyFallbackStyles = (theme: Theme) => {
    const rootElement = document.documentElement;
    // 根据主题设置基本的背景和前景色
    const getThemeColors = (theme: Theme) => {
      switch (theme) {
        case 'black':
          return { background: '#000000', foreground: '#ffffff' };
        case 'night':
          return { background: '#2d2d2d', foreground: '#ffffff' };
        case 'blood':
          return { background: '#222222', foreground: '#ff2c2d' };
        case 'moon':
          return { background: '#000000', foreground: '#fffed3' };
        case 'beige':
          return { background: '#f7f2d3', foreground: '#514738' };
        case 'sky':
          return { background: '#add8e6', foreground: '#00008b' };
        case 'solarized':
          return { background: '#fdf6e3', foreground: '#657b83' };
        default:
          return { background: '#ffffff', foreground: '#000000' };
      }
    };
    
    const colors = getThemeColors(theme);
    rootElement.style.setProperty('--theme-background', colors.background);
    rootElement.style.setProperty('--theme-foreground', colors.foreground);
  };

  // 处理主题选择
  const handleThemeSelect = (theme: Theme) => {
    setCurrentTheme(theme);
    switchTheme(theme);
    setIsOpen(false);
  };

  // 切换下拉菜单显示状态
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const switcherElement = document.querySelector(`.${styles.themeSwitcher}`);
      if (switcherElement && !switcherElement.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.themeSwitcher}>
      <button 
        className={styles.themeButton} 
        onClick={toggleDropdown}
        title="切换主题"
      >
        🌈 {themes.find(t => t.value === currentTheme)?.label || currentTheme}
      </button>
      {isOpen && (
        <div className={styles.themeDropdown}>
          {themes.map((theme) => (
            <button
              key={theme.value}
              className={`${styles.themeOption} ${theme.value === currentTheme ? styles.active : ''}`}
              onClick={() => handleThemeSelect(theme.value)}
            >
              {theme.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;