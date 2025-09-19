import React from 'react';

const CrisisTask1Slide: React.FC = () => {
  return (
    <section>
      <h4>任务1【危机识别】</h4>
      <p className="task-title">运用思维模型，快速识别潜在危机并进行初步分析。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一名危机管理专家。</span>
<span className="prompt-context">公司一款重要产品被用户投诉存在严重质量问题，已经在社交媒体上引起了广泛讨论。</span>
<span className="prompt-task">请运用"5W1H"思维模型，对这一危机事件进行初步分析，</span>
<span className="prompt-format">分析内容需包括What（什么问题）、When（何时发生）、Where（哪里发生）、Who（涉及哪些人）、Why（可能原因）、How（如何发展）。</span></code></pre>
    </section>
  );
};

export default CrisisTask1Slide;