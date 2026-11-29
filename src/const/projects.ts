import { ProjectProps } from '../pages/projects/components/project';
import fourkbzCoverUrl from '../assets/4kbz-cover.jpg';
import tripickIconUrl from '../assets/tripick-icon.png';

const PROJECTS: ProjectProps[] = [
  {
    name: '4KBZ 壁纸研究所',
    tags: ['macOS App', 'SwiftUI', 'Dynamic HEIC'],
    displayImageUrl: fourkbzCoverUrl,
    displayImageBgColor: '#070A11',
    relatedUrl: 'https://4kbz.github.io',
    githubUrl: 'https://github.com/4KBZ',
    descriptionKey: 'project.4kbz.description',
    relatedLabelKey: 'project.4kbz.site',
  },
  {
    name: 'Tripick',
    tags: ['iOS App', 'SwiftUI', 'Photos + Vision'],
    displayImageUrl: tripickIconUrl,
    displayImageBgColor: '#F5F1E8',
    relatedUrl: 'https://apps.apple.com/us/app/tripick/id6817152211',
    articleUrl: 'https://juejin.cn/post/7694928236116443146',
    descriptionKey: 'project.tripick.description',
    relatedLabelKey: 'project.tripick.store',
  },
  {
    name: 'Semi Design',
    tags: ['React UI components'],
    displayImageUrl: 'https://site-1307850796.cos.ap-beijing.myqcloud.com/semi-design.jpg',
    displayImageBgColor: 'red',
    githubUrl: 'https://github.com/DouyinFE/semi-design',
    relatedUrl: 'https://semi.design',
  },
  {
    name: '设计稿转代码',
    tags: ['Figma Plugin', 'Design to code'],
    displayImageUrl: 'https://site-1307850796.cos.ap-beijing.myqcloud.com/design-2-code.jpg',
    displayImageBgColor: 'dark',
    relatedUrl: 'https://www.figma.com/community/plugin/1166339852662786534',
    githubUrl: 'https://github.com/shijiatongxue/semi-d2c',
  },
  {
    name: 'Quick Replace Font',
    tags: ['Figma Plugin'],
    displayImageUrl: 'https://site-1307850796.cos.ap-beijing.myqcloud.com/quick-replace-font.png',
    displayImageBgColor: 'orange',
    relatedUrl: 'https://www.figma.com/community/plugin/1241949869279607046',
  },
  {
    name: 'create-figma-app',
    tags: ['npm package'],
    displayImageUrl: 'https://s-1307850796.cos.ap-beijing.myqcloud.com/create-figma-app.png',
    displayImageBgColor: '#231f20',
    githubUrl: 'https://github.com/shijiatongxue/create-figma-app',
    relatedUrl: 'https://www.npmjs.com/package/create-figma-app',
  },
];

export default PROJECTS;
