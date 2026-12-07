# Контрольная работа №5

Тема: «Компонентная frontend-разработка на React или Vue с подготовкой проекта к подключению backend API».

## Практическая работа №19

Выполнено:

- создан проект `kr5-react-shop` через Vite;
- проект запущен локально;
- очищен демонстрационный шаблон;
- подготовлена структура папки `src`;
- создан файл `src/data/products.js`;
- создан компонент `Header`;
- создан компонент `ProductCard`;
- создан компонент `ProductList`;
- товары выводятся через React-компоненты;
- данные передаются через props;
- список товаров выводится через `map()`;
- для элементов списка используется `key`;
- добавлены базовые стили.

## Структура проекта

```text
kr5-react-shop/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductList.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── README.md
└── package.json

## Практическая работа №20

Тема: «React: управление состоянием интерфейса. useState, обработчики событий, поиск, фильтрация и сортировка товаров».

Выполнено:

- создан компонент `CatalogPage`;
- создан компонент `CatalogControls`;
- функции обработки товаров вынесены в `src/utils/productUtils.js`;
- реализовано состояние поисковой строки через `useState`;
- реализовано состояние выбранной категории;
- реализовано состояние сортировки;
- реализован поиск товаров по названию;
- реализована фильтрация товаров по категории;
- реализована сортировка товаров;
- реализован вывод количества найденных товаров;
- реализовано пустое состояние каталога;
- добавлен базовый счётчик добавленных товаров;
- компоненты связаны через props.

## Структура React-компонентов

- `CatalogPage` — хранит состояние каталога.
- `CatalogControls` — отображает поле поиска, фильтр и сортировку.
- `ProductList` — отображает список товаров.
- `ProductCard` — отображает карточку одного товара.

## Примечание

Полноценная корзина, сохранение в `localStorage`, избранное и расширенная форма будут относиться к следующим этапам или самостоятельным доработкам.

## Практическая работа №21

Тема: «React: эффекты, controlled-поля формы, базовая валидация и сохранение состояния в localStorage».

Выполнено:

- создан компонент `FormField`;
- создана страница `OrderPage`;
- создан файл `src/utils/formValidation.js`;
- реализована controlled-форма заявки;
- данные формы хранятся в состоянии `formData`;
- реализован универсальный обработчик изменения полей;
- реализована базовая валидация формы;
- ошибки формы выводятся в интерфейсе;
- форма не использует `alert()` как основной способ сообщений;
- черновик формы сохраняется в `localStorage`;
- черновик формы восстанавливается при повторном открытии страницы;
- добавлена кнопка очистки черновика;
- счётчик добавленных товаров сохраняется в `localStorage`;
- использован `useEffect` для синхронизации с внешней системой браузера.

## Компоненты и файлы

- `OrderPage.jsx` — страница формы заявки.
- `FormField.jsx` — переиспользуемый компонент поля формы.
- `formValidation.js` — функция базовой валидации формы.
- `CatalogPage.jsx` — каталог и счётчик добавленных товаров.

## Примечание по useEffect

`useEffect` используется для синхронизации состояния React с внешней системой — `localStorage`. Для обычных вычислений, например расчёта ошибок формы из `formData`, используется отдельная функция, а не эффект.


## Практическая работа №23

Тема: «Извлечение данных из API и их обработка — получение данных из API + отображение списка/деталей».

Выполнено:

- создан файл `public/products.json`;
- данные товаров перенесены из `src/data/products.js` в JSON;
- создана папка `src/api`;
- создан файл `src/api/productsApi.js`;
- реализована функция `requestJson`;
- реализована функция `getProducts`;
- реализована функция `getProductById`;
- каталог получает товары через API-слой;
- страница товара получает данные через API-слой;
- реализованы состояния загрузки и ошибки;
- реализована кнопка повторной загрузки;
- используется `AbortController` для отмены запроса;
- проект подготовлен к будущему подключению backend API.

## Источник данных

На текущем этапе используется mock-файл:

```text
public/products.json
```

## Практическая работа №24

Тема: «Material UI в React-проекте интернет-магазина: карточки, форма заявки,
сообщения и тема приложения».

Выполнено:

- установлены `@mui/material`, `@emotion/react`, `@emotion/styled` и `@mui/icons-material`;
- создана тема `src/theme/muiTheme.js`, подключены `ThemeProvider` и `CssBaseline`;
- обновлены шапка, карточки товаров, управление каталогом и форма заявки;
- ошибки формы отображаются через `TextField` с `error` и `helperText`;
- сообщения формы отображаются через `Alert`;
- сохранены React Router и API-слой.

Material UI отвечает за интерфейсные компоненты; состояние и логика приложения
остаются в React-компонентах.

## Адаптация под «МузТорг Жуковский»

React-проект использует товары, категории, скидки и изображения из `kr4-js-shop`.
Сохранены Material UI, маршрутизация и API-загрузка из `public/products.json`.
Корзина хранит совместимый с KR4 формат `[{ "id": 1, "count": 2 }]` в
`localStorage` под ключом `muztorg_cart`. Сортировка по цене учитывает скидку.

Изображения логотипа, hero-блока и товаров находятся в `public/images/`.
Изображения товаров распространяются по лицензиям, указанным в KR4:

| Файл | Автор и лицензия |
| --- | --- |
| `product-mixer-behringer-qx1202usb.jpg` | [deepsonic](https://commons.wikimedia.org/wiki/File:Behringer_Xenyx_QX1202USB_\(39578290100\).jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `product-microphone-shure-sm58.jpg` | [Iain Fergusson; производная работа Binksternet](https://commons.wikimedia.org/wiki/File:Shure_SM58.jpg), [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) |
| `product-dj-pioneer-ddj-flx4.jpg` | [Solomon203](https://commons.wikimedia.org/wiki/File:Pioneer_DDJ-FLX4_at_Taipei_Media_School_booth_20250810.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `product-monitor-tannoy-little-gold.jpg` | [Pittigrilli](https://commons.wikimedia.org/wiki/File:Tannoy_Little_Gold_monitor_-_professional_studio_loudspeaker_box.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `product-headphones-beyerdynamic-dt770.jpg` | [Mike Russell](https://commons.wikimedia.org/wiki/File:Beyerdynamic_DT_770_PRO_Headphones.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `product-microphone-shure-sm57.jpg` | [E bailey](https://commons.wikimedia.org/wiki/File:Shure_SM57_microphone.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `product-mixer-soundcraft-digital328.jpg` | [Dan Lynch](https://commons.wikimedia.org/wiki/File:Soundcraft_Spirit_Digital_328_Digital_Mixer.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `product-headphones-sennheiser-hd25.jpg` | [Bizzarle](https://commons.wikimedia.org/wiki/File:Sennheiser_hd-25_headphones.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `product-microphone-akg-c214.jpg` | [Lucasbosch](https://commons.wikimedia.org/wiki/File:AKG_C214_Condenser_microphone.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `product-subwoofer-mackie-swa1801.jpg` | [Emilian Robert Vicol](https://commons.wikimedia.org/wiki/File:Mackie-SWA1801-subwoofer_93011-360x480_\(4817631402\).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
