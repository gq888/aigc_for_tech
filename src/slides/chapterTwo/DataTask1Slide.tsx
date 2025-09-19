import React from 'react';

const DataTask1Slide: React.FC = () => {
  return (
    <section>
      <h4>任务1【数据解读】</h4>
      <p className="task-title">快速理解和解读大量的业务数据，识别关键指标和异常值。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一名专业的数据分析专家。</span>
<span className="prompt-context">我将为你提供公司上半年的财务数据和业务运营数据。</span>
<span className="prompt-task">请帮我分析以下内容：
1. 主要业务板块的收入增长情况
2. 成本控制方面的亮点和问题
3. 现金流的变化趋势
4. 识别出3-5个需要特别关注的异常数据点</span>
<span className="prompt-format">请用简洁的语言，分点进行分析说明。</span></code></pre>
    </section>
  );
};

export default DataTask1Slide;