import React from 'react';

const EventTask3Slide: React.FC = () => {
  return (
    <section>
      <h4>任务3【物料设计】</h4>
      <p className="task-title">生成活动所需的各类物料设计说明和文案。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">我们需要为这次研讨会设计一些线下物料，</span>
<span className="prompt-task">请帮我生成以下物料的设计说明和文案：
1. 活动签到背景板
2. 会场指引牌
3. 嘉宾席卡
4. 会议手册封面
</span>
<span className="prompt-format">请具体说明每个物料的设计风格、色彩搭配、内容布局和关键文案。</span></code></pre>
    </section>
  );
};

export default EventTask3Slide;