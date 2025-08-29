import {
  useGetContentUrlLazyQuery,
  useGetContentUrlQuery,
} from '@/queries/generated/graphql'
import { Button, Input } from '@setia/ui'
import React, { useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`

interface ContentViewerProps {
  contentURL: string
}

const ContentViewer: React.FC<ContentViewerProps> = ({ contentURL }) => {
  const [imageError, setImageError] = useState(false)
  const [pdfError, setPdfError] = useState(false)
  const [numPages, setNumPages] = useState<number | null>(null)
  const [pageNumber, setPageNumber] = useState(1)

  const isImage = (url: string) => {
    const imageExtensions = [
      '.jpg',
      '.jpeg',
      '.png',
      '.gif',
      '.webp',
      '.svg',
      '.bmp',
    ]
    const lowerUrl = url.toLowerCase()
    return imageExtensions.some((ext) => lowerUrl.includes(ext))
  }

  const isPdf = (url: string) => {
    const lowerUrl = url.toLowerCase()
    return lowerUrl.includes('.pdf')
  }

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages)
  }

  // Handle PDFs with react-pdf
  if (isPdf(contentURL)) {
    return (
      <div className="w-full">
        {pdfError ? (
          <div className="p-4 border rounded bg-gray-50">
            <a
              href={contentURL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Open PDF in new tab
            </a>
          </div>
        ) : (
          <div className="w-full border rounded p-4">
            <Document
              file={contentURL}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadError={() => setPdfError(true)}
              className="flex flex-col items-center"
            >
              <Page
                pageNumber={pageNumber}
                className="max-w-full"
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            </Document>

            {/* PDF Navigation */}
            {numPages && (
              <div className="flex items-center justify-center gap-2 mt-4">
                <button
                  onClick={() => setPageNumber(Math.max(1, pageNumber - 1))}
                  disabled={pageNumber <= 1}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >
                  Previous
                </button>
                <span>
                  Page {pageNumber} of {numPages}
                </span>
                <button
                  onClick={() =>
                    setPageNumber(Math.min(numPages, pageNumber + 1))
                  }
                  disabled={pageNumber >= numPages}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  // Handle images
  if (isImage(contentURL)) {
    return (
      <div className="content-viewer">
        {imageError ? (
          <div className="p-4 border rounded bg-gray-50">
            <p className="text-gray-500">Failed to load image</p>
            <a
              href={contentURL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Open in new tab
            </a>
          </div>
        ) : (
          <img
            src={contentURL}
            alt="Content"
            className="max-w-full h-auto rounded shadow-sm"
            onError={() => setImageError(true)}
            onLoad={() => setImageError(false)}
          />
        )}
      </div>
    )
  }

  // Handle other content types
  return (
    <div className="p-4 border rounded">
      <p>This content type is not supported for preview.</p>
      <a
        href={contentURL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline"
      >
        Download content
      </a>
    </div>
  )
}

export const ViewerPage = () => {
  const searchParams = new URLSearchParams(window.location.search)
  const orderId = searchParams.get('order_id')

  // email
  const [email, setEmail] = useState('')

  // content url
  const [getContentUrl, { data, loading, error }] = useGetContentUrlLazyQuery()

  const handleGetContentUrl = async () => {
    if (!orderId || !email) {
      return
    }

    const { data, loading, error } = await getContentUrl({
      variables: {
        orderID: orderId,
        email: email,
      },
    })

    if (data) {
      // Content URL is available in data
    }
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="flex flex-col items-center justify-center max-w-sm w-full gap-2 p-4">
        {/* Display content when available */}
        {data?.contentURL ? (
          <div className="mt-4 w-full">
            <ContentViewer contentURL={data.contentURL} />
          </div>
        ) : (
          <>
            <p className="text-base font-bold w-full">Enter your email</p>
            <Input
              type="email"
              placeholder="Email"
              className="!w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button
              variant="primary"
              onClick={handleGetContentUrl}
              className="!w-full"
              loading={loading}
              disabled={loading || !email}
            >
              Submit
            </Button>
          </>
        )}

        {/* Show error if any */}
        {error && (
          <div className="mt-2 text-red-500 text-sm">
            {error.message ? 'Failed to get content' : ''}
          </div>
        )}
      </div>
    </div>
  )
}
