# Чому проєкт влаштовано саме так: джерела

Зібрано 21 грудня 2026. Чотири дослідження: офіційна документація Claude Code, реальні репозиторії, дизайн-системи, архітектура фронтенду.
Самі рішення — у [decisions.md](../decisions.md). Тут те, на чому вони стоять.

**Позначки.** ✅ прочитано на сторінці. 🔎 відомо з пошуку, сам сайт із контейнера не відкривався. ⚠️ джерела сперечаються або доказ слабкий.

## Головне

1. Агент добре читає код сам. У `CLAUDE.md` варто писати лише те, чого в коді не видно: правила, пастки, команди.
2. Застарілий документ гірший за відсутній: агент вірить йому більше, ніж коду.
3. Написане правило агенти виконують частково, перевірене машиною — майже завжди.
4. Для маленького проєкту вистачає одного короткого системного файлу, кількох живих документів і однієї команди перевірок. Агентів, чужих скілів і десятків хуків у схожих проєктах потім позбуваються.

## Системний промпт і налаштування Claude

| Що зробили | На чому стоїть |
|---|---|
| `CLAUDE.md` до 200 рядків, бажано близько 100 | ✅ «target under 200 lines per CLAUDE.md file» ([документація](https://code.claude.com/docs/en/memory)). У 29 прочитаних репозиторіях медіана 138 рядків. ⚠️ Дослідження зв'язку між довжиною й успіхом не знайшли ([2602.11988](https://arxiv.org/abs/2602.11988) 🔎), тому межа — порада виробника |
| Немає опису папок і архітектури в `CLAUDE.md` | ✅ це в списку «що можна припинити робити» ([best practices](https://code.claude.com/docs/en/best-practices)) |
| Команда перевірки стоїть майже на початку | ✅ «the single most useful line in your CLAUDE.md is the command that runs it» (там само). Те саме в огляді 2500 файлів `agents.md` від [GitHub](https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2,500-repositories/) 🔎 |
| Таблиця «працюєш над X → прочитай Y» | ✅ найближчий за розміром зразок: [kokochan7/pokemon](https://github.com/kokochan7/pokemon/blob/main/CLAUDE.md), статична сторінка без фреймворку |
| «Код перемагає документ», і розбіжність треба назвати | 🔎 застарілому файлу агенти вірили у 90 % випадків, з одним таким реченням у 91 % слухались коду ([2610.30571](https://arxiv.org/abs/2610.30571)) |
| Правила за папками в `.claude/rules/` | ✅ завантажуються лише для відповідних файлів ([memory](https://code.claude.com/docs/en/memory)) |
| Перевірка після кожної відповіді (Stop hook) | ✅ «Give Claude something it can run that comes back pass or fail» ([best practices](https://code.claude.com/docs/en/best-practices)). 🔎 Перевірені правила виконано у 88 % випадків, написані — у 67 % ([2603.00822](https://arxiv.org/abs/2603.00822)) |
| Один скіл, жодного агента | ✅ невживані скіли й агенти видаляють: [14 скопійованих скілів, 0 використань](https://github.com/lednhatkhanh/clippings/pull/43). 🔎 Скіли, які модель написала сама собі, погіршували результат ([2602.12670](https://arxiv.org/abs/2602.12670)) |

## Документи

| Що зробили | На чому стоїть |
|---|---|
| Живі документи окремо від архіву, в архіві перший рядок називає заміну | ✅ [FXE #95](https://github.com/Volee-Team/FXE/pull/95): аудит знайшов близько 60 застарілих місць. ✅ [cloudflare/agents](https://github.com/cloudflare/agents/blob/main/design/AGENTS.md): документ описує теперішнє, рішення лишається знімком свого часу |
| Один чинний план зі станом кожного пункту | ✅ той самий [FXE #95](https://github.com/Volee-Team/FXE/pull/95): слова «зроблено» й «відкрито» живуть в одному місці |
| Перевірка посилань і шляхів у документах | ✅ [kayra #85](https://github.com/yunuseon/kayra/pull/85), [radar #1945](https://github.com/skyhook-io/radar/pull/1945) |
| Документ на кожен флоу, карта екранів, таблиця станів | 🔎 [Working with AI as a design engineer](https://www.dobzha.com/blog/working-with-ai-as-a-design-engineer) |

## Дизайн-система

| Що зробили | На чому стоїть |
|---|---|
| Значення в CSS, у `DESIGN.md` лише правила й назви | ✅ так зробили Microsoft [FAST](https://github.com/microsoft/fast/tree/main/examples/design-system) і [watchdog #735](https://github.com/kzndotsh/watchdog/pull/735): «the CSS stays the sole source of truth». Формат [design.md](https://github.com/google-labs-code/design.md) має статус alpha |
| Жива галерея на тих самих стилях і функціях | ✅ Storybook для простого HTML не дає опису компонентів агенту ([таблиця підтримки](https://github.com/storybookjs/storybook/blob/next/docs/ai/reference/manifests.mdx)) і потребує збірки |
| Перевірка, що код, документ і галерея збігаються | ✅ [TrueTunes #121](https://github.com/TrueNorthIT/TrueTunes/pull/121): така перевірка знайшла близько 40 неописаних токенів |
| Немає збережених еталонів знімків | ✅ рендеринг залежить від системи й заліза ([Playwright](https://raw.githubusercontent.com/microsoft/playwright/main/docs/src/test-snapshots-js.md)) |
| Figma повторює код | 🔎 двосторонню синхронізацію незалежні джерела не радять. Офіційний скіл Figma для бібліотек теж віддає перевагу коду у значеннях кольорів |
| Немає токенів у JSON і генераторів | ✅ вони окупаються на кількох платформах або темах, як у [Primer](https://github.com/primer/primitives) |

## Код і публікація

| Що зробили | На чому стоїть |
|---|---|
| Один файл на 326 КБ розділено на модулі | ✅ Claude не читає цілком файли, більші за 256 КБ ([tools reference](https://code.claude.com/docs/en/tools-reference)). Такий самий крок: [pokemon #13](https://github.com/kokochan7/pokemon/pull/13). ⚠️ Що модулі роблять код агента правильнішим, не доведено ([2601.02200](https://arxiv.org/abs/2601.02200) 🔎) |
| Файл до 300 рядків | ✅ у репозиторіях трапляються межі від 500 до 1000, стандартна межа ESLint — 300 ([огляд в alliance #899](https://github.com/worldalliance/alliance/pull/899)) |
| Публікуємо один зібраний файл | ✅ поломку від змішаних версій описали інші: [charlestonhacks #595](https://github.com/Charlestonhacks/charlestonhacks.github.io/pull/595), [the-first-wall #26](https://github.com/the-first-wall/web/pull/26). Відтворили її на цьому проєкті: застосунок не стартував, доки не минув час кешу. ⚠️ Офіційної сторінки GitHub про 10 хвилин не знайдено, лише заміри |
| Випуск через GitHub Actions | ✅ [документація GitHub Pages](https://github.com/github/docs/blob/main/content/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site.md) |
| Без фреймворку | власне рішення: екранів мало, сторонніх бібліотек немає, застосунок уже працює |

## Чого не перевіряли

- iPhone і Safari: у контейнері є лише Chromium.
- Сам GitHub Pages: адреса сайту з контейнера недоступна. Поломку з кешем відтворено на локальному сервері з такими самими заголовками.
- Статті на arXiv — препринти без рецензування.

## Коли переглянути

Після виходу нової великої моделі або раз на пів року. Команда `/doctor` у Claude Code показує, що в `CLAUDE.md` зайве. Правило, яке більше нічого не запобігає, видаляємо.
