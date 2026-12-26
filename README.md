# TECH WORLD v4

Статический прототип технологической платформы. Запуск: распаковать архив и открыть `index.html`. Для PWA и Service Worker лучше запускать через локальный сервер или опубликовать на GitHub Pages.

## Внутри
- Каталог 30 устройств: смартфоны, ноутбуки, планшеты, наушники, часы, приставки, видеокарты и портативные консоли.
- Поиск по названию, бренду и характеристикам.
- Фильтры по категории, бренду, цене и сортировке.
- Подробная карточка устройства.
- Сравнение до 4 устройств.
- Избранное в localStorage.
- Подбор по бюджету.
- Страницы брендов (фильтрация каталога).
- Гайды, конвертер памяти, импорт/экспорт JSON и CSV.
- PWA manifest, service worker и иконка.

## Важно
Цены, рейтинги и часть спецификаций демонстрационные/справочные. Перед публичным запуском их нужно верифицировать и добавить источники и дату обновления. В текущем проекте нет серверной базы, аккаунтов, реальной синхронизации, модерации, системы отзывов или админки с защищённым входом. Импорт базы влияет только на локальную версию браузера.

## Следующий этап
1. Развернуть на GitHub Pages.
2. Перевести каталог на Supabase/PostgreSQL.
3. Добавить авторизацию, роли и защищённую админ-панель.
4. Подключить проверяемые источники характеристик и цен.
5. Сделать страницы обзоров и пользовательские отзывы с модерацией.

## v5 additions
- Separate manufacturer directory (`brands.html`).
- Separate compare landing page (`compare.html`).
- Supabase/PostgreSQL starter schema and Row Level Security policies (`supabase_schema.sql`).
- Data verification and sourcing rules (`DATA_POLICY.md`).

The SQL is a blueprint only: it is not connected to a live backend. No credentials or real accounts are included. Never place a Supabase service-role key in browser code. Review and test policies before production.

## v6 additions
- `product.html`: standalone detailed device pages by `?id=...`, with a local demo review form.
- `admin.html`: local catalogue management with create/edit/delete and JSON import/export.
- Product cards now open the dedicated product page.
- New pages are included in the offline cache.

Admin and reviews are browser-local prototype features only. They are not protected by server authentication and must not be used for public multi-user editing. The Supabase schema remains a blueprint, not a connected backend.

## v7 additions
- `account.html`: Supabase email/password sign-up, sign-in, session check and sign-out.
- `supabase-config.js`: safe client-side configuration template (public anon key only).
- `SUPABASE_SETUP.md`: setup instructions and limitations.
- SQL schema adds user profiles, own-row RLS policies and useful indexes.
- Service worker cache version updated and account page added.

## v8 additions
- `lab.html`: interactive PPI, battery runtime, storage conversion and charging-time calculators.
- Main catalogue now reads the locally imported/admin-edited catalogue from localStorage, so local edits are visible on the home page.
- Service worker cache updated to v8 and includes the lab page.

## v9 additions
- `brands.html`: searchable manufacturer directory with device counts.
- `brand.html?brand=...`: manufacturer profile with category filter and links to device pages.
- Optional `imageUrl` field in local admin; product pages display a supplied image URL.
- `robots.txt` and `sitemap.xml` templates for GitHub Pages SEO.
- Service worker cache updated to v9.

## v10 mega update
- Demonstration catalogue expanded with 40+ additional devices across smartphones, laptops, tablets, audio, watches, consoles and graphics cards.
- Advanced filters: minimum display refresh rate, minimum RAM, operating system.
- Comparison selection now persists in localStorage between reloads.
- Device cards can display optional HTTPS/HTTP images from `imageUrl`.
- Product details include connectivity, weight, protection, charging and graphics fields.
- Added `catalog_import_template.csv` and `CATALOG_FIELDS.md`.
- Imported catalogue values remain local unless backend sync is separately implemented.

Data note: catalogue prices and ratings are illustrative. Verify model variants and specifications against manufacturers before publishing as factual reference data.

Текущая демонстрационная база v10 содержит 59 записей с уникальными ID.
