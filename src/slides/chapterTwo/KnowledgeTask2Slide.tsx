import React from 'react';

const KnowledgeTask2Slide: React.FC = () => {
  return (
    <section>
      <h4>任务2【知识关联】</h4>
      <p className="task-title">根据文档内容，自动构建知识图谱，展示概念间的关联关系。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">基于刚才提取的公司战略规划要点，</span>
<span className="prompt-task">请为我构建一个简单的知识图谱。</span>
<span className="prompt-format">请用Markdown列表形式，清晰地展示各个战略目标、重点方向、具体举措之间的逻辑关系和关联。</span></code></pre>
    </section>
  );
};

export default KnowledgeTask2Slide;