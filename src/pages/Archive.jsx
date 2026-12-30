import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SearchDemo from '../components/SearchDemo.jsx'
import { BACKUP_PRINCIPLE, CONTACT } from '../data/content.js'
import {
  ARCHIVE_ITEMS,
  STATUS_LABEL,
  SCALES,
  ROUTES,
  ECONOMY,
  NO_PLAN_FACTOR,
  DELIVERABLES
} from '../data/archive.js'

// 计价公式（系数全部来自 src/data/archive.js）：
// 合计 = Σ(项 price × 规模系数 × (项 status==='none' ? 3.0 : 路线系数) × 经济系数)，合计四舍五入到十位。
// 单项小计按元取整显示。

const roundToTen = (n) => Math.round(n / 10) * 10

export default function Archive() {
  // 该项目页标题设为「数据归档 · 长生科技」，离开时恢复
  useEffect(() => {
    const prevTitle = document.title
    document.title = '数据归档 · 长生科技'
    return () => {
      document.title = prevTitle
    }
  }, [])

  const [selected, setSelected] = useState([])
  const [scaleId, setScaleId] = useState('m')
  const [routeId, setRouteId] = useState('manual')
  const [econId, setEconId] = useState('standard')
  const [copied, setCopied] = useState(false)

  const scale = SCALES.find((s) => s.id === scaleId)
  const route = ROUTES.find((r) => r.id === routeId)
  const econ = ECONOMY.find((e) => e.id === econId)

  const chosen = useMemo(
    () => ARCHIVE_ITEMS.filter((item) => selected.includes(item.id)),
    [selected]
  )

  const rows = chosen.map((item) => {
    const routeFactor = item.status === 'none' ? NO_PLAN_FACTOR : route.factor
    const raw = item.price * scale.factor * routeFactor * econ.factor
    return { item, raw, subtotal: Math.round(raw) }
  })

  const totalRaw = rows.reduce((sum, r) => sum + r.raw, 0)
  const total = roundToTen(totalRaw)
  const low = Math.round(total * 0.85)

  const unautomated = chosen.filter((item) => item.status !== 'auto')
  const routeWarning = route.id === 'auto' && unautomated.length > 0

  const provides = [...new Set(chosen.map((item) => item.provide))]

  const summary = `已选 ${chosen.length} 项 · 规模：${scale.name} · 路线：${route.name} · 价格档：${econ.name}`

  const itemLines = rows.map(({ item, subtotal }) => {
    const noPlan = item.status === 'none' ? '（暂无方案，按系统化计价）' : ''
    return `${item.name} —— ¥${subtotal}${noPlan}`
  })

  const plainText = [
    summary,
    '',
    ...(itemLines.length ? itemLines : ['（未勾选任何类目）']),
    '',
    `合计：约 ¥${total}`,
    `区间 ¥${low} 起，最终价格以咨询确认为准。`,
    `交付周期：${route.period}`,
    '',
    '需要你准备：',
    ...(provides.length ? provides.map((p) => `- ${p}`) : ['-（未勾选任何类目）'])
  ].join('\n')

  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    '数据归档 · 配置清单'
  )}&body=${encodeURIComponent(plainText)}`

  const toggleItem = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainText)
      setCopied(true)
    } catch (err) {
      // 兜底：浏览器不给剪贴板权限时，用临时 textarea 复制
      const ta = document.createElement('textarea')
      ta.value = plainText
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.top = '-1000px'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      if (ok) setCopied(true)
    }
  }

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const empty = chosen.length === 0

  return (
    <>
      {/* 页头 */}
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">长生科技</p>
          <h1>数据归档</h1>
          <p className="section-desc">
            把你散在各平台的数据收进来，整理成一套自己的档案：统一目录、一份清单、能搜到。
          </p>
        </div>
      </section>

      {/* 配置器 */}
      <section className="section" id="config">
        <div className="container">
          <h2 className="section-title">配置器</h2>
          <p className="section-desc">四步都在这一页里，选完直接看下面的估算。</p>

          {/* 第一步 */}
          <div className="cfg-step">
            <h3 className="cfg-step-title">
              <span className="cfg-step-num">1</span>选要归档的数据
            </h3>
            <p className="cfg-step-hint">同类目可多选。状态说明这类数据现在能不能直接做。</p>
            <div className="cfg-items">
              {ARCHIVE_ITEMS.map((item) => {
                const checked = selected.includes(item.id)
                const status = STATUS_LABEL[item.status]
                return (
                  <label key={item.id} className={`cfg-card${checked ? ' is-checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(item.id)}
                    />
                    <span className="cfg-card-head">
                      <span className="cfg-card-name">{item.name}</span>
                      <span className={`cfg-badge cfg-badge-${item.status}`} title={status.hint}>
                        {status.text}
                      </span>
                    </span>
                    <span className="cfg-card-provide">需要你提供：{item.provide}</span>
                  </label>
                )
              })}
            </div>
          </div>

          {/* 第二步 */}
          <div className="cfg-step">
            <h3 className="cfg-step-title">
              <span className="cfg-step-num">2</span>数据规模
            </h3>
            <p className="cfg-step-hint">按件数粗估，拿不准就往大一档选，后面再核。</p>
            <div className="cfg-options">
              {SCALES.map((s) => (
                <label key={s.id} className={`cfg-option${scaleId === s.id ? ' is-checked' : ''}`}>
                  <input
                    type="radio"
                    name="scale"
                    checked={scaleId === s.id}
                    onChange={() => setScaleId(s.id)}
                  />
                  <span>{s.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 第三步 */}
          <div className="cfg-step">
            <h3 className="cfg-step-title">
              <span className="cfg-step-num">3</span>交付路线
            </h3>
            <p className="cfg-step-hint">一次做完、做一套流程、还是直接跑现成系统，价格和工期差很多。</p>
            <div className="cfg-routes">
              {ROUTES.map((r) => (
                <label key={r.id} className={`cfg-route${routeId === r.id ? ' is-checked' : ''}`}>
                  <input
                    type="radio"
                    name="route"
                    checked={routeId === r.id}
                    onChange={() => setRouteId(r.id)}
                  />
                  <span className="cfg-route-head">
                    <span className="cfg-route-name">{r.name}</span>
                    <span className="cfg-route-factor">×{r.factor}</span>
                  </span>
                  <span className="cfg-route-period">周期 {r.period}</span>
                  <span className="cfg-route-desc">{r.desc}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 第四步 */}
          <div className="cfg-step">
            <h3 className="cfg-step-title">
              <span className="cfg-step-num">4</span>你的经济情况
            </h3>
            <p className="cfg-step-hint">这一档只影响估算金额，不影响交付内容。</p>
            <div className="cfg-options">
              {ECONOMY.map((e) => (
                <label key={e.id} className={`cfg-option${econId === e.id ? ' is-checked' : ''}`}>
                  <input
                    type="radio"
                    name="economy"
                    checked={econId === e.id}
                    onChange={() => setEconId(e.id)}
                  />
                  <span>{e.name}</span>
                </label>
              ))}
            </div>
            {econ.note ? <p className="cfg-econ-note">{econ.note}</p> : null}
          </div>

          {/* 结果区 */}
          <div className="cfg-result">
            <h3 className="cfg-result-title">估算</h3>

            {empty ? (
              <p className="cfg-empty">先勾选至少一类数据。</p>
            ) : (
              <>
                {routeWarning ? (
                  <p className="cfg-warn">
                    这几类还没有自动化方案：{unautomated.map((i) => i.name).join('、')}
                    。可以选「系统化」把它们做出来，或者先按手工处理。
                  </p>
                ) : null}

                <p className="cfg-summary-line">{summary}</p>

                <ul className="cfg-subtotals">
                  {rows.map(({ item, subtotal }) => (
                    <li key={item.id}>
                      <span>{item.name}</span>
                      <span className="cfg-subtotal">
                        ¥{subtotal}
                        {item.status === 'none' ? (
                          <em className="cfg-subtotal-note">（暂无方案，按系统化计价）</em>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="cfg-total">
                  约 <strong>¥{total}</strong>
                </p>
                <p className="cfg-total-note">
                  区间 ¥{low} 起，最终价格以咨询确认为准；勾选越多、类目越杂，单项单价会往下走。
                </p>

                <div className="cfg-blocks">
                  <div className="cfg-block">
                    <h4>交付周期</h4>
                    <p>{route.period}</p>
                  </div>
                  <div className="cfg-block">
                    <h4>你需要准备</h4>
                    <ul className="cfg-list">
                      {provides.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="cfg-block">
                    <h4>你会拿到</h4>
                    <ul className="cfg-list">
                      {DELIVERABLES.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="cfg-actions">
                  <a className="btn btn-primary" href={mailtoHref}>
                    把这份清单发给我
                  </a>
                  <button type="button" className="btn btn-outline" onClick={handleCopy}>
                    {copied ? '已复制' : '复制清单'}
                  </button>
                </div>
              </>
            )}

            <p className="cfg-fineprint">
              上面的金额是按工作量估的建议价，不是最终报价：实际要看你导出的文件长什么样，咨询确认后才算数。
            </p>
          </div>
        </div>
      </section>

      {/* 成品长什么样 */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">成品长什么样</h2>
          <p className="section-desc">交付是一套能直接打开的文件夹，不是散装文件。</p>

          <div className="cfg-sample">
            <h3>目录树</h3>
            <pre className="cfg-tree">{`档案-2026/
├── 01-QQ空间/
│   ├── 相册-2011-高中/
│   └── 说说/
├── 02-微信/
│   ├── 文字记录/2019-2026/
│   └── 文件/
├── 03-相册/
├── 04-文档/
└── 99-清单/
    ├── 文件清单.csv
    └── 归档说明.md`}</pre>
          </div>

          <div className="cfg-sample">
            <h3>文件清单（样张）</h3>
            <div className="table-wrap">
              <table className="media-table cfg-table">
                <thead>
                  <tr>
                    <th>时间</th>
                    <th>来源</th>
                    <th>原文件名</th>
                    <th>归档后名字</th>
                    <th>大小</th>
                    <th>校验</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2011-06-08</td>
                    <td>QQ 空间相册</td>
                    <td>IMG_2211.jpg</td>
                    <td>01-QQ空间/相册-2011-高中/2011-06-08_合影_01.jpg</td>
                    <td>2.4 MB</td>
                    <td className="cfg-hash">sha256 9f2c…</td>
                  </tr>
                  <tr>
                    <td>2019-03-12</td>
                    <td>微信</td>
                    <td>4f2a1c.txt</td>
                    <td>02-微信/文字记录/2019/2019-03-12_家人_01.txt</td>
                    <td>18 KB</td>
                    <td className="cfg-hash">sha256 7b41…</td>
                  </tr>
                  <tr>
                    <td>2021-09-01</td>
                    <td>手机与相机相册</td>
                    <td>PXL_20210901_104233.jpg</td>
                    <td>03-相册/2021/2021-09-01_院子_01.jpg</td>
                    <td>4.1 MB</td>
                    <td className="cfg-hash">sha256 c0d8…</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="cfg-sample-note">表里是三行示例数据，不是真实档案。</p>
          </div>

          <div className="cfg-sample">
            <h3>检索效果（示例）</h3>
            <div className="cfg-search" aria-hidden="true">
              外婆
            </div>
            <ul className="cfg-search-hits">
              <li>微信 · 2019-03-12 · “外婆家后院那张照片你还有吗”</li>
              <li>QQ 空间说说 · 2013-07-21 · “在外婆家过暑假，蝉叫了一整夜”</li>
              <li>手机与相机相册 · 2021-09-01 · 备注“外婆家后院”</li>
            </ul>
            <p className="cfg-sample-note">以上是示例结果，用来说明搜索框和命中行长什么样。</p>
          </div>
        </div>
      </section>

      {/* 本地检索演示 */}
      <section className="section" id="demo">
        <div className="container">
          <h2 className="section-title">先试试本地检索</h2>
          <p className="section-desc">
            归档之后最常遇到的情况是：记得有过那么一句话、那么一张照片，就是找不到在哪。下面这个演示不用上传，导入你自己的文本或 JSON，在你自己的浏览器里直接搜。
          </p>
          <SearchDemo />
        </div>
      </section>

      {/* 隐私与边界 */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">做什么，不做什么</h2>
          <div className="two-col">
            <div className="panel">
              <h3>我们做什么</h3>
              <ul className="check-list">
                <li>协助你通过平台官方渠道导出本人数据，并规划整理结构。</li>
                <li>提供分类、命名、去重、完整性校验与备份介质建议。</li>
                <li>提供归档后的本地检索方案与使用说明。</li>
              </ul>
            </div>
            <div className="panel panel-warn">
              <h3>我们不做什么</h3>
              <ul className="cross-list">
                <li>不提供代登录、账号密码托管、验证码代收。</li>
                <li>不提供破解、绕过平台限制、自动抓取或导出他人数据的能力。</li>
                <li>不承诺账号可继承、可恢复或平台一定允许导出。</li>
              </ul>
            </div>
          </div>
          <div className="principle">
            <h3>备份建议：3-2-1 原则</h3>
            <div className="principle-grid">
              {BACKUP_PRINCIPLE.map((p) => (
                <div className="principle-item" key={p.num}>
                  <span className="principle-num">{p.num}</span>
                  <div>
                    <strong>{p.title}</strong>
                    <p>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container cta-inner">
          <h2>不确定能不能做？花 50 元问一次。</h2>
          <div className="hero-actions">
            <Link to="/pricing#consult" className="btn btn-light">
              预约咨询
            </Link>
            <Link to="/pricing" className="btn btn-outline-light">
              看定价
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
