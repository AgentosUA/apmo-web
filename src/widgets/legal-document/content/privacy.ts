import type { Language } from '@/shared/lib/i18n/lib';

import type { LegalDocumentContent } from '../types';

const en: LegalDocumentContent = {
  intro: [
    'Arma Plan Maker Online ("APMO", "we", "us") is a free, non-commercial, open-source web application for creating, viewing and sharing tactical plans for the game Arma 3, available at [arma-plan-maker.com](https://arma-plan-maker.com). This Privacy Policy explains what personal data we collect, how we use it, and the choices you have.',
    'You can use the map and plan tools without an account. An account is only needed to save plans to your profile, manage access to them and join squads.',
  ],
  sections: [
    {
      id: 'data-we-collect',
      title: 'Data we collect',
      body: [
        '**Account data you give us.** When you sign up with email we store your email address, username and a password hash (bcrypt — we never store the password itself). You may also add an avatar image, a squad tag and your interface language.',
        '**Data from sign-in providers.** If you sign in with or link a third-party account, we receive only the following:',
        {
          list: [
            '**Google** (scopes `openid`, `email`, `profile`): your Google account identifier, your name, your email address (only if Google marks it as verified) and the URL of your profile picture.',
            '**Steam** (OpenID): your SteamID64 and public display name. Steam does not share your email.',
            '**VTG**: your VTG account identifier, display name and verified email.',
          ],
        },
        'We do not receive your passwords for these services and we do not request access to any other data in your Google, Steam or VTG account (no Gmail, Drive, contacts, calendar, etc.).',
        '**Content you create.** Plans, markers, drawings, plan names and access settings, squads you create or join, and mission files and images you upload.',
        '**Guest names.** If you join a plan without an account, a random guest name is generated and stored in your browser; other participants of that plan can see it.',
        '**Technical data.** Our servers process your IP address and standard request data (browser type, time of request) to deliver the service and protect it from abuse. We do not use analytics, advertising or tracking tools.',
      ],
    },
    {
      id: 'google-user-data',
      title: 'How we use Google user data',
      body: [
        'Data received from Google is used **only** to:',
        {
          list: [
            'create your APMO account and sign you in;',
            'link Google as a sign-in method to an existing account;',
            'show your Google name and picture in your profile and next to the plans you work on;',
            'fill in a verified email for your account, so you can recover access.',
          ],
        },
        'We do not sell Google user data, do not use it for advertising, do not share it with third parties except as required to operate the service (see "Service providers"), and do not use it to train AI or machine-learning models.',
        "APMO's use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
      ],
    },
    {
      id: 'how-we-use',
      title: 'How we use your data',
      body: [
        {
          list: [
            'to provide the service: accounts, saving and sharing plans, real-time collaboration, squads;',
            'to send service emails (for example, a password reset);',
            'to keep the service secure and prevent abuse;',
            'to remember your settings (language, notification sound, map style).',
          ],
        },
        'Legal bases (GDPR): performance of a contract (providing the service you asked for) and our legitimate interest in keeping the service secure and working.',
      ],
    },
    {
      id: 'sharing',
      title: 'Who can see your data',
      body: [
        'Your username, avatar and squad tag are visible to other users — for example, in plan access settings, squad member lists and live plan sessions. Plans are visible to the people you share them with, or to anyone with the link if you choose public access. Your email address is never shown to other users.',
      ],
    },
    {
      id: 'service-providers',
      title: 'Service providers',
      body: [
        'We do not sell or rent personal data. We use a small number of providers to run the service:',
        {
          list: [
            '**Hosting and file storage** — servers that run APMO, store the database and the files you upload.',
            '**[Resend](https://resend.com)** — sends service emails (only your email address and the message content are shared).',
            '**Map tile servers** — map images are loaded from [OCAP](https://maps.ocap2.com) and [VTG](https://replays.vtg.in.ua) servers; like any website, they receive your IP address when your browser requests a tile.',
            '**Google, Steam, VTG** — only when you choose to sign in with them, under their own privacy policies.',
          ],
        },
        'We may disclose data if required by law.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies and local storage',
      body: [
        'We only use what is strictly necessary for the site to work:',
        {
          list: [
            '`apmo_access`, `apmo_refresh` — httpOnly session cookies that keep you signed in;',
            '`locale` — your interface language;',
            'browser local storage — language, notification sound, map style and guest name.',
          ],
        },
        'We do not use advertising or analytics cookies.',
      ],
    },
    {
      id: 'retention',
      title: 'Data retention and deletion',
      body: [
        'We keep your account data while your account exists. Plans are kept until you or their owner delete them.',
        "You can unlink Google, Steam or VTG in **Profile → Sign-in methods** at any time; the data received from that provider is removed from your account. You can also revoke APMO's access in your [Google Account permissions](https://myaccount.google.com/permissions).",
        'To delete your account and all associated data, email us at {email} from the address on your account (or tell us your username). We will delete it within 30 days.',
      ],
    },
    {
      id: 'security',
      title: 'Security',
      body: [
        'Connections are encrypted with HTTPS, passwords are stored only as bcrypt hashes, and session tokens are kept in httpOnly cookies that page scripts cannot read. No system is completely secure, but we work to protect your data and will notify affected users of a breach where required by law.',
      ],
    },
    {
      id: 'your-rights',
      title: 'Your rights',
      body: [
        'Depending on where you live (for example, in the EU/EEA or the UK), you have the right to access, correct, export or delete your personal data, to object to or restrict its processing, and to lodge a complaint with your data protection authority. You can edit most of your data in your profile; for anything else, contact us at {email}.',
      ],
    },
    {
      id: 'children',
      title: 'Children',
      body: [
        'APMO is not directed at children under 13 (or under 16 where local law requires), and we do not knowingly collect their personal data. If you believe a child has given us personal data, contact us and we will delete it.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: [
        'We may update this policy. The date of the latest version is shown at the top of this page; for significant changes we will also post a notice on the site.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      body: [
        'Questions or requests about your data: {email}. You can also open an issue on [GitHub]({github}).',
      ],
    },
  ],
};

const uk: LegalDocumentContent = {
  intro: [
    'Arma Plan Maker Online («APMO», «ми») — безкоштовний некомерційний вебзастосунок із відкритим кодом для створення, перегляду та поширення тактичних планів для гри Arma 3, доступний на [arma-plan-maker.com](https://arma-plan-maker.com). Ця Політика конфіденційності пояснює, які персональні дані ми збираємо, як їх використовуємо та які у вас є можливості.',
    'Картою та інструментами планування можна користуватися без акаунта. Акаунт потрібен лише для збереження планів у профілі, керування доступом до них і участі в загонах.',
  ],
  sections: [
    {
      id: 'data-we-collect',
      title: 'Які дані ми збираємо',
      body: [
        '**Дані акаунта, які ви надаєте.** Під час реєстрації через email ми зберігаємо вашу адресу email, нікнейм і хеш пароля (bcrypt — сам пароль ми ніколи не зберігаємо). Також ви можете додати аватар, тег загону та мову інтерфейсу.',
        "**Дані від сервісів входу.** Якщо ви входите через сторонній акаунт або прив'язуєте його, ми отримуємо лише таке:",
        {
          list: [
            "**Google** (scopes `openid`, `email`, `profile`): ідентифікатор вашого Google-акаунта, ім'я, адресу email (лише якщо Google позначає її як підтверджену) та посилання на фото профілю.",
            "**Steam** (OpenID): ваш SteamID64 і публічне ім'я. Steam не передає email.",
            "**VTG**: ідентифікатор акаунта VTG, ім'я та підтверджений email.",
          ],
        },
        'Ми не отримуємо ваших паролів від цих сервісів і не запитуємо доступу до будь-яких інших даних вашого акаунта Google, Steam чи VTG (жодного Gmail, Drive, контактів, календаря тощо).',
        '**Створений вами контент.** Плани, маркери, малюнки, назви планів і налаштування доступу, загони, які ви створюєте або до яких приєднуєтесь, а також завантажені файли місій і зображення.',
        "**Імена гостей.** Якщо ви приєднуєтесь до плану без акаунта, генерується випадкове гостьове ім'я, яке зберігається у вашому браузері; його бачать інші учасники цього плану.",
        '**Технічні дані.** Наші сервери обробляють вашу IP-адресу та стандартні дані запиту (тип браузера, час запиту), щоб надавати сервіс і захищати його від зловживань. Ми не використовуємо аналітику, рекламу чи інструменти відстеження.',
      ],
    },
    {
      id: 'google-user-data',
      title: 'Як ми використовуємо дані від Google',
      body: [
        'Дані, отримані від Google, використовуються **лише** для того, щоб:',
        {
          list: [
            'створити ваш акаунт APMO і виконати вхід;',
            "прив'язати Google як спосіб входу до наявного акаунта;",
            "показувати ваше ім'я та фото з Google у профілі й поруч із планами, над якими ви працюєте;",
            'заповнити підтверджений email вашого акаунта, щоб ви могли відновити доступ.',
          ],
        },
        'Ми не продаємо дані користувачів Google, не використовуємо їх для реклами, не передаємо третім особам, окрім випадків, необхідних для роботи сервісу (див. «Постачальники послуг»), і не використовуємо їх для навчання моделей ШІ чи машинного навчання.',
        'Використання та передача APMO інформації, отриманої від Google API, відповідає [Політиці щодо даних користувачів Google API Services](https://developers.google.com/terms/api-services-user-data-policy), зокрема вимогам Limited Use.',
      ],
    },
    {
      id: 'how-we-use',
      title: 'Як ми використовуємо ваші дані',
      body: [
        {
          list: [
            'для роботи сервісу: акаунти, збереження та поширення планів, спільна робота в реальному часі, загони;',
            'для надсилання службових листів (наприклад, відновлення пароля);',
            'для безпеки сервісу та запобігання зловживанням;',
            "щоб пам'ятати ваші налаштування (мова, звук сповіщень, стиль карти).",
          ],
        },
        'Правові підстави (GDPR): виконання договору (надання сервісу, який ви запросили) та наш законний інтерес у безпечній і стабільній роботі сервісу.',
      ],
    },
    {
      id: 'sharing',
      title: 'Хто бачить ваші дані',
      body: [
        'Ваш нікнейм, аватар і тег загону бачать інші користувачі — наприклад, у налаштуваннях доступу до плану, у списках учасників загону та в живих сесіях плану. Плани бачать ті, кому ви надали доступ, або будь-хто з посиланням, якщо ви обрали публічний доступ. Вашу адресу email ніколи не показують іншим користувачам.',
      ],
    },
    {
      id: 'service-providers',
      title: 'Постачальники послуг',
      body: [
        'Ми не продаємо й не здаємо в оренду персональні дані. Для роботи сервісу ми використовуємо невелику кількість постачальників:',
        {
          list: [
            '**Хостинг і сховище файлів** — сервери, на яких працює APMO, зберігається база даних і завантажені вами файли.',
            '**[Resend](https://resend.com)** — надсилає службові листи (передаються лише ваш email і зміст листа).',
            '**Сервери тайлів карт** — зображення карт завантажуються із серверів [OCAP](https://maps.ocap2.com) та [VTG](https://replays.vtg.in.ua); як і будь-який сайт, вони отримують вашу IP-адресу, коли браузер запитує тайл.',
            '**Google, Steam, VTG** — лише якщо ви самі обираєте вхід через них, відповідно до їхніх власних політик конфіденційності.',
          ],
        },
        'Ми можемо розкрити дані, якщо цього вимагає закон.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies і локальне сховище',
      body: [
        'Ми використовуємо лише те, що необхідно для роботи сайту:',
        {
          list: [
            '`apmo_access`, `apmo_refresh` — httpOnly cookies сесії, що зберігають вхід;',
            '`locale` — мова інтерфейсу;',
            "локальне сховище браузера — мова, звук сповіщень, стиль карти та гостьове ім'я.",
          ],
        },
        'Ми не використовуємо рекламні чи аналітичні cookies.',
      ],
    },
    {
      id: 'retention',
      title: 'Зберігання та видалення даних',
      body: [
        'Ми зберігаємо дані акаунта, доки він існує. Плани зберігаються, доки ви або їхній власник їх не видалите.',
        "Ви можете будь-коли відв'язати Google, Steam чи VTG у розділі **Профіль → Способи входу**; отримані від цього сервісу дані буде видалено з вашого акаунта. Також ви можете відкликати доступ APMO у [дозволах Google-акаунта](https://myaccount.google.com/permissions).",
        "Щоб видалити акаунт і всі пов'язані дані, напишіть нам на {email} з адреси вашого акаунта (або вкажіть свій нікнейм). Ми видалимо його протягом 30 днів.",
      ],
    },
    {
      id: 'security',
      title: 'Безпека',
      body: [
        "З'єднання шифруються через HTTPS, паролі зберігаються лише у вигляді bcrypt-хешів, а токени сесії — в httpOnly cookies, недоступних для скриптів сторінки. Жодна система не є абсолютно захищеною, але ми дбаємо про захист ваших даних і повідомимо постраждалих користувачів про витік, якщо цього вимагає закон.",
      ],
    },
    {
      id: 'your-rights',
      title: 'Ваші права',
      body: [
        'Залежно від місця проживання (наприклад, ЄС/ЄЕЗ, Велика Британія чи Україна) ви маєте право на доступ, виправлення, експорт або видалення своїх персональних даних, на заперечення проти їх обробки чи її обмеження, а також на скаргу до органу із захисту даних. Більшість даних можна змінити у профілі; з усім іншим звертайтеся на {email}.',
      ],
    },
    {
      id: 'children',
      title: 'Діти',
      body: [
        "APMO не призначений для дітей до 13 років (або до 16 років, якщо цього вимагає місцеве законодавство), і ми свідомо не збираємо їхніх персональних даних. Якщо ви вважаєте, що дитина надала нам персональні дані, зв'яжіться з нами — і ми їх видалимо.",
      ],
    },
    {
      id: 'changes',
      title: 'Зміни до політики',
      body: [
        'Ми можемо оновлювати цю політику. Дату останньої версії вказано вгорі сторінки; про суттєві зміни ми також повідомимо на сайті.',
      ],
    },
    {
      id: 'contact',
      title: 'Контакти',
      body: [
        'Питання чи запити щодо ваших даних: {email}. Також можна створити issue на [GitHub]({github}).',
      ],
    },
  ],
};

const cz: LegalDocumentContent = {
  intro: [
    'Arma Plan Maker Online („APMO“, „my“) je bezplatná nekomerční webová aplikace s otevřeným zdrojovým kódem pro tvorbu, prohlížení a sdílení taktických plánů pro hru Arma 3, dostupná na [arma-plan-maker.com](https://arma-plan-maker.com). Tyto Zásady ochrany osobních údajů vysvětlují, jaké osobní údaje shromažďujeme, jak je používáme a jaké máte možnosti.',
    'Mapu a nástroje pro plánování můžete používat bez účtu. Účet je potřeba jen pro ukládání plánů do profilu, správu přístupu k nim a členství v jednotkách.',
  ],
  sections: [
    {
      id: 'data-we-collect',
      title: 'Jaké údaje shromažďujeme',
      body: [
        '**Údaje účtu, které nám poskytnete.** Při registraci e-mailem ukládáme vaši e-mailovou adresu, uživatelské jméno a hash hesla (bcrypt — samotné heslo nikdy neukládáme). Můžete také přidat avatar, tag jednotky a jazyk rozhraní.',
        '**Údaje od poskytovatelů přihlášení.** Pokud se přihlásíte účtem třetí strany nebo jej propojíte, získáme pouze:',
        {
          list: [
            '**Google** (scopes `openid`, `email`, `profile`): identifikátor vašeho účtu Google, jméno, e-mailovou adresu (pouze pokud ji Google označí jako ověřenou) a odkaz na profilovou fotografii.',
            '**Steam** (OpenID): váš SteamID64 a veřejné jméno. Steam e-mail nesdílí.',
            '**VTG**: identifikátor účtu VTG, jméno a ověřený e-mail.',
          ],
        },
        'Nezískáváme vaše hesla k těmto službám a nežádáme přístup k žádným dalším údajům ve vašem účtu Google, Steam nebo VTG (žádný Gmail, Disk, kontakty, kalendář apod.).',
        '**Obsah, který vytvoříte.** Plány, značky, kresby, názvy plánů a nastavení přístupu, jednotky, které vytvoříte nebo do kterých vstoupíte, a nahrané soubory misí a obrázky.',
        '**Jména hostů.** Pokud se k plánu připojíte bez účtu, vygeneruje se náhodné jméno hosta, které se uloží ve vašem prohlížeči; vidí ho ostatní účastníci plánu.',
        '**Technické údaje.** Naše servery zpracovávají vaši IP adresu a běžné údaje o požadavku (typ prohlížeče, čas požadavku), abychom mohli službu poskytovat a chránit ji před zneužitím. Nepoužíváme analytické, reklamní ani sledovací nástroje.',
      ],
    },
    {
      id: 'google-user-data',
      title: 'Jak používáme údaje od Google',
      body: [
        'Údaje získané od Google používáme **pouze** k tomu, abychom:',
        {
          list: [
            'vytvořili váš účet APMO a přihlásili vás;',
            'propojili Google jako způsob přihlášení s existujícím účtem;',
            'zobrazili vaše jméno a fotografii z Google v profilu a u plánů, na kterých pracujete;',
            'doplnili ověřený e-mail k vašemu účtu, abyste mohli obnovit přístup.',
          ],
        },
        'Údaje uživatelů Google neprodáváme, nepoužíváme je k reklamě, nesdílíme je s třetími stranami kromě případů nezbytných pro provoz služby (viz „Poskytovatelé služeb“) a nepoužíváme je k trénování modelů AI ani strojového učení.',
        'Používání a předávání informací získaných z Google API ze strany APMO se řídí [Zásadami pro uživatelská data služeb Google API](https://developers.google.com/terms/api-services-user-data-policy), včetně požadavků Limited Use.',
      ],
    },
    {
      id: 'how-we-use',
      title: 'Jak vaše údaje používáme',
      body: [
        {
          list: [
            'k poskytování služby: účty, ukládání a sdílení plánů, spolupráce v reálném čase, jednotky;',
            'k odesílání servisních e-mailů (např. obnovení hesla);',
            'k zabezpečení služby a prevenci zneužití;',
            'k zapamatování vašich nastavení (jazyk, zvuk oznámení, styl mapy).',
          ],
        },
        'Právní základ (GDPR): plnění smlouvy (poskytnutí služby, o kterou jste požádali) a náš oprávněný zájem na bezpečném a funkčním provozu služby.',
      ],
    },
    {
      id: 'sharing',
      title: 'Kdo vidí vaše údaje',
      body: [
        'Vaše uživatelské jméno, avatar a tag jednotky vidí ostatní uživatelé — například v nastavení přístupu k plánu, v seznamech členů jednotky a v živých relacích plánu. Plány vidí ti, se kterými je sdílíte, nebo kdokoli s odkazem, pokud zvolíte veřejný přístup. Vaše e-mailová adresa se ostatním uživatelům nikdy nezobrazuje.',
      ],
    },
    {
      id: 'service-providers',
      title: 'Poskytovatelé služeb',
      body: [
        'Osobní údaje neprodáváme ani nepronajímáme. K provozu služby využíváme jen několik poskytovatelů:',
        {
          list: [
            '**Hosting a úložiště souborů** — servery, na kterých běží APMO, databáze a vámi nahrané soubory.',
            '**[Resend](https://resend.com)** — odesílá servisní e-maily (sdílí se pouze váš e-mail a obsah zprávy).',
            '**Servery mapových dlaždic** — obrázky map se načítají ze serverů [OCAP](https://maps.ocap2.com) a [VTG](https://replays.vtg.in.ua); jako každý web obdrží vaši IP adresu, když prohlížeč požádá o dlaždici.',
            '**Google, Steam, VTG** — pouze pokud se jejich prostřednictvím sami rozhodnete přihlásit, podle jejich vlastních zásad ochrany osobních údajů.',
          ],
        },
        'Údaje můžeme zpřístupnit, pokud to vyžaduje zákon.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies a místní úložiště',
      body: [
        'Používáme pouze to, co je nezbytné pro fungování webu:',
        {
          list: [
            '`apmo_access`, `apmo_refresh` — httpOnly cookies relace, které vás udržují přihlášené;',
            '`locale` — jazyk rozhraní;',
            'místní úložiště prohlížeče — jazyk, zvuk oznámení, styl mapy a jméno hosta.',
          ],
        },
        'Nepoužíváme reklamní ani analytické cookies.',
      ],
    },
    {
      id: 'retention',
      title: 'Uchovávání a mazání údajů',
      body: [
        'Údaje účtu uchováváme, dokud účet existuje. Plány se uchovávají, dokud je vy nebo jejich vlastník nesmažete.',
        'Google, Steam nebo VTG můžete kdykoli odpojit v sekci **Profil → Způsoby přihlášení**; údaje získané od dané služby budou z vašeho účtu odstraněny. Přístup APMO můžete také odvolat v [oprávněních účtu Google](https://myaccount.google.com/permissions).',
        'Pro smazání účtu a všech souvisejících údajů nám napište na {email} z adresy vašeho účtu (nebo uveďte své uživatelské jméno). Smažeme jej do 30 dnů.',
      ],
    },
    {
      id: 'security',
      title: 'Zabezpečení',
      body: [
        'Spojení jsou šifrována pomocí HTTPS, hesla ukládáme pouze jako bcrypt hashe a tokeny relace v httpOnly cookies, které skripty stránky nemohou číst. Žádný systém není zcela bezpečný, ale vaše údaje chráníme a v případě úniku informujeme dotčené uživatele, pokud to vyžaduje zákon.',
      ],
    },
    {
      id: 'your-rights',
      title: 'Vaše práva',
      body: [
        'V závislosti na místě vašeho pobytu (např. EU/EHP nebo Spojené království) máte právo na přístup ke svým osobním údajům, jejich opravu, export nebo výmaz, právo vznést námitku proti zpracování nebo jej omezit a podat stížnost u dozorového úřadu (v ČR Úřad pro ochranu osobních údajů). Většinu údajů upravíte v profilu; v ostatních případech nás kontaktujte na {email}.',
      ],
    },
    {
      id: 'children',
      title: 'Děti',
      body: [
        'APMO není určen dětem mladším 13 let (nebo 16 let, pokud to vyžaduje místní právo) a vědomě neshromažďujeme jejich osobní údaje. Pokud se domníváte, že nám dítě poskytlo osobní údaje, kontaktujte nás a my je smažeme.',
      ],
    },
    {
      id: 'changes',
      title: 'Změny těchto zásad',
      body: [
        'Tyto zásady můžeme aktualizovat. Datum poslední verze je uvedeno v horní části stránky; o podstatných změnách vás budeme informovat také na webu.',
      ],
    },
    {
      id: 'contact',
      title: 'Kontakt',
      body: [
        'Dotazy nebo žádosti týkající se vašich údajů: {email}. Můžete také založit issue na [GitHubu]({github}).',
      ],
    },
  ],
};

const privacyContent: Record<Language, LegalDocumentContent> = { en, uk, cz };

export { privacyContent };
