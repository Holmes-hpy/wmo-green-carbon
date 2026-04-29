let news = [
  {
    _id: '1',
    title: 'Carbon Peak Neutrality Policy',
    titleCn: '碳达峰碳中和政策解读',
    category: 'policy',
    cover: '',
    excerpt: 'In-depth interpretation of national carbon peak and neutrality policies',
    excerptCn: '深入解读国家碳达峰碳中和政策',
    content: 'National carbon peak and neutrality policies are important strategic deployments.',
    contentCn: '国家碳达峰碳中和政策是我国应对气候变化的重要战略部署。',
    isTop: true,
    status: 'published',
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: '2024-01-15T00:00:00.000Z'
  },
  {
    _id: '2',
    title: 'Best Practices in Carbon Management',
    titleCn: '企业碳管理最佳实践',
    category: 'industry',
    cover: '',
    excerpt: 'Sharing carbon management experiences from leading enterprises',
    excerptCn: '分享行业领先企业的碳管理经验',
    content: 'More enterprises are focusing on carbon management.',
    contentCn: '越来越多的企业开始重视碳管理工作。',
    isTop: false,
    status: 'published',
    createdAt: '2024-01-10T00:00:00.000Z',
    updatedAt: '2024-01-10T00:00:00.000Z'
  },
  {
    _id: '3',
    title: 'Carbon Market Trends',
    titleCn: '碳市场发展趋势分析',
    category: 'technology',
    cover: '',
    excerpt: 'Analysis of carbon market developments',
    excerptCn: '分析碳市场最新动态',
    content: 'The carbon market has developed rapidly in recent years.',
    contentCn: '碳市场近年来发展迅速。',
    isTop: false,
    status: 'published',
    createdAt: '2024-01-05T00:00:00.000Z',
    updatedAt: '2024-01-05T00:00:00.000Z'
  }
]

let banners = [
  {
    _id: '1',
    title: 'Banner 1',
    titleCn: '首页轮播图1',
    image: 'https://images.unsplash.com/photo-1509062522246-21bda4d32df4?w=1200&h=400&fit=crop',
    link: '/services',
    sortOrder: 1,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  },
  {
    _id: '2',
    title: 'Banner 2',
    titleCn: '首页轮播图2',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&h=400&fit=crop',
    link: '/projects',
    sortOrder: 2,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  }
]

let projects = [
  {
    _id: '1',
    title: 'Carbon Audit Project',
    titleCn: '碳盘查项目',
    category: 'carbon-audit',
    cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    excerpt: 'Comprehensive carbon audit service',
    excerptCn: '全面碳盘查服务',
    content: 'Provided comprehensive carbon audit for a manufacturing enterprise.',
    contentCn: '为某制造企业提供了全面碳盘查服务。',
    client: 'Manufacturing Enterprise',
    amount: '500000',
    status: 'published',
    createdAt: '2024-01-10T00:00:00.000Z',
    updatedAt: '2024-01-10T00:00:00.000Z'
  },
  {
    _id: '2',
    title: 'Carbon Neutral Pathway',
    titleCn: '碳中和路径规划',
    category: 'carbon-neutral',
    cover: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&h=300&fit=crop',
    excerpt: 'Carbon neutral pathway planning',
    excerptCn: '碳中和路径规划咨询',
    content: 'Developed carbon neutral pathway for a tech company.',
    contentCn: '为某科技企业制定了碳中和路径。',
    client: 'Tech Company',
    amount: '800000',
    status: 'published',
    createdAt: '2024-01-08T00:00:00.000Z',
    updatedAt: '2024-01-08T00:00:00.000Z'
  },
  {
    _id: '3',
    title: 'Carbon Trading Service',
    titleCn: '碳交易咨询服务',
    category: 'carbon-trading',
    cover: 'https://images.unsplash.com/photo-1509062522246-21bda4d32df4?w=400&h=300&fit=crop',
    excerpt: 'Carbon quota trading consultation',
    excerptCn: '碳配额交易咨询',
    content: 'Assisted with carbon quota trading for energy companies.',
    contentCn: '协助能源企业完成碳配额交易。',
    client: 'Energy Company',
    amount: '300000',
    status: 'published',
    createdAt: '2024-01-05T00:00:00.000Z',
    updatedAt: '2024-01-05T00:00:00.000Z'
  }
]

let sections = [
  {
    _id: '1',
    sectionKey: 'about',
    name: 'About Us',
    description: 'Company introduction',
    content: 'Green Carbon Consulting provides comprehensive carbon solutions.',
    contentCn: '绿色碳咨询提供全方位的碳解决方案。',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  },
  {
    _id: '2',
    sectionKey: 'services',
    name: 'Services',
    description: 'Service introduction',
    content: 'We provide carbon inventory, management, trading services.',
    contentCn: '我们提供碳盘查、碳管理、碳交易服务。',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  },
  {
    _id: '3',
    sectionKey: 'contact',
    name: 'Contact',
    description: 'Contact information',
    content: 'Address: 123 Green Street, Shanghai',
    contentCn: '地址：上海市绿色大街123号',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  }
]

let users = [
  {
    _id: '1',
    username: 'admin',
    password: '$2a$10$O6.wIs8HMwG8.oIWWlSA9OqjJtjCKUddUH4mMS3N6./iejj8cFUEi',
    email: 'admin@greencarbon.com',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  }
]

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

const memoryStore = {
  news: {
    find: function(filter) {
      filter = filter || {};
      let result = news.slice();
      if (filter.status) {
        result = result.filter(function(n) { return n.status === filter.status; });
      }
      if (filter.category) {
        result = result.filter(function(n) { return n.category === filter.category; });
      }
      if (filter.title) {
        result = result.filter(function(n) { return n.title.includes(filter.title); });
      }
      if (filter.isTop !== undefined) {
        result = result.filter(function(n) { return n.isTop === filter.isTop; });
      }
      return {
        sort: function() {
          return {
            createdAt: {
              descending: function() {
                return {
                  limit: function(num) {
                    return result.sort(function(a, b) {
                      return new Date(b.createdAt) - new Date(a.createdAt);
                    }).slice(0, num);
                  }
                };
              },
              ascending: function() {
                return {
                  limit: function(num) {
                    return result.sort(function(a, b) {
                      return new Date(a.createdAt) - new Date(b.createdAt);
                    }).slice(0, num);
                  }
                };
              }
            },
            isTop: {
              descending: function() {
                return {
                  createdAt: {
                    descending: function() {
                      return {
                        limit: function(num) {
                          return result.sort(function(a, b) {
                            return (b.isTop - a.isTop) || (new Date(b.createdAt) - new Date(a.createdAt));
                          }).slice(0, num);
                        }
                      };
                    }
                  }
                };
              }
            }
          };
        },
        limit: function(num) {
          return result.slice(0, num);
        }
      };
    },
    findById: function(id) {
      return news.find(function(n) { return n._id === id; });
    },
    create: function(data) {
      var newItem = Object.assign({}, data, {
        _id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      news.push(newItem);
      return newItem;
    },
    update: function(id, data) {
      var index = news.findIndex(function(n) { return n._id === id; });
      if (index !== -1) {
        news[index] = Object.assign({}, news[index], data, { updatedAt: new Date().toISOString() });
        return news[index];
      }
      return null;
    },
    delete: function(id) {
      var index = news.findIndex(function(n) { return n._id === id; });
      if (index !== -1) {
        return news.splice(index, 1)[0];
      }
      return null;
    },
    countDocuments: function(filter) {
      filter = filter || {};
      var result = news.slice();
      if (filter.status) {
        result = result.filter(function(n) { return n.status === filter.status; });
      }
      return result.length;
    }
  },

  banners: {
    find: function(filter) {
      filter = filter || {};
      var result = banners.slice();
      if (filter.status) {
        result = result.filter(function(b) { return b.status === filter.status; });
      }
      return {
        sort: function() {
          return {
            sortOrder: {
              ascending: function() {
                return result.sort(function(a, b) { return a.sortOrder - b.sortOrder; });
              }
            }
          };
        }
      };
    },
    findById: function(id) {
      return banners.find(function(b) { return b._id === id; });
    },
    create: function(data) {
      var newItem = Object.assign({}, data, {
        _id: generateId(),
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      banners.push(newItem);
      return newItem;
    },
    update: function(id, data) {
      var index = banners.findIndex(function(b) { return b._id === id; });
      if (index !== -1) {
        banners[index] = Object.assign({}, banners[index], data, { updatedAt: new Date().toISOString() });
        return banners[index];
      }
      return null;
    },
    delete: function(id) {
      var index = banners.findIndex(function(b) { return b._id === id; });
      if (index !== -1) {
        return banners.splice(index, 1)[0];
      }
      return null;
    },
    countDocuments: function(filter) {
      filter = filter || {};
      var result = banners.slice();
      if (filter.status) {
        result = result.filter(function(b) { return b.status === filter.status; });
      }
      return result.length;
    }
  },

  projects: {
    find: function(filter) {
      filter = filter || {};
      var result = projects.slice();
      if (filter.status) {
        result = result.filter(function(p) { return p.status === filter.status; });
      }
      if (filter.category) {
        result = result.filter(function(p) { return p.category === filter.category; });
      }
      return {
        sort: function() {
          return {
            createdAt: {
              descending: function() {
                return {
                  limit: function(num) {
                    return result.sort(function(a, b) {
                      return new Date(b.createdAt) - new Date(a.createdAt);
                    }).slice(0, num);
                  }
                };
              }
            }
          };
        },
        limit: function(num) {
          return result.slice(0, num);
        }
      };
    },
    findById: function(id) {
      return projects.find(function(p) { return p._id === id; });
    },
    create: function(data) {
      var newItem = Object.assign({}, data, {
        _id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      projects.push(newItem);
      return newItem;
    },
    update: function(id, data) {
      var index = projects.findIndex(function(p) { return p._id === id; });
      if (index !== -1) {
        projects[index] = Object.assign({}, projects[index], data, { updatedAt: new Date().toISOString() });
        return projects[index];
      }
      return null;
    },
    delete: function(id) {
      var index = projects.findIndex(function(p) { return p._id === id; });
      if (index !== -1) {
        return projects.splice(index, 1)[0];
      }
      return null;
    },
    countDocuments: function(filter) {
      filter = filter || {};
      var result = projects.slice();
      if (filter.status) {
        result = result.filter(function(p) { return p.status === filter.status; });
      }
      return result.length;
    }
  },

  sections: {
    find: function() {
      return sections.slice();
    },
    findOne: function(filter) {
      if (filter.sectionKey) {
        return sections.find(function(s) { return s.sectionKey === filter.sectionKey; });
      }
      return sections[0];
    },
    create: function(data) {
      var newItem = Object.assign({}, data, {
        _id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      sections.push(newItem);
      return newItem;
    },
    update: function(filter, data) {
      var index;
      if (filter.sectionKey) {
        index = sections.findIndex(function(s) { return s.sectionKey === filter.sectionKey; });
      } else if (filter._id) {
        index = sections.findIndex(function(s) { return s._id === filter._id; });
      }
      if (index !== -1) {
        sections[index] = Object.assign({}, sections[index], data, { updatedAt: new Date().toISOString() });
        return sections[index];
      }
      return null;
    },
    delete: function(filter) {
      var index;
      if (filter.sectionKey) {
        index = sections.findIndex(function(s) { return s.sectionKey === filter.sectionKey; });
      } else if (filter._id) {
        index = sections.findIndex(function(s) { return s._id === filter._id; });
      }
      if (index !== -1) {
        return sections.splice(index, 1)[0];
      }
      return null;
    }
  },

  users: {
    findOne: function(filter) {
      if (filter.username) {
        return users.find(function(u) { return u.username === filter.username; });
      }
      if (filter._id) {
        return users.find(function(u) { return u._id === filter._id; });
      }
      return null;
    },
    create: function(data) {
      var existing = users.find(function(u) { return u.username === data.username; });
      if (existing) return null;
      var newItem = Object.assign({}, data, {
        _id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      users.push(newItem);
      return newItem;
    },
    countDocuments: function() {
      return users.length;
    }
  }
}

module.exports = memoryStore;