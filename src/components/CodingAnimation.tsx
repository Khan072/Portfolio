import { useEffect, useRef, useState } from 'react'

const CODE_LINES = [
  { text: "// 🚀 Building Hospital Management API", color: '#6a9955' },
  { text: "const express = require('express')", color: '#9cdcfe' },
  { text: "const mongoose = require('mongoose')", color: '#9cdcfe' },
  { text: "", color: '' },
  { text: "// Patient Schema", color: '#6a9955' },
  { text: "const patientSchema = new mongoose.Schema({", color: '#dcdcaa' },
  { text: "  name:   { type: String, required: true },", color: '#9cdcfe' },
  { text: "  age:    { type: Number },", color: '#9cdcfe' },
  { text: "  doctor: { type: String },", color: '#9cdcfe' },
  { text: "  status: { type: String, default: 'Active' }", color: '#9cdcfe' },
  { text: "})", color: '#dcdcaa' },
  { text: "", color: '' },
  { text: "// GET all patients", color: '#6a9955' },
  { text: "app.get('/api/patients', async (req, res) => {", color: '#dcdcaa' },
  { text: "  const patients = await Patient.find()", color: '#4ec9b0' },
  { text: "  res.json({ success: true, data: patients })", color: '#ce9178' },
  { text: "})", color: '#dcdcaa' },
  { text: "", color: '' },
  { text: "// POST new appointment", color: '#6a9955' },
  { text: "app.post('/api/appointments', async (req, res) => {", color: '#dcdcaa' },
  { text: "  const appt = new Appointment(req.body)", color: '#4ec9b0' },
  { text: "  await appt.save()", color: '#4ec9b0' },
  { text: "  res.status(201).json({ success: true })", color: '#ce9178' },
  { text: "})", color: '#dcdcaa' },
]

export default function CodingAnimation() {
  const [visibleLines, setVisibleLines] = useState<{ text: string; color: string; typed: string }[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  // Blinking cursor
  useEffect(() => {
    const id = setInterval(() => setShowCursor(p => !p), 530)
    return () => clearInterval(id)
  }, [])

  // Typing effect
  useEffect(() => {
    if (currentLine >= CODE_LINES.length) {
      // Restart after a pause
      const restart = setTimeout(() => {
        setVisibleLines([])
        setCurrentLine(0)
        setCurrentChar(0)
      }, 3000)
      return () => clearTimeout(restart)
    }

    const line = CODE_LINES[currentLine]

    if (line.text === '') {
      // Empty line — push immediately
      const t = setTimeout(() => {
        setVisibleLines(prev => [...prev, { ...line, typed: '' }])
        setCurrentLine(l => l + 1)
        setCurrentChar(0)
      }, 80)
      return () => clearTimeout(t)
    }

    if (currentChar < line.text.length) {
      const speed = line.text.startsWith('//') ? 30 : 22
      const t = setTimeout(() => {
        setVisibleLines(prev => {
          const updated = [...prev]
          if (updated.length <= currentLine) {
            updated.push({ ...line, typed: line.text[currentChar] })
          } else {
            updated[currentLine] = { ...line, typed: line.text.slice(0, currentChar + 1) }
          }
          return updated
        })
        setCurrentChar(c => c + 1)
      }, speed)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setCurrentLine(l => l + 1)
        setCurrentChar(0)
      }, 60)
      return () => clearTimeout(t)
    }
  }, [currentLine, currentChar])

  // Auto scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [visibleLines])

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#1e1e2e',
      borderRadius: 'inherit',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
    }}>
      {/* Editor title bar */}
      <div style={{
        background: '#181825',
        padding: '8px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57', display: 'block' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#febc2e', display: 'block' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840', display: 'block' }} />
        </div>
        <span style={{ color: '#6c7086', fontSize: '0.72rem', marginLeft: '8px' }}>
          server.js — Hospital Management API
        </span>
      </div>

      {/* Tab bar */}
      <div style={{
        background: '#181825',
        display: 'flex',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        flexShrink: 0,
      }}>
        <div style={{
          padding: '5px 16px',
          fontSize: '0.72rem',
          color: '#cdd6f4',
          background: '#1e1e2e',
          borderTop: '2px solid #6366f1',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}>
          📄 server.js
        </div>
        <div style={{
          padding: '5px 16px',
          fontSize: '0.72rem',
          color: '#585b70',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}>
          📄 schema.js
        </div>
      </div>

      {/* Code area */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          overflowY: 'hidden',
          padding: '12px 0',
        }}
      >
        {visibleLines.map((line, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              minHeight: '1.55em',
              fontSize: '0.72rem',
              lineHeight: '1.55',
            }}
          >
            {/* Line number */}
            <span style={{
              minWidth: '32px',
              textAlign: 'right',
              paddingRight: '12px',
              color: '#45475a',
              userSelect: 'none',
              flexShrink: 0,
            }}>
              {i + 1}
            </span>

            {/* Code content */}
            <span style={{ color: line.color || '#cdd6f4', whiteSpace: 'pre' }}>
              {line.typed}
              {/* Cursor only on last line */}
              {i === visibleLines.length - 1 && (
                <span style={{
                  display: 'inline-block',
                  width: '2px',
                  height: '0.9em',
                  background: showCursor ? '#a5b4fc' : 'transparent',
                  marginLeft: '1px',
                  verticalAlign: 'text-bottom',
                  transition: 'background 0.1s',
                }} />
              )}
            </span>
          </div>
        ))}
      </div>

      {/* Status bar */}
      <div style={{
        background: '#6366f1',
        padding: '3px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        flexShrink: 0,
      }}>
        <span style={{ fontSize: '0.65rem', color: '#fff', fontWeight: 600 }}>⎇ main</span>
        <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.8)' }}>JavaScript</span>
        <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.8)', marginLeft: 'auto' }}>Ln {visibleLines.length}</span>
      </div>
    </div>
  )
}
