import { Link } from 'react-router-dom'
import { WHY_POINTS, VISION } from '../data/content.js'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">长生科技</p>
          <h1>账号是你的，数据不一定是你的。</h1>
          <p className="hero-sub">
            平台会关停、会改规则、会清数据。关的那天，你存在上面的照片和文字就没了。长生科技做的事是：把这些东西拿回你自己手里，存成一份能打开、能查、能传下去的档案。
          </p>
          <div className="hero-actions">
            <Link to="/archive" className="btn btn-primary">
              看看数据归档
            </Link>
            <Link to="/pricing#consult" className="btn btn-outline">
              50 元问一次
            </Link>
          </div>
          <ul className="hero-badges">
            <li>只处理你本人导出的数据</li>
            <li>不代登录 · 不要密码</li>
            <li>检索演示只在你浏览器里跑</li>
          </ul>
        </div>
      </section>

      {/* 为什么做这件事 */}
      <section className="section" id="why">
        <div className="container">
          <h2 className="section-title">为什么做这件事</h2>
          <p className="section-desc">下面四件事都是真实发生过的，不是假设。</p>
          <ol className="why-list">
            {WHY_POINTS.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 现在在做的事 */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">现在在做的事</h2>
          <p className="section-desc">只有一件。</p>
          <article className="card service-card">
            <div className="service-head">
              <h3>数据归档</h3>
            </div>
            <p>
              把你从平台导出的数据整理成一套统一的目录，附一份清单和说明；整理完做本地全文检索，输入关键词能翻回那一句、那一张。数据整理好就交还给你，存在你自己的硬盘上。
            </p>
            <p className="service-note">不收走数据、不托管密码、不代登录。</p>
            <Link to="/archive" className="card-link">
              了解数据归档
            </Link>
          </article>
          <p className="service-note">做到能稳定交付、能交给你自己用，再谈第二件。</p>
        </div>
      </section>

      {/* 想做到什么 */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">想做到什么</h2>
          <div className="vision">
            <p className="vision-lead">{VISION.lead}</p>
            <ol className="vision-ladder">
              {VISION.items.map((item) => (
                <li key={item.word}>
                  <strong>{item.word}</strong>
                  <span className="vision-ladder-title">{item.title}</span>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
            <p className="vision-closer">{VISION.closer}</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container cta-inner">
          <h2>不确定你的数据能不能导出来？</h2>
          <p>花 50 元问一次，先判断能不能做、多大量、多少钱，再决定要不要开始。</p>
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
