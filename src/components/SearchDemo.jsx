import { useMemo, useRef, useState } from 'react'

// 将 JSON 展开为「路径 + 文本」的记录，便于关键词匹配
function flattenJson(obj, prefix = '', out = []) {
  if (obj === null || obj === undefined) return out
  if (typeof obj !== 'object') {
    out.push({ path: prefix || '(根)', text: String(obj) })
    return out
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, i) => flattenJson(item, `${prefix}[${i}]`, out))
    return out
  }
  Object.entries(obj).forEach(([key, value]) => {
    flattenJson(value, prefix ? `${prefix}.${key}` : key, out)
  })
  return out
}

function parseFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const raw = String(reader.result || '')
      const records = []
      const lower = file.name.toLowerCase()
      if (lower.endsWith('.json')) {
        try {
          const data = JSON.parse(raw)
          flattenJson(data).forEach((r) => {
            records.push({ file: file.name, path: r.path, text: r.text })
          })
        } catch (e) {
          // JSON 解析失败时退化为按行文本处理
          raw.split(/\r?\n/).forEach((line, i) => {
            if (line.trim()) records.push({ file: file.name, path: `第 ${i + 1} 行`, text: line })
          })
        }
      } else {
        raw.split(/\r?\n/).forEach((line, i) => {
          if (line.trim()) records.push({ file: file.name, path: `第 ${i + 1} 行`, text: line })
        })
      }
      resolve(records)
    }
    reader.onerror = () => reject(reader.error)
    reader.readAsText(file, 'utf-8')
  })
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function Highlight({ text, keyword }) {
  if (!keyword) return <>{text}</>
  const parts = text.split(new RegExp(`(${escapeRegExp(keyword)})`, 'gi'))
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === keyword.toLowerCase() ? (
          <mark key={i}>{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  )
}

const MAX_RESULTS = 100

export default function SearchDemo() {
  const [records, setRecords] = useState([])
  const [keyword, setKeyword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [pasteText, setPasteText] = useState('')
  const inputRef = useRef(null)

  const handleFiles = async (fileList) => {
    setError('')
    setBusy(true)
    try {
      const all = []
      for (const file of Array.from(fileList)) {
        // 仅在浏览器本地读取，不发起任何网络请求
        const parsed = await parseFile(file)
        all.push(...parsed)
      }
      setRecords((prev) => [...prev, ...all])
    } catch (e) {
      setError('文件读取失败，请确认是 UTF-8 编码的文本或 JSON 文件。')
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  const addPasted = () => {
    const text = pasteText.trim()
    if (!text) return
    const lines = text.split(/\r?\n/).filter((l) => l.trim())
    setRecords((prev) => [
      ...prev,
      ...lines.map((line, i) => ({ file: '粘贴文本', path: `第 ${i + 1} 行`, text: line }))
    ])
    setPasteText('')
  }

  const results = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    if (!kw) return []
    return records
      .filter((r) => r.text.toLowerCase().includes(kw))
      .slice(0, MAX_RESULTS)
  }, [records, keyword])

  const matchedCount = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    if (!kw) return 0
    return records.filter((r) => r.text.toLowerCase().includes(kw)).length
  }, [records, keyword])

  const clearAll = () => {
    setRecords([])
    setKeyword('')
    setError('')
  }

  return (
    <div className="demo-card">
      <div className="demo-banner">
        <span className="tag tag-demo">演示原型</span>
        <p>
          以下检索完全在你的浏览器本地运行，文件不会上传到任何服务器。仅支持文本 / JSON 的简单关键词匹配，
          不是正式的全文检索引擎；正式的「便查服务」形态与交付方式待确认。
        </p>
      </div>

      <div className="demo-upload">
        <label className="dropzone" htmlFor="demo-file">
          <input
            id="demo-file"
            ref={inputRef}
            type="file"
            multiple
            accept=".txt,.md,.csv,.json,.log"
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
          />
          <strong>{busy ? '正在解析…' : '点击选择或拖入文本 / JSON 文件'}</strong>
          <span>支持 .txt / .md / .csv / .json / .log，可多选</span>
        </label>
        <div className="demo-paste">
          <textarea
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder="也可以直接粘贴一段文本，点击「加入检索」"
            rows={3}
          />
          <button type="button" className="btn btn-ghost btn-sm" onClick={addPasted}>
            加入检索
          </button>
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="demo-search-row">
        <input
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="输入关键词，例如：照片、转账、约定…"
          aria-label="检索关键词"
        />
        {records.length > 0 && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={clearAll}>
            清空数据
          </button>
        )}
      </div>

      <div className="demo-meta">
        {records.length > 0 && (
          <span>
            已载入 {records.length} 条记录
            {keyword.trim() && `，命中 ${matchedCount} 条${matchedCount > MAX_RESULTS ? `（仅展示前 ${MAX_RESULTS} 条）` : ''}`}
          </span>
        )}
        {records.length === 0 && <span>尚未载入数据。</span>}
      </div>

      {keyword.trim() && (
        <ul className="demo-results">
          {results.length === 0 && <li className="demo-empty">没有匹配的记录。</li>}
          {results.map((r, i) => (
            <li key={`${r.file}-${r.path}-${i}`}>
              <div className="result-head">
                <span className="result-file">{r.file}</span>
                <span className="result-path">{r.path}</span>
              </div>
              <p className="result-text">
                <Highlight text={r.text} keyword={keyword.trim()} />
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
