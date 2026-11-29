import Blogs from '../pages/blogs';
import Home from '../pages/home';
import Projects from '../pages/projects';

const MENUS = [
  {
    path: '/',
    text: 'Home',
    disabled: false,
    component: Home,
  },
  // {
  //     path: '/photos',
  //     text: 'Photos',
  //     disabled: false,
  //     component: Home
  // },
  {
    path: '/blogs',
    text: 'Blogs',
    disabled: false,
    component: Blogs,
  },
  {
    path: '/projects',
    text: 'Projects',
    disabled: false,
    component: Projects,
  },
  // {
  //     path: '/about',
  //     text: 'About',
  //     disabled: true,
  //     component: About
  // }
];

export { MENUS };
