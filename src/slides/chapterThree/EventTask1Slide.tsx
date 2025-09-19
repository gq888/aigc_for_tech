import React from 'react';

const EventTask1Slide: React.FC = () => {
  return (
    <section>
      <h4>任务1【方案策划】</h4>
      <p className="task-title">基于活动目标和资源限制，快速生成一份完整的活动策划方案。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一名专业的活动策划师。</span>
<span className="prompt-context">公司计划在下个月举办一场主题为"数字化转型与创新发展"的大型研讨会，邀请行业专家和客户代表参加。</span>
<span className="prompt-task">请帮我生成一份详细的活动策划方案，</span>
<span className="prompt-format">方案需包括活动主题、时间地点、参与人员、议程安排、宣传方案、后勤保障和预算估算等内容。</span></code></pre>
    </section>
  );
};

export default EventTask1Slide;