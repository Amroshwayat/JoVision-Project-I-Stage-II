export type Media = {
  path: string;
  name: string;
  savedAt: number;
};

export type RootStackParamList = {
  MainTabs: undefined;
  MediaViewer: { mediaList: Media[]; current: Media };
};
