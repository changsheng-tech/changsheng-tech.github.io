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
          <h1>你的数据归你，我们只负责整理。</h1>
          <p className="hero-sub">
            目前只有一项服务：把你从 QQ、微信、相册里导出的资料，整理成一份自己保管、自己查的档案。别的以后再说。
          </p>
          <div className="hero-actions">
            <Link to={{ pathname: '/', hash: '#service' }} className="btn btn-primary">
              看看这项服务
            </Link>
            <Link to="/pricing" className="btn btn-outline">
              看价格
            </Link>
          </div>
          <ul className="hero-badges">
            <li>只处理你本人导出的数据</li>
            <li>不代登录 · 不要密码</li>
            <li>检索演示只在你浏览器里跑</li>
          </ul>
        </div>
      </section>

      {/* 我们的服务 */}
      <section className="section section-alt" id="service">
        <div className="container">
          <h2 className="section-title">目前只有一项服务</h2>
          <article className="card service-card">
            <div className="service-head">
              <h3>长生存档</h3>
              <ul className="service-tags">
                <li className="tag tag-service">收集</li>
                <li className="tag tag-service">归档</li>
                <li className="tag tag-service">检索</li>
              </ul>
            </div>
            <p>
              把你导出的照片、聊天记录、文档，按时间和来源收拾成一套目录，附一份清单和说明。整理完再做全文检索：输入关键词，翻回具体那一句、那一张。人去世以后家属整理留下的账号数据，也走这套流程。
            </p>
          </article>
          <p className="service-note">第二项服务还没定，定了就写这页。</p>
        </div>
      </section>

      {/* 支持的数据类型 */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">长生存档支持的数据</h2>
          <p className="section-desc">
            第一版先覆盖这四类。具体能导出哪些字段，取决于平台后台给你什么——平台不给的，谁都拿不到。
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
          <p className="section-desc">先聊清楚能不能做、大概多少钱；然后你自己去平台导出；导出之后，整理、检索、备份这些活我来干。</p>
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
          <h2>不确定数据能不能导出？先花 50 元做一次需求咨询。</h2>
          <p>先判断能不能做、工作量多大、怎么交付，再决定要不要开始。</p>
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
