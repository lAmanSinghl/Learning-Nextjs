## SSR - Server Side Rednering
This is default behaviour

## SSG - Statc Site Generation
Any conent which does not have network calls is a static page by default

## ISG or ISR
fetch in next.js caches the response
TO opt out use:
```
export const dynamic = "force-dynamic"
```
However, There are exceptions, Fetch request are not cached when:
- fetch is used a server Action
- Used inside a Route Handler that uses the Post method
