import React from 'react';

const MeetingTask4Slide: React.FC = () => {
  return (
    <section>
      <h4>任务4【因人而异】</h4>
      <p className="task-title">根据待办事项列表，自动为不同责任人生成措辞精准、任务明确的个性化邮件通知。</p>
      <pre><code data-trim data-noescape><span className="prompt-task">现在，请根据待办事项列表，分别为技术部的李工（负责技术文档准备）和市场部的张经理（负责渠道调研）两人，分别撰写一封任务提醒邮件。</span>
<span className="prompt-format">邮件内容需明确具体任务、截止日期，并附上相关的会议决议，语气要正式、礼貌且清晰。</span></code></pre>
    </section>
  );
};

export default MeetingTask4Slide;