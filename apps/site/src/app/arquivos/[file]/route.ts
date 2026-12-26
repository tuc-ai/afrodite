import { files } from '@/brand/svg'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = () => Object.keys(files).map((file) => ({ file }))

/** The downloads come from the same geometry the site draws. */
export const GET = async (_request: Request, { params }: { params: Promise<{ file: string }> }) => {
  const { file } = await params
  return new Response(files[file as keyof typeof files], { headers: { 'content-type': 'image/svg+xml' } })
}
