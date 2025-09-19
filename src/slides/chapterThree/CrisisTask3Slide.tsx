import React from 'react';

const CrisisTask3Slide: React.FC = () => {
  return (
    <section>
      <h4>任务3【方案生成】</h4>
      <p className="task-title">基于分析结果，生成多套应对方案，并使用决策树模型进行方案评估。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">基于刚才的SWOT分析，</span>
<span className="prompt-task">请为我生成3套不同的危机应对方案（激进方案、保守方案、折中方案），</span>
<span className="prompt-format">并使用决策树模型，从效果、成本、风险、时间等维度对这3套方案进行评估，最后给出你的推荐建议。</span></code></pre>
    </section>
  );
};

export default CrisisTask3Slide;