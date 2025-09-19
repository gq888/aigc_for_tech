import React from 'react';

const MeetingTask5Slide: React.FC = () => {
  return (
    <section>
      <h4>任务5【善始善终】</h4>
      <p className="task-title">演示如何利用AI工具，根据会议纪要中的待办事项，自动生成督办单并草拟跟进邮件，形成工作闭环。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">基于刚才的会议纪要，</span>
<span className="prompt-task">请生成一份包含"事项、责任人、完成时限、当前进展"的Markdown格式督办表格，并为"渠道调研"这个任务，草拟一封一周后发给张经理的进度询问邮件。</span></code></pre>
    </section>
  );
};

export default MeetingTask5Slide;