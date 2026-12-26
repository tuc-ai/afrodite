import { ImageResponse } from 'next/og'
import { files } from '@/brand/svg'

export const dynamic = 'force-static'

export const GET = () =>
  new ImageResponse(
    // biome-ignore lint/performance/noImgElement: this is the renderer of the image, not a page
    <img
      alt=""
      width={1200}
      height={630}
      src={`data:image/svg+xml;base64,${Buffer.from(files['capa.svg']).toString('base64')}`}
    />,
    { width: 1200, height: 630 },
  )
