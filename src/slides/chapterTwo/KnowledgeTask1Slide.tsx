import React from 'react';

const KnowledgeTask1Slide: React.FC = () => {
  return (
    <section>
      <h4>任务1【文献精读】</h4>
      <p className="task-title">快速阅读长篇文档，提取核心观点和关键信息。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一名高效的文档分析师。</span>
<span className="prompt-context">我将为你提供一份《2023年度公司战略规划》的全文。</span>
<span className="prompt-task">请你快速阅读并提取以下关键信息：
1. 公司的整体战略目标
2. 业务发展的三大重点方向
3. 数字化转型的具体举措
4. 人力资源保障措施</span>
<span className="prompt-format">请用简洁明了的列表形式呈现，每个要点不超过50字。</span></code></pre>
    </section>
  );
};

export default KnowledgeTask1Slide;