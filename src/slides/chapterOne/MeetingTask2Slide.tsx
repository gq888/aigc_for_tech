import React from 'react';

const MeetingTask2Slide: React.FC = () => {
  return (
    <section>
      <h4>任务2【提纲挈领】</h4>
      <p className="task-title">将一段冗长、杂乱的会议录音转文字稿，一键提炼为包含核心观点和待办事项的结构化纪要。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一名高效的会议记录员。</span>
<span className="prompt-context">我已为你提供一段关于"智信"产品推广会的录音转文字稿。</span>
<span className="prompt-task">请严格依据文本内容，完成以下任务：
1. 以无序列表形式，总结会议的核心议题和主要结论。
2. 以Markdown表格形式，清晰地列出"待办事项"、"责任人"和"完成时限"。</span></code></pre>
    </section>
  );
};

export default MeetingTask2Slide;