# Le lezioni della frontiera

Una lezione nasce da un file solo, con l'italiano e l'inglese affiancati, e diventa due testi: `content/frontiera/lezioni/<nome>.md` e il suo corrispondente in `lingue/en/contenuti/frontiera/lezioni/`. Così le due versioni conservano la stessa struttura, le stesse formule e le stesse risposte.

Il contenuto di una lezione, le sezioni e i blocchi sono descritti in [docs/didattica/FRONTIERA.md](../../docs/didattica/FRONTIERA.md).

## I passi

```sh
python3 tools/lezioni/scrivi.py sistemi                       # scrive le lezioni il cui nome comincia così
python3 tools/lezioni/scrivi.py --uscite sistemi-lineari-3    # esegue i programmi e riporta ciò che stampano
python3 tools/lezioni/scrivi.py --controlla                 # dice quali lezioni differiscono dal loro sorgente
python3 tools/lezioni/anteprima.py figure gradini           # fotografa una figura
npm run build
python3 tools/lezioni/anteprima.py lezione sistemi-lineari-3 sistemi-lineari-3:en:390
npm test
npm run collaudo -- frontiera                                 # GAIA_STAZIONI=<stazioni> per provarne alcune
```

## Il sorgente

I sorgenti sono in `sources/frontiera/lezioni/`, uno per lezione. In testa il nome della lezione, i titoli e le sezioni dei due livelli più alti, con le due lingue divise da « ¦ »; poi il testo.

```text
unit: sistemi-lineari-3
titolo: Algoritmo di eliminazione di Gauss ¦ The Gaussian elimination algorithm
sottotitolo: La sostituzione all'indietro, i pivot e il costo ¦ Back substitution, pivots and cost
applica: formalismo esempi esercizi
approfondisci: dimostrazione

# problema
::: problema Un metodo che non chiede fantasia ¦ A method that asks for no imagination
Con due equazioni si trova a occhio la combinazione che elimina un'incognita, per esempio $R_2-0,5R_1$.
@ With two equations the combination that eliminates an unknown is found at a glance, for example $R_2-0,5R_1$.
:::
= $x=1$, ⟦quindi¦so⟧ $x>0$
{{fig:gradini}}
```

- Il titolo nomina l'argomento con il termine in uso nei libri universitari, in non più di 55 caratteri, e quel termine compare anche nel testo. Il sottotitolo lo spiega con parole comuni, senza ripeterlo.
- Lo stesso vale per tutti i riquadri, entro 65 caratteri, e per i laboratori e i loro strumenti: «Legge di Amdahl», «Esecuzione dell'algoritmo di Dijkstra», «Valore $p$ confuso con grandezza dell'effetto». Il titolo comincia dal nome, senza articolo e senza domande, ed è diverso da quelli degli altri riquadri della lezione. Chi legge l'indice di una lezione deve capire di che cosa parla ogni esercizio prima di aprirlo. Soltanto «Idea in parole» e la sintesi usano parole comuni. `tests/frontiera/titoli.test.mjs` controlla ogni titolo nelle due lingue.
- La riga che comincia con `@` è l'inglese di quella che la precede.
- La riga che comincia con `=` vale per entrambe; le parole diverse stanno fra `⟦italiano¦inglese⟧`.
- Formule, tabelle di soli numeri e righe JSON valgono da sole per le due lingue. Nelle formule la virgola decimale diventa un punto in inglese.
- `{{fig:nome}}` richiama una funzione di `figure/`, un modulo per settore; `figure/base.py` offre un piano cartesiano con curve, punti e scritte.

`bilingue.py` spiega in testa il formato per intero.

Le lezioni di quattro stazioni nate prima di questo formato (automi, autovalori, qubit, ricorsione) si correggono direttamente nei due file Markdown.

## Le verifiche

1. I numeri di esempi, esercizi e domande si calcolano due volte, con strumenti diversi.
2. I programmi in Python, Qiskit, Q#, C++, assembly e SQL si eseguono davvero: `tests/frontiera/codice.test.mjs` ne confronta l'uscita. Un programma che carica Qiskit comincia con ` ```qiskit `; quelli in Python usano la libreria di base, al più `numpy`. Per Qiskit e Q# servono i pacchetti `qiskit` e `qdk`, nelle versioni scritte in `.github/workflows/pages.yml`.
3. Le domande si risolvono una seconda volta senza vedere le risposte: `python3 tools/lezioni/domande.py <nome>` le elenca, con `--chiavi` dà le soluzioni nello stesso ordine. Su lezioni appena scritte si passa prima `--mescola`, che cambia posto alle risposte giuste.
4. `tests/frontiera/lezioni.test.mjs` controlla sezioni, lunghezza, formule e rimandi nelle due lingue.
