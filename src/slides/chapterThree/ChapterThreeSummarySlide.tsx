import React from 'react';

const ChapterThreeSummarySlide: React.FC = () => {
  return (
    <section>
      <h3>第三章节总结</h3>
      <div className="summary-content">
        <h4 className="fragment fade-up">人际沟通的"桥梁纽带"</h4>
        <p className="fragment fade-up">AI赋能情商与社交智能，提升沟通与协调能力</p>
        <div className="fragment fade-up">
          <h5>核心价值卡片</h5>
          <div className="value-card">
            <strong>沟通优化</strong>：提高跨部门沟通效率和效果，减少误解和冲突
          </div>
          <div className="value-card">
            <strong>活动赋能</strong>：降低大型活动策划组织的复杂度和工作负担
          </div>
          <div className="value-card">
            <strong>危机应对</strong>：运用思维模型，科学应对各种突发危机情境
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChapterThreeSummarySlide;