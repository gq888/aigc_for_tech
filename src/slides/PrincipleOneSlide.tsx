import React from 'react';

const PrincipleOneSlide: React.FC = () => {
  return (
    <section>
      <h3 style={{ color: 'var(--danger-color)' }}>第一原则：安全与保密</h3>
      <p className="fragment">在开始之前，我们必须确立第一原则：<strong>数据安全与绝对保密</strong>。</p>
      <p className="fragment">在国企环境的实际工作中，处理任何涉及公司内部经营数据、领导讲话、会议纪要、人事信息等内容时，<strong>必须在企业授权的、私有化部署的AI环境中进行</strong>。</p>
      <p className="fragment">严禁将任何涉密或敏感信息上传到公共互联网AI平台。这是我们文秘工作不可逾越的铁律与红线。</p>
    </section>
  );
};

export default PrincipleOneSlide;