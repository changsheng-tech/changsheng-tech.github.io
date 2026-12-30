// 数据归档页的单一配置来源：类目、状态、价格、规模系数、交付路线、经济档。
// 页面不得写死任何数字，改价只改这个文件。
// 注意：下面 price 是按工作量估的建议价，不是最终报价，页面上必须注明。

export const ARCHIVE_ITEMS = [
  {
    id: 'qq-album',
    name: 'QQ 空间相册',
    status: 'manual',
    price: 600,
    provide: 'QQ 号（只用来核对导出的文件，不要密码）+ 你从 QQ 空间后台导出的相册压缩包'
  },
  {
    id: 'qq-shuoshuo',
    name: 'QQ 空间说说',
    status: 'manual',
    price: 400,
    provide: '同上，说说导出包'
  },
  {
    id: 'wechat',
    name: '微信聊天记录与文件',
    status: 'manual',
    price: 1000,
    provide: '你在自己电脑的微信里备份出来的聊天记录文件夹'
  },
  {
    id: 'wechat-contact',
    name: '微信联系人',
    status: 'manual',
    price: 150,
    provide: '通讯录导出文件或截图'
  },
  {
    id: 'phone-album',
    name: '手机与相机相册',
    status: 'auto',
    price: 400,
    provide: '手机相册原始文件（数据线拷出或云盘导出）'
  },
  {
    id: 'mail',
    name: '邮箱邮件与附件',
    status: 'manual',
    price: 500,
    provide: '邮箱导出的 mbox / eml 压缩包'
  },
  {
    id: 'files',
    name: '电脑文件与文档',
    status: 'auto',
    price: 500,
    provide: '硬盘或目标文件夹的完整拷贝'
  },
  {
    id: 'web',
    name: '网页文章与收藏',
    status: 'manual',
    price: 200,
    provide: '浏览器导出的书签 HTML 或收藏夹导出文件'
  },
  {
    id: 'social',
    name: '各平台图文作品',
    status: 'manual',
    price: 500,
    provide: '微博 / 小红书 / 抖音等后台的作品导出包'
  },
  {
    id: 'legacy',
    name: '身后数据交接清单',
    status: 'none',
    price: 400,
    provide: '你自己列的账号清单：平台、账号、是否还要留着'
  }
]

export const STATUS_LABEL = {
  auto: { text: '已自动化', hint: '有现成工具，可以直接跑' },
  manual: { text: '人工处理', hint: '现在能做，靠人一件件整理' },
  none: { text: '暂无方案', hint: '要先做出来，按系统化计价' }
}

export const SCALES = [
  { id: 's', name: '小：少于 1000 件', factor: 0.7 },
  { id: 'm', name: '中：1000–10000 件', factor: 1.0 },
  { id: 'l', name: '大：超过 10000 件', factor: 1.8 }
]

export const ROUTES = [
  {
    id: 'manual',
    name: '手工处理',
    factor: 1.0,
    period: '7–15 天',
    desc: '按你勾选的类目逐项整理，一次交付。适合只做一次、数据量不大。'
  },
  {
    id: 'system',
    name: '系统化',
    factor: 3.0,
    period: '30–60 天',
    desc: '为这类数据做一套可重复的流程和工具。工期最长、一次投入最高，但做完以后同类数据——你自己或别人——都能用这套流程，长期单价最低。'
  },
  {
    id: 'auto',
    name: '自动化',
    factor: 0.4,
    period: '3–7 天',
    desc: '用已经跑通的系统批量处理，只付处理费。前提是这类数据已有自动化方案。'
  }
]

export const ECONOMY = [
  { id: 'standard', name: '标准价', factor: 1.0, note: '' },
  { id: 'reduced', name: '学生与低收入', factor: 0.6, note: '按 60% 估算，需要简单说明情况。' },
  { id: 'hardship', name: '困难', factor: 0.3, note: '按 30% 估算，需要单独沟通后确定。' }
]

// 暂无方案的类目按系统化系数计价
export const NO_PLAN_FACTOR = 3.0

// 交付物固定五项
export const DELIVERABLES = ['统一目录结构', '文件清单 CSV', '归档说明', '本地检索包', '备份介质建议']
