# МСК — профессиональное кофейное оборудование

Демонстрационный сайт производителя кофемашин и поставщика оборудования для кофеен. Сайт собирается из HTML, CSS и JavaScript с помощью Vite. В демонстрационной версии сохранён `noindex, nofollow`.

```sh
npm ci
npm run dev
npm run build -- --base=./
npm run check
npm run preview
```

Коммерческие страницы создаёт `scripts/generate-pages.mjs`. Общая оболочка и метаданные описаны в `scripts/premium-shell.mjs`, компоненты в `scripts/premium-components.mjs`, содержание в `scripts/premium-product.mjs` и `scripts/premium-business.mjs`. Правовые страницы описаны в `scripts/legal-pages.mjs`. Единая таблица стилей — `premium.css`. Слайдер, галереи, меню и копирование реквизитов реализованы в `premium.js`.

Данные о кофемашине и компании находятся в `data/site.json` и `data/contact-page.json`. Изображения собраны в `public/images/premium/`, источники, промпты, варианты и размеры — в `data/premium-media.json`. Реальные фотографии и характеристики кофемолки и фильтра можно подставить в прежние места после согласования. Доступны [карточка компании](public/documents/kofe-lux-company-card.txt) и [сводка характеристик](public/documents/msk-specifications.pdf).

GitHub Pages публикует сборку из `main`. Для Pull Request проверяется сборка и доступен архив `coffee-lux-preview` в GitHub Actions. [Отчёт о редизайне](docs/samsung-premium-redesign.md).
