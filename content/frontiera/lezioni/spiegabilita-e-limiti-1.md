---
unit: spiegabilita-e-limiti-1
titolo: Importanza delle variabili e spiegazioni
sottotitolo: Interrogare un modello che nessuno riesce a leggere
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Motivazione di un rifiuto automatico
Una banca ti nega un prestito. Chiedi il motivo. L'impiegata guarda lo schermo: c'è scritto «rischio 0,71». Il programma che ha prodotto quel numero ha trecento alberi, o tre milioni di pesi, e nessuno dei suoi autori saprebbe dire perché proprio a te. Che cosa puoi pretendere di sapere?
:::

La domanda ha più di una risposta, perché «perché» vuol dire cose diverse: su che cosa si basa il modello in generale, che cosa ha pesato nel **mio** caso, che cosa dovrei cambiare per avere un sì.

## L'idea in parole {#idea}

::: idea Il cuoco che non dà la ricetta
Un cuoco prepara una minestra ottima e tiene segreta la ricetta. Si può scoprire quanto conta ogni ingrediente anche senza leggerla: basta sostituirlo con uno preso a caso dalla dispensa, lasciare tutto il resto com'era, e assaggiare. Se la minestra resta buona, quell'ingrediente contava poco. Se diventa immangiabile, contava molto.
:::

È il metodo di questa lezione: si disturba un'entrata alla volta e si guarda quanto peggiorano le risposte. Funziona con qualunque modello, perché lo si interroga dall'esterno.

L'analogia ha due limiti.

- Se nella minestra ci sono sale e salsa di soia, togliere l'uno o l'altra cambia poco. Sembrano inutili entrambi, e toglierli insieme rovina tutto.
- L'assaggio dice che cosa conta **per la minestra**. Un'importanza dice che cosa conta per il modello, e il mondo può funzionare in un altro modo.

## L'esperimento guidato {#esperimento}

Una foresta di sessanta alberi riconosce il vitigno di un vino da tre misure chimiche. Su $60$ vini mai visti ne indovina $58$.

::: laboratorio lente
{"vista":"importa"}
---
Ogni barra dice di quanto cala la quota di risposte giuste rimescolando quella misura fra i vini. Quale conta di più? Poi aggiungi altre misure e osserva le barre delle prime.
:::

::: previsione Variabili ridondanti e importanza
Con tre misure, rimescolare i flavonoidi fa perdere $22$ punti. Si addestra una foresta nuova aggiungendo i fenoli totali e l'assorbimento, che dicono quasi la stessa cosa. Quanto fa perdere adesso rimescolare i flavonoidi?
( ) Ancora circa $22$: la chimica del vino è la stessa.
(x) Meno di $5$.
( ) Più di $30$.
( ) Esattamente un terzo di prima.
>>> esito
$4{,}6$ punti, e per le altre due ancora meno. Se una viene disturbata, le gemelle la sostituiscono. Rimescolandole **tutte e tre insieme** se ne perdono $29{,}7$: l'informazione conta moltissimo, ed è ripetuta.
:::

::: laboratorio lente
{"vista":"importa","misure":[6,5,11,9,12]}
---
Accendi il rimescolamento delle misure gemelle e confronta. Che cosa avresti concluso guardando soltanto le barre singole?
:::

## Il formalismo {#formalismo}

**Tre domande diverse.**

- **Globale**: su quali misure si basa il modello, in media su tutti i casi?
- **Locale**: che cosa ha spinto la risposta per questo caso? È il tema della prossima lezione.
- **Controfattuale**: qual è il cambiamento più piccolo che avrebbe rovesciato la risposta?

::: lettura Rimescolare una colonna
{"w":428,"h":214,"items":[{"t":"rect","p":[26,46,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[29.0,49.0,18.0,18.0],"c":"force3","r":2},{"t":"rect","p":[66,46,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[73.0,53.0,10.0,10.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,46,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[112.0,52.0,12.0,12.0],"c":"force3","r":2},{"t":"rect","p":[26,74,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[36.0,84.0,4.0,4.0],"c":"force3","r":2},{"t":"rect","p":[66,74,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[71.5,79.5,13.0,13.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,74,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[114.0,82.0,8.0,8.0],"c":"force3","r":2},{"t":"rect","p":[26,102,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[32.0,108.0,12.0,12.0],"c":"force3","r":2},{"t":"rect","p":[66,102,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[75.0,111.0,6.0,6.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,102,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[108.5,104.5,19.0,19.0],"c":"force3","r":2},{"t":"rect","p":[26,130,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[34.5,138.5,7.0,7.0],"c":"force3","r":2},{"t":"rect","p":[66,130,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[70.0,134.0,16.0,16.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,130,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[111.0,135.0,14.0,14.0],"c":"force3","r":2},{"t":"rect","p":[26,158,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[30.5,162.5,15.0,15.0],"c":"force3","r":2},{"t":"rect","p":[66,158,24,24],"c":"muted","r":6,"vuoto":true,"w":1,"parte":"m"},{"t":"rect","p":[76.5,168.5,3.0,3.0],"c":"accent","r":2,"parte":"m"},{"t":"rect","p":[106,158,24,24],"c":"muted","r":6,"vuoto":true,"w":1},{"t":"rect","p":[116.0,168.0,4.0,4.0],"c":"force3","r":2},{"t":"text","p":[78,32],"s":"rimescolata","size":15,"c":"accent","parte":"m"},{"t":"arrow","p":[150,116,186,116],"c":"ax","w":2.6},{"t":"rect","p":[190,90,96,52],"c":"force","r":6,"vuoto":true,"w":2.6,"parte":"f"},{"t":"text","p":[238,113],"s":"modello","size":15.5,"c":"force","parte":"f"},{"t":"text","p":[238,132],"s":"fermo","size":15.5,"c":"force","parte":"f"},{"t":"arrow","p":[288,116,324,116],"c":"ax","w":2.6},{"t":"rect","p":[334,60,24,126],"c":"force3","r":3},{"t":"rect","p":[376,88,24,98],"c":"accent","r":3,"parte":"d"},{"t":"text","p":[346,50],"s":"97%","size":15,"c":"force3"},{"t":"text","p":[394,78],"s":"75%","size":15,"c":"accent","parte":"d"},{"t":"text","p":[346,204],"s":"prima","size":14.5,"c":"force3"},{"t":"text","p":[394,204],"s":"dopo","size":14.5,"c":"accent","parte":"d"}]}
---
La colonna conserva tutti i suoi valori, e perde il legame con le righe.

$$I_j=\text{giuste}-\parte{d}{\text{giuste}(\parte{m}{x_j\to x_j'})}$$

[m] la colonna : ogni caso riceve il valore di un altro caso preso a sorte; si ripete più volte e si fa la media
[f] il modello : resta quello già addestrato, e viene soltanto interrogato
[d] dopo : la differenza con prima è l'importanza della colonna
:::

Si usano casi **mai visti** nell'addestramento. Su quelli visti un modello che ha imparato a memoria darebbe importanza anche al rumore.

**La risposta media.** Per vedere **come** una misura agisce, le si dà lo stesso valore $v$ in tutti i casi, si fa la media delle risposte, e si ripete per tanti $v$:

$$\bar f_j(v)=\frac1n\sum_{i=1}^nf\big(x_{i1},\dots,v,\dots,x_{ip}\big).$$

La curva che ne esce dice se il rischio sale, scende o ha una soglia.

::: legge Fedeltà e destinatario di una spiegazione
Un'importanza, una curva media, una frase riassumono milioni di operazioni in poche parole. Qualcosa va perso sempre. Di ogni spiegazione conviene chiedere: quanto è **fedele** al modello, e per **chi** è stata fatta?
:::

**Oppure un modello che si legge.** Una somma di pochi termini, un albero basso, una tabella di punti spiegano sé stessi. Su dati in tabella spesso perdono pochissima precisione. Per decisioni che cambiano la vita di qualcuno sono la prima cosa da provare.

::: approfondimento Asma e rischio apparente di polmonite
Negli anni novanta alcuni ricercatori addestrarono modelli per stimare il rischio di morte nella polmonite. Uno, fatto di regole leggibili, ne aveva imparata una assurda: chi ha l'asma rischia **meno**. Era vera nei dati. In quell'ospedale i malati di asma con polmonite andavano subito in terapia intensiva, e così morivano di meno. Usata per decidere chi mandare a casa, la regola avrebbe ucciso. Le reti neurali, più precise, avevano quasi certamente imparato la stessa cosa, e nessuno poteva vederlo: furono scartate.
:::

## Le dimostrazioni {#dimostrazione}

**Quanto vale l'importanza in un caso semplice.** Il modello è $f(x)=\sum_j\beta_jx_j$, l'errore si misura con il quadrato, e $e=y-f(x)$ è scorrelato dalle misure. Rimescolando la colonna $j$, il nuovo errore è $e+\beta_j(x_j-x_j')$, dove $x_j'$ è indipendente e ha la stessa varianza $\sigma_j^2$. In media

$$\mathbb E[e^2]+\beta_j^2\,\mathbb E\big[(x_j-x_j')^2\big]=\mathbb E[e^2]+2\beta_j^2\sigma_j^2.$$

L'importanza è $I_j=2\beta_j^2\sigma_j^2$. $\square$

**Due gemelle.** Se $x_1$ e $x_2$ sono identiche con varianza $1$, e $y=x_1$, il modello può usare $\beta=(1;0)$ oppure $(\tfrac12;\tfrac12)$, con le stesse risposte. Nel primo caso le importanze sono $2$ e $0$, nel secondo $\tfrac12$ e $\tfrac12$. Rimescolandole insieme, con lo stesso ordine, si ottiene $2$ sempre. Le barre singole dipendono dal modello che è capitato, quella del gruppo no. $\square$

**Una media può nascondere tutto.** Se $f(x_1,x_2)=x_1x_2$ e $x_2$ vale $+1$ o $-1$ metà delle volte, la curva media di $x_1$ è $\tfrac12v-\tfrac12v=0$: piatta. Eppure per ogni singolo caso $x_1$ conta, metà in un verso e metà nell'altro. Conviene disegnare anche le curve dei singoli casi. $\square$

## Esempi svolti {#esempi}

::: esempio Spiegazione controfattuale di un prestito
Una banca usa $z=0{,}5r-1{,}2d+0{,}3a-1$, con reddito mensile $r$ in migliaia, rata dei debiti $d$ in migliaia, anni di lavoro $a$, e concede il prestito se $z\ge0$. Chi ha $r=2$, $d=0{,}9$, $a=2$ riceve un no. Quali cambiamenti singoli lo rovesciano?

**Il punteggio.** $1-1{,}08+0{,}6-1=-0{,}48$.

**I cambiamenti.** Reddito più alto di $\tfrac{0{,}48}{0{,}5}=0{,}96$ migliaia; rata più bassa di $\tfrac{0{,}48}{1{,}2}=0{,}4$; anni in più $\tfrac{0{,}48}{0{,}3}=1{,}6$.

**La lettura.** «Con quattrocento euro di rate in meno avremmo detto sì» è una spiegazione che si può usare. «Il rischio è 0,71» no.
:::

::: esempio Incertezza di un'importanza
Rimescolando il colore venti volte, il calo medio è $19{,}8$ punti con deviazione $3{,}3$; per la prolina $18{,}7$ con deviazione $3{,}4$. Si può dire che il colore conta di più?

**L'errore delle medie.** $\tfrac{3{,}3}{\sqrt{20}}\approx 0{,}74$ e $\tfrac{3{,}4}{\sqrt{20}}\approx 0{,}76$; sulla differenza $\sqrt{0{,}74^2+0{,}76^2}\approx 1{,}06$.

**La differenza** è $1{,}1$, un errore soltanto: no.

**La lettura.** E questo dubbio tiene conto solo del rimescolamento. I vini di prova sono $60$, e un'altra foresta darebbe altre barre ancora.
:::

::: esempio Correlazione spuria con lo sfondo
Un classificatore distingue lupi e cani con il $95\%$ di risposte giuste. Coprendo l'animale e lasciando lo sfondo, le giuste restano il $90\%$. Coprendo lo sfondo scendono al $55\%$. Che cosa ha imparato?

**I cali.** Animale $5$ punti, sfondo $40$, con $50\%$ come tiro a caso.

**La lettura.** Ha imparato a riconoscere la neve, perché i lupi erano stati fotografati d'inverno. Il $95\%$ è vero su quelle foto, e crollerà in primavera.
:::

```python Barre che mentono, gruppi che dicono il vero
from random import Random

r = Random(2)
n = 4000
a = [r.gauss(0, 1) for _ in range(n)]
X = [[u + r.gauss(0, 0.1), u + r.gauss(0, 0.1), r.gauss(0, 1), r.gauss(0, 1)] for u in a]
y = [2 * u + x[2] + r.gauss(0, 0.5) for u, x in zip(a, X)]

def errore(b, righe):
    return sum((v - sum(p * q for p, q in zip(b, x))) ** 2 for x, v in zip(righe, y)) / n

def importanza(b, colonne):
    altri = r.sample(range(n), n)
    nuove = [[X[k][j] if j in colonne else x[j] for j in range(4)] for x, k in zip(X, altri)]
    return round(errore(b, nuove) - errore(b, X), 1)

modelli = {"solo la prima": (2, 0, 1, 0), "metà per una": (1, 1, 1, 0)}
for nome, b in modelli.items():
    print(f"{nome:15} {errore(b, X):.2f}", [importanza(b, {j}) for j in range(4)],
          importanza(b, {0, 1}))
>>> uscita
solo la prima   0.29 [8.0, 0.0, 2.1, 0.0] 7.7
metà per una    0.27 [2.0, 1.9, 2.0, 0.0] 8.0
```

Due modelli con quasi lo stesso errore. Le prime due colonne sono gemelle: le barre singole raccontano storie diverse, l'ultimo numero, quello del gruppo, racconta la stessa.

## Gli errori tipici {#errori}

::: errore Importanza interpretata come causa
Il modello usa il numero di ombrelli venduti per prevedere la pioggia, e l'importanza è altissima. Vietare gli ombrelli lascia il tempo com'è. Un'importanza parla del modello: le cause si cercano con un esperimento, o ragionando sul grafo.
:::

::: errore Eliminazione simultanea di variabili ridondanti
Tre gemelle hanno tutte una barra bassa. Eliminarle in blocco cancella l'informazione che conta di più. Se ne toglie una alla volta, e ogni volta si rifanno i conti.
:::

::: errore Spiegazione plausibile non verificata
Una frase scorrevole prodotta da un modello che scrive può essere inventata: spiega ciò che suona bene, e il calcolo vero può essere stato un altro. Una spiegazione si verifica cambiando ciò che dice di contare, e guardando se la risposta cambia.
:::

## Esercizi {#esercizi}

::: esercizio Importanza per permutazione di due misure [base]
Un modello indovina $180$ casi su $200$. Rimescolando la misura A ne indovina $150$, la B $178$, la C $110$. Quali sono le importanze in punti? Il modello distingue due classi alla pari: che cosa si può dire di C?
>>> soluzione
**In punti.** Da $90\%$ a $75\%$, $89\%$, $55\%$: importanze $15$, $1$, $35$.
---
**C.** Senza, il modello quasi tira a sorte: le altre misure servono soprattutto insieme a C.
:::

::: esercizio Controfattuale minimo [base]
Con il punteggio dell'esempio, una persona ha $r=1{,}6$, $d=0{,}2$, $a=1$. Riceve un sì? Quale cambiamento singolo del reddito basta? E perché «avere cinque anni in più di lavoro» può essere una spiegazione inutile?
>>> soluzione
**Il punteggio.** $0{,}8-0{,}24+0{,}3-1=-0{,}14$: no.
---
**Il reddito** deve salire di $\tfrac{0{,}14}{0{,}5}=0{,}28$ migliaia al mese.
---
**Gli anni** passano da soli, e nessuno può affrettarli: una buona spiegazione indica ciò che la persona può davvero cambiare.
:::

::: esercizio Importanza di copie della stessa variabile [medio]
Una misura con varianza $1$ è copiata $k$ volte, e il modello dà a ogni copia il coefficiente $\tfrac1k$ per rispondere $y=x$. Usando $I_j=2\beta_j^2\sigma_j^2$, quanto valgono l'importanza di una copia, la loro somma, e quella del gruppo? Per $k=5$?
>>> soluzione
**In generale.** Una copia $\tfrac2{k^2}$, la somma $\tfrac2k$, il gruppo $2$.
---
**Con $k=5$.** $0{,}08$, $0{,}4$ e $2$: le barre singole valgono un venticinquesimo di quella vera.
:::

::: esercizio Permutazione e casi impossibili [medio]
Un modello usa altezza e peso. Rimescolando il peso, a una persona alta $1{,}90$ metri tocca il peso di un bambino, $25$ chili. Perché questo è un problema per l'importanza? Quali rimedi vedi?
>>> soluzione
**Il problema.** Il modello non ha mai visto casi simili, e lì risponde a caso. Il calo misura anche la sua ignoranza su persone impossibili.
---
**I rimedi.** Scambiare i pesi soltanto fra persone di altezza simile. Rimescolare altezza e peso insieme. Oppure riaddestrare senza una delle due, e confrontare: costa di più e risponde a un'altra domanda, se quella misura è **necessaria**.
:::

::: esercizio Dipendenza parziale con interazione [avanzato]
Sia $f(x_1,x_2)=3x_1x_2+x_1$, con $x_2=\pm1$ alla pari, indipendente da $x_1$ che ha media $0$ e varianza $1$. Trova la curva media di $x_1$ e quella di $x_2$. Poi calcola, con l'errore quadratico e $y=f$, l'importanza di entrambe. Che cosa vedono le importanze che le curve nascondono?
>>> soluzione
**Le curve.** Per $x_1$: $v$. Per $x_2$: $3v\,\mathbb E[x_1]+\mathbb E[x_1]=0$, piatta.
---
**L'importanza di $x_1$.** L'errore è $(3x_2+1)(x_1-x_1')$, il cui quadrato medio è $\mathbb E[(3x_2+1)^2]\cdot2=\tfrac{16+4}2\cdot2=20$.
---
**Quella di $x_2$.** $\mathbb E[9x_1^2(x_2-x_2')^2]=9\cdot2=18$: enorme, con una curva piatta. L'effetto di $x_2$ dipende dal segno di $x_1$, e la media lo cancella.
:::

## Hai capito? {#domande}

::: domanda Importanza sui dati di prova
Perché l'importanza si misura su casi mai usati per addestrare?
( ) Perché rimescolare rovina i dati di addestramento. | Si rimescola una copia, e l'originale resta com'era.
(x) Perché sui casi già visti anche una misura inutile può sembrare preziosa. | Un modello può averla usata per ricordare i singoli casi.
( ) Perché quelli usati sono troppi. | Sono spesso di più, e il motivo è un altro.
:::

::: domanda Significato di un'importanza nulla
Una misura ha importanza zero. Quale conclusione è sicura?
( ) È indipendente dal risultato. | Può esserne persino la causa, coperta da una gemella.
( ) È inutile per prevedere il risultato. | Un'altra misura potrebbe dire la stessa cosa al suo posto.
(x) Questo modello, date le altre misure, ne fa a meno. | La frase riguarda il modello e le sue compagne di tabella.
:::

::: domanda Spiegazione adatta al destinatario
Una persona a cui è stato negato un prestito chiede perché. Quale risposta le è più utile?
(x) «Con una rata più bassa di quattrocento euro la risposta sarebbe stata sì». | Riguarda lei, e indica che cosa si può fare.
( ) L'elenco dei pesi del modello. | Completo e fedele, e quasi nessuno saprebbe usarlo.
( ) «Il reddito è la misura più importante». | È vero in media, e potrebbe non c'entrare con il suo caso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- «Perché?» può voler dire in generale, nel mio caso, o che cosa dovrei cambiare.
- Rimescolare una colonna e misurare il calo funziona con qualunque modello.
- Misure gemelle si coprono a vicenda: vanno rimescolate insieme.
- Un'importanza descrive il modello, e una causa va cercata altrove.
- Dove la posta è alta, un modello che si legge è la prima scelta da provare.
:::

**Prima di questa lezione**: [Foreste casuali](unit:alberi-ed-ensemble-3); [Regressione multipla](unit:regressione-3).

**Dopo questa lezione**: [Valori di Shapley](unit:spiegabilita-e-limiti-2).

**Per approfondire**: C. Molnar, *Interpretable Machine Learning*; R. Caruana e altri, «Intelligible Models for HealthCare», 2015; S. Wachter, B. Mittelstadt, C. Russell, «Counterfactual Explanations without Opening the Black Box», 2017; C. Rudin, «Stop Explaining Black Box Machine Learning Models for High Stakes Decisions», 2019.
