import type { Language } from '@/shared/lib/i18n/lib';

import type { LegalDocumentContent } from '../types';

const en: LegalDocumentContent = {
  intro: [
    'These Terms of Service ("Terms") govern your use of Arma Plan Maker Online ("APMO", "the service") at [arma-plan-maker.com](https://arma-plan-maker.com). By using the service you agree to these Terms and to our [Privacy Policy](/privacy). If you do not agree, please do not use APMO.',
  ],
  sections: [
    {
      id: 'service',
      title: 'The service',
      body: [
        'APMO is a free, non-commercial, open-source tool for creating, viewing and sharing tactical plans for Arma 3: maps, markers, mission briefings and slots, with real-time collaboration. It is a fan project and is not affiliated with, endorsed or sponsored by Bohemia Interactive, Google, Valve or any other third party.',
        'The service is provided free of charge. We may change, suspend or discontinue any part of it at any time.',
      ],
    },
    {
      id: 'accounts',
      title: 'Accounts',
      body: [
        {
          list: [
            'You can use many features without an account. To create an account you must be at least 13 years old (or the minimum age required in your country).',
            "You may sign up with email and password or with Google, Steam or VTG. When you use a third-party sign-in, that provider's terms also apply.",
            'Keep your login details safe. You are responsible for activity on your account; tell us at {email} if you suspect unauthorised access.',
            'Your username must not impersonate others or be offensive. We may change or remove such usernames.',
          ],
        },
      ],
    },
    {
      id: 'content',
      title: 'Your content',
      body: [
        'You keep all rights to the plans, markers, files and other content you create or upload ("your content"). You give us a non-exclusive, worldwide, royalty-free licence to store, process and display your content only as needed to run the service — for example, to show a plan to the people you share it with.',
        'You are responsible for your content and for who you share it with. If you make a plan public, anyone with the link can see it (and edit it, if you allow editing). Only upload content you have the right to share.',
      ],
    },
    {
      id: 'acceptable-use',
      title: 'Acceptable use',
      body: [
        'You agree not to:',
        {
          list: [
            "upload or share illegal, hateful, harassing or sexually explicit content, or content that infringes others' rights;",
            'upload malware or files intended to harm the service or other users;',
            'try to access accounts, plans or data you are not allowed to access;',
            'overload, scrape or disrupt the service, or bypass its limits and security;',
            "use the service to spam or to collect other users' personal data.",
          ],
        },
      ],
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual property',
      body: [
        'Arma 3 content and trademarks belong to Bohemia Interactive and are used under the Bohemia Interactive Community Licenses — see the [Licence](/licence) page. Map tiles are provided by third-party OCAP servers. Google, Steam and VTG names and logos belong to their owners.',
        "APMO's source code is available on [GitHub]({github}) under the licence stated in the repository.",
      ],
    },
    {
      id: 'termination',
      title: 'Suspension and termination',
      body: [
        'You can stop using APMO at any time and ask us to delete your account (see the [Privacy Policy](/privacy#retention)). We may remove content or suspend or delete accounts that break these Terms or put the service or other users at risk.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      body: [
        'The service is provided "as is" and "as available", without warranties of any kind. We do not guarantee that it will be uninterrupted, error-free or that your data will never be lost — keep your own copies of important plans (for example, via "Copy Markers").',
      ],
    },
    {
      id: 'liability',
      title: 'Limitation of liability',
      body: [
        'To the maximum extent permitted by law, the APMO authors are not liable for any indirect, incidental or consequential damages, or for any loss of data, arising from your use of the service. Nothing in these Terms limits liability that cannot be limited by law.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to these Terms',
      body: [
        'We may update these Terms. The date of the latest version is shown at the top of this page. If you keep using APMO after a change, you accept the updated Terms.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      body: ['Questions about these Terms: {email} or [GitHub]({github}).'],
    },
  ],
};

const uk: LegalDocumentContent = {
  intro: [
    'Ці Умови використання («Умови») регулюють користування Arma Plan Maker Online («APMO», «сервіс») на [arma-plan-maker.com](https://arma-plan-maker.com). Користуючись сервісом, ви погоджуєтесь із цими Умовами та нашою [Політикою конфіденційності](/privacy). Якщо ви не згодні, будь ласка, не користуйтеся APMO.',
  ],
  sections: [
    {
      id: 'service',
      title: 'Сервіс',
      body: [
        "APMO — безкоштовний некомерційний інструмент із відкритим кодом для створення, перегляду та поширення тактичних планів для Arma 3: карти, маркери, брифінги місій і слоти, зі спільною роботою в реальному часі. Це фанатський проєкт, не пов'язаний із Bohemia Interactive, Google, Valve чи іншими третіми сторонами і не схвалений ними.",
        'Сервіс надається безкоштовно. Ми можемо будь-коли змінити, призупинити або припинити роботу будь-якої його частини.',
      ],
    },
    {
      id: 'accounts',
      title: 'Акаунти',
      body: [
        {
          list: [
            'Багатьма функціями можна користуватися без акаунта. Щоб створити акаунт, вам має бути щонайменше 13 років (або мінімальний вік, встановлений у вашій країні).',
            'Зареєструватися можна через email і пароль або через Google, Steam чи VTG. Під час входу через сторонній сервіс також діють його умови.',
            'Бережіть свої дані для входу. Ви відповідаєте за дії у своєму акаунті; повідомте нам на {email}, якщо підозрюєте несанкціонований доступ.',
            'Нікнейм не повинен видавати вас за іншу особу чи бути образливим. Ми можемо змінити або видалити такі нікнейми.',
          ],
        },
      ],
    },
    {
      id: 'content',
      title: 'Ваш контент',
      body: [
        'Усі права на плани, маркери, файли та інший створений чи завантажений вами контент («ваш контент») залишаються за вами. Ви надаєте нам невиключну, всесвітню, безоплатну ліцензію на зберігання, обробку й показ вашого контенту лише в обсязі, необхідному для роботи сервісу, — наприклад, щоб показати план тим, кому ви надали доступ.',
        'Ви відповідаєте за свій контент і за те, кому його надаєте. Якщо ви робите план публічним, його може переглянути (і редагувати, якщо ви це дозволили) будь-хто з посиланням. Завантажуйте лише той контент, яким маєте право ділитися.',
      ],
    },
    {
      id: 'acceptable-use',
      title: 'Допустиме використання',
      body: [
        'Ви погоджуєтесь не:',
        {
          list: [
            'завантажувати й не поширювати незаконний, ненависницький, образливий чи відверто сексуальний контент або контент, що порушує права інших;',
            'завантажувати шкідливе ПЗ чи файли, призначені зашкодити сервісу або іншим користувачам;',
            'намагатися отримати доступ до акаунтів, планів чи даних, до яких ви не маєте доступу;',
            'перевантажувати, масово збирати дані чи порушувати роботу сервісу або обходити його обмеження й захист;',
            'використовувати сервіс для спаму чи збору персональних даних інших користувачів.',
          ],
        },
      ],
    },
    {
      id: 'intellectual-property',
      title: 'Інтелектуальна власність',
      body: [
        'Контент і торгові марки Arma 3 належать Bohemia Interactive і використовуються за ліцензіями спільноти Bohemia Interactive — див. сторінку [Ліцензія](/licence). Тайли карт надаються сторонніми серверами OCAP. Назви та логотипи Google, Steam і VTG належать їхнім власникам.',
        'Вихідний код APMO доступний на [GitHub]({github}) за ліцензією, зазначеною в репозиторії.',
      ],
    },
    {
      id: 'termination',
      title: 'Призупинення та припинення',
      body: [
        'Ви можете будь-коли припинити користуватися APMO та попросити видалити акаунт (див. [Політику конфіденційності](/privacy#retention)). Ми можемо видаляти контент, призупиняти чи видаляти акаунти, що порушують ці Умови або становлять загрозу для сервісу чи інших користувачів.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Відмова від гарантій',
      body: [
        'Сервіс надається «як є» і «як доступно», без будь-яких гарантій. Ми не гарантуємо безперебійної чи безпомилкової роботи або того, що ваші дані ніколи не буде втрачено, — зберігайте власні копії важливих планів (наприклад, через «Копіювати маркери»).',
      ],
    },
    {
      id: 'liability',
      title: 'Обмеження відповідальності',
      body: [
        "У максимальному обсязі, дозволеному законом, автори APMO не несуть відповідальності за непрямі, випадкові чи побічні збитки або втрату даних, пов'язані з використанням сервісу. Ніщо в цих Умовах не обмежує відповідальності, яку не можна обмежити за законом.",
      ],
    },
    {
      id: 'changes',
      title: 'Зміни до Умов',
      body: [
        'Ми можемо оновлювати ці Умови. Дату останньої версії вказано вгорі сторінки. Продовжуючи користуватися APMO після змін, ви приймаєте оновлені Умови.',
      ],
    },
    {
      id: 'contact',
      title: 'Контакти',
      body: ['Питання щодо цих Умов: {email} або [GitHub]({github}).'],
    },
  ],
};

const cz: LegalDocumentContent = {
  intro: [
    'Tyto Podmínky užívání („Podmínky“) upravují používání Arma Plan Maker Online („APMO“, „služba“) na [arma-plan-maker.com](https://arma-plan-maker.com). Používáním služby souhlasíte s těmito Podmínkami a s našimi [Zásadami ochrany osobních údajů](/privacy). Pokud nesouhlasíte, APMO prosím nepoužívejte.',
  ],
  sections: [
    {
      id: 'service',
      title: 'Služba',
      body: [
        'APMO je bezplatný nekomerční nástroj s otevřeným zdrojovým kódem pro tvorbu, prohlížení a sdílení taktických plánů pro Arma 3: mapy, značky, briefingy misí a sloty se spoluprací v reálném čase. Jde o fanouškovský projekt, který není přidružen ke společnostem Bohemia Interactive, Google, Valve ani jiným třetím stranám a není jimi schválen či sponzorován.',
        'Služba je poskytována zdarma. Kteroukoli její část můžeme kdykoli změnit, pozastavit nebo ukončit.',
      ],
    },
    {
      id: 'accounts',
      title: 'Účty',
      body: [
        {
          list: [
            'Mnoho funkcí lze používat bez účtu. K vytvoření účtu vám musí být alespoň 13 let (nebo minimální věk stanovený ve vaší zemi).',
            'Registrovat se můžete e-mailem a heslem nebo přes Google, Steam či VTG. Při přihlášení přes třetí stranu platí i její podmínky.',
            'Chraňte své přihlašovací údaje. Za aktivitu na svém účtu odpovídáte vy; pokud máte podezření na neoprávněný přístup, napište nám na {email}.',
            'Uživatelské jméno se nesmí vydávat za jinou osobu ani být urážlivé. Taková jména můžeme změnit nebo odstranit.',
          ],
        },
      ],
    },
    {
      id: 'content',
      title: 'Váš obsah',
      body: [
        'Veškerá práva k plánům, značkám, souborům a dalšímu obsahu, který vytvoříte nebo nahrajete („váš obsah“), zůstávají vám. Udělujete nám nevýhradní, celosvětovou, bezúplatnou licenci k ukládání, zpracování a zobrazování vašeho obsahu pouze v rozsahu nezbytném pro provoz služby — například k zobrazení plánu těm, se kterými jej sdílíte.',
        'Za svůj obsah a za to, s kým jej sdílíte, odpovídáte vy. Pokud plán zveřejníte, může jej vidět (a upravovat, pokud úpravy povolíte) kdokoli s odkazem. Nahrávejte pouze obsah, který máte právo sdílet.',
      ],
    },
    {
      id: 'acceptable-use',
      title: 'Přijatelné použití',
      body: [
        'Zavazujete se, že nebudete:',
        {
          list: [
            'nahrávat ani sdílet nezákonný, nenávistný, obtěžující nebo sexuálně explicitní obsah či obsah porušující práva jiných;',
            'nahrávat malware nebo soubory určené k poškození služby či jiných uživatelů;',
            'pokoušet se získat přístup k účtům, plánům nebo údajům, ke kterým nemáte oprávnění;',
            'přetěžovat, hromadně stahovat nebo narušovat službu či obcházet její omezení a zabezpečení;',
            'používat službu k rozesílání spamu nebo ke shromažďování osobních údajů jiných uživatelů.',
          ],
        },
      ],
    },
    {
      id: 'intellectual-property',
      title: 'Duševní vlastnictví',
      body: [
        'Obsah a ochranné známky Arma 3 patří společnosti Bohemia Interactive a jsou používány v souladu s komunitními licencemi Bohemia Interactive — viz stránka [Licence](/licence). Mapové dlaždice poskytují servery OCAP třetích stran. Názvy a loga Google, Steam a VTG patří jejich vlastníkům.',
        'Zdrojový kód APMO je dostupný na [GitHubu]({github}) pod licencí uvedenou v repozitáři.',
      ],
    },
    {
      id: 'termination',
      title: 'Pozastavení a ukončení',
      body: [
        'APMO můžete kdykoli přestat používat a požádat o smazání účtu (viz [Zásady ochrany osobních údajů](/privacy#retention)). Obsah porušující tyto Podmínky můžeme odstranit a účty, které je porušují nebo ohrožují službu či jiné uživatele, pozastavit nebo smazat.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Vyloučení záruk',
      body: [
        'Služba je poskytována „tak, jak je“ a „podle dostupnosti“, bez jakýchkoli záruk. Nezaručujeme nepřetržitý ani bezchybný provoz ani to, že vaše údaje nikdy nebudou ztraceny — uchovávejte si vlastní kopie důležitých plánů (např. pomocí „Kopírovat markery“).',
      ],
    },
    {
      id: 'liability',
      title: 'Omezení odpovědnosti',
      body: [
        'V maximálním rozsahu povoleném zákonem autoři APMO neodpovídají za nepřímé, nahodilé ani následné škody ani za ztrátu dat vzniklé v souvislosti s používáním služby. Nic v těchto Podmínkách neomezuje odpovědnost, kterou podle zákona omezit nelze.',
      ],
    },
    {
      id: 'changes',
      title: 'Změny Podmínek',
      body: [
        'Tyto Podmínky můžeme aktualizovat. Datum poslední verze je uvedeno v horní části stránky. Pokud budete APMO používat i po změně, přijímáte aktualizované Podmínky.',
      ],
    },
    {
      id: 'contact',
      title: 'Kontakt',
      body: ['Dotazy k těmto Podmínkám: {email} nebo [GitHub]({github}).'],
    },
  ],
};

const termsContent: Record<Language, LegalDocumentContent> = { en, uk, cz };

export { termsContent };
