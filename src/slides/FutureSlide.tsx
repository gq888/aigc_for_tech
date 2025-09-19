import React from 'react';

const FutureSlide: React.FC = () => {
  return (
    <section>
      {/* 装饰性背景图片 */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, opacity: 0.15 }}
           className="fragment fade-in">
        <img src="https://picsum.photos/id/1/1200/800" alt="未来科技背景" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      
      <h3>未来已来：如何与AI共成长</h3>
      
      <div className="fragment fade-up">
        <h4>AI时代的生存法则</h4>
        <div className="future-grid">
          <div className="future-item">
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <img src="https://picsum.photos/id/200/80/80" alt="学习" style={{ width: '60px', height: '60px', borderRadius: '50%' }} />
            </div>
            <h5>保持学习的心态</h5>
            <p>持续了解AI技术发展，不断更新知识库</p>
          </div>
          <div className="future-item">
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <img src="https://picsum.photos/id/201/80/80" alt="提问" style={{ width: '60px', height: '60px', borderRadius: '50%' }} />
            </div>
            <h5>培养提问的能力</h5>
            <p>学会如何向AI提出高质量的问题</p>
          </div>
          <div className="future-item">
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <img src="https://picsum.photos/id/202/80/80" alt="创造力" style={{ width: '60px', height: '60px', borderRadius: '50%' }} />
            </div>
            <h5>发挥人类的优势</h5>
            <p>专注于创造力、共情力和批判性思维</p>
          </div>
        </div>
      </div>
      
      <div className="fragment fade-up">
        <h4>专家提示</h4>
        <div className="expert-tip">
          <div style={{ marginBottom: '15px', textAlign: 'center' }}>
            <img src="https://picsum.photos/id/1005/100/100" alt="专家" style={{ width: '80px', height: '80px', borderRadius: '50%', border: '2px solid var(--r-main-color)' }} />
          </div>
          <p>"在AI时代，真正稀缺的不是知识，而是提出好问题的能力和创造性解决问题的思维。"</p>
        </div>
      </div>
      
      <div className="fragment fade-up">
        <p><strong>行动建议</strong>：每周花30分钟学习AI新功能，每月尝试一个新的AI工具，每季度总结一次AI应用经验。</p>
        
        {/* 额外的装饰性图像 */}
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <img src="https://picsum.photos/id/180/500/250" alt="AI与人类协作" style={{ maxWidth: '80%', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        </div>
      </div>
    </section>
  );
};

export default FutureSlide;