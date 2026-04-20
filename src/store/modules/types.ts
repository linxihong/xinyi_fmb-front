import { RouteLocationNormalized, RouteRecordRaw } from 'vue-router';

export interface AppState {
  menuMode: any,
  sidebar: {
    opened: boolean;
  };
  language: string;
  size: string;
  routes: any[],
  buttons: any[],
  currentPath: any,
  firstMenu: any,
  secondMenu: any,
  dashboard: {
    visible: boolean,
    activeLayout: any,
    region: string,
  }
}

export interface UserState {
  ut: string;
}

export interface TagView extends Partial<RouteLocationNormalized> {
  title?: string;
}

export interface TagsViewState {
  visitedViews: TagView[],
  cachedViews: string[];
}
