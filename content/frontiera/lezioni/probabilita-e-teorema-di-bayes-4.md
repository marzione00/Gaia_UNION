---
unit: probabilita-e-teorema-di-bayes-4
titolo: Classificazione bayesiana e soglie di decisione
sottotitolo: Molti indizi deboli, una decisione, e il modo in cui un conto giusto diventa ingiusto
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Filtro per messaggi indesiderati
Su cento messaggi ricevuti quaranta sono indesiderati. Nessuna parola basta a riconoscerli: «gratis» compare anche in qualche messaggio onesto, «riunione» in qualche truffa. Come può un programma mettere insieme decine di indizi così deboli e decidere in un millesimo di secondo?
:::

La risposta usa le quote della lezione precedente e una semplificazione audace. Dopo il calcolo resta una scelta: a quale fiducia un messaggio va nascosto? Perdere una lettera importante costa più che leggere una pubblicità. La stessa struttura, indizi più costi, ritorna nella ricerca dei guasti, nelle diagnosi e nei processi, dove un numero corretto usato male ha prodotto condanne ingiuste.

## L'idea in parole {#idea}

::: idea Ogni parola vota
Ogni parola del messaggio vota, con un peso che dipende da quanto è più frequente fra gli indesiderati che fra i buoni. I voti si sommano, e il totale si confronta con una soglia. Una parola ugualmente frequente nei due gruppi vota zero; una parola tipica di uno solo dei due pesa molto.
:::

È un'assemblea in cui ogni partecipante ha un'opinione modesta. Nessuno convince da solo, e insieme arrivano a una decisione netta.

L'analogia ha due limiti.

- In un'assemblea le persone si influenzano. Il filtro suppone che, dentro ciascun gruppo di messaggi, le parole compaiano indipendentemente: è falso, e di solito basta.
- L'assemblea decide a maggioranza. Qui la soglia dipende da quanto costano i due tipi di errore.

## L'esperimento guidato {#esperimento}

::: previsione Combinazione di due parole
«Gratis» compare in trenta indesiderati su cento e in due buoni su cento; «riunione» in un indesiderato su cento e in dieci buoni su cento. Un messaggio le contiene entrambe, e gli indesiderati sono quaranta su cento. Quanto è probabile che lo sia?
( ) Circa $90\%$: «gratis» è un segnale forte.
(x) $50\%$.
( ) $40\%$: le due parole si annullano.
( ) Circa $9\%$: «riunione» assolve.
>>> esito
Le quote: partenza $40:60=2:3$. «Gratis» moltiplica per $\tfrac{30}{2}=15$, «riunione» per $\tfrac1{10}$. Il prodotto è $\tfrac23\cdot 15\cdot\tfrac1{10}=1$, cioè quota $1:1$. I due voti quasi si bilanciano, con un piccolo vantaggio di «gratis» che compensa la partenza.
:::

::: laboratorio bayes
{"storia":"posta","prima":40,"vero":30,"falso":2}
---
Il segnale è la parola «gratis». Leggi la fiducia dopo il segnale, poi scrivi al suo posto i dati di «riunione»: uno su cento fra gli indesiderati, dieci su cento fra i buoni. Quale delle due parole sposta di più la fiducia?
:::

Con «gratis» la fiducia sale dal $40\%$ al $90{,}9\%$; con «riunione» scende al $6{,}3\%$. Per confrontare gli spostamenti conviene guardare i fattori: $15$ da una parte, $10$ dall'altra. In percentuali il confronto inganna, perché vicino a zero e a cento la stessa spinta produce spostamenti piccoli. I programmi lavorano infatti con i logaritmi delle quote, dove ogni parola ha un peso fisso.

## Il formalismo {#formalismo}

::: definizione Indipendenza condizionata
$E_1$ ed $E_2$ sono **indipendenti dato** $H$ se $P(E_1\cap E_2\mid H)=P(E_1\mid H)\,P(E_2\mid H)$.
:::

Due parole tipiche degli indesiderati compaiono spesso insieme nella casella intera, quindi sono dipendenti; dentro il gruppo degli indesiderati possono ignorarsi. Il **classificatore bayesiano ingenuo** suppone che accada sempre così.

::: legge Additività dei pesi
Se i segnali $w_1,\dots,w_n$ sono indipendenti dato $H$ e dato $H^c$, il logaritmo della quota finale è $\ln\dfrac{P(H)}{P(H^c)}+\sum_{i=1}^{n}\ln\dfrac{P(w_i\mid H)}{P(w_i\mid H^c)}$.
:::

::: lettura I voti sulla linea dei pesi
{"w":422,"h":252,"items":[{"t":"line","p":[14,196,408,196],"c":"muted","w":1.6},{"t":"line","p":[54,191,54,201],"c":"muted","w":1.6},{"t":"text","p":[54,218],"s":"−2","size":13,"c":"muted"},{"t":"line","p":[112,191,112,201],"c":"muted","w":1.6},{"t":"text","p":[112,218],"s":"−1","size":13,"c":"muted"},{"t":"line","p":[170,191,170,201],"c":"muted","w":1.6},{"t":"text","p":[170,218],"s":"0","size":13,"c":"muted"},{"t":"line","p":[228,191,228,201],"c":"muted","w":1.6},{"t":"text","p":[228,218],"s":"1","size":13,"c":"muted"},{"t":"line","p":[286,191,286,201],"c":"muted","w":1.6},{"t":"text","p":[286,218],"s":"2","size":13,"c":"muted"},{"t":"line","p":[344,191,344,201],"c":"muted","w":1.6},{"t":"text","p":[344,218],"s":"3","size":13,"c":"muted"},{"t":"line","p":[170,24,170,196],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[170,52,146.5,52],"c":"force","w":4,"parte":"t"},{"t":"text","p":[136.5,57],"s":"partenza","size":14.5,"c":"force","a":"end","parte":"t"},{"t":"arrow","p":[146.5,100,303.5,100],"c":"force3","w":4,"parte":"g"},{"t":"text","p":[237.0,89],"s":"«gratis»","size":14.5,"c":"force3","parte":"g"},{"t":"arrow","p":[303.5,148,173.0,148],"c":"force2","w":4,"parte":"r"},{"t":"text","p":[247.0,137],"s":"«riunione»","size":14.5,"c":"force2","parte":"r"},{"t":"text","p":[52,240],"s":"buoni","size":14,"c":"muted"},{"t":"text","p":[364,240],"s":"indesiderati","size":14,"c":"muted"}]}
---
$$\parte{t}{\ln\tfrac{40}{60}}+\parte{g}{\ln\tfrac{30}{2}}+\parte{r}{\ln\tfrac{1}{10}}=0$$

[t] $\ln\tfrac{40}{60}\approx{-0{,}41}$ : il punto di partenza, prima di leggere
[g] $\ln 15\approx 2{,}71$ : il voto di «gratis», verso gli indesiderati
[r] $\ln\tfrac1{10}\approx{-2{,}30}$ : il voto di «riunione», verso i buoni
:::

Le probabilità $P(w\mid H)$ si stimano contando in un archivio di messaggi già classificati. Una parola mai vista fra i buoni avrebbe frequenza zero e un peso infinito, capace di annullare tutti gli altri voti. Si corregge aggiungendo un'osservazione finta per parte: con $k$ presenze su $n$ messaggi si usa $\tfrac{k+1}{n+2}$.

::: legge Soglia ottima di decisione
Se nascondere un messaggio buono costa $c$ volte più che lasciare passare un indesiderato, conviene nascondere quando la quota finale supera $c$, cioè quando la probabilità supera $\tfrac{c}{1+c}$.
:::

| Campo | Ipotesi | Segnali | Errore più caro |
|---|---|---|---|
| posta | indesiderato | parole, mittente | perdere una lettera |
| officina | guasto in un modulo | rumori, misure | smontare il pezzo sano o ripartire col guasto |
| ambulatorio | malattia | sintomi, esami | dipende dalla malattia e dalla cura |
| tribunale | colpevolezza | prove, testimoni | condannare un innocente |

::: approfondimento Errore statistico in un processo inglese
In Inghilterra, alla fine degli anni Novanta, una madre perse due figli nella culla e fu accusata di averli uccisi. Un esperto disse alla giuria che la probabilità di due morti naturali era una su $73$ milioni: aveva elevato al quadrato la stima di una su $8543$ valida per un caso. Gli errori erano due. Le due morti potevano avere una causa familiare comune, quindi il quadrato era illecito. Inoltre quel numero era la probabilità del fatto se l'imputata era innocente, e fu ascoltato come la probabilità che fosse innocente. Anche un doppio omicidio è rarissimo, e il confronto andava fatto fra le due rarità. La Royal Statistical Society protestò pubblicamente nel 2001; la condanna fu annullata nel 2003.
:::

## Le dimostrazioni {#dimostrazione}

**La somma.** La regola delle quote dà quota finale $=\tfrac{P(H)}{P(H^c)}\prod_i\tfrac{P(w_i\mid H)}{P(w_i\mid H^c)}$, dove il prodotto si giustifica con l'indipendenza condizionata. Il logaritmo trasforma il prodotto in somma. $\square$

**La soglia.** Sia $p$ la probabilità che il messaggio sia indesiderato, e sia uno il costo di lasciarlo passare. Nascondendolo si paga in media $c\,(1-p)$, lasciandolo passare si paga $p$. Nascondere conviene quando $c\,(1-p)<p$, cioè $\tfrac{p}{1-p}>c$. $\square$

**La correzione $\tfrac{k+1}{n+2}$.** Se prima di contare ogni frequenza $x$ fra $0$ e $1$ è ugualmente credibile, dopo $k$ presenze su $n$ la credibilità di $x$ è proporzionale a $x^k(1-x)^{n-k}$. La probabilità della presenza successiva è la media di $x$ con questi pesi, $\tfrac{\int_0^1x^{k+1}(1-x)^{n-k}dx}{\int_0^1x^k(1-x)^{n-k}dx}$. Con la formula $\int_0^1x^a(1-x)^b\,dx=\tfrac{a!\,b!}{(a+b+1)!}$ il quoziente vale $\tfrac{k+1}{n+2}$. $\square$

## Esempi svolti {#esempi}

::: esempio Coincidenza di una traccia genetica
Una traccia genetica coincide con quella di una persona su un milione. In una città di due milioni di abitanti si trova qualcuno che coincide, cercando a caso in un archivio e senza altri indizi. Quanto è probabile che sia la fonte della traccia?

**La folla.** Supponiamo che la fonte abiti in città. Oltre a lei ci si aspetta che coincidano altre $\tfrac{2\,000\,000-1}{1\,000\,000}\approx 2$ persone.

**La quota.** $1:2$, cioè circa $\tfrac13$.

**Il confronto.** «Una su un milione» descrive la rarità della coincidenza. Bastano pochi indizi ordinari, come la presenza sul posto, per portare la quota molto in alto: la prova genetica è fortissima insieme ad altro, debole da sola.
:::

::: esempio Soglia di decisione con costi diversi
Perdere un messaggio buono costa quanto leggere cinquanta indesiderati. Con «gratis» la fiducia è $90{,}9\%$. Conviene nasconderlo?

**La soglia.** Quota maggiore di $50$, cioè probabilità maggiore di $\tfrac{50}{51}\approx 98\%$.

**La decisione.** La quota con «gratis» è $\tfrac23\cdot 15=10$: il messaggio resta visibile.

**Un altro indizio.** Una seconda parola con fattore $6$ porterebbe la quota a $60$, sopra la soglia.
:::

::: esempio Ricerca bayesiana di un oggetto disperso
Una nave ha perso un contenitore: nella zona A con probabilità $0{,}6$, nella B con probabilità $0{,}4$. Ogni giorno si può esplorare una zona, e se il contenitore è lì lo si trova con probabilità $0{,}8$. In quale ordine conviene cercare?

**Il primo giorno.** In A il successo ha probabilità $0{,}48$, in B $0{,}32$: si comincia da A.

**Dopo un giorno a vuoto.** Le quote diventano $0{,}6\cdot 0{,}2:0{,}4=3:10$. La fiducia in B è $\tfrac{10}{13}\approx 0{,}77$, e il successo in B vale $0{,}62$ contro $0{,}18$ in A: si passa a B.

**Dopo due giorni a vuoto.** $0{,}12:0{,}08=3:2$, le quote di partenza: si torna ad A, e il ciclo riprende.
:::

Un filtro completo sta in poche righe. Impara da sei messaggi già classificati e giudica due messaggi nuovi.

```python Un filtro bayesiano ingenuo
from math import exp, log

brutti = ["vinci premio subito", "premio gratis subito", "gratis domani"]
buoni = ["riunione domani ufficio", "appunti riunione", "pranzo domani"]

def quota(parola, messaggi):          # (k + 1) / (n + 2)
    k = sum(parola in m.split() for m in messaggi)
    return (k + 1) / (len(messaggi) + 2)

def giudica(testo):
    peso = log(len(brutti) / len(buoni))
    for parola in testo.split():
        voto = log(quota(parola, brutti) / quota(parola, buoni))
        print(f"  {parola:9} {voto:+.2f}")
        peso += voto
    return 1 / (1 + exp(-peso))

for testo in ["premio gratis", "gratis riunione domani"]:
    print(f"{testo}: {giudica(testo):.2f}")
>>> uscita
  premio    +1.10
  gratis    +1.10
premio gratis: 0.90
  gratis    +1.10
  riunione  -1.10
  domani    -0.41
gratis riunione domani: 0.40
```

La funzione $\tfrac1{1+e^{-x}}$, che riporta il peso totale a una probabilità, è la stessa che si incontra nella regressione logistica e nelle reti neurali.

## Gli errori tipici {#errori}

::: errore Parole dipendenti contate separatamente
«Premio» e «vinci» arrivano spesso insieme. Il filtro ingenuo somma due voti pieni e diventa troppo sicuro. L'ordine fra i messaggi resta di solito buono, e le probabilità dichiarate vanno prese con cautela.
:::

::: errore Stime nulle da dati assenti
Una parola assente dall'archivio dei buoni avrebbe probabilità zero, e un solo nome proprio condannerebbe qualunque lettera. L'osservazione finta aggiunta a ogni conteggio evita il problema.
:::

::: errore Fallacia del procuratore
Un fatto raro se l'imputato è innocente può esserlo anche se è colpevole. Conta il rapporto fra le due rarità, e poi la quota di partenza.
:::

## Esercizi {#esercizi}

::: esercizio Prodotto di tre fattori [base]
Quota di partenza $2:3$. Un messaggio contiene tre parole con fattori $15$, $4$ e $0{,}5$. Quanto è probabile che sia indesiderato?
>>> soluzione
**Il prodotto.** $\tfrac23\cdot 15\cdot 4\cdot 0{,}5=20$.
---
**La probabilità.** $\tfrac{20}{21}\approx 95{,}2\%$.
:::

::: esercizio Regola di successione di Laplace [base]
Un componente ha superato dieci collaudi su dieci. Quale probabilità di guasto al prossimo collaudo dà la regola $\tfrac{k+1}{n+2}$? E dopo cento collaudi superati?
>>> soluzione
**Dieci.** Zero guasti: $\tfrac{0+1}{10+2}=\tfrac1{12}\approx 8{,}3\%$.
---
**Cento.** $\tfrac1{102}\approx 1\%$. L'assenza di guasti rassicura in proporzione al numero delle prove, e mai del tutto.
:::

::: esercizio Soglia ottimale per un allarme [medio]
Fermare un impianto sano costa $2000$ euro; lasciare in funzione un impianto guasto costa $100\,000$ euro. Da quale probabilità di guasto conviene fermarlo?
>>> soluzione
**I due costi medi.** Fermare: $2000\,(1-p)$. Proseguire: $100\,000\,p$.
---
**La soglia.** Conviene fermare se $\tfrac{p}{1-p}>\tfrac{2000}{100\,000}=\tfrac1{50}$, cioè $p>\tfrac1{51}\approx 2\%$.
---
**La lettura.** Qui si agisce anche quando il guasto è improbabile, al contrario della posta.
:::

::: esercizio Confronto fra due spiegazioni rare [medio]
Un fatto ha probabilità $10^{-6}$ se l'imputato è innocente e $10^{-7}$ se è colpevole. L'accusa dice: «la spiegazione innocente ha una probabilità su un milione». Che cosa dice il rapporto?
>>> soluzione
**Il rapporto.** $\tfrac{10^{-7}}{10^{-6}}=\tfrac1{10}$ in favore della colpa: il fatto è dieci volte più atteso se l'imputato è innocente.
---
**La conclusione.** La prova scagiona, pur essendo rarissima la spiegazione innocente.
:::

::: esercizio Correzione per parole correlate [avanzato]
Fra gli indesiderati «premio» e «vinci» compaiono sempre insieme, in trenta messaggi su cento; fra i buoni compaiono sempre insieme, in due su cento. Confronta la quota vera e quella del filtro ingenuo per un messaggio che le contiene, partendo da $2:3$.
>>> soluzione
**La vera.** Le due parole sono un solo indizio, di fattore $15$: quota $10$, probabilità $90{,}9\%$.
---
**L'ingenua.** Due fattori $15$: quota $\tfrac23\cdot 225=150$, probabilità $99{,}3\%$.
---
**La conseguenza.** Con la soglia a quota $50$ il filtro ingenuo nasconde il messaggio e il conto giusto lo lascia passare. Per questo si uniscono le parole molto legate, oppure si impara la soglia dai dati.
:::

## Hai capito? {#domande}

::: domanda Ipotesi del classificatore ingenuo
Il filtro ingenuo suppone che le parole siano:
( ) Indipendenti nella casella intera. | Se fossero indipendenti lì, le parole tipiche degli indesiderati sarebbero sparse a caso, e inutili.
(x) Indipendenti dentro ciascuno dei due gruppi. | È l'indipendenza condizionata, che permette di sommare i pesi.
( ) Ugualmente frequenti nei due gruppi. | In questo caso ogni peso sarebbe zero.
:::

::: domanda Soglia al variare dei costi
Il costo di perdere un messaggio buono raddoppia. Che cosa cambia?
( ) La probabilità che un messaggio sia indesiderato. | Le probabilità descrivono i fatti; i costi riguardano la scelta.
( ) I pesi delle parole. | Vengono dai conteggi nell'archivio, che restano uguali.
(x) La soglia, che raddoppia in quota. | Da $c$ a $2c$: servono indizi più forti per nascondere.
:::

::: domanda Parola priva di valore informativo
«Il» compare in novanta indesiderati su cento e in novanta buoni su cento. Quanto pesa?
(x) Zero: $\ln 1=0$. | Conta il confronto fra i gruppi, e qui sono uguali.
( ) Molto, perché è frequentissima. | La frequenza alta, uguale nei due gruppi, lascia la quota com'era.
( ) Meno di zero, perché è una parola comune. | Un peso negativo richiede che sia più frequente fra i buoni.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con indizi indipendenti in ciascun gruppo, i logaritmi dei rapporti si sommano.
- Le frequenze si stimano contando, con una correzione che evita gli zeri.
- La probabilità descrive; la decisione richiede anche i costi.
- La rarità di un fatto prova qualcosa soltanto nel confronto fra due spiegazioni.
:::

**Prima di questa lezione**: [Alberi, tabelle, rapporti di verosimiglianza](unit:probabilita-e-teorema-di-bayes-3).

**Dopo questa lezione**: [Variabili aleatorie e valore atteso](unit:variabili-discrete-1), dove gli esiti diventano numeri.

**Per approfondire**: L. Schneps e C. Colmez, *Math on Trial*, sui numeri usati male nei processi; C. D. Manning, P. Raghavan e H. Schütze, *Introduction to Information Retrieval*, il capitolo 13.
