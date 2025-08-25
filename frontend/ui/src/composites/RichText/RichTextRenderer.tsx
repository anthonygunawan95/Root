// RichTextRenderer.tsx
// @ts-nocheck
import React, { useMemo } from 'react'
import { generateHTML } from '@tiptap/core'
import type { JSONContent } from '@tiptap/core'

import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import { TaskItem, TaskList } from '@tiptap/extension-list' // or the packages you actually use
import TextAlign from '@tiptap/extension-text-align'
import Typography from '@tiptap/extension-typography'
import Highlight from '@tiptap/extension-highlight'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import Underline from '@tiptap/extension-underline'

type Props = {
  content: JSONContent | string | null | undefined
  className?: string
}

export function RichTextRenderer({ content, className }: Props) {
  if (!content) return null

  // If you sometimes store HTML strings already:
  const isHtmlString =
    typeof content === 'string' && content.trim().startsWith('<')
  const html = useMemo(() => {
    if (isHtmlString) return content as string
    try {
      return generateHTML(content as JSONContent, [
        StarterKit.configure({
          horizontalRule: false,
          link: { openOnClick: false, enableClickSelection: true },
        }),
        TextAlign.configure({ types: ['heading', 'paragraph'] }),
        TaskList,
        TaskItem.configure({ nested: true }),
        Highlight.configure({ multicolor: true }),
        Image,
        Typography,
        Superscript,
        Underline,
        Subscript,
        // No Placeholder / Selection in render
      ])
    } catch {
      return '' // fallback
    }
  }, [content, isHtmlString])

  if (!html) return null
  return (
    <div
      className={className ?? 'prose max-w-none dark:prose-invert'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
