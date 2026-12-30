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
          <p className="section-desc">以下价格仅针对「长生存档」这一个服务。</p>
          <p className="section-desc">
            以下套餐价格为占位，需根据数据量、导出难度与交付形式确认后填写。咨询费为固定的
            <strong> ¥{CONTACT.consultPrice}/次</strong>，咨询不包含实际整理操作。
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
                沟通你的数据类型、大致规模、官方导出可行性、希望的交付形式（目录结构、检索方式、备份介质等），
                并给出对应报价与工作量预估。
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
            价格待确认。最终报价取决于数据量、文件数量、是否需要视频处理、结构化字段与检索交付形式。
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
          <p className="placeholder-note">
            说明：本页不展示未经确认的具体金额、案例、数据量或成功率；确认定价后可直接替换
            <code>src/data/content.js</code> 中的占位文本。
          </p>
        </div>
      </section>

      {/* 存储介质 */}
      <section className="section" id="media">
        <div className="container">
          <h2 className="section-title">存储介质选购建议</h2>
          <p className="section-desc">
            以下仅为选型建议，不展示实时价格、不绑定具体商品。点击「京东搜索」可自行比价；
            购买前请核对容量、接口、质保与评价。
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
