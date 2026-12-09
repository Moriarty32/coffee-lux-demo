# Редизайн МСК на основе дизайн-системы Samsung

Рабочая ветка — `redesign/samsung-premium-style`. Исходник МСК для сравнения — коммит `6789da8`. [Референс](https://github.com/Moriarty32/samsung-premium-homepage) изучен на коммите `4d1230b`: главная, каталог, страница товара, таблицы стилей и логика слайдера. Сайту МСК принадлежат визуальные материалы, тексты и логотип. Референс определил сетку, типографику, пропорции, контраст поверхностей и взаимодействия.

| Страница | Результат |
| --- | --- |
| `/` | Три сцены первого экрана, категории, характеристики, отдельная галерея, технологии, партнёрство, сервис, FAQ и телефон |
| `/kofemashina/` | Графитовая презентация МСК, восемь фотографий с увеличением, рабочие сценарии, технические данные, покупка и сервис |
| `/oborudovanie/` | Новая страница со станцией целиком и тремя последовательными презентациями |
| `/kofemolka/`, `/filtr-dlya-vody/` | Две новые страницы с назначением, галереями, условиями подбора и сопутствующим оборудованием |
| `/partneram/` | Дилеры и четыре смежные группы партнёров, отдельная презентация для арендодателей, индивидуальные условия и региональный сервис |
| `/servis/` | Гарантия, география, порядок обращения, уход, запчасти, документы, поддержка партнёров |
| `/kontakty/` | Телефон, график, направления обращения, адрес, Яндекс Карты, карточка для скачивания и копирование реквизитов |
| Четыре действующих правовых URL | Общий дизайн и описание фактической обработки данных в демонстрационной версии |
| `/proizvodstvo/` | Удалена из сборки. При переносе на основной хостинг старый адрес должен отвечать 301 на страницу кофемашины |

Коммерческие ссылки ведут на страницы, разделы или телефон компании. Формы, демонстрационные мессенджеры, цена партии, блоки подключения и установочный макет удалены. Розничная цена, известные характеристики, гарантия, реквизиты и подтверждённый факт российской сборки сохранены. Для параметров 625 × 425 × 495 мм порядок осей требует подтверждения по паспорту. Сводка характеристик и карточка предприятия по прежним адресам в `documents/`.

## Изображения

Подготовлено 15 новых исходных композиций средствами ImageGen. [Манифест](../data/premium-media.json) содержит точные промпты, происхождение и размеры всех веб-версий.

| Назначение | Файлы в `public/images/premium/` |
| --- | --- |
| Три сцены на десктопе | `flagship`, `showroom`, `station` |
| Три самостоятельных кадра для телефона | `flagship-mobile`, `showroom-mobile`, `station-mobile` |
| Предметные ракурсы МСК | `product`, `machine-light`, `gauge` |
| Сервис и направление для арендодателей | `service`, `rental` |
| Кофемолка и фильтр | `grinder`, `grinder-dark`, `filter`, `filter-dark` |

Для бокового и заднего ракурсов, группы, панели управления и паровой трубки использованы проверенные визуализации из исходного проекта. Оригинальные пути указаны в манифесте и доступны в истории репозитория. Все фото кофемашины остаются визуализациями. Предварительные кадры кофемолки и фильтра помечены на сайте.

После получения материалов клиента заменить карточки и галереи кофемолки и фильтра, а также обновить комплексные кадры станции. Уточнить реальные наименования моделей, стоимость, характеристики, комплектацию и требования к водоподготовке. Обновить изображения МСК по студийным фотографиям, а гарантийные и эксплуатационные материалы — по действующим документам для конкретной поставки. Юридические тексты сохраняют статус проекта.

## Проверка

Исходный комплект содержит 20 полноразмерных скриншотов сайта и снимки референса. Итоговый комплект содержит 24 полноразмерных скриншота 12 страниц и 6 снимков слайдов. Папки `output/redesign/before/` и `output/redesign/after/`. Исходный перечень разделов зафиксирован в `before/sections.json`.

Проверено 120 сочетаний страниц и ширин в Chromium и 48 в WebKit. В матрицу вошли все десять заданных ширин от 320 до 2560 px, портретный и горизонтальный режимы. Ошибок JavaScript, отсутствующих ресурсов, горизонтального переполнения и нарушений в автоматическом сканировании Axe на проверенных экранах Chromium не обнаружено. При визуальном просмотре исправлены переносы заголовков, боковые границы мобильных кадров и перекрытие миниатюр галереи.

Ручные и автоматизированные сценарии охватывают три состояния слайдера и его переходы, паузу, наведение, клавиатуру, свайп, страницу без JavaScript, FAQ, меню, галереи и открытие изображения, копирование и скачивание реквизитов. WebKit запущен в Linux. Проверка системной панели Safari и браузера на физическом iPhone не входит в эту матрицу.

`npm run build -- --base=./` и `npm run check` проверяют размещение в подкаталоге, доступность внутренних ссылок, ресурсов, якорей, метаданных и юридических документов. Сохраняется `noindex, nofollow`. Сборка для PR доступна в GitHub Actions. Публичный GitHub Pages по-прежнему публикует только `main`.

## Производительность

Протоколы Lighthouse — в комплекте проверки. Мобильный профиль использует симуляцию замедления сети и CPU. SEO проверяется с сохранённым `noindex`: Lighthouse считает запрет индексации ошибкой, поэтому отдельно приведён результат по остальным аудитам. INP в полевых условиях для этой версии не измерен.

Мобильные результаты Performance — 99–100, Accessibility — 100, Best Practices — 100. Измеренный LCP — 0,9–2,2 секунды, CLS — 0–0,029. Десктопные главная и страница кофемашины получили 100 по первым трём категориям. SEO — 66 при сохранённом noindex, единственный проваленный SEO-аудит — is-crawlable. Остальные применимые SEO-проверки проходят. [Сводка замеров](redesign/lighthouse-summary.json).

## Материалы для просмотра

[Главная, десктоп](redesign/screenshots/home-desktop.webp) · [Главная, телефон](redesign/screenshots/home-mobile.webp)

- [cookies-desktop](redesign/screenshots/cookies-desktop.webp) · [Телефон](redesign/screenshots/cookies-mobile.webp)
- [filtr-dlya-vody-desktop](redesign/screenshots/filtr-dlya-vody-desktop.webp) · [Телефон](redesign/screenshots/filtr-dlya-vody-mobile.webp)
- [kofemashina-desktop](redesign/screenshots/kofemashina-desktop.webp) · [Телефон](redesign/screenshots/kofemashina-mobile.webp)
- [kofemolka-desktop](redesign/screenshots/kofemolka-desktop.webp) · [Телефон](redesign/screenshots/kofemolka-mobile.webp)
- [kontakty-desktop](redesign/screenshots/kontakty-desktop.webp) · [Телефон](redesign/screenshots/kontakty-mobile.webp)
- [oborudovanie-desktop](redesign/screenshots/oborudovanie-desktop.webp) · [Телефон](redesign/screenshots/oborudovanie-mobile.webp)
- [partneram-desktop](redesign/screenshots/partneram-desktop.webp) · [Телефон](redesign/screenshots/partneram-mobile.webp)
- [politika-konfidencialnosti-desktop](redesign/screenshots/politika-konfidencialnosti-desktop.webp) · [Телефон](redesign/screenshots/politika-konfidencialnosti-mobile.webp)
- [pravovaya-informatsiya-desktop](redesign/screenshots/pravovaya-informatsiya-desktop.webp) · [Телефон](redesign/screenshots/pravovaya-informatsiya-mobile.webp)
- [servis-desktop](redesign/screenshots/servis-desktop.webp) · [Телефон](redesign/screenshots/servis-mobile.webp)
- [slide-1-desktop](redesign/screenshots/slide-1-desktop.webp) · [Телефон](redesign/screenshots/slide-1-mobile.webp)
- [slide-2-desktop](redesign/screenshots/slide-2-desktop.webp) · [Телефон](redesign/screenshots/slide-2-mobile.webp)
- [slide-3-desktop](redesign/screenshots/slide-3-desktop.webp) · [Телефон](redesign/screenshots/slide-3-mobile.webp)
- [soglasie-na-obrabotku-personalnyh-dannyh-desktop](redesign/screenshots/soglasie-na-obrabotku-personalnyh-dannyh-desktop.webp) · [Телефон](redesign/screenshots/soglasie-na-obrabotku-personalnyh-dannyh-mobile.webp)

[Машинная проверка Chromium](redesign/chromium.json) · [WebKit](redesign/webkit.json) · [Исходная структура](redesign/before-sections.json)
