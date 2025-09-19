import React from 'react';

const DocumentTask2Slide: React.FC = () => {
  return (
    <section>
      <h4>任务2【内容填充】</h4>
      <p className="task-title">基于生成的大纲，逐步填充具体内容，生成完整的报告草稿。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">请基于刚才生成的大纲，</span>
<span className="prompt-task">为我撰写《关于公司数字化转型阶段性成果的报告》的正文内容。</span>
<span className="prompt-format">请使用国企公文的正式语体，内容要详实、客观，符合上级领导阅读习惯。</span></code></pre>
    </section>
  );
};

export default DocumentTask2Slide;