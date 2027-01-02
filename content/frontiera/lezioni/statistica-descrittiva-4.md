---
unit: statistica-descrittiva-4
titolo: Rappresentazione grafica dei dati
sottotitolo: Assi, aree, tassi e confronti equi
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Tassi estremi nei comuni piccoli
Un giornale pubblica la classifica dei comuni con la più alta frequenza di una malattia rara. In testa ci sono dieci paesi minuscoli di montagna, e l'articolo si chiede che cosa abbiano nell'acqua. Una lettrice scorre la classifica al contrario: anche i dieci comuni più sani sono paesi minuscoli di montagna. I numeri sono tutti corretti. Che cosa sta mostrando davvero la classifica?
:::

Un grafico è un'affermazione. Sceglie che cosa confrontare, su quale scala, con quale riferimento, e chi guarda di solito accetta quelle scelte senza vederle. Questa lezione raccoglie le domande da fare a un disegno prima di credergli, e le regole per farne uno onesto.

## L'idea in parole {#idea}

::: idea Confrontato con che cosa?
Un numero da solo è muto. «Trecento incidenti» significa poco finché si ignora quanti veicoli passano, quanti erano l'anno prima, quanti ne accadono altrove. Leggere un grafico vuol dire cercare tre cose: il **denominatore**, cioè rispetto a che cosa si misura; il **riferimento**, cioè da dove parte la scala; l'**incertezza**, cioè quanto il numero cambierebbe per caso.
:::

Un grafico è come una testimonianza in tribunale. Il testimone può dire soltanto cose vere e lasciare un'impressione falsa, tacendo una circostanza. Il controinterrogatorio cerca la circostanza taciuta.

L'analogia ha due limiti.

- Il testimone reticente di solito sa di esserlo. Molti grafici ingannevoli nascono dalle impostazioni di un programma, in perfetta buona fede.
- In tribunale parla una parte per volta. Davanti a un grafico il controinterrogatorio spetta a chi legge.

## L'esperimento guidato {#esperimento}

::: previsione Quartetto di Anscombe
Quattro gruppi di undici coppie $(x,y)$ hanno la stessa media di $x$ e di $y$, le stesse deviazioni standard, la stessa correlazione e la stessa retta dei minimi quadrati, fino alla seconda cifra. Quanto si somigliano i quattro disegni?
( ) Sono quasi identici.
( ) Differiscono per qualche punto spostato di poco.
(x) Possono essere completamente diversi.
( ) È impossibile che i gruppi siano diversi con tutti quei numeri uguali.
>>> esito
Sette numeri fissano sette condizioni, e undici coppie contengono ventidue numeri liberi: resta moltissimo spazio. Un gruppo è una nuvola attorno a una retta, uno è una parabola, uno è una retta perfetta con un punto sbagliato, l'ultimo è una colonna con un solo punto lontano che decide tutto.
:::

::: laboratorio dati
{"vista":"misure","visibile":false,"x":[2,21],"y":[2,14],"scelte":[{"nome":"Primo gruppo","coppie":[[10,8.04],[8,6.95],[13,7.58],[9,8.81],[11,8.33],[14,9.96],[6,7.24],[4,4.26],[12,10.84],[7,4.82],[5,5.68]]},{"nome":"Secondo gruppo","coppie":[[10,9.14],[8,8.14],[13,8.74],[9,8.77],[11,9.26],[14,8.1],[6,6.13],[4,3.1],[12,9.13],[7,7.26],[5,4.74]]},{"nome":"Terzo gruppo","coppie":[[10,7.46],[8,6.77],[13,12.74],[9,7.11],[11,7.81],[14,8.84],[6,6.08],[4,5.39],[12,8.15],[7,6.42],[5,5.73]]},{"nome":"Quarto gruppo","coppie":[[8,6.58],[8,5.76],[8,7.71],[8,8.84],[8,8.47],[8,7.04],[8,5.25],[19,12.5],[8,5.56],[8,7.91],[8,6.89]]}]}
---
Il disegno è spento. Passa da un gruppo all'altro leggendo soltanto i numeri. Poi accendilo e ripassa. Nel terzo gruppo tocca il punto più alto per toglierlo: che cosa diventa la correlazione? E togliendo il punto lontano del quarto?
:::

I numeri sono uguali e i disegni raccontano quattro storie. Nel terzo gruppo, tolto un punto, la correlazione diventa $1$ e la pendenza scende da $0{,}5$ a $0{,}35$. Nel quarto, tolto il punto lontano, la retta smette di esistere. I quattro gruppi li costruì Francis Anscombe nel $1973$ contro l'idea che «i calcoli sono esatti, i grafici sono grossolani».

## Il formalismo {#formalismo}

::: definizione Fattore di esagerazione
Per un disegno che confronta due valori si definisce, con Edward Tufte, il rapporto

$$\text{esagerazione}=\frac{\text{variazione relativa nel disegno}}{\text{variazione relativa nei dati}}.$$

Un disegno fedele ha valore vicino a $1$.
:::

::: lettura Lo stesso confronto con due assi
{"w":430,"h":202,"items":[{"t":"rect","vuoto":true,"p":[56,54.53846153846153,44,113.46153846153847],"c":"force","parte":"z"},{"t":"text","p":[78,46.53846153846153],"s":"100","size":15,"c":"force","parte":"z"},{"t":"text","p":[78,188],"s":"A","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[122,51.13461538461539,44,116.86538461538461],"c":"force","parte":"z"},{"t":"text","p":[144,43.13461538461539],"s":"103","size":15,"c":"force","parte":"z"},{"t":"text","p":[144,188],"s":"B","size":15,"c":"muted"},{"t":"line","p":[30,168,188,168],"c":"muted","w":1.6},{"t":"line","p":[30,168,30,34],"c":"muted","w":1.6},{"t":"text","p":[110,16],"s":"asse da 0","size":15.5,"c":"force","parte":"z"},{"t":"text","p":[25,172],"s":"0","size":13.5,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[276,102.44444444444444,44,65.55555555555556],"c":"force2","parte":"t"},{"t":"text","p":[298,94.44444444444444],"s":"100","size":15,"c":"force2","parte":"t"},{"t":"text","p":[298,188],"s":"A","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[342,63.111111111111114,44,104.88888888888889],"c":"force2","parte":"t"},{"t":"text","p":[364,55.111111111111114],"s":"103","size":15,"c":"force2","parte":"t"},{"t":"text","p":[364,188],"s":"B","size":15,"c":"muted"},{"t":"line","p":[250,168,408,168],"c":"muted","w":1.6},{"t":"line","p":[250,168,250,34],"c":"muted","w":1.6},{"t":"text","p":[330,16],"s":"asse da 95","size":15.5,"c":"force2","parte":"t"},{"t":"text","p":[245,172],"s":"95","size":13.5,"c":"muted","a":"end"}]}
---
$$\frac{103-100}{100}=3\%\qquad\parte{z}{\frac{103}{100}-1=3\%}\qquad\parte{t}{\frac{103-95}{100-95}-1=60\%}$$

[z] $\text{asse da }0$ : le altezze delle barre stanno fra loro come i valori: esagerazione $1$
[t] $\text{asse da }95$ : la barra B è più alta del $60\%$ per una differenza del $3\%$: esagerazione $20$
:::

Le barre si leggono per lunghezza, quindi il loro asse parte da zero. Una linea si legge per pendenza e posizione, e può usare un asse che comincia altrove: una febbre da $36{,}5$ a $39$ gradi disegnata da zero sembrerebbe piatta. In entrambi i casi l'asse va scritto con chiarezza.

::: legge Aree e volumi
Se una figura cresce in altezza e larghezza di un fattore $k$, l'area cresce di $k^2$; un solido disegnato in prospettiva fa pensare a $k^3$. Per rappresentare una quantità doppia con un cerchio si moltiplica il raggio per $\sqrt2$.
:::

::: definizione Tasso e indice
Un **tasso** è un conteggio diviso per l'esposizione, cioè per quante occasioni c'erano: abitanti, chilometri, ore. Un **indice** è il rapporto con un anno di riferimento moltiplicato per $100$. Un **indice dei prezzi** pesa ogni bene con la spesa di partenza: $I=100\,\dfrac{\sum_ip_i'\,q_i}{\sum_ip_i\,q_i}$, dove $q_i$ sono le quantità del paniere iniziale.
:::

I tassi di popolazioni piccole oscillano molto. Con probabilità $p$ e $n$ abitanti, il tasso osservato ha deviazione standard $\sqrt{\tfrac{p(1-p)}n}$: cento volte meno abitanti, dieci volte più oscillazione. Per questo i due estremi di una classifica appartengono ai piccoli.

| Domanda da fare | Che cosa si scopre spesso |
|---|---|
| Da dove parte l'asse? | una differenza minima ingigantita |
| Conteggio o tasso? | i luoghi più popolosi in cima a tutto |
| Quanti casi ci sono dietro? | percentuali calcolate su cinque persone |
| Perché comincia in quell'anno? | un punto di partenza scelto con cura |
| Che cosa manca? | i gruppi che raccontano il contrario |

::: approfondimento Diagramma di Florence Nightingale
Durante la guerra di Crimea Florence Nightingale raccolse le cause di morte negli ospedali militari inglesi. Nel $1858$ le pubblicò in un diagramma a spicchi, uno per mese, con l'area proporzionale ai decessi. Lo spicchio delle malattie prevenibili copriva quasi tutto; quello delle ferite era una striscia. Il disegno, mandato a ministri e generali, sosteneva una riforma igienica, e la riforma arrivò. Nello stesso anno Nightingale fu la prima donna ammessa nella società statistica di Londra. Un grafico onesto può essere anche un argomento potente.
:::

## Le dimostrazioni {#dimostrazione}

**L'esagerazione di un asse tagliato.** Due valori $a<b$ sono disegnati con barre che partono da $t<a$. Le altezze sono proporzionali ad $a-t$ e $b-t$, quindi la variazione relativa nel disegno è $\tfrac{b-a}{a-t}$ e quella nei dati è $\tfrac{b-a}a$. Il rapporto vale $\tfrac a{a-t}$: dipende soltanto da dove si taglia. Con $a=100$ e $t=95$ dà $20$, e cresce senza limite quando $t$ si avvicina ad $a$. $\square$

**Un indice dei prezzi è una media pesata.** Sia $w_i=\tfrac{p_iq_i}{\sum_jp_jq_j}$ la quota di spesa iniziale del bene $i$. Allora

$$\frac{\sum_ip_i'q_i}{\sum_ip_iq_i}=\sum_iw_i\,\frac{p_i'}{p_i}.$$

Ogni famiglia con quote di spesa diverse ha quindi un'inflazione diversa dallo stesso aumento dei prezzi. $\square$

## Esempi svolti {#esempi}

::: esempio Conteggi e tassi
La città A ha avuto $900$ furti con $600\,000$ abitanti, la città B $200$ con $80\,000$. Dove si ruba di più?

**I conteggi.** A ne ha più del quadruplo.

**I tassi.** A: $\tfrac{900}{600\,000}=1{,}5$ ogni mille abitanti. B: $\tfrac{200}{80\,000}=2{,}5$ ogni mille.

**La lettura.** Il denominatore ribalta il confronto. Resta da chiedersi se sia quello giusto: una città turistica ha molte più persone dei suoi abitanti.
:::

::: esempio Indice dei prezzi di un paniere
Una famiglia spende $600$ euro di affitto, $300$ di cibo e $100$ di trasporti. In un anno l'affitto sale del $2\%$, il cibo del $10\%$, i trasporti del $5\%$. Qual è la sua inflazione? E per chi vive in una casa di proprietà, con le altre due voci uguali?

**Con l'affitto.** $0{,}6\cdot 2+0{,}3\cdot 10+0{,}1\cdot 5=4{,}7\%$.

**Senza affitto.** Le quote diventano $0{,}75$ e $0{,}25$: $0{,}75\cdot 10+0{,}25\cdot 5=8{,}75\%$.

**La media semplice.** $\tfrac{2+10+5}3\approx 5{,}7\%$ non descrive nessuna delle due.
:::

Il programma costruisce quattrocento comuni con lo stesso rischio, l'uno per cento, e guarda chi finisce agli estremi della classifica.

```python Una classifica fatta dal caso
import random

random.seed(4)
comuni = []
for _ in range(400):
    abitanti = random.choice([500, 2000, 10000])
    casi = sum(random.random() < 0.01 for _ in range(abitanti))
    comuni.append((1000 * casi / abitanti, abitanti))
comuni.sort()
for nome, gruppo in (("più sani", comuni[:20]), ("più malati", comuni[-20:])):
    tassi = [t for t, _ in gruppo]
    piccoli = sum(n == 500 for _, n in gruppo)
    print(nome, min(tassi), max(tassi), piccoli)
>>> uscita
più sani 2.0 5.0 19
più malati 14.5 20.0 15
```

Le colonne sono il tasso minimo e massimo del gruppo, ogni mille abitanti, e quanti dei venti comuni ne hanno cinquecento: diciannove fra i più sani e quindici fra i più malati. Tutti gli altri ne hanno duemila, e di comuni da diecimila agli estremi manca ogni traccia. Il rischio vero è dieci ogni mille ovunque, e l'acqua è innocente.

## Gli errori tipici {#errori}

::: errore Doppio asse verticale
Con due scale scelte a piacere, due curve qualunque si possono sovrapporre. Per confrontare gli andamenti si parte entrambe da $100$ nello stesso anno, oppure si disegnano in due riquadri.
:::

::: errore Punti percentuali confusi con percentuali
Un tasso che passa dal $4\%$ al $5\%$ cresce di un punto percentuale e del $25\%$. Entrambe le frasi sono corrette, e chi ne sceglie una sceglie anche l'effetto.
:::

::: errore Rischio relativo privo di riferimento
«Raddoppia il rischio» può voler dire da uno a due su un milione, oppure da uno a due su dieci. Accanto a ogni rapporto servono i due valori.
:::

## Esercizi {#esercizi}

::: esercizio Fattore di distorsione di un grafico [base]
Due barre rappresentano $48$ e $52$, con l'asse che parte da $44$. Quanto vale l'esagerazione?
>>> soluzione
**Nei dati.** $\tfrac{52-48}{48}\approx 8{,}3\%$.
---
**Nel disegno.** Le altezze sono $4$ e $8$: una variazione del $100\%$.
---
**Il rapporto.** $12$, come dice la formula $\tfrac a{a-t}=\tfrac{48}4$.
:::

::: esercizio Aree e volumi in un'infografica [base]
Un'infografica rappresenta un consumo triplicato con una moneta di diametro triplo. Di quanto cresce l'area? Quale diametro sarebbe corretto?
>>> soluzione
**L'area.** $3^2=9$ volte.
---
**Il diametro giusto.** $\sqrt3\approx 1{,}73$ volte quello di partenza.
:::

::: esercizio Scelta del denominatore di un rischio [medio]
Un mezzo X ha $2$ incidenti gravi ogni miliardo di chilometri e viaggia in media $1000$ chilometri per tragitto. Un mezzo Y ne ha $6$ ogni miliardo di chilometri e viaggia $10$ chilometri per tragitto. Confronta il rischio per chilometro e per tragitto.
>>> soluzione
**Per chilometro.** X è tre volte più sicuro.
---
**Per tragitto.** X: $2\cdot 10^{-9}\cdot 1000=2\cdot 10^{-6}$. Y: $6\cdot 10^{-9}\cdot 10=6\cdot 10^{-8}$. Y è circa trentatré volte più sicuro.
---
**La scelta.** Per lo stesso viaggio conta il chilometro. Per decidere quante volte uscire di casa conta il tragitto. Il denominatore dipende dalla domanda.
:::

::: esercizio Dipendenza dell'indice dalla base [medio]
I prezzi di due prodotti sono $P=(10,20)$ nel primo anno e $(20,20)$ nel secondo. Calcola la media semplice degli indici con base il primo anno, poi con base il secondo. Quale paradosso compare?
>>> soluzione
**Base il primo anno.** Gli indici del secondo sono $200$ e $100$, media $150$: i prezzi sarebbero saliti del $50\%$.
---
**Base il secondo.** Gli indici del primo sono $50$ e $100$, media $75$: dal primo al secondo i prezzi sarebbero saliti di $\tfrac{100}{75}$, cioè del $33\%$.
---
**La ragione.** La media aritmetica dei rapporti dipende dalla base. Quella geometrica dà $\sqrt2$ in un verso e $\tfrac1{\sqrt2}$ nell'altro, coerenti fra loro.
:::

::: esercizio Correzione dei tassi in comuni piccoli [avanzato]
Un comune di $n=500$ abitanti ha $10$ casi di una malattia che nel paese colpisce l'$1\%$. Quante deviazioni standard dista dal valore atteso? Con quattrocento comuni uguali, quanti ne aspetti così lontani per caso, usando la legge di Poisson, per cui $P(X\ge 10)\approx 0{,}032$ con media $5$?
>>> soluzione
**La distanza.** Attesi $5$, deviazione $\sqrt{500\cdot 0{,}01\cdot 0{,}99}\approx 2{,}22$: $z\approx 2{,}25$.
---
**I comuni attesi.** $400\cdot 0{,}032\approx 13$ comuni con almeno dieci casi, il doppio della media nazionale, senza alcuna causa locale.
---
**Un disegno migliore.** Si mette in orizzontale il numero di abitanti e in verticale il tasso, con le due curve $p\pm 2\sqrt{\tfrac{p(1-p)}n}$: il ventaglio si stringe verso destra, e meritano attenzione i comuni fuori dal ventaglio.
---
**Un'altra strada.** Si può spostare ogni tasso verso la media nazionale, tanto più quanto più il comune è piccolo. È l'idea che la stazione sulla stima chiamerà contrazione.
:::

## Hai capito? {#domande}

::: domanda Asse troncato in un grafico a barre
Un grafico a barre confronta due reparti con $92$ e $96$ pezzi buoni su cento, con l'asse da $90$ a $100$. Che cosa vede chi lo guarda in fretta?
( ) Una differenza di circa il quattro per cento. | È la differenza vera, che il taglio dell'asse nasconde.
( ) Due reparti uguali. | Il taglio dell'asse ingrandisce la differenza.
(x) Un reparto che produce il triplo dell'altro. | Le barre sono alte $2$ e $6$, e l'occhio confronta le altezze.
:::

::: domanda Classifiche e numerosità dei gruppi
In una classifica di mille scuole per voto medio, le prime venti sono quasi tutte piccole. Qual è la spiegazione da controllare per prima?
( ) Le scuole grandi hanno studenti meno bravi. | Le grandi stanno al centro della classifica, in entrambe le direzioni.
(x) Le medie di pochi studenti oscillano di più. | Allora le piccole abbondano anche in fondo alla classifica.
( ) Le scuole piccole insegnano meglio. | Se fosse così, fra le ultime venti ce ne sarebbero poche: va controllato.
:::

::: domanda Rischio assoluto mancante
«Con il nuovo farmaco gli infarti calano del $30\%$.» Che cosa serve per capire quanto conta?
( ) Un grafico con l'asse che parte da zero. | Aiuta a vedere il confronto, a patto di avere già i due valori.
( ) Il nome dell'azienda. | Può suggerire cautela, e lascia ignota la dimensione dell'effetto.
(x) Quanti infarti ci sono senza il farmaco. | Da $10$ a $7$ su cento e da $10$ a $7$ su un milione sono entrambi un calo del $30\%$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Prima dei riassunti si guardano i dati: numeri uguali possono nascondere forme opposte.
- Le barre partono da zero; un'area cresce con il quadrato dei lati.
- Un conteggio diventa un confronto quando si divide per il denominatore giusto.
- Agli estremi di una classifica di tassi stanno i gruppi piccoli, anche quando il rischio è uguale per tutti.
:::

**Prima di questa lezione**: [Istogrammi e stima della densità](unit:statistica-descrittiva-3); [Correlazione, causalità, confondimento](unit:variabili-congiunte-4).

**Dopo questa lezione**: [Stimatori ed errore quadratico medio](unit:stima-1).

**Per approfondire**: E. R. Tufte, *The Visual Display of Quantitative Information*; F. J. Anscombe, «Graphs in Statistical Analysis», *The American Statistician*, 1973; H. Wainer, «The Most Dangerous Equation», *American Scientist*, 2007.
