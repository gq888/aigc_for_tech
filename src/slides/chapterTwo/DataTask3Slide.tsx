import React from 'react';

const DataTask3Slide: React.FC = () => {
  return (
    <section>
      <h4>任务3【趋势预测】</h4>
      <p className="task-title">基于历史数据，预测未来的业务发展趋势，为决策提供前瞻性支持。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">根据公司近三年的业务数据，</span>
<span className="prompt-task">请帮我预测下半年各业务板块的收入增长趋势，</span>
<span className="prompt-format">并提供2-3种不同情境下的预测结果（乐观、中性、悲观），同时说明每种情境的关键假设条件。</span></code></pre>
    </section>
  );
};

export default DataTask3Slide;