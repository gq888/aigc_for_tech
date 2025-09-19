import React from 'react';

const MeetingTask3Slide: React.FC = () => {
  return (
    <section>
      <h4>任务3【一挥而就】</h4>
      <p className="task-title">基于AI整理好的会议纪要核心内容，快速生成一篇符合国企公文规范的正式《会议纪要》文件。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">非常棒。现在，请基于你刚才生成的会议纪要核心内容，</span>
<span className="prompt-task">为我撰写一份正式的、呈报上级领导的《关于"智信"产品推广协调会的会议纪要》。</span>
<span className="prompt-format">请注意使用国企公文的正式语体，包含规范的标题、文号、主送机关、正文和落款。</span></code></pre>
    </section>
  );
};

export default MeetingTask3Slide;