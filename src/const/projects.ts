import erbianjiIconUrl from '../assets/erbianji-icon.png';
import fourkbzIconUrl from '../assets/4kbz-icon.png';
import lumasyncIconUrl from '../assets/lumasync-icon.png';
import tripickIconUrl from '../assets/tripick-icon.png';
import { ProjectProps } from '../pages/projects/components/project';

const PROJECTS: ProjectProps[] = [
  {
    name: '二便记',
    category: 'apple',
    tags: ['iOS App', 'Apple Watch', 'Widgets'],
    displayImageUrl: erbianjiIconUrl,
    displayImageBgColor: '#EDF5F2',
    relatedUrl: 'https://shijialab.cn/erbianji/',
    descriptionKey: 'project.erbianji.description',
    relatedLabelKey: 'project.erbianji.site',
  },
  {
    name: 'LumaSync',
    category: 'apple',
    tags: ['macOS App', 'Swift 6', 'DDC/CI'],
    displayImageUrl: lumasyncIconUrl,
    displayImageBgColor: '#F6F4EF',
    relatedUrl: 'https://lumasync.shijia.dev',
    githubUrl: 'https://github.com/lumasync-app',
    descriptionKey: 'project.lumasync.description',
    relatedLabelKey: 'project.lumasync.site',
  },
  {
    name: '4KBZ',
    category: 'apple',
    tags: ['macOS App', 'SwiftUI', 'Dynamic HEIC'],
    displayImageUrl: fourkbzIconUrl,
    displayImageBgColor: '#F4F4F6',
    relatedUrl: 'https://4kbz.github.io',
    githubUrl: 'https://github.com/4KBZ',
    descriptionKey: 'project.4kbz.description',
    relatedLabelKey: 'project.4kbz.site',
  },
  {
    name: 'Tripick',
    category: 'apple',
    tags: ['iOS App', 'SwiftUI', 'Photos + Vision'],
    displayImageUrl: tripickIconUrl,
    displayImageBgColor: '#F5F1E8',
    relatedUrl: 'https://apps.apple.com/app/tripick/id6817152211',
    articleUrl: 'https://juejin.cn/post/7694928236116443146',
    descriptionKey: 'project.tripick.description',
    relatedLabelKey: 'project.tripick.store',
  },
  {
    name: 'Semi Design',
    category: 'design',
    tags: ['React UI components'],
    displayImageUrl: 'https://site-1307850796.cos.ap-beijing.myqcloud.com/semi-design.jpg',
    displayImageBgColor: 'red',
    githubUrl: 'https://github.com/DouyinFE/semi-design',
    relatedUrl: 'https://semi.design',
    descriptionKey: 'project.semi.description',
  },
  {
    name: '设计稿转代码',
    category: 'design',
    tags: ['Figma Plugin', 'Design to code'],
    displayImageUrl: 'https://site-1307850796.cos.ap-beijing.myqcloud.com/design-2-code.jpg',
    displayImageBgColor: 'dark',
    relatedUrl: 'https://www.figma.com/community/plugin/1166339852662786534',
    githubUrl: 'https://github.com/shijiatongxue/semi-d2c',
    descriptionKey: 'project.d2c.description',
  },
  {
    name: 'Quick Replace Font',
    category: 'tooling',
    tags: ['Figma Plugin'],
    displayImageUrl: 'https://site-1307850796.cos.ap-beijing.myqcloud.com/quick-replace-font.png',
    displayImageBgColor: 'orange',
    relatedUrl: 'https://www.figma.com/community/plugin/1241949869279607046',
    descriptionKey: 'project.font.description',
  },
  {
    name: 'create-figma-app',
    category: 'tooling',
    tags: ['npm package'],
    displayImageUrl: 'https://s-1307850796.cos.ap-beijing.myqcloud.com/create-figma-app.png',
    displayImageBgColor: '#231f20',
    githubUrl: 'https://github.com/shijiatongxue/create-figma-app',
    relatedUrl: 'https://www.npmjs.com/package/create-figma-app',
    descriptionKey: 'project.cfa.description',
  },
];

export default PROJECTS;
