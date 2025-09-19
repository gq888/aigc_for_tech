import React from 'react';

const QASlide: React.FC = () => {
  return (
    <section>
      <h3>Q & A</h3>
      <p className="fragment fade-up">感谢聆听，请各位领导和同事提问</p>
      <div className="fragment fade-up">
        <div className="qa-prompt">
          <p>你在工作中遇到的最大AI应用挑战是什么？</p>
          <div className="qa-line"></div>
        </div>
      </div>
      <div className="fragment fade-up">
        <div className="qa-prompt">
          <p>你认为AI最适合应用在文秘工作的哪些场景？</p>
          <div className="qa-line"></div>
        </div>
      </div>
      <div className="fragment fade-up">
        <div className="qa-prompt">
          <p>如何平衡AI应用和人工审核？</p>
          <div className="qa-line"></div>
        </div>
      </div>
      <div className="fragment fade-up">
        <p className="thanks">感谢大家的参与！</p>
        <p className="contact-info">如有任何问题，欢迎随时交流</p>
      </div>
    </section>
  );
};

export default QASlide;