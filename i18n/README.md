English activates at build time when both en.json (shared) and emergency.en.json
(emergency overrides) exist. Keys are decoded HTML text nodes or accessible/SEO
attribute values with whitespace collapsed. Values are plain text, not HTML.

Nginx uses a first-party language preference cookie or defaults to Spanish for
Latin America and Spain, English elsewhere (including unknown location).
The language map never changes the trusted geography map. Keep HTML uncached
as described in docs/geo.md. Set Content-Language on both the page and errors.
