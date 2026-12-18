// PF-152 — Swagger UI's settings for /api/docs. A file, not an inline
// <script>, because the API's Content-Security-Policy runs only scripts from
// its own origin (helmet's default `script-src 'self'`).
window.addEventListener('load', () => {
  window.ui = window.SwaggerUIBundle({
    url:    '/api/docs/openapi.yaml',
    dom_id: '#swagger-ui',
    deepLinking: true,
    // Read-only (owner, PF-152): no "Try it out" button on any operation.
    // People who want to send requests use the Postman collection instead.
    supportedSubmitMethods: [],
    docExpansion: 'list',
    defaultModelsExpandDepth: 0,
    displayRequestDuration: false,
    filter: true,
  });
});
