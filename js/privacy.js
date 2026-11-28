// Integritetspolicyn för IziSettle, IziCup och iziOffert — en policy per app, eftersom
// apparna hanterar data olika (IziCup har t.ex. en anonym räknare,
// IziSettle hämtar växelkurser). Sidan väljer app och språk:
// <privacy-policy app="izicup" language="sv">. Utan `app` visas IziSettle.
// Avsnitten numreras när de ritas.

const POLICIES = {
  izisettle: {
    en: {
      heading: "Privacy Policy",
      effectiveDate: "Effective Date: June 22, 2026",
      introduction:
        'IziSettle is committed to protecting your privacy. This Privacy Policy explains how user information is handled in connection with IziSettle ("the App").',
      items: [
        {
          title: "Information We Collect",
          content:
            "We do not collect, store, or transmit any of your personal information, usage data, or sensitive content on our own servers. Your data remains on your device and in your iCloud account.",
        },
        {
          title: "How We Use iCloud (CloudKit)",
          content:
            "If you choose to enable iCloud synchronization, the App uses your personal, private iCloud account to store your app data. This data is stored directly in your private iCloud container. You have total control over this data and can disable iCloud access for the App at any time through your device's iCloud settings. All data stored in iCloud is handled in accordance with Apple's Privacy Policy. We do not have access to, nor do we view or process, the data stored in your private iCloud.",
        },
        {
          title: "Third-Party Services",
          content:
            'We do not use third-party analytics, advertising networks, or tracking services. We do not share your personal information with any third parties. When you enter an expense in a foreign currency, the App fetches the exchange rate from open.er-api.com. Only the currency code (e.g., "EUR") is sent — no personal data. The App operates independently and respects your privacy completely.',
        },
        {
          title: "Children's Privacy",
          content:
            "The App does not knowingly collect personally identifiable information from anyone under the age of 13. If we become aware that we have collected personal information from a child under 13, we will take appropriate steps to delete such information.",
        },
        {
          title: "Data Security",
          content:
            "We are committed to ensuring the security of your information. Since we do not store your data on our servers, the security of your data depends on Apple's iCloud security measures and your device's security settings.",
        },
        {
          title: "Changes to This Privacy Policy",
          content:
            'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Effective Date" at the top.',
        },
        {
          title: "Contact Us",
          content:
            "If you have any questions or suggestions about our Privacy Policy, please contact us at support@izisettle.se.",
        },
      ],
    },
    sv: {
      heading: "Integritetspolicy",
      effectiveDate: "Giltig från: 22 juni 2026",
      introduction:
        'IziSettle är engagerat i att skydda din integritet. Denna integritetspolicy förklarar hur användarinformation hanteras i samband med IziSettle ("Appen").',
      items: [
        {
          title: "Information vi samlar in",
          content:
            "Vi samlar inte in, lagrar eller överför någon personlig information, användningsdata eller känsligt innehåll på våra servrar. Din data förblir på din enhet och i ditt iCloud-konto.",
        },
        {
          title: "Hur vi använder iCloud (CloudKit)",
          content:
            "Om du väljer att aktivera iCloud-synkronisering använder Appen ditt personliga, privata iCloud-konto för att lagra din appdata. Denna data lagras direkt i din privata iCloud-behållare. Du har fullständig kontroll över denna data och kan inaktivera iCloud-åtkomst för Appen när som helst genom enhetens iCloud-inställningar. All data som lagras i iCloud hanteras i enlighet med Apples integritetspolicy. Vi har ingen åtkomst till och vi kan inte se eller bearbeta den data som lagras i ditt privata iCloud.",
        },
        {
          title: "Tredjepartstjänster",
          content:
            'Vi använder inte analysverktyg från tredje part, reklamföretag eller spårning. Vi delar inte din personliga information med någon tredje part. När du registrerar en utgift i utländsk valuta hämtar Appen växelkursen från open.er-api.com. Endast valutakoden (t.ex. "EUR") skickas — ingen personlig data. Appen fungerar oberoende och respekterar din integritet fullständigt.',
        },
        {
          title: "Integritet för barn",
          content:
            "Appen samlar inte medvetet in personligt identifierbar information från personer under 13 år. Om vi blir medvetna om att vi har samlat in personlig information från ett barn under 13 år, kommer vi att vidta lämpliga åtgärder för att ta bort sådan information.",
        },
        {
          title: "Datasäkerhet",
          content:
            "Vi är engagerade i att säkerställa säkerheten för din information. Eftersom vi inte lagrar din data på våra servrar beror säkerheten för din data på Apples iCloud-säkerhetsåtgärder och din enhets säkerhetsinställningar.",
        },
        {
          title: "Ändringar av denna integritetspolicy",
          content:
            'Vi kan uppdatera vår integritetspolicy från tid till annan. Vi meddelar dig om ändringar genom att publicera den nya integritetspolicyn på denna sida och uppdatera "Giltig från"-datumet högst upp.',
        },
        {
          title: "Kontakta oss",
          content:
            "Om du har några frågor eller förslag om vår integritetspolicy, vänligen kontakta oss på support@izisettle.com.",
        },
      ],
    },
    de: {
      heading: "Datenschutzrichtlinie",
      effectiveDate: "Gültig ab: 22. Juni 2026",
      introduction:
        'IziSettle setzt sich für den Schutz deiner Privatsphäre ein. Diese Datenschutzrichtlinie erklärt, wie Nutzerinformationen im Zusammenhang mit IziSettle ("die App") behandelt werden.',
      items: [
        {
          title: "Informationen, die wir erfassen",
          content:
            "Wir erfassen, speichern oder übertragen keine deiner personenbezogenen Daten, Nutzungsdaten oder sensiblen Inhalte auf unseren eigenen Servern. Deine Daten verbleiben auf deinem Gerät und in deinem iCloud-Konto.",
        },
        {
          title: "Wie wir iCloud (CloudKit) nutzen",
          content:
            "Wenn du dich für die iCloud-Synchronisierung entscheidest, nutzt die App dein persönliches, privates iCloud-Konto, um deine App-Daten zu speichern. Diese Daten werden direkt in deinem privaten iCloud-Container gespeichert. Du hast die volle Kontrolle über diese Daten und kannst den iCloud-Zugriff für die App jederzeit über die iCloud-Einstellungen deines Geräts deaktivieren. Alle in iCloud gespeicherten Daten werden gemäß der Datenschutzrichtlinie von Apple behandelt. Wir haben keinen Zugriff auf die in deinem privaten iCloud gespeicherten Daten und sehen oder verarbeiten diese nicht.",
        },
        {
          title: "Drittanbieter-Dienste",
          content:
            'Wir verwenden keine Analyse-Tools, Werbenetzwerke oder Tracking-Dienste von Drittanbietern. Wir geben deine personenbezogenen Daten nicht an Dritte weiter. Wenn du eine Ausgabe in einer Fremdwährung erfasst, ruft die App den Wechselkurs von open.er-api.com ab. Es wird nur der Währungscode (z. B. "EUR") übertragen — keine personenbezogenen Daten. Die App arbeitet unabhängig und respektiert deine Privatsphäre vollständig.',
        },
        {
          title: "Datenschutz für Kinder",
          content:
            "Die App erfasst wissentlich keine personenbezogenen Daten von Personen unter 13 Jahren. Sollten wir erfahren, dass wir personenbezogene Daten eines Kindes unter 13 Jahren erfasst haben, ergreifen wir geeignete Maßnahmen, um diese Daten zu löschen.",
        },
        {
          title: "Datensicherheit",
          content:
            "Wir setzen uns für die Sicherheit deiner Informationen ein. Da wir deine Daten nicht auf unseren Servern speichern, hängt die Sicherheit deiner Daten von den iCloud-Sicherheitsmaßnahmen von Apple und den Sicherheitseinstellungen deines Geräts ab.",
        },
        {
          title: "Änderungen dieser Datenschutzrichtlinie",
          content:
            'Wir können unsere Datenschutzrichtlinie von Zeit zu Zeit aktualisieren. Wir informieren dich über Änderungen, indem wir die neue Datenschutzrichtlinie auf dieser Seite veröffentlichen und das Datum "Gültig ab" oben aktualisieren.',
        },
        {
          title: "Kontaktiere uns",
          content:
            "Wenn du Fragen oder Vorschläge zu unserer Datenschutzrichtlinie hast, wende dich bitte an support@izisettle.com.",
        },
      ],
    },
  },

  izicup: {
    sv: {
      heading: "Integritetspolicy",
      effectiveDate: "Giltig från: 31 oktober 2026",
      introduction:
        'IziCup är engagerat i att skydda din integritet. Denna integritetspolicy förklarar hur användarinformation hanteras i samband med IziCup ("Appen").',
      items: [
        {
          title: "Information vi samlar in",
          content:
            'Vi samlar inte in, lagrar eller överför någon personlig information eller känsligt innehåll på våra servrar. Din profil, dina tävlingar och dina tips finns på din enhet och i iCloud. Det enda vår server tar emot är anonym statistik: när en tävling skapas skickar Appen bara vilka turneringar den gäller (t.ex. "se.shl-2026"), och första gången du tippar en match skickar Appen bara vilken match det gäller och om du tippade 1, X eller 2 — aldrig resultatet du tippade, och inget namn, konto, enhet eller IP-adress. Servern sparar bara summor: tävlingar per turnering och dag, och antalet 1, X och 2 per match. Statistiken är inte kopplad till dig och används inte för spårning.',
        },
        {
          title: "Hur vi använder iCloud (CloudKit)",
          content:
            "Appen lagrar din profil (ditt namn) och dina tävlingar i ditt privata iCloud-konto. När du bjuder in någon till en tävling delas den via iCloud: deltagarna ser varandras namn, tips och poäng. Profilen är gemensam med IziSettle om du använder båda apparna. Du kan när som helst ta bort ditt konto i Appen eller stänga av iCloud för Appen i enhetens inställningar. All data i iCloud hanteras enligt Apples integritetspolicy, och vi har ingen åtkomst till din privata iCloud-data.",
        },
        {
          title: "Matchdata och tredjepartstjänster",
          content:
            "Matcher, resultat och lagloggor hämtas av vår server från dataleverantören Highlightly och läggs i en publik iCloud-databas som Appen läser. Appen skickar ingen information om dig för att hämta dem. Notiser om resultat och nya matcher går via iCloud, och påminnelser före avspark skapas på din enhet. Vi använder inte analysverktyg från tredje part, reklam eller spårning, och vi delar inte din information med någon tredje part.",
        },
        {
          title: "Integritet för barn",
          content:
            "Appen samlar inte medvetet in personligt identifierbar information från personer under 13 år. Om vi blir medvetna om att vi har samlat in personlig information från ett barn under 13 år, kommer vi att vidta lämpliga åtgärder för att ta bort sådan information.",
        },
        {
          title: "Datasäkerhet",
          content:
            "Din profil, dina tävlingar och tips lagras i iCloud, så deras säkerhet beror på Apples iCloud-säkerhetsåtgärder och din enhets säkerhetsinställningar. Statistiken på vår server innehåller bara summor, inget om enskilda personer.",
        },
        {
          title: "Ändringar av denna integritetspolicy",
          content:
            'Vi kan uppdatera vår integritetspolicy från tid till annan. Vi meddelar dig om ändringar genom att publicera den nya integritetspolicyn på denna sida och uppdatera "Giltig från"-datumet högst upp.',
        },
        {
          title: "Kontakta oss",
          content:
            "Om du har några frågor eller förslag om vår integritetspolicy, vänligen kontakta oss på support@izisettle.com.",
        },
      ],
    },
    en: {
      heading: "Privacy Policy",
      effectiveDate: "Effective Date: October 31, 2026",
      introduction:
        'IziCup is committed to protecting your privacy. This Privacy Policy explains how user information is handled in connection with IziCup ("the App").',
      items: [
        {
          title: "Information We Collect",
          content:
            'We do not collect, store, or transmit any of your personal information or sensitive content on our own servers. Your profile, competitions and tips stay on your device and in iCloud. The only thing our server receives is anonymous statistics: when a competition is created, the App sends only which tournaments it covers (for example "se.shl-2026"), and the first time you tip a match the App sends only which match it is and whether you tipped 1, X or 2 — never the score you tipped, and no name, account, device or IP address. The server stores only totals: competitions per tournament and day, and the number of 1, X and 2 per match. The statistics are not linked to you and are not used for tracking.',
        },
        {
          title: "How We Use iCloud (CloudKit)",
          content:
            "The App stores your profile (your name) and your competitions in your private iCloud account. When you invite someone to a competition, it is shared through iCloud: participants see each other's names, tips and points. The profile is shared with IziSettle if you use both apps. You can delete your account in the App or turn off iCloud for the App in your device settings at any time. All data in iCloud is handled in accordance with Apple's Privacy Policy, and we have no access to your private iCloud data.",
        },
        {
          title: "Match Data and Third-Party Services",
          content:
            "Matches, results and team logos are fetched by our server from the data provider Highlightly and placed in a public iCloud database that the App reads. The App sends no information about you to get them. Notifications about results and new matches are delivered through iCloud, and reminders before kick-off are created on your device. We do not use third-party analytics, advertising or tracking, and we do not share your information with any third parties.",
        },
        {
          title: "Children's Privacy",
          content:
            "The App does not knowingly collect personally identifiable information from anyone under the age of 13. If we become aware that we have collected personal information from a child under 13, we will take appropriate steps to delete such information.",
        },
        {
          title: "Data Security",
          content:
            "Your profile, competitions and tips are stored in iCloud, so their security depends on Apple's iCloud security measures and your device's security settings. The statistics on our server hold only totals, nothing about individuals.",
        },
        {
          title: "Changes to This Privacy Policy",
          content:
            'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Effective Date" at the top.',
        },
        {
          title: "Contact Us",
          content:
            "If you have any questions or suggestions about our Privacy Policy, please contact us at support@izisettle.com.",
        },
      ],
    },
  },

  izioffert: {
    sv: {
      heading: "Integritetspolicy",
      effectiveDate: "Giltig från: 28 november 2026",
      introduction:
        'Den här integritetspolicyn förklarar hur information hanteras i iziOffert ("Appen") och på sidan där din kund ser offerten ("Offertsidan").',
      items: [
        {
          title: "Dina offerter och inställningar",
          content:
            "Offerter, kunduppgifter, priser och dina inställningar (till exempel timpris och påslag) sparas på din enhet och i ditt privata iCloud-konto, så att de finns på alla dina Apple-enheter. Vi har ingen åtkomst till din privata iCloud-data. All data i iCloud hanteras enligt Apples integritetspolicy. Du kan när som helst stänga av iCloud för Appen i enhetens inställningar.",
        },
        {
          title: "Mikrofon och taligenkänning",
          content:
            "När du berättar om ett jobb med rösten görs talet om till text på din enhet med Apples taligenkänning. Ljudet spelas inte in, sparas inte och skickas inte till oss. Första gången kan enheten ladda ner Apples svenska språkmodell. Appen använder bara mikrofonen medan du spelar in.",
        },
        {
          title: "När du skickar en offert som länk",
          content:
            "För att din kund ska kunna se och svara på offerten utan Appen sparas en kopia av offerten på vår server hos Cloudflare: ditt företagsnamn och dina kontaktuppgifter, kundens namn och adress, jobbet, raderna och priserna. Kundens svar (godkänd, avböjd eller en fråga), namnet kunden skriver och tidpunkten sparas också och skickas till dig i Appen. Länken innehåller en lång slumpmässig kod som bara du och kunden har. Kopian raderas 12 månader efter att offerten skickades.",
        },
        {
          title: "För dig som har fått en offert",
          content:
            "Det är hantverkaren som skickade offerten som ansvarar för dina personuppgifter i den. Vi lagrar dem för hantverkarens räkning och använder dem inte till något annat. Offertsidan använder inga kakor, ingen analys och ingen spårning. Koden i länken står efter tecknet # och skickas därför inte till webbplatsens server, bara till vår offerttjänst för att hämta offerten. Vill du att uppgifterna tas bort kan du kontakta hantverkaren eller oss.",
        },
        {
          title: "Tredjepartstjänster",
          content:
            "Vi använder inte analysverktyg, reklam eller spårning, och vi säljer eller delar inte din information med någon tredje part. Utöver Apples iCloud och taligenkänning använder vi bara Cloudflare för att lagra och visa offerter som skickas som länk.",
        },
        {
          title: "Datasäkerhet",
          content:
            "Det som sparas i iCloud skyddas av Apples säkerhetsåtgärder och din enhets inställningar. Offerter som skickas som länk lagras krypterat hos Cloudflare och kan bara öppnas med länkens kod. Den som får tag på hela länken kan se offerten, så dela den bara med kunden.",
        },
        {
          title: "Ändringar av denna integritetspolicy",
          content:
            'Vi kan uppdatera integritetspolicyn, till exempel när Appen får nya funktioner. Den nya policyn publiceras på den här sidan och datumet "Giltig från" högst upp uppdateras.',
        },
        {
          title: "Kontakta oss",
          content:
            "Har du frågor om integritetspolicyn, eller vill du att uppgifter tas bort, kontakta oss på support@izisettle.com.",
        },
      ],
    },
    en: {
      heading: "Privacy Policy",
      effectiveDate: "Effective Date: November 28, 2026",
      introduction:
        'This Privacy Policy explains how information is handled in iziOffert ("the App") and on the page where your customer views the quote ("the Quote Page").',
      items: [
        {
          title: "Your Quotes and Settings",
          content:
            "Quotes, customer details, prices and your settings (such as hourly rate and markup) are stored on your device and in your private iCloud account, so they are available on all your Apple devices. We have no access to your private iCloud data. All data in iCloud is handled in accordance with Apple's Privacy Policy. You can turn off iCloud for the App in your device settings at any time.",
        },
        {
          title: "Microphone and Speech Recognition",
          content:
            "When you describe a job by voice, your speech is turned into text on your device using Apple's speech recognition. The audio is not recorded, stored or sent to us. The first time, your device may download Apple's Swedish language model. The App only uses the microphone while you are recording.",
        },
        {
          title: "When You Send a Quote as a Link",
          content:
            "So that your customer can view and answer the quote without the App, a copy of the quote is stored on our server at Cloudflare: your company name and contact details, the customer's name and address, the job, the lines and the prices. The customer's answer (accepted, declined or a question), the name they enter and the time are also stored and sent to you in the App. The link contains a long random code that only you and the customer have. The copy is deleted 12 months after the quote was sent.",
        },
        {
          title: "If You Have Received a Quote",
          content:
            "The tradesperson who sent the quote is responsible for your personal data in it. We store it on their behalf and do not use it for anything else. The Quote Page uses no cookies, analytics or tracking. The code in the link comes after the # sign, so it is not sent to the website's server, only to our quote service to fetch the quote. If you want the data removed, contact the tradesperson or us.",
        },
        {
          title: "Third-Party Services",
          content:
            "We do not use analytics, advertising or tracking, and we do not sell or share your information with any third party. Apart from Apple's iCloud and speech recognition, we only use Cloudflare to store and show quotes sent as links.",
        },
        {
          title: "Data Security",
          content:
            "Data in iCloud is protected by Apple's security measures and your device settings. Quotes sent as links are stored encrypted at Cloudflare and can only be opened with the link's code. Anyone who gets hold of the whole link can see the quote, so only share it with the customer.",
        },
        {
          title: "Changes to This Privacy Policy",
          content:
            'We may update this Privacy Policy, for example when the App gets new features. The new policy is published on this page and the "Effective Date" at the top is updated.',
        },
        {
          title: "Contact Us",
          content:
            "If you have questions about this Privacy Policy, or want data removed, contact us at support@izisettle.com.",
        },
      ],
    },
  },
};

class PrivacyPolicy extends HTMLElement {
  static get observedAttributes() {
    return ["language", "app"];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue && this.isConnected) {
      this.render();
    }
  }

  getTranslations() {
    const app = POLICIES[this.getAttribute("app")] || POLICIES.izisettle;
    const language = this.getAttribute("language") || "en";
    return app[language] || app.en;
  }

  render() {
    const t = this.getTranslations();
    const language = this.getAttribute("language") || "en";
    // iziOffert i brons, de andra apparna i lila.
    const gradient =
      this.getAttribute("app") === "izioffert" ? "izi-gradient izi-gradient--bronze" : "izi-gradient";

    const policyItems = t.items
      .map(
        ({ title, content }, index) => `
        <section class="policy-item">
          <h2 class="${gradient}">${index + 1}. ${title}</h2>
          <p>${content}</p>
        </section>`,
      )
      .join("");

    this.innerHTML = `
      <article class="privacy-policy" lang="${language}" aria-labelledby="privacy-heading">
        <header>
          <h1 id="privacy-heading" class="${gradient}">${t.heading}</h1>
          <p class="effective-date">${t.effectiveDate}</p>
        </header>

        <p class="introduction">${t.introduction}</p>

        ${policyItems}
      </article>
    `;
  }
}

customElements.define("privacy-policy", PrivacyPolicy);
