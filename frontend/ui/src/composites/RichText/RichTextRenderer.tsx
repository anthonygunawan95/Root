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
import BulletList from '@tiptap/extension-bullet-list'
import OrderedList from '@tiptap/extension-ordered-list'
import ListItem from '@tiptap/extension-list-item'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'

type Props = {
  content: JSONContent | string | null | undefined
  className?: string
}

export function RichTextRenderer({ content, className }: Props) {
  if (!content) return null

  const isHtmlString =
    typeof content === 'string' && content.trim().startsWith('<')

  const html = useMemo(() => {
    if (isHtmlString) return content as string
    try {
      return generateHTML(content as JSONContent, [
        StarterKit.configure({
          // leave horizontalRule enabled to handle existing content
        }),
        TextAlign.configure({ types: ['heading', 'paragraph', 'listItem'] }),
        Highlight.configure({ multicolor: true }),
        Image,
        Typography,
        Superscript,
        Underline,
        Subscript,
        BulletList.configure({
          HTMLAttributes: { class: 'list-disc pl-6 my-2' },
          keepMarks: true,
          keepAttributes: true,
        }),
        OrderedList.configure({
          HTMLAttributes: { class: 'list-decimal pl-6 my-2' },
          keepMarks: true,
          keepAttributes: true,
        }),
        ListItem.configure({ HTMLAttributes: { class: 'my-1' } }),
        TaskList.configure({
          HTMLAttributes: { class: 'not-prose list-none pl-0 my-2' },
        }),
        TaskItem.configure({
          nested: true,
          HTMLAttributes: { class: 'flex items-start gap-2 my-1' },
        }),
        Link.configure({
          openOnClick: true,
          autolink: true,
          linkOnPaste: true,
        }),
      ])
    } catch (e) {
      console.error(
        'RichTextRenderer: failed to render content',
        e.message,
        content
      )
      return ''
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
