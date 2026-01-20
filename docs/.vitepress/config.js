import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "ヘルプドキュメント",
  description: "次世代ポータル画面機能ヘルプ",

  // GitHub Pages デプロイ設定
  base: '/Next-Gen-Portal-Help/',

  // 多言語設定
  locales: {
    root: {
      label: '日本語',
      lang: 'ja',
      title: 'ヘルプドキュメント',
      description: '次世代ポータル画面機能ヘルプ',
      themeConfig: {
        nav: [
          { text: 'ホーム', link: '/' },
          { text: 'スタイルマネージャ', link: '/style-manager/' },
          { text: 'コンポーネント', link: '/components/' }
        ],
        sidebar: {
          '/style-manager/': [
            {
              text: 'スタイルマネージャー手順書',
              items: [
                { text: '0. 共通', link: '/style-manager/0--共通' },
                { text: '1. 一般', link: '/style-manager/1--一般' },
                { text: '2. サイズ', link: '/style-manager/2--サイズ' },
                { text: '3. タイポグラフィ', link: '/style-manager/3--タイポグラフィ' },
                { text: '4. 装飾', link: '/style-manager/4--装飾' },
                { text: '5. その他', link: '/style-manager/5--その他' }
              ]
            }
          ],
          '/components/': [
            {
              text: '基礎',
              items: [
                { text: 'リンクブロック', link: '/components/リンクブロック' },
                { text: '引用', link: '/components/引用' },
                { text: 'パラグラフ', link: '/components/パラグラフ' },
                { text: 'テキスト', link: '/components/テキスト' },
                { text: 'リンク', link: '/components/リンク' },
                { text: '画像', link: '/components/画像' },
                { text: '動画', link: '/components/動画' },
                { text: 'マップ', link: '/components/マップ' },
                { text: 'アコーディオン', link: '/components/アコーディオン' },
                { text: 'アラート', link: '/components/アラート' },
                { text: 'ページングギャラリー', link: '/components/ページングギャラリー' },
                { text: 'ボタン', link: '/components/ボタン' },
                { text: 'カウンター', link: '/components/カウンター' },
                { text: '区切り', link: '/components/区切り' },
                { text: '見出し', link: '/components/見出し' },
                { text: 'アイコンボックス', link: '/components/アイコンボックス' },
                { text: 'アイコンリスト', link: '/components/アイコンリスト' },
                { text: 'メニューアンカー', link: '/components/メニューアンカー' },
                { text: '進行状況バー', link: '/components/進行状況バー' },
                { text: '評価', link: '/components/評価' },
                { text: 'スペーサー', link: '/components/スペーサー' },
                { text: '推薦文', link: '/components/推薦文' },
                { text: 'テキストパス', link: '/components/テキストパス' }
              ]
            },
            {
              text: 'プロ',
              items: [
                { text: 'アニメーションヘッドライン', link: '/components/アニメーションヘッドライン' },
                { text: 'コールトゥアクション', link: '/components/コールトゥアクション' },
                { text: 'カウントダウン', link: '/components/カウントダウン' },
                { text: 'フリップボックス', link: '/components/フリップボックス' },
                { text: 'フォーム', link: '/components/フォーム' }
              ]
            }
          ]
        },
        footer: {
          message: 'ヘルプドキュメント',
          copyright: 'Copyright © 2026'
        }
      }
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      title: '帮助文档',
      description: '下一代门户屏幕功能帮助',
      themeConfig: {
        nav: [
          { text: '首页', link: '/zh/' },
          { text: '样式管理器', link: '/zh/style-manager/' },
          { text: '组件', link: '/zh/components/' }
        ],
        sidebar: {
          '/zh/style-manager/': [
            {
              text: '样式管理器手册',
              items: [
                { text: '0. 通用', link: '/zh/style-manager/0--通用' },
                { text: '1. 一般', link: '/zh/style-manager/1--一般' },
                { text: '2. 尺寸', link: '/zh/style-manager/2--尺寸' },
                { text: '3. 排版', link: '/zh/style-manager/3--排版' },
                { text: '4. 装饰', link: '/zh/style-manager/4--装饰' },
                { text: '5. 其他', link: '/zh/style-manager/5--其他' }
              ]
            }
          ],
          '/zh/components/': [
            {
              text: '基础',
              items: [
                { text: '链接块', link: '/zh/components/リンクブロック' },
                { text: '引用', link: '/zh/components/引用' },
                { text: '段落', link: '/zh/components/パラグラフ' },
                { text: '文本', link: '/zh/components/テキスト' },
                { text: '链接', link: '/zh/components/リンク' },
                { text: '图片', link: '/zh/components/画像' },
                { text: '视频', link: '/zh/components/動画' },
                { text: '地图', link: '/zh/components/マップ' },
                { text: '手风琴', link: '/zh/components/アコーディオン' },
                { text: '警告', link: '/zh/components/アラート' },
                { text: '分页画廊', link: '/zh/components/ページングギャラリー' },
                { text: '按钮', link: '/zh/components/ボタン' },
                { text: '计数器', link: '/zh/components/カウンター' },
                { text: '分隔符', link: '/zh/components/区切り' },
                { text: '标题', link: '/zh/components/見出し' },
                { text: '图标框', link: '/zh/components/アイコンボックス' },
                { text: '图标列表', link: '/zh/components/アイコンリスト' },
                { text: '菜单锚点', link: '/zh/components/メニューアンカー' },
                { text: '进度条', link: '/zh/components/進行状況バー' },
                { text: '评分', link: '/zh/components/評価' },
                { text: '间隔器', link: '/zh/components/スペーサー' },
                { text: '推荐', link: '/zh/components/推薦文' },
                { text: '文本路径', link: '/zh/components/テキストパス' }
              ]
            },
            {
              text: '专业',
              items: [
                { text: '动画标题', link: '/zh/components/アニメーションヘッドライン' },
                { text: '行动号召', link: '/zh/components/コールトゥアクション' },
                { text: '倒计时', link: '/zh/components/カウントダウン' },
                { text: '翻转框', link: '/zh/components/フリップボックス' },
                { text: '表单', link: '/zh/components/フォーム' }
              ]
            }
          ]
        },
        footer: {
          message: '帮助文档',
          copyright: 'Copyright © 2026'
        }
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Help Documentation',
      description: 'Next-generation portal screen functionality help',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Style Manager', link: '/en/style-manager/' },
          { text: 'Components', link: '/en/components/' }
        ],
        sidebar: {
          '/en/style-manager/': [
            {
              text: 'Style Manager Manual',
              items: [
                { text: '0. Common', link: '/en/style-manager/0--共通' },
                { text: '1. General', link: '/en/style-manager/1--一般' },
                { text: '2. Size', link: '/en/style-manager/2--サイズ' },
                { text: '3. Typography', link: '/en/style-manager/3--タイポグラフィ' },
                { text: '4. Decoration', link: '/en/style-manager/4--装飾' },
                { text: '5. Others', link: '/en/style-manager/5--その他' }
              ]
            }
          ],
          '/en/components/': [
            {
              text: 'Basics',
              items: [
                { text: 'Link Block', link: '/en/components/リンクブロック' },
                { text: 'Quote', link: '/en/components/引用' },
                { text: 'Paragraph', link: '/en/components/パラグラフ' },
                { text: 'Text', link: '/en/components/テキスト' },
                { text: 'Link', link: '/en/components/リンク' },
                { text: 'Image', link: '/en/components/画像' },
                { text: 'Video', link: '/en/components/動画' },
                { text: 'Map', link: '/en/components/マップ' },
                { text: 'Accordion', link: '/en/components/アコーディオン' },
                { text: 'Alert', link: '/en/components/アラート' },
                { text: 'Paging Gallery', link: '/en/components/ページングギャラリー' },
                { text: 'Button', link: '/en/components/ボタン' },
                { text: 'Counter', link: '/en/components/カウンター' },
                { text: 'Divider', link: '/en/components/区切り' },
                { text: 'Heading', link: '/en/components/見出し' },
                { text: 'Icon Box', link: '/en/components/アイコンボックス' },
                { text: 'Icon List', link: '/en/components/アイコンリスト' },
                { text: 'Menu Anchor', link: '/en/components/メニューアンカー' },
                { text: 'Progress Bar', link: '/en/components/進行状況バー' },
                { text: 'Rating', link: '/en/components/評価' },
                { text: 'Spacer', link: '/en/components/スペーサー' },
                { text: 'Testimonial', link: '/en/components/推薦文' },
                { text: 'Text Path', link: '/en/components/テキストパス' }
              ]
            },
            {
              text: 'Pro',
              items: [
                { text: 'Animated Headline', link: '/en/components/アニメーションヘッドライン' },
                { text: 'Call to Action', link: '/en/components/コールトゥアクション' },
                { text: 'Countdown', link: '/en/components/カウントダウン' },
                { text: 'Flip Box', link: '/en/components/フリップボックス' },
                { text: 'Form', link: '/en/components/フォーム' }
              ]
            }
          ]
        },
        footer: {
          message: 'Help Documentation',
          copyright: 'Copyright © 2026'
        }
      }
    }
  },

  themeConfig: {
    // 検索設定
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换'
                }
              }
            }
          },
          en: {
            translations: {
              button: {
                buttonText: 'Search',
                buttonAriaLabel: 'Search'
              },
              modal: {
                noResultsText: 'No results found',
                resetButtonTitle: 'Reset search',
                footer: {
                  selectText: 'to select',
                  navigateText: 'to navigate'
                }
              }
            }
          }
        }
      }
    },

    // ソーシャルリンク
    socialLinks: [
      // { icon: 'github', link: 'https://github.com/yourusername/help' }
    ]
  }
})
