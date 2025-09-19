import React from 'react';

const CommunicationTask3Slide: React.FC = () => {
  return (
    <section>
      <h4>任务3【冲突调解】</h4>
      <p className="task-title">面对部门间的冲突和分歧，生成一份专业、客观的调解方案。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一名公正的调解人。</span>
<span className="prompt-context">技术部和市场部在产品发布时间上产生了激烈分歧，技术部认为需要更多时间完善功能，市场部则强调市场窗口期的重要性。</span>
<span className="prompt-task">请帮我生成一份冲突调解方案，</span>
<span className="prompt-format">方案需包括冲突根源分析、双方立场梳理、折中方案建议以及后续跟进措施。</span></code></pre>
    </section>
  );
};

export default CommunicationTask3Slide;