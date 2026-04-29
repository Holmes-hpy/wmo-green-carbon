import { ref, computed } from 'vue'

const currentLang = ref('zh')

const messages = {
  zh: {
    home: '首页',
    about: '关于我们',
    services: '服务领域',
    news: '新闻资讯',
    projects: '项目合作',
    contact: '联系我们',
    welcome: '欢迎',
    greenCarbon: '绿色碳咨询',
    professional: '专业碳咨询服务',
    leading: '引领绿色低碳可持续发展未来',
    description: '专注于碳咨询、碳管理、碳交易及绿色金融领域，为企业提供全方位的碳中和解决方案，助力实现双碳目标。',
    learnMore: '了解更多',
    ourServices: '核心业务',
    carbonConsulting: '碳咨询服务',
    carbonManagement: '碳管理服务',
    carbonTrading: '碳交易服务',
    greenFinance: '绿色金融',
    aboutUs: '关于我们',
    achievements: '数据亮点',
    latestNews: '最新资讯',
    viewMore: '查看更多',
    contactUs: '联系我们',
    phone: '电话',
    email: '邮箱',
    address: '地址',
    copyright: '版权所有',
    allRightsReserved: '保留所有权利'
  },
  en: {
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    news: 'News',
    projects: 'Projects',
    contact: 'Contact',
    welcome: 'Welcome',
    greenCarbon: 'Green Carbon Consulting',
    professional: 'Professional Carbon Consulting Services',
    leading: 'Leading the Future of Green Low-Carbon Sustainable Development',
    description: 'Focused on carbon consulting, carbon management, carbon trading and green finance, providing comprehensive carbon neutral solutions for enterprises to achieve dual carbon goals.',
    learnMore: 'Learn More',
    ourServices: 'Our Services',
    carbonConsulting: 'Carbon Consulting',
    carbonManagement: 'Carbon Management',
    carbonTrading: 'Carbon Trading',
    greenFinance: 'Green Finance',
    aboutUs: 'About Us',
    achievements: 'Achievements',
    latestNews: 'Latest News',
    viewMore: 'View More',
    contactUs: 'Contact Us',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    copyright: 'Copyright',
    allRightsReserved: 'All Rights Reserved'
  }
}

export function useLanguage() {
  const t = computed(() => messages[currentLang.value])

  const toggleLang = () => {
    currentLang.value = currentLang.value === 'zh' ? 'en' : 'zh'
    localStorage.setItem('lang', currentLang.value)
  }

  const initLang = () => {
    const saved = localStorage.getItem('lang')
    if (saved) {
      currentLang.value = saved
    }
  }

  return {
    currentLang,
    t,
    toggleLang,
    initLang
  }
}