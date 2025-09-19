import React from 'react';

const DataTask5Slide: React.FC = () => {
  return (
    <section>
      <h4>任务5【报告生成】</h4>
      <p className="task-title">将数据分析结果和建议方案，自动整合成一份专业的数据分析报告。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">基于你刚才的所有分析、预测和建议，</span>
<span className="prompt-task">请为我生成一份完整的《公司2023年上半年经营数据分析报告》。</span>
<span className="prompt-format">请使用国企公文的正式语体，内容要详实、客观，结构要清晰，包含必要的数据支撑和图表说明。</span></code></pre>
    </section>
  );
};

export default DataTask5Slide;