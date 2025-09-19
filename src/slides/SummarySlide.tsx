import React from 'react';

const SummarySlide: React.FC = () => {
  return (
    <section>
      <h3>总结与展望</h3>
      
      {/* 装饰性图片 */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '30%', height: '100%', zIndex: -1, opacity: 0.15 }}
           className="fragment fade-in">
        <img src="https://picsum.photos/id/160/600/800" alt="未来科技" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      
      <div className="fragment fade-up">
        <h4>AI赋能文秘工作的三重境界</h4>
        <div className="summary-grid">
          <div className="summary-item">
            <div className="summary-number">1</div>
            <h5>工具赋能</h5>
            <p>提升效率，减少重复劳动</p>
            <img src="https://picsum.photos/id/96/200/120" alt="工具赋能" style={{ width: '100%', marginTop: '10px', borderRadius: '4px' }} />
          </div>
          <div className="summary-item">
            <div className="summary-number">2</div>
            <h5>能力拓展</h5>
            <p>突破个人能力边界，实现价值提升</p>
            <img src="https://picsum.photos/id/20/200/120" alt="能力拓展" style={{ width: '100%', marginTop: '10px', borderRadius: '4px' }} />
          </div>
          <div className="summary-item">
            <div className="summary-number">3</div>
            <h5>角色重塑</h5>
            <p>从执行者转变为战略伙伴</p>
            <img src="https://picsum.photos/id/119/200/120" alt="角色重塑" style={{ width: '100%', marginTop: '10px', borderRadius: '4px' }} />
          </div>
        </div>
      </div>
      <div className="fragment fade-up">
        <p><strong>短期目标</strong>：熟练掌握AI工具，提升日常工作效率</p>
        <p><strong>中期目标</strong>：运用AI拓展能力边界，成为复合型人才</p>
        <p><strong>长期目标</strong>：借助AI实现角色升级，成为组织的战略伙伴</p>
        
        {/* 额外的装饰性图像 */}
        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <img src="https://picsum.photos/id/177/400/200" alt="AI与未来工作" style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        </div>
      </div>
    </section>
  );
};

export default SummarySlide;