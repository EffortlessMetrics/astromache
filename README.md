# AstroMache publication starter

A neutral, standalone default with verified offline caching and connection-aware native intent prefetch enabled. Shared components keep their established npm names/imports; canonical static precache setup uses the exact qualified AstroMaché 0.4.0-directory.2 core archive. The released 0.3.0 archive and its registry provenance remain available as historical delivery evidence. Cache integrity and lifecycle remain owned by offline 0.1.5, including explicit `index.html` navigation from verified directory precaches.

Use Node 24.19.x. Run pnpm install --frozen-lockfile --ignore-scripts, then pnpm qualify, pnpm verify:licenses and pnpm dev. Exact dependency versions, retained archive hashes, registry release evidence and core source identities are in STARTER-DELIVERY.json. verify:licenses checks the archive pins, hashes and installed versions along with the required notices. Core 0.4.0-directory.2 is an unpublished qualified candidate, as are the independently vendored offline and static-search candidates.

Replace neutral content/branding and edit site.config.mjs. Keep API and host redirect URLs out of the precache using excludedPages and excludedPrefixes. Query policy is explicitly stripQuery:false. Registration follows offlinePolicy.workerFile at root scope; edit that setting to rename the generated and registered worker together, and update the worker path in public/_headers to preserve its no-cache policy. Scope remains configured in the small layout registration call. Natural activation waits for existing clients; no forced reload or activation occurs.

Static HTML must remain byte-identical to selected build output. _headers supplies no-transform on compatible static hosts; host Functions and other serving products require equivalent policy. Hosted exact-byte and fresh install/offline/reconnect checks remain NOT RUN. Local browser acceptance is not deployment approval.

Use `pnpm dev` to edit with live reload. To try offline reading, run `pnpm build` and `pnpm preview`. With the pinned Chromium installed, `pnpm test:offline` checks both servers and compares an offline navigation with the built HTML.

Owner code is MIT OR Apache-2.0; retain packaged OFL font notices and Workbox MIT notices. Private content/history and producer qualification infrastructure are not part of this starter.

## Source ownership

Reusable components are maintained in [astromache-core](https://github.com/EffortlessMetrics/astromache-core). Offline and static-search remain independent specialist libraries. This template has its own editable routes/content/configuration; private sites consume the libraries independently. GitHub template copies include only this small starter, vendored candidates and license notices. No producer qualification infrastructure or private source/history is included.

## License scope when adapting a starter

The upstream owner grants MIT OR Apache-2.0 for this public template/library code and its original neutral examples. This grant does not license a consumer's replacement articles, photographs, branding, application additions or other independently owned material. Font files retain their OFL terms; dependencies retain their own licenses.

When creating your application, choose its package metadata and code/content license deliberately rather than inheriting the template's license field as a blanket declaration. A private application may use `UNLICENSED` for its own package while retaining the required upstream copyright and license notices for reused code, fonts and dependencies. Do not remove those notices or imply that private content became MIT-licensed merely by consuming a library.

The application package starts as `UNLICENSED`. There is no blanket root site license. Required upstream template notices are retained under `licenses/template/`; those terms license upstream template material only.

`pnpm build` also retains and verifies notices under `dist/licenses/`, grouped by upstream template, library, font and dependency scope. Deploy that directory with the build. These notices do not license your replacement content; `node scripts/verify-licenses.mjs --check-output` checks their retention without rewriting them.

## Search integration

The shared TypeAnywhereSearch palette is available through the header and keyboard; the reader can disable character-only activation inside the dialog. The palette and shared 404/offline recovery use the same admitted notes as the dedicated explicit-submit search form, with hash-bound snapshot delivery and the shared relevance policy. The original form retains its submit, cancellation and history restoration contract. Tailwind utilities are generated from the installed search distribution and scoped theme integration; no separate theme is introduced.

## Optional personal profile

`/profile/` demonstrates the shared flowing portrait and Follow-before-Speaking composition with neutral content. Use it as an example for a personal landing page, or remove the route if it is not needed. The publication starter remains the default.

## Optional directory homepage

`/directory/` demonstrates a compact identity and grouped links followed by the ordinary note collection. To use it as the homepage, replace the contents of `src/pages/index.astro` with that composition and remove the demonstration route if desired. The neutral browser checks follow the rendered directory at either route; the note list retains the reader's actual return destination. If you replace the neutral content, adjust its example-specific checks accordingly. Keep `/profile/` for biography and portrait. No runtime mode or new site schema is required; the default publication homepage is unchanged.

The demonstration consumes the exact independently qualified directory.2 archive. The delivery receipt and qualification verify the installed files and their exports. The example demonstrates headingless and icon-only link groups; ordinary link labels and visible group headings remain available.

## Customizing your publication

- Edit `site.config.mjs` for the origin and offline policy; change the worker path in `public/_headers` when renaming it.
- Add Markdown under `src/content/notes/`, including nested folders. Each note needs `title`, `description`, `published`, `tags` and `category` frontmatter, as defined in `src/content.config.ts`. Use a date string or YAML date for `published`; nulls, booleans and numeric values are rejected. Date-only values and ISO timestamps without an offset are interpreted in UTC; include an offset for a different instant. Categories and tags share `/tags/` routes; labels must produce distinct, nonempty URL slugs.
- Set `draft: true` to exclude a note from every generated publication surface. Omitted `draft` and `draft: false` preserve normal publication; other values are rejected. Notes dated after the publication cutoff are also excluded. The cutoff is captured once when the publication module loads, so routes, navigation, taxonomy, search, RSS, sitemap and offline output agree. Rebuild and deploy to publish a scheduled note when its date arrives; restart the development server to advance its cutoff. Drafts remain excluded in development too. Keep private drafts and their assets out of `public/`, which the host serves directly; these rules apply only to the notes collection. Already deployed or browser-cached copies are not retracted by changing source metadata alone.
- Replace branding and navigation in `src/layouts/Publication.astro`, page copy in `src/pages/`, and feed branding in `src/pages/rss.xml.ts`.
- Replace gallery items in `src/pages/portfolio.astro`, assets in `public/`, and site styling in `src/styles/publication.css`.

Run `pnpm qualify` and `pnpm verify:licenses` after customization. License verification retains upstream terms independently of your application's chosen license.

Run `node --test scripts/search-form.test.mjs scripts/publication-navigation.test.mjs` for search progress, failure/retry, cancellation and page-restoration checks. Pending searches announce progress and clear previous results; completed counts and unavailable messages replace that progress.

After `pnpm build`, run `pnpm test:search:keyboard` for Chromium checks of initial document focus, keyboard access to the form, result Tab order, native search-field Escape, and mobile-menu Escape focus return. Install the pinned headless browser once with `pnpm exec playwright install --with-deps --only-shell chromium`. Each check uses fresh storage and blocks service workers; query history and BFCache have separate coverage. The search page follows normal document focus and keyboard navigation, with no modal close behavior.

Search participates in the article's “Go back” navigation. The latest submitted query is retained in per-tab session storage and restored on a fresh Search visit, preserving the precached `/search/` route. A page retained in browser history keeps its existing results or failure, restores the submitted query in the input and refreshes its own return context; failures wait for an explicit retry, while a search interrupted by navigation resumes on return. Search still works when storage is unavailable, with query restoration omitted.

Posts and tag listings also reclaim their article return destination when restored from browser history. If saving a search query fails, its older saved value is removed when storage permits, so a fresh visit does not replay an outdated query.

Note IDs must have distinct canonical paths. The content loader rejects duplicate IDs, including collisions from filename normalization, Unicode NFC normalization and case-insensitive decoded output names, before replacing collection entries. Distinct authored URL casing is preserved; the comparison-only case guard prevents aliases on case-insensitive hosts. Nested paths, Unicode, spaces, ampersands, `?` and `#` are serialized consistently across note links, HTML canonicals, RSS and sitemap output. IDs containing percent signs, dot path segments, empty path segments, backslashes or control characters are rejected; use decoded slugs rather than percent escapes because Astro decodes escapes before matching static paths.

Run `node --test scripts/publication-serialization.test.mjs` for disposable Markdown build fixtures and strict XML/canonical checks. These tests require Python 3 for its standard XML parser and use already installed dependencies. Note titles must contain non-whitespace text so article headings and navigation links have readable names. Note descriptions must contain non-whitespace text, matching the shared page metadata contract. Invalid titles and descriptions are rejected during content sync with the note and field identified; valid text is preserved as authored.

The search page validates fetched index data before caching it: each note needs string `title`, `text` and `url` fields, with a root-relative URL starting with `/notes/`. Malformed data or an unsupported link shows “Search unavailable” and a later submission retries the fetch. Valid indexes, including empty corpora, retain the shared cache. The focused search-form tests cover this recovery boundary.

## Upgrading shared libraries

Upgrade each dependency independently when its relevant behavior changes. Preserve your application's routes, content, styling, site policy and scoped upstream notices. The application version is independent of library versions; copying a new starter over an existing site is not required.

The core, offline and static-search dependencies use exact bundled candidates; the previous 0.3.0 registry release is retained as historical evidence. For a bundled update, obtain the accepted archive and SHA256 receipt, retain the previous bytes, replace its `vendor/` file and exact manifest path, and update `STARTER-DELIVERY.json` with the reviewed path, version and hash, and align the active version, hash, source provenance and rollback choice in `candidate-artifacts.json`. Regenerate `pnpm-lock.yaml` with `pnpm install --ignore-scripts`, then run `pnpm install --frozen-lockfile --ignore-scripts`, `pnpm verify:licenses`, `pnpm test:licenses` and `pnpm qualify`. Review pins, receipt and lock together; never overwrite a candidate with different bytes under the same version. The guard binds the active file pin to its receipt and installed package identity. Frozen installation verifies the lock against the manifest.

After a registry release is confirmed, verify its archive identity against the accepted receipt. Use `pnpm add --save-exact --ignore-scripts astromache@<confirmed-version>` (or the independent package being upgraded), then repeat frozen installation and qualification. Exact registry pins bind directly to installed names and versions; historical bundled receipts remain unchanged. Floating ranges and tags are rejected. Regression tests use already installed candidate bytes to exercise this future mode; they do not establish registry availability.

Worker revisions follow emitted output digests. A package version change alone may leave output and revision unchanged. Build the worker and output together, preserve the site-owned worker/cache prefix, network budget, query policy and exclusions, and qualify natural activation, offline reading and reconnect on the actual host. Existing controlled clients may keep the old worker until they leave; a passing test must not depend on forced activation.

To roll back, restore the prior manifest, lockfile and matching bundled archive/receipt, reinstall frozen and rebuild. Requalify the affected browser behavior and host byte/routing policy. Package or DNS rollback does not revert already controlled browsers; prove worker recovery separately. See the [core consumer upgrade guide](https://github.com/EffortlessMetrics/astromache-core/blob/main/docs/consumer-upgrades.md) for compatibility and optional offline peer requirements.
