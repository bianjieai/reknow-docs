import { defineConfig } from 'vitepress'

const zhSidebar = [
  {
    text: '快速入门',
    items: [
      { text: '产品概览', link: '/zh/Overview' },
      { text: '访问与登录', link: '/zh/getting-started/01-access-login' },
      { text: '界面总览', link: '/zh/getting-started/02-interface-overview' }
    ]
  },
  {
    text: '核心概念',
    items: [
      { text: '知识库', link: '/zh/concepts/01-knowledge-base' },
      { text: '智能体', link: '/zh/concepts/02-agent' },
      { text: '团队协作', link: '/zh/concepts/03-team-collaboration' }
    ]
  },
  {
    text: '操作指南',
    items: [
      { text: '知识库管理', link: '/zh/how-to/01-knowledge-base' },
      { text: '知识库高级设置', link: '/zh/how-to/02-knowledge-base-settings' },
      { text: '智能体管理', link: '/zh/how-to/03-agent' },
      { text: '智能体高级设置', link: '/zh/how-to/04-agent-settings' },
      { text: '团队管理', link: '/zh/how-to/05-team' },
      { text: '对话与问答', link: '/zh/how-to/06-chat' },
      { text: '全局搜索', link: '/zh/how-to/07-global-search' },
      { text: '文档导入（钉钉 / 飞书）', link: '/zh/how-to/08-document-import' },
      { text: '账号授权（飞书 / 钉钉）', link: '/zh/how-to/09-account-authorization' },
      { text: 'IM 机器人（钉钉 / 飞书）', link: '/zh/how-to/10-im-bot' }
    ]
  },
  {
    text: '教程',
    items: [
      { text: '创建首个知识库并对话', link: '/zh/tutorials/01-first-knowledge-base' }
    ]
  },
  {
    text: '配置参考',
    items: [
      { text: '模型配置速查', link: '/zh/reference/01-model-config' },
      { text: '预算与配置指南', link: '/zh/reference/02-budget-guide' },
      { text: '解析引擎速查', link: '/zh/reference/03-parser-engines' },
      { text: '全局设置', link: '/zh/reference/04-settings' }
    ]
  },
  {
    text: '支持',
    items: [
      { text: '常见问题（FAQ）', link: '/zh/faq' },
      { text: '术语表', link: '/zh/glossary' }
    ]
  }
]

const enSidebar = [
  {
    text: 'Getting Started',
    items: [
      { text: 'Overview', link: '/en/Overview' }
    ]
  }
]

export default defineConfig({
  // 以中文为主语言（内容位于 docs/zh/，URL 带 /zh/ 前缀）；en 为占位，待英文内容补齐
  locales: {
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        nav: [
          { text: '产品概览', link: '/zh/Overview' },
          { text: '快速入门', link: '/zh/getting-started/01-access-login' },
          { text: '操作指南', link: '/zh/how-to/01-knowledge-base' }
        ],
        sidebar: zhSidebar,
        outline: { label: '本页目录', level: [2, 3] },
        docFooter: { prev: '上一篇', next: '下一篇' },
        darkModeSwitchLabel: '外观',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
        langMenuLabel: '切换语言'
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          { text: 'Overview', link: '/en/Overview' }
        ],
        sidebar: enSidebar
      }
    }
  },

  title: '边界睿阁',
  description: '用户手册｜涵盖边界睿阁知识库搭建、智能体管理、团队协作、对话问答全流程操作指南，助你快速构建企业级 AI 知识中枢。',
  head: [
    ['link', { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
  ],

  markdown: {
    image: {
      // 93 张 2x 截图启用懒加载（1.6.4 配置项名为 lazyLoading）
      lazyLoading: true
    }
  },

  // 文档中的本地服务示例地址（如 Ollama http://localhost:11434）不做死链检查
  ignoreDeadLinks: [/localhost/],

  themeConfig: {
    logo: { light: '/images/logo-light.svg', dark: '/images/logo-dark.svg' },
    // logo 本身是整条字标（图标+「边界睿阁」），隐藏默认站点标题避免重复
    siteTitle: false,

    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
              modal: {
                noResultsText: '未找到结果',
                resetButtonTitle: '重置搜索',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
              }
            }
          }
        }
      }
    }
  }
})
