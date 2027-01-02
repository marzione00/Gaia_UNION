---
unit: fondamenti-di-programmazione-4
titolo: Interpretazione e convalida dei dati
sottotitolo: Testi da interpretare, dogane da presidiare, guasti da annunciare: il codice che incontra dati veri
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
---
## Il problema {#problema}

::: problema Perdita della Mars Climate Orbiter
Il $23$ settembre $1999$ la sonda Mars Climate Orbiter arrivò a Marte dopo nove mesi di viaggio, passò dietro il pianeta e non tornò più. Le istruzioni erano corrette, i calcoli pure. Un programma a terra scriveva in un file la spinta dei piccoli motori in libbre per secondo; un altro la leggeva credendola in newton per secondo, $4{,}45$ volte più piccola. Quel numero passò da un programma all'altro per mesi. Che cosa sarebbe servito per fermarlo?
:::

Fin qui i dati li abbiamo scelti noi. Nel mondo arrivano da tastiere, file, sensori, altri programmi, e arrivano come **testo**: incompleti, scritti in altri modi, a volte sbagliati. Metà del lavoro di un programma vero sta sulla porta.

## L'idea in parole {#idea}

::: idea La dogana
Un paese tranquillo ha una dogana al confine: si aprono le valigie una volta sola, lì, e chi è passato gira senza essere più controllato. Un programma ben fatto è uguale. Ai bordi c'è il codice che riceve testo e lo trasforma in dati sicuri, oppure lo rifiuta dicendo perché. All'interno ogni funzione può fidarsi: le quantità sono interi positivi, le date esistono, le unità sono quelle dichiarate.
:::

Senza dogana i controlli si spargono ovunque, qualcuno si dimentica, e il dato cattivo viaggia fino a un punto lontano, dove l'errore che compare parla di tutt'altro.

L'analogia ha due limiti.

- Un doganiere si affida al sospetto. Una dogana di codice applica regole scritte: quello che le regole tacciono passa.
- Una valigia rifiutata torna indietro. Un dato rifiutato va raccontato a qualcuno, altrimenti sparisce, e una riga sparita è peggio di una riga sbagliata.

## L'esperimento guidato {#esperimento}

::: previsione Importi decimali in virgola mobile
Un programma parte da `s = 0.0` e per dieci volte esegue `s = s + 0.1`. Che cosa risponde `s == 1.0`?
( ) Vero.
(x) Falso, per una differenza minuscola.
( ) Falso, perché `s` vale circa $0{,}9$.
( ) Un errore: numeri con la virgola e interi sono incompatibili.
>>> esito
In base due $0{,}1$ è periodico, e la macchina ne conserva un'approssimazione. Dieci approssimazioni sommate danno $0{,}9999999999999999$. Con i **centesimi**, che sono interi, la somma è $100$ esatti: il denaro si conta così.
:::

::: laboratorio programma
{"scelte":[{"nome":"euro o centesimi","codice":["s = 0.0","c = 0","for k in range(10):","    s = s + 0.1","    c = c + 10","print(s, s == 1.0)","print(c, c == 100)"]},{"nome":"una dogana","codice":["righe = [\"12\", \"\", \"-3\", \"40\", \"400\"]","buone = []","scarti = []","for r in righe:","    if r.isdigit() and int(r) <= 120:","        buone.append(int(r))","    else:","        scarti.append(r)","print(buone, scarti)"]},{"nome":"contare le parole","codice":["testo = \"il mare e il cielo e il vento\"","quante = {}","for p in testo.split():","    quante[p] = quante.get(p, 0) + 1","print(quante)"]}]}
---
Nel secondo esempio di' in anticipo dove finirà ogni riga. Perché la condizione controlla `isdigit` **prima** di chiamare `int`? Nel terzo osserva il dizionario: che cosa risponde `get` quando la parola è nuova?
:::

`and` guarda la seconda metà soltanto se la prima è vera: con la stringa vuota `int` fallirebbe, e ci si ferma prima. Il dizionario associa a ogni **chiave** un valore. Qui conta: `get(p, 0)` dà il conteggio, oppure zero per una parola mai vista.

## Il formalismo {#formalismo}

::: definizione Interpretazione e convalida
**Interpretare** un testo significa trasformarlo in un dato con una struttura, oppure dichiarare che la struttura manca. **Convalidare** un dato significa controllare che appartenga all'insieme dei valori ammessi. Sia $T$ l'insieme dei testi e $D$ quello dei dati ammessi: la dogana è una funzione

$$d:T\to D\cup E$$

dove $E$ è l'insieme delle spiegazioni: ogni testo finisce in un dato buono o in una ragione.
:::

::: lettura I bordi e il nucleo
{"w":476,"h":200,"items":[{"t":"poly","pts":[[108,62],[172,62],[172,134],[108,134]],"close":true,"c":"force2","w":2.4,"parte":"d"},{"t":"text","p":[140,92],"s":"legge","c":"force2","size":14,"parte":"d"},{"t":"text","p":[140,112],"s":"e filtra","c":"force2","size":12,"parte":"d"},{"t":"poly","pts":[[214,48],[298,48],[298,148],[214,148]],"close":true,"c":"force","w":2.4,"parte":"n"},{"t":"text","p":[256,92],"s":"nucleo","c":"force","size":17,"parte":"n"},{"t":"text","p":[256,114],"s":"calcola","c":"force","size":13,"parte":"n"},{"t":"poly","pts":[[340,62],[404,62],[404,134],[340,134]],"close":true,"c":"force3","w":2.4,"parte":"u"},{"t":"text","p":[372,103],"s":"scrive","c":"force3","size":14,"parte":"u"},{"t":"text","p":[18,84],"s":"testo","c":"muted","size":15,"a":"start"},{"t":"arrow","p":[18,98,104,98],"c":"muted","w":2.4,"parte":"d"},{"t":"arrow","p":[176,98,210,98],"c":"force2","w":2.4,"parte":"d"},{"t":"arrow","p":[302,98,336,98],"c":"force","w":2.4,"parte":"n"},{"t":"arrow","p":[408,98,462,98],"c":"force3","w":2.4,"parte":"u"},{"t":"arrow","p":[140,138,140,184],"c":"force4","w":2.4,"parte":"e"},{"t":"text","p":[152,180],"s":"riga 4: importo illeggibile","c":"force4","size":14,"a":"start","parte":"e"},{"t":"text","p":[256,36],"s":"dati sicuri","c":"force","size":14,"parte":"n"}]}
---
$$T\;\parte{d}{\xrightarrow{\;d\;}}\;\parte{n}{D\xrightarrow{\;f\;}R}\;\parte{u}{\xrightarrow{\;s\;}}\;T\qquad\parte{e}{T\xrightarrow{\;d\;}E}$$

[d] $d$ : la dogana d'ingresso: da testo a dati sicuri, una volta sola
[n] $f$ : il nucleo: funzioni pure, che si fidano dei dati ricevuti
[u] $s$ : l'uscita: da risultati a testo, con unità e formato dichiarati
[e] $E$ : i rifiuti, con numero di riga e motivo, pronti per essere letti da una persona
:::

**Quando qualcosa va storto.** Una funzione che non può rispettare la promessa ha tre strade. Può restituire un valore speciale, come `None`, e chi chiama deve ricordarsi di guardarlo. Può **sollevare un'eccezione**: l'esecuzione abbandona la funzione, e quella che l'ha chiamata, e così via, finché qualcuno la cattura. Può tacere e restituire un numero a caso, ed è la strada da evitare.

Si cattura un'eccezione dove si sa **che cosa fare**: una riga illeggibile si annota e si prosegue; un file inesistente si segnala a chi usa il programma. In ogni altro punto conviene lasciarla passare.

::: legge Segnalazione precoce degli errori
Se un dato è sbagliato, più vicino al suo ingresso compare l'errore, meno righe bisogna rileggere per spiegarlo. Un errore alla dogana indica la riga del file; lo stesso errore mille istruzioni dopo indica soltanto dove il programma è inciampato.
:::

**Unità e formati.** Un numero nudo è un'informazione a metà. Il nome della colonna deve dire l'unità, `spinta_N_s`, `prezzo_cent`; le date si scrivono `2027-03-04`, che ha una sola lettura e si ordina come testo; la codifica dei caratteri si dichiara.

::: approfondimento Contratti fra componenti
L'inchiesta sulla sonda perduta racconta più di un'unità sbagliata. La specifica del file esisteva e chiedeva i newton per secondo. Per i primi mesi il file fu inutilizzabile per altri difetti, e i valori arrivarono per posta. Quando i dati cominciarono a scorrere, i navigatori notarono che la traiettoria si spostava più del previsto, e lo dissero a voce, senza aprire una segnalazione formale. L'ultima correzione portò la sonda a passare a circa $57$ chilometri dal suolo invece di oltre $200$: troppo in basso per l'atmosfera. La commissione scrisse che le cause erano la mancanza di prove da un capo all'altro e la fiducia in un programma già usato. Una dogana sull'unità di misura sarebbe costata una riga: una colonna con il nome giusto e un confronto con un valore atteso.
:::

## Esempi svolti {#esempi}

::: esempio Lettura e convalida di un prezzo
Un negozio riceve i prezzi come testo: «12,50», «12.5», « 7 », «1.250,00», «gratis». Scrivi le regole della dogana e il valore in centesimi.

**La regola.** Si tolgono gli spazi ai bordi. Si accettano una o più cifre, poi facoltativamente un separatore, virgola o punto, e **una o due** cifre. Tutto il resto si rifiuta.

**I casi.** «12,50» e «12.5» danno $1250$; « 7 » dà $700$. «gratis» è rifiutato. «1.250,00» ha due separatori: rifiutato, con la spiegazione «scrivi senza il punto delle migliaia».

**Il caso insidioso.** «1.250»: per un italiano è milleduecentocinquanta, per un inglese uno e un quarto. Tre cifre dopo il separatore si rifiutano. Una dogana preferisce chiedere piuttosto che indovinare.
:::

::: esempio Controllo di plausibilità di una misura
Un motorino dà a ogni accensione una spinta fra $3$ e $5$ newton per secondo. Nel file compaiono $0{,}81$, $0{,}95$, $1{,}02$. Che cosa può fare il programma?

**L'intervallo.** I valori sono fuori da $[3,5]$: la dogana li rifiuta. Basta questo a fermare tutto.

**La diagnosi.** Il rapporto fra valore atteso e letto è circa $4{,}4$, vicino a $4{,}448$, i newton in una libbra-forza. Un buon messaggio lo suggerisce.

**Che cosa evitare.** Moltiplicare in silenzio per $4{,}448$. Domani qualcuno corregge il file, e la correzione automatica diventa il nuovo errore.
:::

Il programma legge un elenco di spese scritto a mano, con dentro ogni genere di sbagli. Tiene le righe buone, racconta le altre, e soltanto dopo calcola.

```python La dogana delle spese
import re
from collections import defaultdict

testo = """pane;3,20
libri;24.90
treno;12,5
pane;due euro
;7,00
regali;1.250
treno;8,40"""

def centesimi(s):
    m = re.fullmatch(r"(\d+)(?:[.,](\d{1,2}))?", s.strip())
    if not m:
        raise ValueError(f"importo illeggibile: {s!r}")
    return int(m[1]) * 100 + int((m[2] or "0").ljust(2, "0"))

def leggi(testo):
    buone, scarti = [], []
    for n, riga in enumerate(testo.splitlines(), 1):
        try:
            voce, importo = riga.split(";")
            if not voce.strip():
                raise ValueError("voce mancante")
            buone.append((voce.strip(), centesimi(importo)))
        except ValueError as e:
            scarti.append((n, str(e)))
    return buone, scarti

buone, scarti = leggi(testo)
totali = defaultdict(int)
for voce, c in buone:
    totali[voce] += c
for voce, c in sorted(totali.items(), key=lambda t: -t[1]):
    print(f"{voce:6} {c // 100:3},{c % 100:02}")
for n, motivo in scarti:
    print("riga", n, motivo)
>>> uscita
libri   24,90
treno   20,90
pane     3,20
riga 4 importo illeggibile: 'due euro'
riga 5 voce mancante
riga 6 importo illeggibile: '1.250'
```

Il nucleo, il ciclo che somma, è di due righe e ignora virgole, spazi e parole. Tutta la fatica è sulla porta, ed è l'unico posto da toccare se domani arrivano file scritti in un altro modo.

## Gli errori tipici {#errori}

::: errore Cattura indiscriminata delle eccezioni
Un blocco che cattura **qualunque** errore e prosegue nasconde anche gli sbagli di chi programma: un nome scritto male diventa una riga saltata. Si cattura il tipo di errore previsto, e lo si annota.
:::

::: errore Valore assente sostituito con zero
Una temperatura assente registrata come $0$ abbassa la media e sembra un giorno di gelo. «Assente» è un valore a sé, da tenere distinto fino alla fine.
:::

::: errore Analisi manuale di un formato standard
Dividere una riga alla virgola funziona fino al giorno in cui un nome contiene una virgola fra virgolette. Per CSV, JSON, date esistono lettori già provati da milioni di persone.
:::

## Esercizi {#esercizi}

::: esercizio Testi accettati da una convalida [base]
Una dogana accetta un voto se il testo, tolti gli spazi, è fatto di sole cifre e il numero sta fra $1$ e $10$. Che cosa succede a «8», « 10 », «7,5», «011», «zero», «»?
>>> soluzione
**Accettati.** «8» e « 10 ».
---
**Rifiutati.** «7,5» per la virgola, «zero» per le lettere, il testo vuoto perché senza cifre. «011» ha sole cifre e vale $11$: rifiutato dall'intervallo. «07» sarebbe passato, e bisogna decidere se va bene.
:::

::: esercizio Calcolo del resto in centesimi [base]
Un caffè costa $1{,}10$ euro e si paga con $2$. In virgola mobile `2 - 1.10` stampa `0.8999999999999999`. Riscrivi il conto e spiega perché il risultato è esatto.
>>> soluzione
**In centesimi.** $200-110=90$. Per stampare: quoziente e resto per cento, `0,90`.
---
**Perché.** Gli interi si rappresentano senza approssimazioni e la sottrazione fra interi è esatta. L'unica divisione avviene alla fine, per mostrare il numero.
:::

::: esercizio Convalida di una data [medio]
Scrivi in parole la dogana per una data `aaaa-mm-gg`. Che cosa risponde a `2027-02-29`, `2028-02-29`, `2027-13-01`, `27-1-5`? Quale funzione della lezione precedente serve?
>>> soluzione
**La forma.** Quattro cifre, trattino, due cifre, trattino, due cifre. `27-1-5` cade qui.
---
**Il contenuto.** Mese fra $1$ e $12$, giorno fra $1$ e `giorni_del_mese(m, a)`. `2027-13-01` cade sul mese; `2027-02-29` sul giorno, perché il $2027$ è comune; `2028-02-29` passa.
---
**L'ordine.** Il mese si controlla prima del giorno: chiedere quanti giorni ha il tredicesimo mese violerebbe il contratto della funzione.
:::

::: esercizio Inversione di un dizionario [medio]
Un dizionario associa a ogni studente la sua classe. Si vuole l'elenco degli studenti di ogni classe. Descrivi il ciclo. Che cosa succede se si usa un dizionario che associa a ogni classe **uno** studente?
>>> soluzione
**Il ciclo.** Si parte da un dizionario vuoto. Per ogni coppia studente, classe: se la classe manca si crea una lista vuota, poi si aggiunge lo studente alla lista.
---
**L'invariante.** Dopo $k$ coppie, ogni lista contiene esattamente gli studenti di quella classe fra i primi $k$.
---
**Con un solo valore.** Ogni nuovo studente cancella il precedente, e resta l'ultimo di ogni classe. Se una funzione dà lo stesso valore a più persone, la sua inversa smette di essere una funzione: servono gli insiemi delle controimmagini.
:::

::: esercizio Errori rilevati da una cifra di controllo [avanzato]
Il codice di un articolo ha dodici cifre $c_1,\dots,c_{12}$ e una tredicesima scelta in modo che $c_1+3c_2+c_3+3c_4+\dots+3c_{12}+c_{13}$ sia multiplo di $10$. Dimostra che un errore in una sola cifra è sempre scoperto. Quali scambi di due cifre vicine sfuggono?
>>> soluzione
**Una cifra.** La somma cambia di $\delta$ o di $3\delta$, con $\delta$ fra $-9$ e $9$, diverso da zero. $\delta$ da solo è minore di $10$ in valore assoluto: impossibile che sia multiplo. $3\delta$ è multiplo di $10$ soltanto se lo è $\delta$, perché $3$ e $10$ sono primi fra loro.
---
**Uno scambio.** Le cifre $a,b$ davano $a+3b$, scambiate danno $b+3a$. La differenza è $2(a-b)$, in un verso o nell'altro.
---
**Quando sfugge.** Se $2(a-b)$ è multiplo di $10$: $a-b=\pm5$. Sono le coppie $05,16,27,38,49$ e le loro rovesciate: dieci su novanta coppie di cifre diverse, uno scambio su nove.
:::

## Hai capito? {#domande}

::: domanda Posizione dei controlli in un programma
Un programma di venti funzioni usa quantità lette da un file. Dove conviene controllare che siano positive?
( ) Da nessuna parte: il file è affidabile. | Lo era anche quello della sonda, finché qualcuno lo cambiò.
( ) All'inizio di ognuna delle venti funzioni. | Venti copie della stessa regola, e la ventunesima dimenticata.
(x) Dove il testo diventa numero, una volta sola. | Da lì in poi ogni funzione può contarci.
:::

::: domanda Trattamento delle righe illeggibili
Su diecimila righe tre sono illeggibili. Qual è il comportamento migliore?
( ) Leggerle come zero. | Uno zero inventato è indistinguibile da uno vero.
(x) Elencarle con numero e motivo, e dichiarare che il totale è parziale. | Chi legge può correggere il file e ripetere.
( ) Saltarle senza dire nulla. | Il totale sarebbe sbagliato, e nessuno lo saprebbe.
:::

::: domanda Funzione di un'eccezione
Perché una funzione che riceve un importo illeggibile solleva un'eccezione?
(x) Perché chi chiama non possa scambiare un guasto per un risultato. | Un valore qualunque verrebbe usato senza sospetto.
( ) Per rendere il programma più veloce. | La velocità qui è indifferente.
( ) Per far terminare il programma in ogni caso. | Chi chiama può catturarla e proseguire.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- I dati arrivano come testo: si interpretano e si controllano ai bordi, una volta sola.
- Un guasto si annuncia vicino a dove nasce, con una spiegazione.
- Il denaro si conta in centesimi interi; ogni numero porta la sua unità.
- Un dizionario associa a ogni chiave un valore, e serve a contare e a raggruppare.
:::

**Prima di questa lezione**: [Funzioni e scomposizione dei problemi](unit:fondamenti-di-programmazione-3). Perché $0{,}1$ è approssimato lo spiega [Numeri in virgola mobile](unit:rappresentazione-dellinformazione-3).

**Dopo questa lezione**: [Array, liste, pile e code](unit:strutture-dati-1), [Tabelle hash](unit:strutture-dati-2).

**Per approfondire**: Mars Climate Orbiter Mishap Investigation Board, *Phase I Report*, 1999; A. Hunt e D. Thomas, *The Pragmatic Programmer*, i capitoli sui contratti e sugli errori.
