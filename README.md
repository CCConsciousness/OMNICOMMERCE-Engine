# OMNICOMMERCE-Engine
A Storefront That Builds Storefronts

Green Rose Organization | Appakernicus

## Demo
Serve the directory over HTTP and open index.html. Merchant configurations live in merchants.js. Use ?merchant=cafe, ?merchant=books or ?merchant=services. All businesses and prices are fictional. No live checkout.

## Production roadmap
Merchant authorization; authenticated tenant administration; catalog and inventory; recommendations; server-validated checkout; authorized payment distribution; fulfillment and refunds; consent-based subscribers; ZIP segmentation; approved campaigns; analytics; loyalty.

## Release gates
Tenant isolation, server-side prices and stock, signed payment webhooks, idempotency, secret storage, merchant agreements, taxes and refunds, consent and unsubscribe enforcement. Never commit personal data or credentials. Use commercial hosting that permits e-commerce; GitHub Pages is not the production commerce host.
