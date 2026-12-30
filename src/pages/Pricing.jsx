import { Link } from 'react-router-dom'
import {
  CONTACT,
  PACKAGES,
  STORAGE_MEDIA,
  FAQS,
  DISCLAIMER
} from '../data/content.js'

function jdSearchUrl(keyword) {
  return `https://search.jd.com/Search?keyword=${encodeURIComponent(keyword)}`
}

export default function Pricing() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">定价与服务</p>
          <h1>长生存档 · 定价</h1>
          <p className="section-desc">
            价格只对应长生存档这一项服务。套餐金额暂未定，要看你数据量、导出难度和交付形式；咨询费固定
            <strong> ¥{CONTACT.consultPrice}/次</strong>，不含实际整理。
          </p>
        </div>
      </section>

      {/* 咨询 */}
      <section className="section" id="consult">
        <div className="container">
          <div className="consult-card">
            <div className="consult-main">
              <span className="tag tag-hot">1 对 1 需求咨询</span>
              <h2>¥{CONTACT.consultPrice} <small>/ 次</small></h2>
              <p>
                聊清楚三件事：你的数据是什么类型、大概多大量、平台能不能导出；你希望最后拿到什么（目录结构、检索方式、备份介质）；以及这活要多少钱、要多久。
              </p>
              <ul className="check-list">
                <li>确认 QQ 相册 / 说说、微信记录等数据是否可导出、能导出哪些字段。</li>
                <li>判断归档范围、检索需求与备份方案。</li>
                <li>明确后续套餐价格、周期与交付物。</li>
              </ul>
            </div>
            <div className="consult-side">
              <p className="consult-note">
                联系方式：{CONTACT.wechat}
                <br />
                邮箱：{CONTACT.email}
              </p>
              <a
                className="btn btn-primary btn-block"
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('数据归档需求咨询')}`}
              >
                发邮件预约咨询
              </a>
              <p className="form-hint">
                联系方式为占位，请替换为真实渠道；咨询前请勿发送账号密码、验证码或完整隐私数据。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 套餐占位 */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">按平台 / 数据类型的归档套餐</h2>
          <p className="section-desc">
            金额还没定。同一类数据，照片两千张和两万张不是一回事，含不含视频、要不要结构化字段，价格差很多。
          </p>
          <div className="card-grid pricing-grid">
            {PACKAGES.map((p) => (
              <article className="card price-card" key={p.id}>
                <h3>{p.name}</h3>
                <p className="price">{p.price}</p>
                <p className="price-scope">{p.scope}</p>
                <p className="price-note">{p.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 存储介质 */}
      <section className="section" id="media">
        <div className="container">
          <h2 className="section-title">存储介质选购建议</h2>
          <p className="section-desc">
            只给选型建议，不挂商品、不标实时价。点「京东搜索」自己比价，下单前核对容量、接口和质保。
          </p>
          <div className="table-wrap">
            <table className="media-table">
              <thead>
                <tr>
                  <th>介质</th>
                  <th>适合场景</th>
                  <th>容量建议</th>
                  <th>注意事项</th>
                  <th>京东搜索</th>
                </tr>
              </thead>
              <tbody>
                {STORAGE_MEDIA.map((m) => (
                  <tr key={m.keyword}>
                    <td>
                      <strong>{m.name}</strong>
                    </td>
                    <td>{m.scene}</td>
                    <td>{m.capacity}</td>
                    <td>{m.tips}</td>
                    <td>
                      <a
                        className="btn btn-outline btn-sm"
                        href={jdSearchUrl(m.keyword)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        搜索「{m.keyword}」
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="principle">
            <h3>无论选哪种介质，都建议遵循 3-2-1 备份原则</h3>
            <div className="principle-grid">
              <div className="principle-item">
                <span className="principle-num">3</span>
                <div>
                  <strong>3 份副本</strong>
                  <p>原始数据加至少两份备份。</p>
                </div>
              </div>
              <div className="principle-item">
                <span className="principle-num">2</span>
                <div>
                  <strong>2 种介质</strong>
                  <p>例如硬盘与移动硬盘，避免同一介质故障同时丢失。</p>
                </div>
              </div>
              <div className="principle-item">
                <span className="principle-num">1</span>
                <div>
                  <strong>1 份异地</strong>
                  <p>至少一份保存在不同地点，防范意外。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt" id="faq">
        <div className="container">
          <h2 className="section-title">常见问题</h2>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <details className="faq-item" key={i}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="disclaimer">{DISCLAIMER}</p>
          <div className="cta-band cta-band-inline">
            <div className="container cta-inner">
              <h2>还有疑问？先预约一次 50 元咨询。</h2>
              <Link to="/pricing#consult" className="btn btn-light">
                查看咨询方式
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
