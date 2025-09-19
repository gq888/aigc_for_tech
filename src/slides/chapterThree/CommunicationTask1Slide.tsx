import React from 'react';

const CommunicationTask1Slide: React.FC = () => {
  return (
    <section>
      <h4>任务1【需求协调】</h4>
      <p className="task-title">在多个部门需求冲突的情况下，生成一份兼顾各方利益的协调方案。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一名经验丰富的协调者。</span>
<span className="prompt-context">技术部需要在本月底完成系统升级，市场部希望同期推出新的营销活动，两者都需要占用服务器资源。</span>
<span className="prompt-task">请帮我生成一份协调方案，</span>
<span className="prompt-format">方案需包括资源分配、时间安排、沟通机制和风险应对措施，确保双方的需求都能得到合理满足。</span></code></pre>
    </section>
  );
};

export default CommunicationTask1Slide;