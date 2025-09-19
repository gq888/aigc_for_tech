// 全局类型声明文件，用于解决可能的路径解析问题

// CSS模块类型声明
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.tsx' {
  const Component: React.FC<any>;
  export default Component;
}

declare namespace React {
  interface FC<P = {}> {
    (props: P, context?: any): React.ReactElement<any, any> | null;
    propTypes?: React.WeakValidationMap<P> | undefined;
    contextTypes?: React.ValidationMap<any> | undefined;
    defaultProps?: Partial<P> | undefined;
    displayName?: string | undefined;
  }
}

// 为所有幻灯片组件添加类型声明

// 基础幻灯片
declare module './slides/TitleSlide' { export default React.FC; }
declare module './slides/OpeningSlide' { export default React.FC; }
declare module './slides/PrincipleOneSlide' { export default React.FC; }
declare module './slides/BackgroundKnowledgeSlide' { export default React.FC; }
declare module './slides/SummarySlide' { export default React.FC; }
declare module './slides/FutureSlide' { export default React.FC; }
declare module './slides/TeamBuildingSlide' { export default React.FC; }
declare module './slides/QASlide' { export default React.FC; }

// 第一篇章幻灯片
declare module './slides/chapterOne/ChapterOneIntroSlide' { export default React.FC; }
declare module './slides/chapterOne/MeetingManagementIntroSlide' { export default React.FC; }
declare module './slides/chapterOne/MeetingTask1Slide' { export default React.FC; }
declare module './slides/chapterOne/MeetingTask2Slide' { export default React.FC; }
declare module './slides/chapterOne/MeetingTask3Slide' { export default React.FC; }
declare module './slides/chapterOne/MeetingTask4Slide' { export default React.FC; }
declare module './slides/chapterOne/MeetingTask5Slide' { export default React.FC; }
declare module './slides/chapterOne/DocumentCreationIntroSlide' { export default React.FC; }
declare module './slides/chapterOne/DocumentTask1Slide' { export default React.FC; }
declare module './slides/chapterOne/DocumentTask2Slide' { export default React.FC; }
declare module './slides/chapterOne/DocumentTask3Slide' { export default React.FC; }
declare module './slides/chapterOne/DocumentTask4Slide' { export default React.FC; }
declare module './slides/chapterOne/DocumentTask5Slide' { export default React.FC; }
declare module './slides/chapterOne/ChapterOneSummarySlide' { export default React.FC; }

// 第二篇章幻灯片
declare module './slides/chapterTwo/ChapterTwoIntroSlide' { export default React.FC; }
declare module './slides/chapterTwo/KnowledgeManagementIntroSlide' { export default React.FC; }
declare module './slides/chapterTwo/KnowledgeTask1Slide' { export default React.FC; }
declare module './slides/chapterTwo/KnowledgeTask2Slide' { export default React.FC; }
declare module './slides/chapterTwo/KnowledgeTask3Slide' { export default React.FC; }
declare module './slides/chapterTwo/KnowledgeTask4Slide' { export default React.FC; }
declare module './slides/chapterTwo/KnowledgeTask5Slide' { export default React.FC; }
declare module './slides/chapterTwo/DataAnalysisIntroSlide' { export default React.FC; }
declare module './slides/chapterTwo/DataTask1Slide' { export default React.FC; }
declare module './slides/chapterTwo/DataTask2Slide' { export default React.FC; }
declare module './slides/chapterTwo/DataTask3Slide' { export default React.FC; }
declare module './slides/chapterTwo/DataTask4Slide' { export default React.FC; }
declare module './slides/chapterTwo/DataTask5Slide' { export default React.FC; }
declare module './slides/chapterTwo/ChapterTwoSummarySlide' { export default React.FC; }

// 第三篇章幻灯片
declare module './slides/chapterThree/ChapterThreeIntroSlide' { export default React.FC; }
declare module './slides/chapterThree/InterdepartmentalCommunicationIntroSlide' { export default React.FC; }
declare module './slides/chapterThree/CommunicationTask1Slide' { export default React.FC; }
declare module './slides/chapterThree/CommunicationTask2Slide' { export default React.FC; }
declare module './slides/chapterThree/CommunicationTask3Slide' { export default React.FC; }
declare module './slides/chapterThree/EventPlanningIntroSlide' { export default React.FC; }
declare module './slides/chapterThree/EventTask1Slide' { export default React.FC; }
declare module './slides/chapterThree/EventTask2Slide' { export default React.FC; }
declare module './slides/chapterThree/EventTask3Slide' { export default React.FC; }
declare module './slides/chapterThree/EventTask4Slide' { export default React.FC; }
declare module './slides/chapterThree/EventTask5Slide' { export default React.FC; }
declare module './slides/chapterThree/CrisisManagementIntroSlide' { export default React.FC; }
declare module './slides/chapterThree/CrisisTask1Slide' { export default React.FC; }
declare module './slides/chapterThree/CrisisTask2Slide' { export default React.FC; }
declare module './slides/chapterThree/CrisisTask3Slide' { export default React.FC; }
declare module './slides/chapterThree/CrisisTask4Slide' { export default React.FC; }
declare module './slides/chapterThree/ChapterThreeSummarySlide' { export default React.FC; }