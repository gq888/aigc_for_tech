import React from 'react';

const KnowledgeTask3Slide: React.FC = () => {
  return (
    <section>
      <h4>任务3【智能问答】</h4>
      <p className="task-title">基于已有文档内容，实现精准的问答检索，无需手动翻阅全文。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">现在我需要就这份战略规划进行一些具体的咨询。</span>
<span className="prompt-task">请回答以下问题：
1. 数字化转型中提到的"三化融合"具体指什么？
2. 新业务拓展的资金预算是如何分配的？
3. 人才培养计划中，针对年轻干部有哪些特殊举措？</span></code></pre>
    </section>
  );
};

export default KnowledgeTask3Slide;