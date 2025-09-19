import React from 'react';

const DocumentTask1Slide: React.FC = () => {
  return (
    <section>
      <h4>任务1【提纲先行】</h4>
      <p className="task-title">基于给定的主题和要点，快速生成一份逻辑清晰、层次分明的报告大纲。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一名经验丰富的国企秘书。</span>
<span className="prompt-context">公司准备向集团总部汇报我们的数字化转型工作进展。</span>
<span className="prompt-task">请为我生成一份详细的《关于公司数字化转型阶段性成果的报告》大纲。</span>
<span className="prompt-format">请严格按照国企公文的格式要求，结构要清晰，涵盖背景、主要工作、成效、存在问题及下一步计划等方面。</span></code></pre>
    </section>
  );
};

export default DocumentTask1Slide;