Min Helse 0.8.4 – utviklingsversjon
Bygger på vedlagt 0.6.6. Publiser filene i samme mappe og på samme origin som før for å beholde nettleserdata. Ta full sikkerhetskopi før oppdatering. Service worker cache er oppdatert.
Nytt: introduksjon, tilpassbar oversikt, ekstra målinger, dosehistorikk, faktisk inntak, behandlingsmarkører, perioder, datadekning, ukeoppsummering, AI-valg, utvidet eksport og sikkerhetskopi.
Begrensninger: Health Connect og biometrisk lås er ikke implementert; krever native integrasjon. Fotoopplasting og bildegjenkjenning er fjernet. PDF beholder eksisterende rapportfunksjon; nye måletyper og faktisk inntak er ikke inkludert i PDF. Ingen full anonymisering eller kryptering. Ingen taleintegrasjon utover tastaturets diktering. JavaScript syntakskontroll utført; ikke full nettleser- eller Android-test. Ikke validert som medisinsk utstyr.

0.7.2: Langtidsblodsukker, blodtrykk og kolesterol ligger under Andre registreringer, lukket som standard.

0.7.3: Mer prioriteter medisiner, rapporter, mål og AI. Tilpasning, sikkerhetskopi og avansert import/eksport er sammenleggbare. Versjon vises fra VERSION.

0.7.4: CSP i HTML begrenser skript til samme origin og blokkerer connect-src, rammer og objekter. Referrer-policy. _headers gir ekstra HTTP-beskyttelse på Netlify/Cloudflare Pages (andre verter må konfigureres separat). Inline CSS beholdes for kompatibilitet. Valgfri AES-256-GCM-kryptert sikkerhetskopi med PBKDF2-SHA256, 600000 iterasjoner, tilfeldig salt og IV. Passord gjelder kun sikkerhetskopi. Import begrenses til 20 MB og relevante filtyper. Lokale lagringsnøkler uendret; lokal kryptering utsatt for å unngå usikker migrering. Ingen applås. CSP hindrer ikke kompromittert kode fra samme origin eller alle mulige utgående kanaler. Ikke full sikkerhetsrevisjon eller nettlesertest. Test på samme origin etter sikkerhetskopi.

0.7.5: Rapporter har valget Alle registrerte data, uten tidsavgrensning. Eksisterende rapportinnhold beholdt.

0.8.0: Veiledet AI-analyse, medisinsk forbehold, lokal fildeling der støttet og enhetstilpasset nedlastingshjelp. Ikke full kvalitetsrevisjon.

0.8.2: Fjernet fotoopplasting for målinger og medisiner, beholdt medisinlisten og filimport for data. Kamera deaktivert i serverpolicy der støttet.

0.8.2: Del med lege: valgfri periode og datakategorier, lokal rapport, kort Helsenorge-melding, teksteksport og utskrift/PDF via nettleser. Ingen direkte integrasjon.

0.8.3: Daglig helsesjekk, kontroll av manuelle målinger. Varsler er ikke klinisk validert, ikke kontinuerlig overvåking.

0.8.4: Gjennomført-hake, registreringsrekker, kalender og milepæler basert på unike lokale datoer.

0.8.6: Avansert aktivering, lokal akseptlogg, sperrede medisinske varsler og AI, e-posttilbakemelding. HbA1c-estimat ikke implementert. Kun syntakskontroll; ikke juridisk eller klinisk godkjent.

0.8.7: Historikk først, registreringskalender og milepæler i lukkede detaljer. Milepæler hver 30. dag til 330 og ved 365.

0.8.8 INTERN TEST – alle sju valg tilgjengelige etter ny aksept. Kun fiktive data. Ikke klinisk validert; ikke distribuer før regulatorisk avklaring. HbA1c ADAG testomregning; varsler kun ved manuell registrering.

0.8.9: Intern test, versjonerte skript-URLer og cache 089. Alle sju valg tilgjengelige etter ny aksept. Ikke klinisk validert.

0.8.11: Blodsukkergraf med 15 SVG-enheter ekstra målområde på hver side av tidsaksen.

0.8.11: Ingen øvre numerisk grense for blodsukker; positive endelige tall. Blodsukkerbaserte popupvarsler fjernet, erstattet med statisk informasjon og kilde. Blodtrykksvarsler uendret.
