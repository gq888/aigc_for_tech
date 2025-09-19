import React from 'react';

const ChapterTwoSummarySlide: React.FC = () => {
  return (
    <section>
      <h3>第二章节总结</h3>
      <div className="summary-content">
        <h4 className="fragment fade-up">决策支持的"智能外脑"</h4>
        <p className="fragment fade-up">AI赋能知识管理与数据分析，助力科学决策</p>
        <div className="fragment fade-up">
          <h5>核心价值卡片</h5>
          <div className="value-card">
            <strong>知识激活</strong>：将沉淀的知识转化为可检索、可应用的智能资产
          </div>
          <div className="value-card">
            <strong>数据洞察</strong>：从海量数据中快速挖掘有价值的信息和趋势
          </div>
          <div className="value-card">
            <strong>决策辅助</strong>：为管理层提供科学、客观的决策依据
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChapterTwoSummarySlide;