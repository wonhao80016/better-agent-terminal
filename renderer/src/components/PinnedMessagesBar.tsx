import { useState } from 'react'
import type { TFunction } from 'i18next'

const COLLAPSED_STORAGE_KEY = 'bat-pinned-messages-collapsed'

interface PinnedMessage {
  id: string
  content: string
}

interface PinnedMessagesBarProps {
  messages: readonly PinnedMessage[]
  onSelect: (id: string) => void
  t: TFunction
}

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(COLLAPSED_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function PinnedMessagesBar({ messages, onSelect, t }: PinnedMessagesBarProps) {
  const [collapsed, setCollapsed] = useState(readCollapsed)

  if (messages.length === 0) return null

  const toggle = () => {
    setCollapsed(prev => {
      const next = !prev
      try {
        localStorage.setItem(COLLAPSED_STORAGE_KEY, next ? '1' : '0')
      } catch {
        // Storage may be unavailable; the toggle still works for this session.
      }
      return next
    })
  }

  const visible = collapsed ? messages.slice(-1) : messages
  const hiddenCount = messages.length - visible.length

  return (
    <div className="claude-pinned-messages">
      <div className="claude-pinned-list">
        {visible.map(msg => (
          <div key={msg.id} className="claude-pinned-item" onClick={() => onSelect(msg.id)}>
            <span className="claude-pinned-dot" />
            <span className="claude-pinned-text">{msg.content}</span>
            {hiddenCount > 0 && <span className="claude-pinned-more">+{hiddenCount}</span>}
          </div>
        ))}
      </div>
      <button
        className="claude-agent-tree-btn claude-pinned-toggle"
        onClick={toggle}
        title={collapsed ? t('claude.pinnedExpand') : t('claude.pinnedCollapse')}
      >{collapsed ? '▸' : '▾'}</button>
    </div>
  )
}
