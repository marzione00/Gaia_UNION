# GAIA, Beyond Knowledge

Un atlante delle scienze da esplorare: matematica, fisica, chimica e biologia in una galassia di 125 pianeti, e oltre la galassia i temi dell'università. Si naviga in 3D, si legge, si sperimenta, ci si mette alla prova. In italiano e in inglese.

**Il sito: https://marzione00.github.io/Gaia_UNION/** · [English](https://marzione00.github.io/Gaia_UNION/en/) · [versione leggera, senza grafica 3D](https://marzione00.github.io/Gaia_UNION/leggera.html)

![La galassia di GAIA: quattro bracci, uno per disciplina](previews/galassia.jpg)

## Che cosa contiene

| | |
|---|---|
| **125 unità** | 25 di matematica, 40 di fisica (15 di astrofisica), 25 di chimica, 35 di biologia e astrobiologia; ognuna ha un percorso guidato in tre livelli, un laboratorio e una verifica |
| **100 capitoli e 2365 moduli** | Un libro di fisica, chimica e biologia, e schede brevi da scoprire nei luoghi dei pianeti |
| **Le prove** | Quesiti a risposta multipla generati da modelli con parametri, per le simulazioni dei test d'ingresso: ogni prova ha numeri nuovi, spiegazioni e un ripasso |
| **La frontiera** | Cinque galassie di livello universitario (matematica, informatica, dati, quantum, cybersecurity), con 128 stazioni in programma; tutta la matematica dalla logica all'analisi, tutta l'informatica dal bit alla progettazione del software e tutta la galassia dei dati, dalla statistica alle reti neurali, sono pronte, insieme a fondamenti, circuiti, algoritmi, rumore, hardware e applicazioni della galassia quantistica, con 392 lezioni e ottantotto laboratori |
| **Le Artes** | Le altre opere dell'autore, dieci siti: ogni stazione dell'informatica, dei dati, del quantum e della cybersecurity, e molte unità, indicano la pagina da cui l'argomento continua |
| **I mondi** | Superfici, specie, colonie, stazioni e navi generate dal codice a partire da modelli fisici, da percorrere a piedi o in volo |

Il diario dello studente resta nel suo browser e si esporta in un file; il sito non raccoglie dati.

| | |
|---|---|
| ![La superficie di un pianeta, con specie e luoghi da esplorare](previews/superficie.jpg) | ![La scelta di una prova: discipline e unità](previews/prova.jpg) |
| ![L'ammasso: GAIA e le cinque galassie della frontiera](previews/frontiera.jpg) | ![Una lezione di algebra lineare](previews/lezione.jpg) |

## Provarlo sul proprio computer

Serve Node.js 22 o successivo; su Windows basta aprire `AVVIA_WINDOWS.bat`.

```sh
npm start
```

Il sito risponde su http://localhost:8000. Va aperto da lì: con un doppio clic su `index.html` il browser blocca i moduli.

## Lavorare al codice

```sh
npm install          # una volta sola
npm run lint         # formato e regole
npm test             # test
npm run build        # il sito da pubblicare, in dist/
npm run collaudo     # le prove nel browser
```

- [La mappa del codice](docs/ARCHITETTURA.md)
- [Come contribuire](docs/CONTRIBUIRE.md): le regole, come si aggiunge una lezione, un laboratorio, una vista
- [Il collaudo](docs/COLLAUDO.md)
- [Tutta la documentazione](docs/README.md), comprese le guide per i docenti
- [Le novità di ogni versione](CHANGELOG.md)

## Pubblicazione

A ogni aggiornamento di `main` il flusso `.github/workflows/pages.yml` esegue test, controlli e costruzione, prova il sito in un browser e lo pubblica con GitHub Pages. Le richieste di unione lasciano fermo il flusso, per contenerne il consumo. Gli stessi controlli si eseguono prima in locale, e «Run workflow» li avvia a mano su qualunque ramo.

## Licenza

Le parti originali di GAIA, di Marzio De Corato, sono distribuite con **Creative Commons Attribuzione-NonCommerciale 4.0 Internazionale (CC BY-NC 4.0)**: si possono condividere e adattare citando l'autore, per fini non commerciali. Ambito e attribuzione sono in [LICENSE.md](LICENSE.md), il testo integrale in [LICENSE](LICENSE) e sul [sito di Creative Commons](https://creativecommons.org/licenses/by-nc/4.0/deed.it).

Le dispense in PDF, le mappe della NASA e gli altri materiali di terzi conservano le condizioni delle loro fonti, elencate in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
