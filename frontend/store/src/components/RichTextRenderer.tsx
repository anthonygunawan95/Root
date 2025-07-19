function renderNode(node: any) {
  if (node.type === 'paragraph') {
    return <p>{node.content?.map(renderNode)}</p>
  }
  if (node.type === 'text') {
    return node.text
  }
  return null
}

export function RichTextRenderer({ content }: { content: any }) {
  if (!content || !content.content) return null
  return <>{content.content.map(renderNode)}</>
}
