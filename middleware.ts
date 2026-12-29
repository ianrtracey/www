import { NextResponse, type NextRequest } from 'next/server'
import { isLabRequest, labConfigured } from '@/lib/lab-auth'

export const config = { matcher: ['/lab', '/lab/:path*'] }

export async function middleware(request: NextRequest) {
  // No password set in this environment: /lab does not exist.
  if (!labConfigured()) return new NextResponse('Not found', { status: 404 })

  if (!(await isLabRequest(request.headers.get('authorization')))) {
    return new NextResponse('Password required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Lab", charset="UTF-8"',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    })
  }

  const response = NextResponse.next()
  response.headers.set('Cache-Control', 'private, no-store')
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}
