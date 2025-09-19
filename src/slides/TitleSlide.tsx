import React from 'react';

const TitleSlide: React.FC = () => {
  return (
    <section>
      {/* 背景图片 */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, opacity: 0.15 }}
           className="fragment fade-in">
        <img src="https://picsum.photos/id/3/1200/800" alt="AI背景" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      
      {/* 标题区域 */}
      <div style={{ textAlign: 'center', marginTop: '15%' }}>
          <h1 style={{ padding: 0 }}>智领文枢</h1>
          <h2 className="fragment" style={{ padding: 0 }}>生成式AI在国企文秘工作中的高阶应用</h2>
          
          {/* 装饰性图标 */}
          <div className="fragment fade-up" style={{ marginTop: '30px' }}>
            <img src="https://picsum.photos/id/180/120/120" alt="AI图标" style={{ borderRadius: '50%', border: '2px solid var(--r-main-color)' }} />
          </div>
      </div>
    </section>
  );
};

export default TitleSlide;