function renderNode(node: any, index?: number): React.ReactNode {
  if (node.type === 'paragraph') {
    if (!node.content || node.content.length === 0) {
      return <p key={index}>&nbsp;</p> // Render empty paragraph with spacing
    }
    return (
      <p key={index}>
        {node.content.map((child: any, idx: number) => renderNode(child, idx))}
      </p>
    )
  }

  if (node.type === 'text') {
    return node.text
  }

  return null
}

export function RichTextRenderer({ content }: { content: any }) {
  if (!content || !content.content) return null
  return (
    <>
      {content.content.map((node: any, index: number) =>
        renderNode(node, index)
      )}
    </>
  )
}
