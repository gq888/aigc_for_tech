import React from 'react';

const ChapterOneSummarySlide: React.FC = () => {
  return (
    <section>
      <h3>第一章节总结</h3>
      <div className="summary-content">
        <h4 className="fragment fade-up">日常办公的"超级加速器"</h4>
        <p className="fragment fade-up">AI赋能文秘工作，实现效率质的飞跃</p>
        <div className="fragment fade-up">
          <h5>核心价值卡片</h5>
          <div className="value-card">
            <strong>效率提升</strong>：自动化处理常规任务，将重复性工作效率提升70%-90%
          </div>
          <div className="value-card">
            <strong>质量保证</strong>：标准化流程确保输出质量，减少人工失误率
          </div>
          <div className="value-card">
            <strong>精力释放</strong>：让文秘人员从繁琐事务中解放，聚焦于更具创造性和价值的工作
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChapterOneSummarySlide;