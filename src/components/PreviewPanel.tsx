'use client'

import { useEffect, useState } from 'react'
import { runCode } from '@/lib/runner'
import type { Trail } from '@/lib/types'

interface PreviewPanelProps {
  code: string
  trail: Trail
}

const SANDBOX_ATTRS = 'allow-scripts allow-same-origin'

export default function PreviewPanel({ code, trail }: PreviewPanelProps) {
  const [loading, setLoading] = useState(true)
  const [srcDoc, setSrcDoc] = useState('')

  useEffect(() => {
    setLoading(true)
    setSrcDoc(runCode(code, trail))
  }, [code, trail])

  return (
    <div className="relative border border-accent rounded-lg overflow-hidden" style={{ height: '400px', backgroundColor: '#fff' }}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white">
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '3px solid #e2e8f0',
              borderTopColor: '#f59e0b',
              animation: 'wk-spin 0.7s linear infinite'
            }}
          />
        </div>
      )}
      <iframe
        title="preview"
        srcDoc={srcDoc}
        sandbox={SANDBOX_ATTRS}
        onLoad={() => setLoading(false)}
        style={{ width: '100%', height: '100%', border: 'none' }}
      />
    </div>
  )
}
