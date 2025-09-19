import React from 'react';

const TeamBuildingSlide: React.FC = () => {
  return (
    <section>
      <h3>团队共建行动倡议</h3>
      <div className="fragment fade-up">
        <h4>共建AI赋能的学习型团队</h4>
        <p>让我们一起行动起来，打造更高效、更智能的工作环境！</p>
      </div>
      <div className="fragment fade-up">
        <h5>具体行动倡议</h5>
        <ul className="action-list">
          <li><strong>每周分享</strong>：每位团队成员每周分享一个AI工具使用技巧</li>
          <li><strong>月度研讨</strong>：每月组织一次AI应用案例研讨和经验交流</li>
          <li><strong>季度培训</strong>：每季度邀请专家进行AI新技术培训</li>
          <li><strong>半年评估</strong>：每半年评估一次AI应用效果，优化工作流程</li>
          <li><strong>年度竞赛</strong>：每年举办一次AI应用创新竞赛，激发创新活力</li>
        </ul>
      </div>
      <div className="fragment fade-up">
        <div className="commitment-section">
          <p><strong>我的承诺</strong>：</p>
          <div className="commitment-item">
            <input type="checkbox" checked disabled />
            <span>积极学习和应用AI技术</span>
          </div>
          <div className="commitment-item">
            <input type="checkbox" checked disabled />
            <span>乐于分享经验和帮助他人</span>
          </div>
          <div className="commitment-item">
            <input type="checkbox" checked disabled />
            <span>不断探索创新的工作方式</span>
          </div>
          <div className="commitment-item">
            <input type="checkbox" checked disabled />
            <span>共同建设更智能的工作环境</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamBuildingSlide;