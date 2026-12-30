import { Link } from 'react-router-dom'
import SearchDemo from '../components/SearchDemo.jsx'
import { DATA_TYPES, PROCESS_STEPS, BACKUP_PRINCIPLE } from '../data/content.js'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">长生科技</p>
          <h1>把普通人的数字生活，长期地照顾好。</h1>
          <p className="hero-sub">
            第一个服务「长生存档」：把你散在 QQ 空间、微信、相册里的数字资产收拢、归档、随时可查。以后还会有别的服务，都会长在这里。
          </p>
          <div className="hero-actions">
            <Link to={{ pathname: '/', hash: '#service' }} className="btn btn-primary">
              了解长生存档
            </Link>
            <Link to="/pricing" className="btn btn-outline">
              查看定价
            </Link>
          </div>
          <ul className="hero-badges">
            <li>仅处理本人合法导出的数据</li>
            <li>不代登录 · 不托管密码</li>
            <li>演示检索纯本地运行</li>
          </ul>
        </div>
      </section>

      {/* 我们的服务 */}
      <section className="section section-alt" id="service">
        <div className="container">
          <h2 className="section-title">我们的服务</h2>
          <article className="card service-card">
            <div className="service-head">
              <h3>长生存档</h3>
              <ul className="service-tags">
                <li className="tag tag-service">
                  归仓<em>收集</em>
                </li>
                <li className="tag tag-service">
                  存档<em>归档</em>
                </li>
                <li className="tag tag-service">
                  便查<em>检索</em>
                </li>
              </ul>
            </div>
            <p>
              把你在各平台的数字资产收拢成一份完整档案，本地全文检索，关键词、时间、人物都能找到。也用于数字遗产的整理与交接。
            </p>
          </article>
          <p className="service-note">更多服务在准备中，会先在这里发布。</p>
        </div>
      </section>

      {/* 支持的数据类型 */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">长生存档支持的数据</h2>
          <p className="section-desc">
            以下为第一版规划覆盖的类型。实际可导出的字段与完整性，以各平台官方功能为准；未列出的平台可在咨询时确认。
          </p>
          <div className="card-grid">
            {DATA_TYPES.map((item) => (
              <article className="card" key={item.title}>
                <div className="card-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 服务流程 */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">长生存档怎么交付</h2>
          <p className="section-desc">先确认可行性与报价，再由你本人完成官方导出，最后进入整理、检索与备份。</p>
          <ol className="steps">
            {PROCESS_STEPS.map((s) => (
              <li className="step" key={s.step}>
                <span className="step-num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 便查演示 */}
      <section className="section" id="demo">
        <div className="container">
          <h2 className="section-title">便查服务：先体验本地检索</h2>
          <p className="section-desc">
            归档之后，最常见的需求是「记得有过某句话、某张照片，但找不到在哪」。下面是一个可直接试用的
            纯前端演示：导入你自己的文本或 JSON，在浏览器内完成关键词匹配。
          </p>
          <SearchDemo />
        </div>
      </section>

      {/* 隐私与边界 */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">隐私、合规与边界</h2>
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
          <h2>不确定数据能不能导出？先花 50 元做一次需求咨询。</h2>
          <p>我们会帮你判断数据类型、导出可行性、整理工作量与交付形式，再决定是否开始。</p>
          <div className="hero-actions">
            <Link to="/pricing#consult" className="btn btn-light">
              预约 1 对 1 咨询
            </Link>
            <Link to="/pricing" className="btn btn-outline-light">
              查看套餐与介质建议
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
