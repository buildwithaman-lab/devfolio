import { useEffect, useRef, useState } from 'react'

/* ── Code lines to "type" ── */
const CODE_LINES = [
  { text: 'import React from "react";', delay: 40 },
  { text: 'import { motion } from "framer-motion";', delay: 35 },
  { text: '', delay: 200 },
  { text: 'const Portfolio = () => {', delay: 38 },
  { text: '  const [projects, setProjects] = useState([]);', delay: 30 },
  { text: '  const [loading, setLoading] = useState(true);', delay: 30 },
  { text: '', delay: 180 },
  { text: '  useEffect(() => {', delay: 36 },
  { text: '    fetchProjects().then(data => {', delay: 32 },
  { text: '      setProjects(data);', delay: 28 },
  { text: '      setLoading(false);', delay: 28 },
  { text: '    });', delay: 40 },
  { text: '  }, []);', delay: 40 },
  { text: '', delay: 180 },
  { text: '  return (', delay: 36 },
  { text: '    <motion.div', delay: 32 },
  { text: '      initial={{ opacity: 0 }}', delay: 30 },
  { text: '      animate={{ opacity: 1 }}', delay: 30 },
  { text: '      className="portfolio-grid"', delay: 30 },
  { text: '    >', delay: 40 },
  { text: '      {projects.map(project => (', delay: 30 },
  { text: '        <ProjectCard', delay: 32 },
  { text: '          key={project.id}', delay: 30 },
  { text: '          title={project.title}', delay: 28 },
  { text: '          tech={project.stack}', delay: 28 },
  { text: '          link={project.url}', delay: 28 },
  { text: '        />', delay: 34 },
  { text: '      ))}', delay: 40 },
  { text: '    </motion.div>', delay: 34 },
  { text: '  );', delay: 40 },
  { text: '};', delay: 40 },
  { text: '', delay: 180 },
  { text: 'export default Portfolio;', delay: 36 },
]

/* ── Syntax highlighting (token-based) ── */
function highlightLine(raw) {
  if (!raw) return <span>&nbsp;</span>

  const keywords = /\b(import|from|const|let|var|return|export|default|useEffect|useState|if|else|true|false|null|undefined|new|function|async|await|class|extends|this)\b/g
  const strings = /("[^"]*"|'[^']*'|`[^`]*`)/g
  const jsx = /(<\/?[A-Za-z][A-Za-z0-9.]*|\/?>)/g
  const braces = /([{}()[\]])/g
  const arrows = /(=>)/g
  const comments = /(\/\/.*$)/g
  const methods = /\.([a-zA-Z_]\w*)\s*\(/g

  let html = raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  html = html.replace(comments, '<span class="ht--comment">$1</span>')
  html = html.replace(strings, '<span class="ht--string">$1</span>')
  html = html.replace(keywords, '<span class="ht--keyword">$1</span>')
  html = html.replace(/(&lt;\/?[A-Za-z][A-Za-z0-9.]*)/g, '<span class="ht--jsx">$1</span>')
  html = html.replace(/(\/&gt;|&gt;)/g, '<span class="ht--jsx">$1</span>')
  html = html.replace(arrows, '<span class="ht--arrow">$1</span>')
  html = html.replace(braces, '<span class="ht--brace">$1</span>')

  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

export default function HeroTerminal() {
  const [lines, setLines] = useState([])       // { text: string, complete: bool }
  const [currentLine, setCurrentLine] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const bodyRef = useRef(null)
  const mounted = useRef(true)

  /* Auto-scroll terminal body to bottom */
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines, charIndex])

  /* Typing engine */
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  useEffect(() => {
    if (currentLine >= CODE_LINES.length) {
      // loop: restart after pause
      const t = setTimeout(() => {
        if (!mounted.current) return
        setLines([])
        setCurrentLine(0)
        setCharIndex(0)
      }, 3200)
      return () => clearTimeout(t)
    }

    const line = CODE_LINES[currentLine]

    if (line.text === '') {
      // empty line — just push and move on
      const t = setTimeout(() => {
        if (!mounted.current) return
        setLines(prev => [...prev, { text: '', complete: true }])
        setCurrentLine(prev => prev + 1)
        setCharIndex(0)
      }, line.delay)
      return () => clearTimeout(t)
    }

    if (charIndex >= line.text.length) {
      // finished typing this line → commit & next
      const t = setTimeout(() => {
        if (!mounted.current) return
        setLines(prev => {
          const copy = [...prev]
          copy[copy.length - 1] = { text: line.text, complete: true }
          return copy
        })
        setCurrentLine(prev => prev + 1)
        setCharIndex(0)
      }, 60)
      return () => clearTimeout(t)
    }

    if (charIndex === 0) {
      // first char — push a new incomplete line
      setLines(prev => [...prev, { text: '', complete: false }])
    }

    const t = setTimeout(() => {
      if (!mounted.current) return
      const partial = line.text.slice(0, charIndex + 1)
      setLines(prev => {
        const copy = [...prev]
        copy[copy.length - 1] = { text: partial, complete: false }
        return copy
      })
      setCharIndex(prev => prev + 1)
    }, line.delay + Math.random() * 22)

    return () => clearTimeout(t)
  }, [currentLine, charIndex])

  return (
    <div className="hero-terminal-3d">
      {/* Ambient glow behind terminal */}
      <div className="hero-terminal-3d__glow hero-terminal-3d__glow--pink" />
      <div className="hero-terminal-3d__glow hero-terminal-3d__glow--cyan" />

      <div className="hero-terminal-3d__card">
        {/* Chrome bar */}
        <div className="hero-terminal-3d__chrome">
          <div className="hero-terminal-3d__dots">
            <span className="hero-terminal-3d__dot hero-terminal-3d__dot--red" />
            <span className="hero-terminal-3d__dot hero-terminal-3d__dot--yellow" />
            <span className="hero-terminal-3d__dot hero-terminal-3d__dot--green" />
          </div>
          <span className="hero-terminal-3d__file">Portfolio.jsx</span>
          <div className="hero-terminal-3d__chrome-right">
            <span className="hero-terminal-3d__badge">JSX</span>
          </div>
        </div>

        {/* Terminal body */}
        <div ref={bodyRef} className="hero-terminal-3d__body">
          {lines.map((line, i) => (
            <div key={i} className="hero-terminal-3d__line">
              <span className="hero-terminal-3d__ln">{i + 1}</span>
              <span className="hero-terminal-3d__code">
                {highlightLine(line.text)}
                {!line.complete && (
                  <span className="hero-terminal-3d__cursor" />
                )}
              </span>
            </div>
          ))}
        </div>

        {/* Status bar */}
        <div className="hero-terminal-3d__status">
          <div className="hero-terminal-3d__status-left">
            <span className="hero-terminal-3d__status-dot" />
            <span>LIVE</span>
          </div>
          <span>React · UTF-8 · LF</span>
          <span>Ln {lines.length}, Col {charIndex}</span>
        </div>
      </div>

      {/* Reflection */}
      <div className="hero-terminal-3d__reflection" />
    </div>
  )
}
