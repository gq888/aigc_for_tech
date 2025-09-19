import React from 'react';

const EventTask2Slide: React.FC = () => {
  return (
    <section>
      <h4>任务2【宣传文案】</h4>
      <p className="task-title">为活动生成吸引人的宣传文案，覆盖不同的宣传渠道。</p>
      <pre><code data-trim data-noescape><span className="prompt-context">基于刚才的活动策划方案，</span>
<span className="prompt-task">请帮我生成以下宣传文案：
1. 面向行业专家的邀请函
2. 面向客户的推广邮件
3. 用于微信公众号的宣传推文
4. 用于公司官网的活动详情页
</span>
<span className="prompt-format">请根据不同渠道的特点，调整文案风格和内容重点，确保吸引力和专业性。</span></code></pre>
    </section>
  );
};

export default EventTask2Slide;