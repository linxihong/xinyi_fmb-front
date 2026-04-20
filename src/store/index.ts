import useUserStore from './modules/user';
import useAppStore from './modules/app';
import useCanvasStore from './modules/canvas';
import useImageStore from './modules/image'
import useTableStore from './modules/table';
import useTagsViewStore from './modules/tagsView';

const useStore = () => ({
  user: useUserStore(),
  canvas: useCanvasStore(),
  image: useImageStore(),
  table: useTableStore(),
  app: useAppStore(),
  tagsView: useTagsViewStore()
});

export default useStore;
