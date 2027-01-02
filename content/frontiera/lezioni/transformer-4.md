---
unit: transformer-4
titolo: Modelli linguistici generativi
sottotitolo: Prevedere il prossimo pezzo, sceglierlo, e ricominciare
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Generazione di testo per estrazioni successive
Un modello sa dire, per ogni inizio di frase, quanto è probabile ogni parola seguente. Per fargli scrivere un testo sembra ovvio prendere ogni volta la più probabile. Prova: con un modello nato da ventiquattro lezioni di statistica si ottiene «la lettura. la lettura. la lettura.», all'infinito. Che cosa è andato storto?
:::

Il modello dà **probabilità**. Trasformarle in un testo è un'altra operazione, con regole da scegliere. E c'è una domanda più seria: un testo probabile è un testo vero?

## L'idea in parole {#idea}

::: idea Il suggeritore e l'attore
Un attore improvvisa una storia. Dopo ogni parola un suggeritore gli mormora le continuazioni possibili, ognuna con la sua quota: «mare, quaranta; bosco, venticinque; cassetto, uno». L'attore ne prende una e va avanti, e il suggeritore ascolta la storia come si è formata fin lì. Se l'attore dice sempre la prima, la storia si avvita. Se pesca a caso fra tutte, prima o poi dice «cassetto», e da lì in poi il suggeritore deve arrangiarsi.
:::

Il modello è il suggeritore. La regola di scelta è l'attore, e la si può cambiare senza toccare un solo peso.

L'analogia ha due limiti.

- Il suggeritore conosce la trama. Un modello vede soltanto ciò che è già scritto: se la terza parola è sbagliata, continuerà con coerenza da un errore.
- L'attore sa quando inventa. Dalle sole quote nulla distingue un ricordo da un'invenzione ben costruita.

## L'esperimento guidato {#esperimento}

::: previsione Lunghezza del contesto in un modello a conteggi
Il modello del laboratorio conta quali parole seguono le ultime che ha scritto. Se passa da guardare una parola indietro a guardarne tre, che cosa succede su un testo **nuovo**?
( ) Prevede molto meglio: ha più informazioni.
(x) Prevede un po' peggio: quasi tutte le terne sono nuove.
( ) Resta uguale.
( ) Smette di funzionare.
>>> esito
Su quattro lezioni tenute da parte la perplessità sale da 343 a 372. Con una parola di contesto l'inizio è nuovo nel 15% dei casi, con tre nell'88%. Sul testo già visto accade il contrario: con tre parole il modello ricopia intere frasi.
:::

::: laboratorio attenzione
{"vista":"scrivi","scelte":[{"nome":"una parola indietro","contesto":1},{"nome":"due parole","contesto":2},{"nome":"tre parole","contesto":3}]}
---
Con due parole abbassa la temperatura al minimo, poi alzala al massimo. In quale zona il testo ti sembra scritto da qualcuno?
:::

Questo modello sa soltanto contare. Un transformer riceve lo stesso compito, prevedere il pezzo seguente, e invece di una tabella di conteggi usa una funzione: due inizi mai visti ma simili nel significato ricevono previsioni simili.

## Il formalismo {#formalismo}

**La probabilità di un testo.** Per qualunque sequenza vale la regola della catena:

$$P(w_1,\dots,w_n)=\prod_{i=1}^nP(w_i\mid w_1,\dots,w_{i-1}).$$

Il modello dà ogni fattore. **Addestrarlo** vuol dire rendere minima la sorpresa media $-\tfrac1n\sum_i\ln P(w_i\mid\dots)$ su testi veri; il suo esponenziale è la **perplessità**, cioè fra quante parole equiprobabili sta esitando.

**Scrivere** vuol dire scegliere una parola secondo le quote, aggiungerla al testo, e ripetere.

::: lettura Tre modi di scegliere
{"w":432,"h":190,"items":[{"t":"text","p":[112,20],"s":"come sono","size":15,"c":"force","parte":"o"},{"t":"rect","p":[66,34,40.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[112.0,49],"s":"40%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"rect","p":[66,64,25.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[97.0,79],"s":"25%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"rect","p":[66,94,18.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[90.0,109],"s":"18%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"rect","p":[66,124,12.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[84.0,139],"s":"12%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"rect","p":[66,154,5.0,20],"c":"force","r":2,"parte":"o"},{"t":"text","p":[77.0,169],"s":"5%","size":13.5,"c":"force","a":"start","parte":"o"},{"t":"text","p":[234,20],"s":"temperatura ½","size":15,"c":"force2","parte":"t"},{"t":"rect","p":[188,34,58.9,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[252.86681383370126,49],"s":"59%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"rect","p":[188,64,23.0,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[216.99484915378954,79],"s":"23%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"rect","p":[188,94,11.9,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[205.9205298013245,109],"s":"12%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"rect","p":[188,124,5.3,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[199.2980132450331,139],"s":"5%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"rect","p":[188,154,0.9,20],"c":"force2","r":2,"parte":"t"},{"t":"text","p":[194.9197939661516,169],"s":"1%","size":13.5,"c":"force2","a":"start","parte":"t"},{"t":"text","p":[356,20],"s":"prime tre","size":15,"c":"accent","parte":"k"},{"t":"rect","p":[310,34,48.2,20],"c":"accent","r":2,"parte":"k"},{"t":"text","p":[364.1927710843373,49],"s":"48%","size":13.5,"c":"accent","a":"start","parte":"k"},{"t":"rect","p":[310,64,30.1,20],"c":"accent","r":2,"parte":"k"},{"t":"text","p":[346.12048192771084,79],"s":"30%","size":13.5,"c":"accent","a":"start","parte":"k"},{"t":"rect","p":[310,94,21.7,20],"c":"accent","r":2,"parte":"k"},{"t":"text","p":[337.6867469879518,109],"s":"22%","size":13.5,"c":"accent","a":"start","parte":"k"},{"t":"text","p":[314,139],"s":"×","size":15,"c":"muted","a":"start","parte":"k"},{"t":"text","p":[314,169],"s":"×","size":15,"c":"muted","a":"start","parte":"k"},{"t":"text","p":[56,49],"s":"media","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[56,79],"s":"retta","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[56,109],"s":"curva","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[56,139],"s":"strada","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[56,169],"s":"gatta","size":14.5,"c":"ax","a":"end"}]}
---
Le quote $p$ si possono usare come sono, raffreddare, oppure tagliare. Con la temperatura $T$

$$\parte{t}{q_i}=\frac{\parte{o}{p_i}^{1/T}}{\sum_j\parte{o}{p_j}^{1/T}}$$

[o] quote del modello : estraendo da queste si rispetta ciò che il modello ha imparato, sorprese comprese
[t] raffreddate : con $T<1$ il primo stacca gli altri; con $T\to0$ vince sempre lui; con $T>1$ si livella tutto
[k] tagliate : si tengono le prime $k$ e si ridividono le quote; le code improbabili spariscono
:::

Il taglio alle prime $k$ è rigido: tiene cinque parole anche quando ne basta una, e quando ne servirebbero cinquanta. Il taglio per **massa** tiene il gruppo più piccolo che raccoglie una quota data, per esempio il $90\%$, e si adatta da solo.

**Contare e generalizzare.** Con un vocabolario di $V$ parole i contesti di lunghezza $c$ sono $V^c$. Nel laboratorio:

| parole di contesto | inizi mai visti, in un testo nuovo | perplessità sul nuovo | sul testo visto |
|---|---|---|---|
| una | 15% | 343 | 29 |
| due | 59% | 365 | 5,3 |
| tre | 88% | 372 | 2,5 |

È la solita forbice fra ricordare e prevedere. Contare un contesto lungo mille parole è impossibile: servirebbe averlo già visto identico.

**Come nasce un assistente.** Il primo addestramento, sul pezzo seguente di testi enormi, dà un modello che **continua**: davanti a una domanda può rispondere con altre domande, come in un questionario. Poi lo si addestra su esempi di dialoghi scritti da persone. Infine si confrontano coppie di risposte, e si spinge verso quelle preferite: la terza fase usa l'apprendimento per rinforzo.

::: legge Plausibilità e verità
Un modello addestrato a prevedere il pezzo seguente impara ciò che **suona** plausibile. Dove i testi concordano, plausibile e vero coincidono spesso. Su un dettaglio raro, una data o una citazione, il modello può comporre una risposta ben formata e falsa, con lo stesso tono di una vera.
:::

Rimedi parziali: dare al modello le fonti da consultare e chiedergli di citarle, fargli usare una calcolatrice per i conti, premiarlo quando dichiara di non sapere. Chi legge controlla comunque ciò che conta.

::: approfondimento Leggi di scala dei modelli linguistici
Nel $1948$ Claude Shannon mostrò testi inglesi composti a sorte: prima lettere con le frequenze giuste, poi parole scelte guardando la precedente. Aveva fatto il lavoro a mano, aprendo libri a caso. Nel $2020$ un gruppo guidato da Jared Kaplan osservò che la sorpresa media cala con regolarità quando crescono insieme pesi, testi e conti. Nel $2022$ Jordan Hoffmann e colleghi trovarono che molti modelli erano troppo grandi per ciò che avevano letto: con lo stesso calcolo, settanta miliardi di pesi e $1400$ miliardi di pezzi facevano meglio di modelli quattro volte più grandi. Circa venti pezzi letti per ogni peso.
:::

## Le dimostrazioni {#dimostrazione}

**La temperatura è quella della softmax.** Se $p_i=\tfrac{e^{z_i}}Z$, allora $p_i^{1/T}=\tfrac{e^{z_i/T}}{Z^{1/T}}$, e normalizzando il fattore $Z$ sparisce: $q=\text{softmax}(z/T)$. Per $T\to0$ il rapporto $\tfrac{q_j}{q_1}=\big(\tfrac{p_j}{p_1}\big)^{1/T}$ tende a zero per ogni $p_j<p_1$. Per $T\to\infty$ tende a $1$. $\square$

**La più probabile a ogni passo può mancare la frase più probabile.** Primo passo: A con $0{,}6$, B con $0{,}4$. Dopo A i seguiti sono tre alla pari, $\tfrac13$ ciascuno; dopo B uno solo, certo. Scegliendo sempre la più probabile si ottiene una frase con probabilità $0{,}6\cdot\tfrac13=0{,}2$. La frase che comincia con B ha $0{,}4$. $\square$

**Perché la scelta fissa si avvita.** Se la parola seguente dipende solo dalle ultime $c$ e si sceglie sempre la stessa, la scrittura è una funzione $f$ dell'insieme finito dei contesti. Una successione $x,f(x),f(f(x)),\dots$ in un insieme finito prima o poi ripete un valore, e da lì in poi ripete tutto. $\square$

**La perplessità di chi è indifferente.** Se ogni parola riceve $\tfrac1V$, la sorpresa media è $\ln V$ e la perplessità $V$. Un modello che impara scende sotto $V$; sotto quella dell'autore del testo, in media, nessuno può scendere. $\square$

## Esempi svolti {#esempi}

::: esempio Probabilità e perplessità di una frase
Un modello dà $P(\text{il})=0{,}1$, $P(\text{mare}\mid\text{il})=0{,}02$, $P(\text{luccica}\mid\text{il mare})=0{,}05$. Quanto vale la probabilità della frase, e quanto la perplessità?

**La probabilità.** $0{,}1\cdot0{,}02\cdot0{,}05=0{,}0001$.

**La perplessità.** $0{,}0001^{-1/3}\approx 21{,}5$.

**La lettura.** Ogni testo preciso è improbabilissimo. Si confrontano perplessità, che tolgono l'effetto della lunghezza.
:::

::: esempio Temperatura e troncamento della distribuzione
Le quote sono $0{,}4$, $0{,}25$, $0{,}18$, $0{,}12$, $0{,}05$. Calcola quelle con $T=\tfrac12$, con il taglio alle prime tre, e con il taglio di massa all'$80\%$.

**Con $T=\tfrac12$** si fanno i quadrati: $0{,}16$; $0{,}0625$; $0{,}0324$; $0{,}0144$; $0{,}0025$, somma $0{,}2718$. Quote $59\%$, $23\%$, $12\%$, $5\%$, $1\%$.

**Prime tre.** Si divide per $0{,}83$: $48\%$, $30\%$, $22\%$.

**Massa $80\%$.** $0{,}4+0{,}25=0{,}65$ è poco, con la terza si arriva a $0{,}83$: di nuovo tre parole. Se la prima avesse avuto $0{,}85$ ne sarebbe bastata una.
:::

::: esempio Costo di un addestramento
Un modello ha $70$ miliardi di pesi e legge $1400$ miliardi di pezzi. Per ogni pezzo servono circa $6$ operazioni per peso, fra andata e ritorno. Quante operazioni in tutto? Quanto tempo con mille schede da $10^{15}$ operazioni al secondo, usate a metà?

**Le operazioni.** $6\cdot7\cdot10^{10}\cdot1{,}4\cdot10^{12}=5{,}88\cdot10^{23}$.

**Il tempo.** $\tfrac{5{,}88\cdot10^{23}}{1000\cdot0{,}5\cdot10^{15}}\approx 1{,}18\cdot10^6$ secondi, quasi due settimane.

**La lettura.** Per questo un addestramento completo si fa una volta, e le fasi seguenti partono dal modello già pronto.
:::

```python Tre attori per lo stesso suggeritore
from collections import Counter, defaultdict
from random import Random

testo = ("il vento muove le foglie e il vento muove il mare . "
         "il mare muove la barca e la barca segue il vento . "
         "le foglie seguono il vento e la notte segue il giorno .").split()
dopo = defaultdict(Counter)
for a, b in zip(testo, testo[1:]):
    dopo[a][b] += 1

def scrivi(T, prime, seme=6, n=16):
    r, fila = Random(seme), ["il"]
    while len(fila) < n:
        voci = sorted(dopo[fila[-1]].items(), key=lambda x: (-x[1], x[0]))[:prime]
        if not voci:
            break
        pesi = [q ** (1 / T) for _, q in voci]
        fila.append(r.choices([w for w, _ in voci], pesi)[0])
    return " ".join(fila)

print(scrivi(1, 1))
print(scrivi(1, 99))
print(scrivi(5, 99))
>>> uscita
il vento muove il vento muove il vento muove il vento muove il vento muove il
il mare muove la barca e la barca segue il mare . le foglie e la
il giorno . il vento muove la barca segue il giorno . le foglie e il
```

Il primo attore prende sempre la parola più frequente e gira in tondo. Il secondo segue le quote. Il terzo le appiattisce, e sceglie quasi alla pari fra le parole possibili.

## Gli errori tipici {#errori}

::: errore Probabilità elevata scambiata per verità
Una quota del $95\%$ sulla parola seguente dice che nei testi, dopo quell'inizio, viene quasi sempre quella parola. Se i testi ripetono un errore, il modello lo ripete con sicurezza.
:::

::: errore Perplessità con vocabolari diversi
La perplessità conta i pezzi. Due modelli con vocabolari diversi tagliano lo stesso testo in un numero diverso di pezzi, e i loro valori non si confrontano direttamente. Si passa ai bit per carattere.
:::

::: errore Memoria attribuita al modello
A ogni passo il modello rilegge tutto il testo che gli si dà, e nient'altro. Se una conversazione supera la lunghezza massima, l'inizio esce dalla finestra e per lui è come se mancasse, a meno che un programma attorno glielo riporti.
:::

## Esercizi {#esercizi}

::: esercizio Effetto della temperatura su tre parole [base]
Tre parole hanno quote $0{,}5$, $0{,}3$, $0{,}2$. Trova le quote con $T=0{,}5$ e con la sola prima coppia.
>>> soluzione
**Con $T=0{,}5$.** Quadrati $0{,}25$; $0{,}09$; $0{,}04$, somma $0{,}38$: $65{,}8\%$, $23{,}7\%$, $10{,}5\%$.
---
**Prime due.** $\tfrac{0{,}5}{0{,}8}=62{,}5\%$ e $37{,}5\%$.
:::

::: esercizio Numero di coppie e di terne [base]
Un vocabolario ha $20\,000$ parole. Quante coppie e quante terne diverse sono possibili? Se una biblioteca contiene un miliardo di parole, quale quota delle terne può contenere al massimo?
>>> soluzione
**Coppie.** $4\cdot10^8$. **Terne.** $8\cdot10^{12}$.
---
**La quota.** $\tfrac{10^9}{8\cdot10^{12}}\approx 0{,}01\%$. Molte terne mancanti sono comunque frasi sensate.
:::

::: esercizio Ricerca a fascio e scelta avida [medio]
Dopo l'inizio, un modello dà: «rosso» $0{,}5$, «verde» $0{,}3$, «blu» $0{,}2$. Dopo «rosso»: due seguiti da $0{,}5$. Dopo «verde»: uno da $0{,}9$ e uno da $0{,}1$. Dopo «blu»: uno da $1$. Quale coppia è la più probabile? Quale si ottiene scegliendo sempre la più probabile? E tenendo aperte le **due** strade migliori a ogni passo?
>>> soluzione
**Tutte.** Rosso: $0{,}25$ e $0{,}25$. Verde: $0{,}27$ e $0{,}03$. Blu: $0{,}2$. La migliore comincia con «verde».
---
**Sempre la prima** porta a «rosso», con $0{,}25$.
---
**Due strade aperte.** Si tengono «rosso» e «verde», e al passo dopo si trova $0{,}27$. È una ricerca a fascio: utile per tradurre, meno per raccontare, perché le frasi più probabili sono anche le più scontate.
:::

::: esercizio Riconoscimento di un testo copiato [medio]
Nel laboratorio, con tre parole di contesto, il 95% degli inizi visti ha una sola continuazione (93% in inglese). Che cosa ne segue per i testi che il modello scrive? Come controlleresti se un modello molto più grande sta ricopiando?
>>> soluzione
**La conseguenza.** Quasi a ogni passo la scelta è obbligata: il modello riproduce frasi intere finché incontra un inizio con due seguiti, dove può cambiare binario.
---
**Il controllo.** Si cercano nel testo di addestramento le sequenze lunghe scritte dal modello, per esempio dodici parole di fila uguali. Oppure gli si dà l'inizio di un testo noto e si guarda se lo continua alla lettera.
:::

::: esercizio Entropia come limite della perdita [avanzato]
Un autore scrive estraendo ogni parola da una distribuzione $p$. Un modello la crede $q$. Mostra che la sorpresa media del modello supera quella dell'autore di una quantità mai negativa, e di' quale. Che cosa significa per un modello con perplessità $12$ su un testo la cui perplessità vera è $10$?
>>> soluzione
**La differenza.** $-\sum p\ln q+\sum p\ln p=\sum p\ln\tfrac pq=D(p\Vert q)$.
---
**Mai negativa.** Poiché $\ln x\le x-1$: $-D=\sum p\ln\tfrac qp\le\sum(q-p)=0$, con uguaglianza solo se $q=p$.
---
**I numeri.** $\ln12-\ln10=\ln1{,}2\approx 0{,}18$ nat per parola: è ciò che resta da imparare. Il resto della sorpresa è la libertà dell'autore.
:::

## Hai capito? {#domande}

::: domanda Verifica di una citazione generata
Un modello ti dà una citazione con autore, titolo, anno e pagina. Che cosa ne sai?
( ) Che esiste: nessuno inventerebbe un numero di pagina. | Un numero di pagina è facilissimo da comporre, ha la forma giusta.
( ) Che è falsa. | Può essere vera, soprattutto se l'opera è molto citata.
(x) Che ha la forma di una citazione; se esiste va controllato. | Il modello produce sequenze plausibili, e la forma delle citazioni è regolare.
:::

::: domanda Affidabilità a temperatura zero
Con la temperatura quasi nulla un modello diventa più affidabile?
( ) No, perché sceglie a caso. | A temperatura quasi nulla il caso sparisce.
( ) Sì, perché smette di inventare. | Se la continuazione più probabile è falsa, la ripete ogni volta.
(x) Diventa ripetibile: dà sempre la risposta che ritiene più probabile, giusta o sbagliata. | La temperatura cambia la scelta, le quote restano quelle.
:::

::: domanda Generalizzazione a contesti mai visti
Perché un transformer prevede bene dopo un inizio di cento parole mai visto, mentre un modello a conteggi fallisce già con tre?
( ) Perché guarda soltanto l'ultima parola. | Le guarda tutte, con pesi che dipendono dal contenuto.
(x) Perché confronta significati: inizi simili ricevono previsioni simili. | Le righe imparate e l'attenzione trasferiscono ciò che ha visto altrove.
( ) Perché ha letto tutte le frasi possibili. | Le sequenze di cento parole sono più degli atomi dell'universo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un modello che scrive prevede il pezzo seguente; una regola a parte lo sceglie, e poi si ricomincia.
- Temperatura e tagli regolano quanto rischiare, senza cambiare ciò che il modello sa.
- Contare i contesti lunghi è impossibile: serve una funzione che generalizzi.
- Plausibile e vero sono due cose diverse: ciò che conta si verifica.
:::

**Prima di questa lezione**: [Architettura a blocchi](unit:transformer-3); [Password, modelli, canali di trasmissione](unit:entropia-e-informazione-4).

**Dopo questa lezione**: [Modelli generativi e classificatori](unit:modelli-generativi-1); [Gradiente della strategia e premi appresi](unit:apprendimento-per-rinforzo-4).

**Per approfondire**: A. Holtzman e altri, «The Curious Case of Neural Text Degeneration», 2019; J. Hoffmann e altri, «Training Compute-Optimal Large Language Models», 2022; L. Ouyang e altri, «Training language models to follow instructions with human feedback», 2022.
