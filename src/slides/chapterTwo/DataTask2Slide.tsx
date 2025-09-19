import React from 'react';

const DataTask2Slide: React.FC = () => {
  return (
    <section>
      <h4>任务2【图表生成】</h4>
      <p className="task-title">根据分析结果，自动生成直观、专业的数据可视化图表描述。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">基于你刚才的分析结果，</span>
<span className="prompt-task">请为我生成一份详细的图表制作说明，用于管理层汇报。</span>
<span className="prompt-format">请具体说明每个图表的类型、横轴、纵轴、数据点、配色方案以及图表的核心信息传达目的。</span></code></pre>
    </section>
  );
};

export default DataTask2Slide;