# Dev & EditHub (PHP + MySQL CMS foundation)

This project upgrades Dev & EditHub into a deployable PHP 8.2+/MySQL (MariaDB) educational platform foundation for shared hosting (Unaux/ByetHost/Apache). It keeps existing assets/PDFs/images and migrates core content into the database.

## What is included

- PHP front controller (`index.php`) with DB-driven public pages: home, notes, roadmaps, tutorials, updates, about, contact, legal/custom pages.
- MySQL schema + seed: `database.sql` (import in phpMyAdmin).
- Secure config pattern: `config.example.php` (copy to `config.php`).
- First-time installer: `install.php` (creates/updates admin password hash; locks installer).
- Admin dashboard: `/admin/login.php`
  - Overview
  - Notes CRUD (title/slug/description/body/PDF/image/SEO basics/status/featured)
  - Roadmaps CRUD
  - Tutorials CRUD
  - Latest Updates CRUD
  - Custom Pages CRUD
  - Navigation manager
  - Contact messages (view/read/delete)
  - Site settings
  - SEO settings + redirect records
  - SQL backup export (stored in protected `storage/backups`)
- Security basics:
  - PDO prepared statements
  - password_hash/password_verify
  - session regeneration on login
  - CSRF tokens on admin/install/contact forms
  - login throttling/temporary lock
  - basic output escaping and HTML sanitization
  - protected config/storage/app/database folders via `.htaccess`
- SEO basics: dynamic meta/canonical, `sitemap.php` served as `/sitemap.xml`, `robots.php` served as `/robots.txt`.
- Existing PDFs/images preserved in `notes/` and `pictures/`.

## Admin

- Username/email: `devandedithub@gmail.com`
- Password: set privately during `/install.php` (never hardcoded).

## Deploy (shared hosting)

1. Upload project files to `public_html` (or your web root).
2. In hosting panel, create a MySQL database and user; grant all privileges.
3. Import `database.sql` using phpMyAdmin.
4. Copy `config.example.php` to `config.php` and fill DB credentials + set a long random `security.app_key`.
5. Open `https://devhub.unaux.com/install.php` and set the admin password.
6. After success, delete `install.php` (or keep it locked by `storage/install.lock`).
7. Log in at `https://devhub.unaux.com/admin/login.php`.

## Required PHP extensions

- pdo_mysql
- mbstring
- json
- session
- openssl (recommended)

## Notes / scope

This is a real, deployable CMS foundation and content migration seed. Some advanced items from the full product spec (drag-drop visual page builder, per-entity rich SEO editor for every record, scheduled publishing worker/cron, full media manager, automated redirect middleware on slug change, granular roles/permissions, full test automation) should be implemented iteratively on top of this structure. The DB schema includes tables for these areas (`seo_metadata`, `redirects`, `tags`, `faqs`, `website_sections`, etc.).

## Restore backup

Use phpMyAdmin Import on the generated SQL backup from `storage/backups/`. Keep backups private.