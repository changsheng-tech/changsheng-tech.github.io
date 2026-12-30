import { Link } from 'react-router-dom'
import { DISCLAIMER } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <strong>长生</strong>
            <p>个人数据备份、整理与数字遗产归档咨询。数据由你本人通过官方渠道导出，我们不代登录、不托管密码。</p>
          </div>
          <div className="footer-links">
            <strong>页面</strong>
            <Link to="/">首页</Link>
            <Link to="/pricing">定价与服务</Link>
            <Link to="/pricing#faq">常见问题</Link>
          </div>
        </div>
        <p className="disclaimer">{DISCLAIMER}</p>
        <p className="copyright">© {new Date().getFullYear()} 长生科技 · 个人数据存档与数字遗产整理</p>
      </div>
    </footer>
  )
}
