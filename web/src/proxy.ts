import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

// Skip admin, API and static files: only public pages get /uz or /ru.
export const config = { matcher: ['/((?!api|admin|_next|.*\\..*).*)'] }
