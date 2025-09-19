import { useEffect, useRef } from 'react';
import * as React from 'react';
// @ts-ignore - 暂时忽略reveal.js的类型声明问题
import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
// 不再直接导入默认主题，而是通过ThemeSwitcher组件动态加载
// import 'reveal.js/dist/theme/white.css';
import './App.css';
// 导入ThemeSwitcher组件
import ThemeSwitcher from './components/ThemeSwitcher';
// 导入ThumbnailsToggle组件
import ThumbnailsToggle from './components/ThumbnailsToggle';

// 动态加载所有幻灯片组件的函数
const loadSlides = async (): Promise<SlideComponent> => {
  try {
    // 加载基础幻灯片
    const titleSlide = await import('./slides/TitleSlide');
    const openingSlide = await import('./slides/OpeningSlide');
    const principleOneSlide = await import('./slides/PrincipleOneSlide');
    const backgroundKnowledgeSlide = await import('./slides/BackgroundKnowledgeSlide');
    
    // 加载第一篇章幻灯片
    const chapterOneIntroSlide = await import('./slides/chapterOne/ChapterOneIntroSlide');
    const meetingManagementIntroSlide = await import('./slides/chapterOne/MeetingManagementIntroSlide');
    const meetingTask1Slide = await import('./slides/chapterOne/MeetingTask1Slide');
    const meetingTask2Slide = await import('./slides/chapterOne/MeetingTask2Slide');
    const meetingTask3Slide = await import('./slides/chapterOne/MeetingTask3Slide');
    const meetingTask4Slide = await import('./slides/chapterOne/MeetingTask4Slide');
    const meetingTask5Slide = await import('./slides/chapterOne/MeetingTask5Slide');
    const documentCreationIntroSlide = await import('./slides/chapterOne/DocumentCreationIntroSlide');
    const documentTask1Slide = await import('./slides/chapterOne/DocumentTask1Slide');
    const documentTask2Slide = await import('./slides/chapterOne/DocumentTask2Slide');
    const documentTask3Slide = await import('./slides/chapterOne/DocumentTask3Slide');
    const documentTask4Slide = await import('./slides/chapterOne/DocumentTask4Slide');
    const documentTask5Slide = await import('./slides/chapterOne/DocumentTask5Slide');
    const chapterOneSummarySlide = await import('./slides/chapterOne/ChapterOneSummarySlide');
    
    // 加载第二篇章幻灯片
    const chapterTwoIntroSlide = await import('./slides/chapterTwo/ChapterTwoIntroSlide');
    const knowledgeManagementIntroSlide = await import('./slides/chapterTwo/KnowledgeManagementIntroSlide');
    const knowledgeTask1Slide = await import('./slides/chapterTwo/KnowledgeTask1Slide');
    const knowledgeTask2Slide = await import('./slides/chapterTwo/KnowledgeTask2Slide');
    const knowledgeTask3Slide = await import('./slides/chapterTwo/KnowledgeTask3Slide');
    const knowledgeTask4Slide = await import('./slides/chapterTwo/KnowledgeTask4Slide');
    const knowledgeTask5Slide = await import('./slides/chapterTwo/KnowledgeTask5Slide');
    const dataAnalysisIntroSlide = await import('./slides/chapterTwo/DataAnalysisIntroSlide');
    const dataTask1Slide = await import('./slides/chapterTwo/DataTask1Slide');
    const dataTask2Slide = await import('./slides/chapterTwo/DataTask2Slide');
    const dataTask3Slide = await import('./slides/chapterTwo/DataTask3Slide');
    const dataTask4Slide = await import('./slides/chapterTwo/DataTask4Slide');
    const dataTask5Slide = await import('./slides/chapterTwo/DataTask5Slide');
    const chapterTwoSummarySlide = await import('./slides/chapterTwo/ChapterTwoSummarySlide');
    
    // 加载第三篇章幻灯片
    const chapterThreeIntroSlide = await import('./slides/chapterThree/ChapterThreeIntroSlide');
    const interdepartmentalCommunicationIntroSlide = await import('./slides/chapterThree/InterdepartmentalCommunicationIntroSlide');
    const communicationTask1Slide = await import('./slides/chapterThree/CommunicationTask1Slide');
    const communicationTask2Slide = await import('./slides/chapterThree/CommunicationTask2Slide');
    const communicationTask3Slide = await import('./slides/chapterThree/CommunicationTask3Slide');
    const eventPlanningIntroSlide = await import('./slides/chapterThree/EventPlanningIntroSlide');
    const eventTask1Slide = await import('./slides/chapterThree/EventTask1Slide');
    const eventTask2Slide = await import('./slides/chapterThree/EventTask2Slide');
    const eventTask3Slide = await import('./slides/chapterThree/EventTask3Slide');
    const eventTask4Slide = await import('./slides/chapterThree/EventTask4Slide');
    const eventTask5Slide = await import('./slides/chapterThree/EventTask5Slide');
    const crisisManagementIntroSlide = await import('./slides/chapterThree/CrisisManagementIntroSlide');
    const crisisTask1Slide = await import('./slides/chapterThree/CrisisTask1Slide');
    const crisisTask2Slide = await import('./slides/chapterThree/CrisisTask2Slide');
    const crisisTask3Slide = await import('./slides/chapterThree/CrisisTask3Slide');
    const crisisTask4Slide = await import('./slides/chapterThree/CrisisTask4Slide');
    const chapterThreeSummarySlide = await import('./slides/chapterThree/ChapterThreeSummarySlide');
    
    // 加载总结幻灯片
    const summarySlide = await import('./slides/SummarySlide');
    const futureSlide = await import('./slides/FutureSlide');
    const teamBuildingSlide = await import('./slides/TeamBuildingSlide');
    const qaSlide = await import('./slides/QASlide');
    
    // 返回所有幻灯片组件
    return {
      TitleSlide: titleSlide.default,
      OpeningSlide: openingSlide.default,
      PrincipleOneSlide: principleOneSlide.default,
      BackgroundKnowledgeSlide: backgroundKnowledgeSlide.default,
      ChapterOneIntroSlide: chapterOneIntroSlide.default,
      MeetingManagementIntroSlide: meetingManagementIntroSlide.default,
      MeetingTask1Slide: meetingTask1Slide.default,
      MeetingTask2Slide: meetingTask2Slide.default,
      MeetingTask3Slide: meetingTask3Slide.default,
      MeetingTask4Slide: meetingTask4Slide.default,
      MeetingTask5Slide: meetingTask5Slide.default,
      DocumentCreationIntroSlide: documentCreationIntroSlide.default,
      DocumentTask1Slide: documentTask1Slide.default,
      DocumentTask2Slide: documentTask2Slide.default,
      DocumentTask3Slide: documentTask3Slide.default,
      DocumentTask4Slide: documentTask4Slide.default,
      DocumentTask5Slide: documentTask5Slide.default,
      ChapterOneSummarySlide: chapterOneSummarySlide.default,
      ChapterTwoIntroSlide: chapterTwoIntroSlide.default,
      KnowledgeManagementIntroSlide: knowledgeManagementIntroSlide.default,
      KnowledgeTask1Slide: knowledgeTask1Slide.default,
      KnowledgeTask2Slide: knowledgeTask2Slide.default,
      KnowledgeTask3Slide: knowledgeTask3Slide.default,
      KnowledgeTask4Slide: knowledgeTask4Slide.default,
      KnowledgeTask5Slide: knowledgeTask5Slide.default,
      DataAnalysisIntroSlide: dataAnalysisIntroSlide.default,
      DataTask1Slide: dataTask1Slide.default,
      DataTask2Slide: dataTask2Slide.default,
      DataTask3Slide: dataTask3Slide.default,
      DataTask4Slide: dataTask4Slide.default,
      DataTask5Slide: dataTask5Slide.default,
      ChapterTwoSummarySlide: chapterTwoSummarySlide.default,
      ChapterThreeIntroSlide: chapterThreeIntroSlide.default,
      InterdepartmentalCommunicationIntroSlide: interdepartmentalCommunicationIntroSlide.default,
      CommunicationTask1Slide: communicationTask1Slide.default,
      CommunicationTask2Slide: communicationTask2Slide.default,
      CommunicationTask3Slide: communicationTask3Slide.default,
      EventPlanningIntroSlide: eventPlanningIntroSlide.default,
      EventTask1Slide: eventTask1Slide.default,
      EventTask2Slide: eventTask2Slide.default,
      EventTask3Slide: eventTask3Slide.default,
      EventTask4Slide: eventTask4Slide.default,
      EventTask5Slide: eventTask5Slide.default,
      CrisisManagementIntroSlide: crisisManagementIntroSlide.default,
      CrisisTask1Slide: crisisTask1Slide.default,
      CrisisTask2Slide: crisisTask2Slide.default,
      CrisisTask3Slide: crisisTask3Slide.default,
      CrisisTask4Slide: crisisTask4Slide.default,
      ChapterThreeSummarySlide: chapterThreeSummarySlide.default,
      SummarySlide: summarySlide.default,
      FutureSlide: futureSlide.default,
      TeamBuildingSlide: teamBuildingSlide.default,
      QASlide: qaSlide.default
    };
  } catch (error) {
    console.error('Failed to load slides:', error);
    // 返回一个包含加载占位符的对象，符合SlideComponent接口
    const fallbackComponent: React.FC = () => <section>Failed to load slides</section>;
    return {
      TitleSlide: fallbackComponent,
      OpeningSlide: fallbackComponent,
      PrincipleOneSlide: fallbackComponent,
      BackgroundKnowledgeSlide: fallbackComponent,
      ChapterOneIntroSlide: fallbackComponent,
      MeetingManagementIntroSlide: fallbackComponent,
      MeetingTask1Slide: fallbackComponent,
      MeetingTask2Slide: fallbackComponent,
      MeetingTask3Slide: fallbackComponent,
      MeetingTask4Slide: fallbackComponent,
      MeetingTask5Slide: fallbackComponent,
      DocumentCreationIntroSlide: fallbackComponent,
      DocumentTask1Slide: fallbackComponent,
      DocumentTask2Slide: fallbackComponent,
      DocumentTask3Slide: fallbackComponent,
      DocumentTask4Slide: fallbackComponent,
      DocumentTask5Slide: fallbackComponent,
      ChapterOneSummarySlide: fallbackComponent,
      ChapterTwoIntroSlide: fallbackComponent,
      KnowledgeManagementIntroSlide: fallbackComponent,
      KnowledgeTask1Slide: fallbackComponent,
      KnowledgeTask2Slide: fallbackComponent,
      KnowledgeTask3Slide: fallbackComponent,
      KnowledgeTask4Slide: fallbackComponent,
      KnowledgeTask5Slide: fallbackComponent,
      DataAnalysisIntroSlide: fallbackComponent,
      DataTask1Slide: fallbackComponent,
      DataTask2Slide: fallbackComponent,
      DataTask3Slide: fallbackComponent,
      DataTask4Slide: fallbackComponent,
      DataTask5Slide: fallbackComponent,
      ChapterTwoSummarySlide: fallbackComponent,
      ChapterThreeIntroSlide: fallbackComponent,
      InterdepartmentalCommunicationIntroSlide: fallbackComponent,
      CommunicationTask1Slide: fallbackComponent,
      CommunicationTask2Slide: fallbackComponent,
      CommunicationTask3Slide: fallbackComponent,
      EventPlanningIntroSlide: fallbackComponent,
      EventTask1Slide: fallbackComponent,
      EventTask2Slide: fallbackComponent,
      EventTask3Slide: fallbackComponent,
      EventTask4Slide: fallbackComponent,
      EventTask5Slide: fallbackComponent,
      CrisisManagementIntroSlide: fallbackComponent,
      CrisisTask1Slide: fallbackComponent,
      CrisisTask2Slide: fallbackComponent,
      CrisisTask3Slide: fallbackComponent,
      CrisisTask4Slide: fallbackComponent,
      ChapterThreeSummarySlide: fallbackComponent,
      SummarySlide: fallbackComponent,
      FutureSlide: fallbackComponent,
      TeamBuildingSlide: fallbackComponent,
      QASlide: fallbackComponent
    };
  }
};

// 定义幻灯片组件的类型接口
export interface SlideComponent {
  TitleSlide: React.FC;
  OpeningSlide: React.FC;
  PrincipleOneSlide: React.FC;
  BackgroundKnowledgeSlide: React.FC;
  ChapterOneIntroSlide: React.FC;
  MeetingManagementIntroSlide: React.FC;
  MeetingTask1Slide: React.FC;
  MeetingTask2Slide: React.FC;
  MeetingTask3Slide: React.FC;
  MeetingTask4Slide: React.FC;
  MeetingTask5Slide: React.FC;
  DocumentCreationIntroSlide: React.FC;
  DocumentTask1Slide: React.FC;
  DocumentTask2Slide: React.FC;
  DocumentTask3Slide: React.FC;
  DocumentTask4Slide: React.FC;
  DocumentTask5Slide: React.FC;
  ChapterOneSummarySlide: React.FC;
  ChapterTwoIntroSlide: React.FC;
  KnowledgeManagementIntroSlide: React.FC;
  KnowledgeTask1Slide: React.FC;
  KnowledgeTask2Slide: React.FC;
  KnowledgeTask3Slide: React.FC;
  KnowledgeTask4Slide: React.FC;
  KnowledgeTask5Slide: React.FC;
  DataAnalysisIntroSlide: React.FC;
  DataTask1Slide: React.FC;
  DataTask2Slide: React.FC;
  DataTask3Slide: React.FC;
  DataTask4Slide: React.FC;
  DataTask5Slide: React.FC;
  ChapterTwoSummarySlide: React.FC;
  ChapterThreeIntroSlide: React.FC;
  InterdepartmentalCommunicationIntroSlide: React.FC;
  CommunicationTask1Slide: React.FC;
  CommunicationTask2Slide: React.FC;
  CommunicationTask3Slide: React.FC;
  EventPlanningIntroSlide: React.FC;
  EventTask1Slide: React.FC;
  EventTask2Slide: React.FC;
  EventTask3Slide: React.FC;
  EventTask4Slide: React.FC;
  EventTask5Slide: React.FC;
  CrisisManagementIntroSlide: React.FC;
  CrisisTask1Slide: React.FC;
  CrisisTask2Slide: React.FC;
  CrisisTask3Slide: React.FC;
  CrisisTask4Slide: React.FC;
  ChapterThreeSummarySlide: React.FC;
  SummarySlide: React.FC;
  FutureSlide: React.FC;
  TeamBuildingSlide: React.FC;
  QASlide: React.FC;
}

function App() {
  const revealRef = useRef<HTMLDivElement>(null);
  const [dynamicSlides, setDynamicSlides] = React.useState<any>(null);

  // 使用ref来存储Reveal实例，确保只有一个实例存在
  const revealInstanceRef = useRef<any>(null);

  useEffect(() => {
    // 动态加载幻灯片组件
    loadSlides().then(slides => {
      setDynamicSlides(slides);
      
      // 确保所有幻灯片组件都已渲染到DOM中后，再初始化Reveal.js
      setTimeout(() => {
        if (revealRef.current && !revealInstanceRef.current) {
          // 初始化Reveal.js，添加控制缩放和布局的选项以匹配原始HTML的显示效果
          const deck = new Reveal(revealRef.current, {
            hash: true,
            history: true,
            slideNumber: 'c / t',
            controls: true,
            progress: true,
            center: true,
            transition: 'slide',
            // 添加以下选项控制缩放和布局
            width: 960,
            height: 700,
            margin: 0.1,
            minScale: 0.2,
            maxScale: 2.0
          });
          
          deck.initialize();
          revealInstanceRef.current = deck;
        }
      }, 100);
    });

    // 组件卸载时清理Reveal.js
    return () => {
      if (revealInstanceRef.current) {
        // 移除所有事件监听器
        revealInstanceRef.current.removeEventListeners();
        
        // 销毁实例
        if (typeof revealInstanceRef.current.destroy === 'function') {
          revealInstanceRef.current.destroy();
        }
        
        revealInstanceRef.current = null;
      }
    };
  }, []);

  // 如果动态组件还未加载完成，显示加载状态
  if (!dynamicSlides) {
    return (
      <div ref={revealRef} className="reveal">
        <div className="slides">
          <section>
            <h1>正在加载幻灯片...</h1>
          </section>
        </div>
      </div>
    );
  }

  // 从动态加载的组件中解构出所需的幻灯片组件
  const {
    TitleSlide: DynamicTitleSlide,
    OpeningSlide: DynamicOpeningSlide,
    PrincipleOneSlide: DynamicPrincipleOneSlide,
    BackgroundKnowledgeSlide: DynamicBackgroundKnowledgeSlide,
    ChapterOneIntroSlide: DynamicChapterOneIntroSlide,
    MeetingManagementIntroSlide: DynamicMeetingManagementIntroSlide,
    MeetingTask1Slide: DynamicMeetingTask1Slide,
    MeetingTask2Slide: DynamicMeetingTask2Slide,
    MeetingTask3Slide: DynamicMeetingTask3Slide,
    MeetingTask4Slide: DynamicMeetingTask4Slide,
    MeetingTask5Slide: DynamicMeetingTask5Slide,
    DocumentCreationIntroSlide: DynamicDocumentCreationIntroSlide,
    DocumentTask1Slide: DynamicDocumentTask1Slide,
    DocumentTask2Slide: DynamicDocumentTask2Slide,
    DocumentTask3Slide: DynamicDocumentTask3Slide,
    DocumentTask4Slide: DynamicDocumentTask4Slide,
    DocumentTask5Slide: DynamicDocumentTask5Slide,
    ChapterOneSummarySlide: DynamicChapterOneSummarySlide,
    ChapterTwoIntroSlide: DynamicChapterTwoIntroSlide,
    KnowledgeManagementIntroSlide: DynamicKnowledgeManagementIntroSlide,
    KnowledgeTask1Slide: DynamicKnowledgeTask1Slide,
    KnowledgeTask2Slide: DynamicKnowledgeTask2Slide,
    KnowledgeTask3Slide: DynamicKnowledgeTask3Slide,
    KnowledgeTask4Slide: DynamicKnowledgeTask4Slide,
    KnowledgeTask5Slide: DynamicKnowledgeTask5Slide,
    DataAnalysisIntroSlide: DynamicDataAnalysisIntroSlide,
    DataTask1Slide: DynamicDataTask1Slide,
    DataTask2Slide: DynamicDataTask2Slide,
    DataTask3Slide: DynamicDataTask3Slide,
    DataTask4Slide: DynamicDataTask4Slide,
    DataTask5Slide: DynamicDataTask5Slide,
    ChapterTwoSummarySlide: DynamicChapterTwoSummarySlide,
    ChapterThreeIntroSlide: DynamicChapterThreeIntroSlide,
    InterdepartmentalCommunicationIntroSlide: DynamicInterdepartmentalCommunicationIntroSlide,
    CommunicationTask1Slide: DynamicCommunicationTask1Slide,
    CommunicationTask2Slide: DynamicCommunicationTask2Slide,
    CommunicationTask3Slide: DynamicCommunicationTask3Slide,
    EventPlanningIntroSlide: DynamicEventPlanningIntroSlide,
    EventTask1Slide: DynamicEventTask1Slide,
    EventTask2Slide: DynamicEventTask2Slide,
    EventTask3Slide: DynamicEventTask3Slide,
    EventTask4Slide: DynamicEventTask4Slide,
    EventTask5Slide: DynamicEventTask5Slide,
    CrisisManagementIntroSlide: DynamicCrisisManagementIntroSlide,
    CrisisTask1Slide: DynamicCrisisTask1Slide,
    CrisisTask2Slide: DynamicCrisisTask2Slide,
    CrisisTask3Slide: DynamicCrisisTask3Slide,
    CrisisTask4Slide: DynamicCrisisTask4Slide,
    ChapterThreeSummarySlide: DynamicChapterThreeSummarySlide,
    SummarySlide: DynamicSummarySlide,
    FutureSlide: DynamicFutureSlide,
    TeamBuildingSlide: DynamicTeamBuildingSlide,
    QASlide: DynamicQASlide
  } = dynamicSlides;

  return (
    <div ref={revealRef} className="reveal">
      {/* 主题切换器组件，全局显示 */}
      <ThemeSwitcher />
      
      {/* 缩略图切换按钮，全局显示 */}
      <ThumbnailsToggle revealInstance={revealInstanceRef.current} />
      
      <div className="slides">
        {/* 开场幻灯片 */}
        <DynamicTitleSlide />
        <DynamicOpeningSlide />
        <DynamicPrincipleOneSlide />
        <DynamicBackgroundKnowledgeSlide />
        
        {/* 第一篇章 */}
        <DynamicChapterOneIntroSlide />
        <DynamicMeetingManagementIntroSlide />
        <DynamicMeetingTask1Slide />
        <DynamicMeetingTask2Slide />
        <DynamicMeetingTask3Slide />
        <DynamicMeetingTask4Slide />
        <DynamicMeetingTask5Slide />
        
        <DynamicDocumentCreationIntroSlide />
        <DynamicDocumentTask1Slide />
        <DynamicDocumentTask2Slide />
        <DynamicDocumentTask3Slide />
        <DynamicDocumentTask4Slide />
        <DynamicDocumentTask5Slide />
        <DynamicChapterOneSummarySlide />
        
        {/* 第二篇章 */}
        <DynamicChapterTwoIntroSlide />
        <DynamicKnowledgeManagementIntroSlide />
        <DynamicKnowledgeTask1Slide />
        <DynamicKnowledgeTask2Slide />
        <DynamicKnowledgeTask3Slide />
        <DynamicKnowledgeTask4Slide />
        <DynamicKnowledgeTask5Slide />
        
        <DynamicDataAnalysisIntroSlide />
        <DynamicDataTask1Slide />
        <DynamicDataTask2Slide />
        <DynamicDataTask3Slide />
        <DynamicDataTask4Slide />
        <DynamicDataTask5Slide />
        <DynamicChapterTwoSummarySlide />
        
        {/* 第三篇章 */}
        <DynamicChapterThreeIntroSlide />
        <DynamicInterdepartmentalCommunicationIntroSlide />
        <DynamicCommunicationTask1Slide />
        <DynamicCommunicationTask2Slide />
        <DynamicCommunicationTask3Slide />
        
        <DynamicEventPlanningIntroSlide />
        <DynamicEventTask1Slide />
        <DynamicEventTask2Slide />
        <DynamicEventTask3Slide />
        <DynamicEventTask4Slide />
        <DynamicEventTask5Slide />
        
        <DynamicCrisisManagementIntroSlide />
        <DynamicCrisisTask1Slide />
        <DynamicCrisisTask2Slide />
        <DynamicCrisisTask3Slide />
        <DynamicCrisisTask4Slide />
        <DynamicChapterThreeSummarySlide />
        
        {/* 总结幻灯片 */}
        <DynamicSummarySlide />
        <DynamicFutureSlide />
        <DynamicTeamBuildingSlide />
        <DynamicQASlide />
      </div>
    </div>
  );
}

export default App;