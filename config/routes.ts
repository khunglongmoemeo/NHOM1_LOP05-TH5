export default [
  // ====================== USER ======================
  {
    path: '/user',
    layout: false,
    routes: [
      {
        path: '/user/login',
        layout: false,
        name: 'login',
        component: './user/Login',
      },
      {
        path: '/user',
        redirect: '/user/login',
      },
    ],
  },

  // ====================== DEFAULT MENU ======================
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: './TrangChu',
    icon: 'HomeOutlined',
  },
  {
    path: '/gioi-thieu',
    name: 'About',
    component: './TienIch/GioiThieu',
    hideInMenu: true,
  },
  {
    path: '/random-user',
    name: 'Random User',
    component: './RandomUser',
    icon: 'ArrowsAltOutlined',
  },

  // ====================== CLUBS ======================
  {
    path: '/clubs',
    name: 'Clubs',
    component: './clubs',
    icon: 'TeamOutlined',
  },

  // ====================== APPLICATIONS ======================
  {
    path: '/applications',
    name: 'Applications',
    component: './applications',
    icon: 'FileTextOutlined',
  },

  // ====================== REPORT ======================
  {
    path: '/report',
    name: 'Report',
    component: './report',
    icon: 'BarChartOutlined',
  },

  // ====================== MEMBER ======================
  {
    path: '/member',
    name: 'Member',
    component: './member',
    icon: 'UserOutlined',
  },

  // ====================== NOTIFICATION ======================
  {
    path: '/notification',
    layout: false,
    hideInMenu: true,
    routes: [
      {
        path: '/notification/subscribe',
        exact: true,
        component: './ThongBao/Subscribe',
      },
      {
        path: '/notification/check',
        exact: true,
        component: './ThongBao/Check',
      },
      {
        path: '/notification',
        exact: true,
        component: './ThongBao/NotifOneSignal',
      },
    ],
  },

  // ====================== ROOT ======================
  {
    path: '/',
    redirect: '/dashboard',
  },

  // ====================== ERROR PAGES ======================
  {
    path: '/403',
    component: './exception/403/403Page',
    layout: false,
  },
  {
    path: '/hold-on',
    component: './exception/DangCapNhat',
    layout: false,
  },
  {
    component: './exception/404',
  },
];