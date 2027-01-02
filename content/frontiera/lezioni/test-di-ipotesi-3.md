---
unit: test-di-ipotesi-3
titolo: Scelta del test
sottotitolo: Misure, coppie e conteggi: la domanda sceglie il calcolo
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Indipendenza fra classe e sopravvivenza
Nel naufragio del Titanic si salvarono $203$ passeggeri di prima classe su $325$, $118$ di seconda su $285$, $178$ di terza su $706$, e $212$ membri dell'equipaggio su $885$. In tutto $711$ su $2201$, il $32\%$. Differenze così possono uscire per caso, se la classe non contava?
:::

Qui mancano le medie e le deviazioni: ci sono persone contate in caselle. Il ragionamento è lo stesso di sempre, si immagina un mondo in cui la classe è irrilevante e si misura la distanza. Cambia il modo di misurarla, che dipende dal tipo di dati e dalla domanda.

## L'idea in parole {#idea}

::: idea Visti e attesi
Se la classe fosse irrilevante, ogni riga avrebbe la quota generale, il $32\%$. In prima classe ci si aspetterebbero $105$ salvati, e furono $203$. Per ogni casella si confrontano il numero **visto** e quello **atteso**. Uno scarto di $98$ pesa molto quando se ne attendevano $105$, peserebbe poco quando se ne attendevano diecimila: per questo lo scarto al quadrato si divide per l'atteso.
:::

È il modo in cui un barista si accorge che un tavolo ha preso i cornetti degli altri: sa quanti ne ordina di solito una mattina, e guarda dove il conto si allontana dal solito.

L'analogia ha due limiti.

- Il barista confronta con le mattine passate. Qui l'atteso si calcola dai totali della stessa tabella, supponendo soltanto che righe e colonne siano indipendenti.
- Il barista scopre anche chi è stato. Il test dice che le quote sono diverse; per sapere dove e perché bisogna guardare le caselle e la storia.

## L'esperimento guidato {#esperimento}

::: previsione Statistica chi quadro e numerosità
Una cura funziona in $30$ pazienti su $50$, un'altra in $18$ su $50$. In uno studio più grande $300$ su $500$ e $180$ su $500$. Le quote sono identiche. Che cosa fa la distanza $\chi^2$?
( ) Resta uguale: contano le quote.
(x) Diventa dieci volte più grande.
( ) Diventa cento volte più grande.
( ) Diminuisce, perché l'errore è più piccolo.
>>> esito
Passa da $5{,}8$ a $57{,}7$. Ogni scarto è dieci volte più grande, il suo quadrato cento volte, l'atteso dieci. La distanza misura quanto il risultato è difficile da attribuire al caso, e con più dati la stessa differenza lo diventa di più. La grandezza dell'effetto si legge nelle quote.
:::

::: laboratorio verifica
{"vista":"conteggi","scelte":[{"nome":"Il Titanic, per classe","righe":["prima classe","seconda classe","terza classe","equipaggio"],"colonne":["salvati","morti"],"T":[[203,122],[118,167],[178,528],[212,673]]},{"nome":"Due cure","righe":["cura A","cura B"],"colonne":["guariti","malati"],"T":[[30,20],[18,32]]}],"mostra":"visti","volte":1}
---
Passa dai conteggi visti agli attesi, poi ai contributi. Sul Titanic quale casella pesa di più? Con le due cure cambia il numero dei dati a parità di quote, e trova quando la differenza smette di essere convincente.
:::

Quasi metà della distanza totale, $91{,}5$ su $190{,}4$, viene da una sola casella: i salvati di prima classe. Un mondo in cui la classe è irrilevante darebbe di solito una distanza attorno a $3$.

## Il formalismo {#formalismo}

::: definizione Test chi quadro
In una tabella con $r$ righe e $c$ colonne, sia $O$ il conteggio visto in una casella ed $E=\tfrac{\text{totale riga}\,\times\,\text{totale colonna}}{\text{totale}}$ quello atteso se righe e colonne sono indipendenti. La statistica è $\chi^2=\sum\tfrac{(O-E)^2}E$. Con attesi abbastanza grandi, almeno $5$ quasi ovunque, segue la legge chi quadro con $(r-1)(c-1)$ gradi di libertà.
:::

::: lettura Quote per classe
{"w":430,"h":226,"items":[{"t":"line","p":[36,176,404,176],"c":"muted","w":1.6},{"t":"rect","p":[52,39.599999999999994,58,136.4],"c":"force","parte":"o"},{"t":"text","p":[81,196],"s":"62%","size":16,"c":"force","parte":"o"},{"t":"text","p":[81,216],"s":"prima","size":15,"c":"muted"},{"t":"rect","p":[140,85.8,58,90.2],"c":"force","parte":"o"},{"t":"text","p":[169,196],"s":"41%","size":16,"c":"force","parte":"o"},{"t":"text","p":[169,216],"s":"seconda","size":15,"c":"muted"},{"t":"rect","p":[228,121.0,58,55.00000000000001],"c":"force","parte":"o"},{"t":"text","p":[257,196],"s":"25%","size":16,"c":"force","parte":"o"},{"t":"text","p":[257,216],"s":"terza","size":15,"c":"muted"},{"t":"rect","p":[316,123.19999999999999,58,52.800000000000004],"c":"force","parte":"o"},{"t":"text","p":[345,196],"s":"24%","size":16,"c":"force","parte":"o"},{"t":"text","p":[345,216],"s":"equipaggio","size":15,"c":"muted"},{"t":"line","p":[36,105.6,404,105.6],"c":"force2","w":2.6,"dash":true,"parte":"t"},{"t":"text","p":[398,96.6],"s":"tutti 32%","size":15,"c":"force2","a":"end","parte":"t"}]}
---
$$\frac{(\parte{o}{203}-\parte{t}{105{,}0})^2}{\parte{t}{105{,}0}}\approx 91{,}5$$

[o] $O$ : i salvati visti; le quote vanno dal $62\%$ al $24\%$
[t] $E=\tfrac{325\cdot 711}{2201}$ : i salvati attesi in prima classe se tutti avessero avuto la quota comune, $32\%$
:::

La stessa somma confronta i conteggi con una legge dichiarata in anticipo: è il test di **adattamento**, con $E=nq_j$ e $k-1$ gradi per $k$ categorie. Quando i conteggi attesi sono piccoli si usa il test **esatto di Fisher**, quello delle tazze di tè.

| La domanda | I dati | Il test |
|---|---|---|
| una media è uguale a un valore? | misure | Student su un campione |
| due condizioni sulle stesse unità? | coppie | Student sulle differenze |
| due gruppi separati? | misure | Student nella forma di Welch |
| più di due gruppi? | misure | [analisi della varianza](unit:anova-e-test-non-parametrici-1) |
| due caratteri sono legati? | conteggi | chi quadro, o Fisher |
| i conteggi seguono una legge? | conteggi | chi quadro di adattamento |
| conta soltanto l'ordine? | ranghi | [test sui ranghi](unit:anova-e-test-non-parametrici-4) |

Valori oltre i quali il chi quadro è significativo al $5\%$: $3{,}84$ con un grado, $5{,}99$ con due, $7{,}81$ con tre, $11{,}07$ con cinque.

::: approfondimento Dati di Mendel
In uno dei suoi incroci Gregor Mendel contò $315$ piselli lisci e gialli, $108$ lisci e verdi, $101$ rugosi e gialli, $32$ rugosi e verdi. La sua teoria prevedeva $9:3:3:1$, e la distanza è $0{,}47$ con tre gradi: un accordo splendido. Nel $1936$ Ronald Fisher sommò le distanze di tutti gli esperimenti di Mendel e trovò circa $42$ con $84$ gradi di libertà. Dati genuini danno di solito una distanza vicina al numero dei gradi; un accordo così buono capita meno di una volta su diecimila. Forse un assistente sapeva che cosa ci si aspettava, forse gli esperimenti si fermavano quando i conti tornavano. La discussione dura da allora. La teoria di Mendel è giusta, e i suoi numeri sono un po' troppo belli.
:::

## Le dimostrazioni {#dimostrazione}

**Due categorie.** Con $n$ prove e quote dichiarate $q$ e $1-q$, sia $X$ il conteggio della prima. Il secondo scarto è l'opposto del primo, quindi

$$\chi^2=\frac{(X-nq)^2}{nq}+\frac{(X-nq)^2}{n(1-q)}=\frac{(X-nq)^2}{nq(1-q)}=Z^2,$$

il quadrato di una binomiale standardizzata. Per il teorema limite centrale $Z$ è quasi normale, e $Z^2$ ha legge chi quadro con un grado: due caselle, un solo scarto libero. $\square$

**I gradi di una tabella.** Gli scarti $O-E$ hanno somma zero in ogni riga e in ogni colonna. Scelti liberamente quelli di $r-1$ righe e $c-1$ colonne, gli altri sono obbligati: restano $(r-1)(c-1)$ direzioni. Per una tabella $2\times2$ ne resta una, e $\chi^2$ è il quadrato della differenza fra le due quote divisa per il suo errore standard, calcolato con la quota comune. $\square$

## Esempi svolti {#esempi}

::: esempio Dati di Darwin sul mais
Darwin coltivò quindici coppie di piantine di mais nello stesso vaso: una nata da incrocio, una da autofecondazione. Le differenze di altezza, in pollici, hanno media $2{,}62$ e deviazione $4{,}72$; tredici su quindici sono positive. L'incrocio dà piante più alte?

**Il test.** Sono coppie: Student sulle differenze. $t=\tfrac{2{,}62}{4{,}72/\sqrt{15}}\approx 2{,}15$ con $14$ gradi, $p\approx 0{,}050$.

**Soltanto i segni.** Se l'incrocio fosse irrilevante ogni differenza sarebbe positiva con probabilità $\tfrac12$. Almeno $13$ su $15$, o al massimo $2$: $p=\tfrac{2\cdot 121}{32768}\approx 0{,}0074$.

**La lettura.** I due test danno pesi diversi alle due coppie in cui la pianta autofecondata è molto più alta. Il primo le sente in pieno, il secondo conta due segni meno. Quale usare si decide prima, pensando a quanto sono plausibili valori lontani.
:::

::: esempio Dati accoppiati e dati indipendenti
Quattro situazioni: (a) pressione di venti persone prima e dopo una cura; (b) stipendi di trenta tecnici e quaranta impiegati; (c) voti di due correttori sugli stessi compiti; (d) durata di pile di due marche. Quale test per ognuna?

**Coppie.** (a) e (c): ogni numero del primo gruppo ha un compagno naturale nel secondo.

**Gruppi.** (b) e (d): scambiare l'ordine in un gruppo non cambia niente. Gli stipendi sono anche molto asimmetrici, e conviene passare ai logaritmi o ai ranghi.
:::

Il programma calcola la tabella del Titanic e l'adattamento dei piselli.

```python Visti e attesi
classi = {"prima": (203, 122), "seconda": (118, 167),
          "terza": (178, 528), "equipaggio": (212, 673)}
colonne = [sum(r[j] for r in classi.values()) for j in (0, 1)]
totale = sum(colonne)
distanza = 0
for nome, r in classi.items():
    attesi = [sum(r) * c / totale for c in colonne]
    parti = [(o - e) ** 2 / e for o, e in zip(r, attesi)]
    distanza += sum(parti)
    print(f"{nome:11} {r[0]:4} {attesi[0]:6.1f} {parti[0]:6.1f}")
print("chi quadro", f"{distanza:.1f}")

piselli = [315, 108, 101, 32]
attesi = [q * sum(piselli) / 16 for q in (9, 3, 3, 1)]
print("piselli", attesi, f"{sum((o - e) ** 2 / e for o, e in zip(piselli, attesi)):.2f}")
>>> uscita
prima        203  105.0   91.5
seconda      118   92.1    7.3
terza        178  228.1   11.0
equipaggio   212  285.9   19.1
chi quadro 190.4
piselli [312.75, 104.25, 104.25, 34.75] 0.47
```

Per ogni classe si leggono i salvati visti, quelli attesi e il contributo della casella.

## Gli errori tipici {#errori}

::: errore Percentuali al posto dei conteggi
Il chi quadro lavora sui conteggi. Con percentuali al loro posto si finge di avere sempre cento osservazioni, e il risultato perde significato.
:::

::: errore Unità conteggiata più volte
Ogni unità deve stare in una casella sola. Se venti persone assaggiano entrambe le bibite, quaranta risposte in tabella violano l'indipendenza: si lavora sulle coppie.
:::

::: errore Causa dedotta da una tabella
La terza classe aveva anche più uomini, cabine più lontane dai ponti e regole diverse. Il test esclude il caso; le spiegazioni si confrontano con altri dati.
:::

## Esercizi {#esercizi}

::: esercizio Test di adattamento per un dado [base]
In $60$ lanci un dado dà $12,8,10,14,6,10$. Calcola $\chi^2$ e confrontalo con $11{,}07$. Il dado è sospetto?
>>> soluzione
**Gli attesi.** Dieci per faccia.
---
**La distanza.** $\tfrac{4+4+0+16+16+0}{10}=4$, con cinque gradi: del tutto ordinaria.
:::

::: esercizio Scelta del test adatto [base]
Quale test per: (a) il giorno della settimana influisce sul numero di incidenti, con sette conteggi; (b) la statura media di un campione è $175$; (c) fumatori e non fumatori per classe di età; (d) lo stesso esercizio svolto con la mano destra e con la sinistra?
>>> soluzione
**I conteggi.** (a) Adattamento a quote uguali, sei gradi. (c) Chi quadro di una tabella.
---
**Le misure.** (b) Student su un campione. (d) Student sulle differenze, perché ogni persona ha usato entrambe le mani.
:::

::: esercizio Test chi quadro su due cure [medio]
Per la tabella $30,20$ e $18,32$ calcola gli attesi, $\chi^2$ e la statistica $z$ della differenza fra le quote con quota comune $0{,}48$. Verifica che $z^2=\chi^2$.
>>> soluzione
**Gli attesi.** $24$ e $26$ in entrambe le righe; ogni scarto vale $6$.
---
**La distanza.** $2\cdot\tfrac{36}{24}+2\cdot\tfrac{36}{26}\approx 5{,}77$, oltre $3{,}84$: $p\approx 0{,}016$.
---
**La differenza.** $z=\tfrac{0{,}60-0{,}36}{\sqrt{0{,}48\cdot 0{,}52\cdot\frac2{50}}}=\tfrac{0{,}24}{0{,}0999}\approx 2{,}40$, e $2{,}40^2\approx 5{,}77$.
:::

::: esercizio Indice $V$ di Cramér [medio]
Per le tabelle $2\times2$ si usa $V=\sqrt{\tfrac{\chi^2}n}$. Calcolalo per le due cure, con cento e con mille pazienti. Che cosa misura? Perché accanto a $p$ conviene sempre dare anche le quote?
>>> soluzione
**I valori.** $\sqrt{\tfrac{5{,}77}{100}}\approx 0{,}24$ e $\sqrt{\tfrac{57{,}7}{1000}}\approx 0{,}24$: uguali.
---
**Il significato.** Misura la forza del legame, da $0$ a $1$, senza il numero dei dati.
---
**Le quote.** $60\%$ contro $36\%$ dice al medico ciò che gli serve. $p$ dice soltanto quanto è difficile dare la colpa al caso.
:::

::: esercizio Test esatto di Fisher [avanzato]
In uno studio minuscolo guariscono $5$ trattati su $6$ e $1$ controllo su $6$. Calcola $\chi^2$ e poi il $p$ esatto a due versi, come per dodici tazze di tè. Perché i due risultati differiscono?
>>> soluzione
**Il chi quadro.** Gli attesi sono tutti $3$, gli scarti $2$: $4\cdot\tfrac43\approx 5{,}33$, che darebbe $p\approx 0{,}021$.
---
**L'esatto.** Con sei guariti in tutto, le scelte sono $924$; almeno cinque fra i trattati: $36+1$. Con l'altra coda $\tfrac{74}{924}\approx 0{,}080$.
---
**Il motivo.** La distanza può assumere soltanto quattro valori diversi, e la curva liscia del chi quadro è una pessima approssimazione. Con attesi sotto $5$ si conta esattamente.
:::

## Hai capito? {#domande}

::: domanda Statistica chi quadro quasi nulla
Una tabella con quattro gradi di libertà dà $\chi^2=0{,}02$. Che cosa suggerisce?
(x) Un accordo quasi troppo buono, da controllare. | Il caso produce di solito distanze vicine a quattro.
( ) Che righe e colonne sono certamente indipendenti. | L'indipendenza è compatibile; la certezza manca.
( ) Che c'è un errore di segno. | La statistica è una somma di quadrati.
:::

::: domanda Calcolo di una frequenza attesa
In una tabella una riga ha totale $80$, una colonna $30$, e il totale generale è $240$. Quanto è atteso nella casella comune?
( ) $55$ | È la media dei due totali, priva di significato qui.
(x) $10$ | $\tfrac{80\cdot 30}{240}$: la riga è un terzo del totale, e un terzo di $30$ è $10$.
( ) $30$ | Lo sarebbe se tutta la colonna stesse in quella riga.
:::

::: domanda Misure prima e dopo
Quaranta persone si pesano prima e dopo un mese di camminate. Un collega usa il test per due gruppi separati. Che cosa succede?
(x) Probabilmente perde l'effetto, coperto dalla varietà dei pesi fra persone. | Dentro ogni persona quella varietà si cancella.
( ) Ottiene lo stesso risultato, perché le medie sono le stesse. | La differenza è uguale, l'errore standard no.
( ) Ottiene troppi falsi allarmi. | Di solito accade l'opposto: l'errore standard è sovrastimato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Prima la domanda e il tipo di dati, poi il test: misure, coppie, conteggi, ranghi.
- Il chi quadro somma gli scarti al quadrato fra visti e attesi, divisi per gli attesi.
- La distanza cresce con i dati; la forza del legame si legge nelle quote.
- Con conteggi attesi piccoli si usa il calcolo esatto.
:::

**Prima di questa lezione**: [Errori di prima e di seconda specie](unit:test-di-ipotesi-2).

**Dopo questa lezione**: [Confronti multipli](unit:test-di-ipotesi-4).

**Per approfondire**: R. A. Fisher, «Has Mendel's Work Been Rediscovered?», *Annals of Science*, 1936; R. J. M. Dawson, «The “Unusual Episode” Data Revisited», *Journal of Statistics Education*, 1995.
