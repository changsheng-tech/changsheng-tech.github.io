import { Link } from 'react-router-dom'
import { DISCLAIMER } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <strong>长生</strong>
            <p>做个人数字资料的整理、归档和检索。数据由你本人从平台导出，我们不代登录，也不要你的密码。</p>
          </div>
          <div className="footer-links">
            <strong>页面</strong>
            <Link to="/">首页</Link>
            <Link to="/archive">长生存档</Link>
            <Link to="/pricing">定价</Link>
            <Link to="/pricing#faq">常见问题</Link>
          </div>
        </div>
        <p className="disclaimer">{DISCLAIMER}</p>
        <p className="copyright">© {new Date().getFullYear()} 长生科技</p>
      </div>
    </footer>
  )
}
