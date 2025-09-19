import React from 'react';

const MeetingTask1Slide: React.FC = () => {
  return (
    <section>
      <h4>任务1【巨细无遗】</h4>
      <p className="task-title">根据一句模糊的指令，快速生成一份要素齐全、考虑周全的正式会议议程。</p>
      <pre><code data-trim data-noescape><span className="prompt-role">请扮演一位资深行政秘书。</span>
<span className="prompt-context">我收到一封来自领导的邮件，内容是"小王，下周三下午我们和技术部、市场部开个会，讨论一下'智信'新产品的推广方案。你安排一下。"</span>
<span className="prompt-task">请根据这个指令，为我生成一份详细的会议议程。</span>
<span className="prompt-format">议程应包含：会议主题、时间、地点、参会部门/人员、主持人，并合理推测出3-4个关键讨论议题。</span></code></pre>
    </section>
  );
};

export default MeetingTask1Slide;