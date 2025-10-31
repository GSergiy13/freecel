import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const handleNextIntlMiddleware = createMiddleware(routing, {
	localeCookie: false,
	localeDetection: false,
});

type UserDataResponse = { error: string } | Record<string, unknown>;

function logoutAndRedirect(req: NextRequest) {
	const res = NextResponse.redirect(new URL('/signin', req.url));
	res.cookies.set('token', '', { path: '/', maxAge: -1 });
	res.cookies.set('userId', '', { path: '/', maxAge: -1 });
	res.headers.set('Clear-Site-Data', '"storage"');
	res.cookies.set('forceClearLS', '1', { path: '/', maxAge: 30 });
	return res;
}

export async function middleware(request: NextRequest) {
	const url = request.nextUrl.clone();
	const pathname = url.pathname;
	const origin = url.origin;
	const fullUrl = url.href;
	
	if (url.pathname === '/sitemap.xml') {
		return NextResponse.redirect(new URL('/api/sitemap.xml', request.url), 301);
	}
	
	const authPages = ['/signin', '/signup', '/recover'];
	const token = request.cookies.get('token')?.value || request.headers.get('Authorization');
	const userId = request.cookies.get('userId')?.value;
	
	let userData: UserDataResponse | null = null;
	
	if (pathname.includes("store") && (!token || !userId)) {
		return logoutAndRedirect(request);
	}
	
	if (token && userId) {
		try {
			const apiRes = await fetch(`${process.env.API_BASE_URL}/user/get-user`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({ userId }),
				next: { revalidate: 1800 }
			});
			
			userData = await apiRes.json();
			
			if (userData?.error) {
				return logoutAndRedirect(request);
			}
		} catch (err) {
			console.error('❌ Ошибка при проверке токена:', err);
			return logoutAndRedirect(request);
		}
	}
	
	// Редирект аутентифицированного пользователя со страницы входа
	if (authPages.includes(pathname) && userData && Object.keys(userData).length > 0) {
		return NextResponse.redirect(new URL('/', request.url));
	}
	
	// Передаём запрос в next-intl middleware
	const response = handleNextIntlMiddleware(request);
	
	// Добавляем заголовки
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set('x-current-pathname', pathname);
	requestHeaders.set('x-current-origin', origin);
	requestHeaders.set('x-current-full-url', fullUrl);
	
	if (response.headers) {
		requestHeaders.forEach((value, key) => {
			response.headers.set(key, value);
		});
	}
	
	if (response.status === 307) {
		return NextResponse.redirect(response.headers.get("Location")!, 301);
	}
	
	return response;
}

export const config = {
	matcher: [
		'/sitemap.xml',
		'/((?!api|_next|.*\\..*).*)',
	],
};
