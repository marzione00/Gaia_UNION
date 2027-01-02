---
unit: reti-convoluzionali-4
titolo: Interpretazione delle mappe e trasferimento
sottotitolo: Che cosa accende una rete, come riusarla, e quando guarda la cosa sbagliata
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Classificazione con poche immagini
Un'associazione di raccoglitori vuole un programma che distingua due funghi simili, uno buono e uno velenoso. Ha trenta foto per specie. Una rete per immagini ha milioni di pesi. Con sessanta foto si può imparare qualcosa? E se il programma funziona, sta guardando il fungo o il prato?
:::

Le due domande hanno la stessa radice. Una rete addestrata costruisce passo dopo passo le proprie descrizioni dell'immagine. Se sono buone si possono **riusare** per un altro compito. Se sono sbagliate bisogna accorgersene, quindi guardarci dentro.

## L'idea in parole {#idea}

::: idea Imparare a leggere una volta sola
Chi sa leggere impara una ricetta nuova in cinque minuti: lettere, parole e frasi le conosce già, e gli resta da capire la ricetta. Una rete che ha visto un milione di foto conosce già bordi, superfici, occhi, ruote, foglie. Per i funghi basta insegnarle l'ultimo passo: quali di quelle cose, insieme, indicano la specie velenosa.
:::

L'analogia ha due limiti.

- Le «parole» di una rete quasi mai coincidono con le nostre. Una mappa può accendersi per i musi dei cani e anche per certi copricerchi.
- Un lettore si accorge di una frase assurda. Una rete dà la sua risposta anche davanti a un'immagine che non c'entra nulla.

## L'esperimento guidato {#esperimento}

::: previsione Ablazione di una mappa
La rete a filtri del laboratorio riconosce $189$ cifre su duecento. Il suo ultimo strato ha venti mappe. Se se ne spegne **una**, quante cifre riconosce?
( ) Circa $180$ in ogni caso: un ventesimo in meno.
(x) Dipende dalla mappa: da $125$ a $191$.
( ) $189$: una mappa sola non cambia nulla.
( ) Quasi zero, perché le mappe lavorano insieme.
>>> esito
Senza la numero $2$ si scende a $125$. Senza la numero $12$ si sale a $191$: su queste duecento cifre dava un po' di fastidio. Spegnendone cinque, scelte una dopo l'altra in modo da fare ogni volta il danno maggiore, ne restano riconosciute $23$, poco più di una su dieci.
:::

::: laboratorio filtri
{"vista":"mappe","quale":0,"strato":1}
---
Passa dal primo al terzo strato con la stessa cifra. Nel terzo tocca le mappe una alla volta e cerca quella che fa cambiare la risposta.
:::

Per il primo zero della raccolta basta spegnere la mappa $3$ e la rete legge un'altra cifra. Per altri campioni ne servono di diverse: ogni risposta poggia su un piccolo gruppo di mappe.

## Il formalismo {#formalismo}

::: lettura Una descrizione che si costruisce
{"w":420,"h":196,"items":[{"t":"rect","p":[20,56.0,88,88],"c":"force","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[126,62.0,62,62],"c":"force2","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[133,69.0,62,62],"c":"force2","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[140,76.0,62,62],"c":"force2","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[232,66.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[239,73.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[246,80.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[253,87.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[260,94.0,40,40],"c":"force3","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[332,67.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[339,74.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[346,81.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[353,88.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[360,95.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[367,102.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"rect","p":[374,109.0,24,24],"c":"accent","r":3,"vuoto":true,"parte":"m"},{"t":"text","p":[64,184],"s":"toni","size":14.5,"c":"force"},{"t":"text","p":[164,184],"s":"bordi","size":14.5,"c":"force2"},{"t":"text","p":[266,184],"s":"pezzi","size":14.5,"c":"force3"},{"t":"text","p":[366,184],"s":"oggetti","size":14.5,"c":"accent"},{"t":"text","p":[30,20],"s":"il lato si riduce, le mappe aumentano","size":14.5,"c":"muted","a":"start","parte":"m"}]}
---
Gli strati a filtri trasformano l'immagine $x$ in un elenco di numeri $v(x)$, la **descrizione**. L'ultimo strato è una regressione su quell'elenco.

$$\parte{p}{p}=\text{softmax}\big(W\,\parte{m}{v(x)}+b\big)$$

[m] mappe : dalle più grandi e semplici alle più piccole e ricche; ognuna si riassume in un numero
[p] probabilità : una per classe, lette dalla descrizione con pochi pesi
:::

**Che cosa vede una mappa.** Si raccolgono le immagini, o i ritagli, che la accendono di più, e li si guarda insieme. Nelle reti addestrate su molte foto il primo strato contiene quasi sempre bordi e macchie di colore. Più avanti compaiono trame, poi parti, poi oggetti.

**Quanto serve una mappa.** Si spegne e si misura quante risposte giuste si perdono: è un'**ablazione**. Il risultato riguarda quella mappa **mentre le altre restano accese**. Due mappe che dicono la stessa cosa sembrano inutili, una alla volta, tutte e due.

**Riusare.** Il **trasferimento** prende una rete addestrata su un compito grande, tiene fermi i primi strati e addestra di nuovo soltanto l'ultimo, oppure gli ultimi con un passo piccolo. Con $d$ numeri nella descrizione e $K$ classi si imparano $K(d+1)$ pesi al posto di milioni.

**Oltre l'etichetta.** La stessa descrizione serve a domande più precise.

| domanda | uscita della rete |
|---|---|
| che cosa c'è? | una probabilità per classe |
| dove? | quattro numeri per oggetto: un riquadro |
| quali quadretti? | una classe per ogni quadretto |

Per dare una risposta a ogni quadretto si riportano le mappe piccole alla grandezza dell'immagine, affiancando le prime mappe, che ricordano il «dove».

Due riquadri, o due macchie, si confrontano con il rapporto fra la parte comune e il totale coperto:

$$\mathrm{IoU}=\frac{|A\cap B|}{|A\cup B|}.$$

Vale $1$ se coincidono, $0$ se si ignorano. Di solito un oggetto si considera trovato da $0{,}5$ in su.

::: legge Apprendimento di regolarità accidentali
Una rete usa **qualunque** regolarità che nei dati di addestramento accompagni l'etichetta. Se i funghi velenosi sono stati fotografati tutti nel bosco e quelli buoni tutti in cucina, impara a distinguere il bosco dalla cucina.
:::

L'errore su dati presi allo stesso modo resta bassissimo, e il guaio si vede solo su foto prese altrove. Per scoprirlo prima si copre una parte dell'immagine e si guarda se la risposta cambia: coprire il fungo deve contare più che coprire il prato.

::: approfondimento Scorciatoie in tre modelli diagnostici
Nel $2018$ una rete che cercava la polmonite nelle radiografie funzionava bene negli ospedali da cui venivano i dati e peggio in altri: aveva imparato anche a riconoscere **da quale ospedale** veniva la lastra, perché gli ospedali avevano quote di malati diverse. Nel $2019$ Robert Geirhos e colleghi mostrarono a una rete addestrata su ImageNet un gatto con la pelle di un elefante: rispose «elefante». Per lei contava la trama più della forma. Nello stesso periodo si vide che tenere insieme foto dai contesti più vari, e trasformarle in tanti stili, riduce il difetto senza cancellarlo.
:::

## Le dimostrazioni {#dimostrazione}

**Perché il trasferimento funziona con pochi dati.** Con la descrizione fissata, l'ultimo strato è una regressione logistica con $K(d+1)$ coefficienti. La sua varianza cresce con il numero dei coefficienti e cala con quello degli esempi, qualunque sia la profondità degli strati fermi. Se la descrizione separa bene le classi, la distorsione è piccola: si scambia una grande varianza con una piccola distorsione. $\square$

**L'ablazione vede solo le differenze.** Siano $v_1=v_2=v$ due mappe identiche, e il punteggio $wv_1+wv_2$ con una soglia larga: la risposta è giusta se il punteggio supera $\tfrac12wv$. Spegnendone una resta $wv$, sopra la soglia: nessun danno. Spegnendole entrambe resta zero. La somma dei danni presi uno alla volta è zero, il danno complessivo è totale. $\square$

**Il rapporto delle aree.** Due quadrati uguali di lato $1$, uno spostato di $t$ a destra: parte comune $1-t$, unione $1+t$, quindi $\mathrm{IoU}=\tfrac{1-t}{1+t}$. Vale $\tfrac12$ per $t=\tfrac13$: basta un terzo del lato per scendere al limite abituale. $\square$

## Esempi svolti {#esempi}

::: esempio Trasferimento dell'apprendimento per i funghi
Una rete addestrata su un milione di foto descrive ogni immagine con $512$ numeri. Quanti pesi si imparano per distinguere due specie? Con sessanta foto basta?

**I pesi.** Una logistica sola: $512+1=513$.

**Il confronto.** Restano più pesi che foto. Serve un freno, e una prova a rotazione per scegliere quanto forte.

**La lettura.** Con un freno adatto è un problema ordinario. Imparare da zero i milioni di pesi degli altri strati con le stesse foto sarebbe impossibile. Per una decisione da cui dipende un avvelenamento, comunque, il programma aiuta e un esperto decide.
:::

::: esempio Rapporto fra intersezione e unione
Il riquadro vero va da $(2,2)$ a $(8,6)$, quello previsto da $(4,3)$ a $(10,7)$. L'oggetto è trovato?

**La parte comune** va da $(4,3)$ a $(8,6)$: $4\cdot3=12$.

**L'unione.** $24+24-12=36$, quindi $\mathrm{IoU}=\tfrac{12}{36}\approx 0{,}33$.

**La lettura.** Con la soglia di $0{,}5$ no, anche se a occhio i due riquadri si coprono per metà: metà di ciascuno, un terzo del totale.
:::

::: esempio Dipendenza fra immagini di prova
Un modello distingue due specie di uccelli con il $98\%$ di risposte giuste. Coprendo l'uccello con un rettangolo grigio si scende al $91\%$. Che cosa se ne deduce?

**Il conto.** Con due specie ugualmente frequenti tirare a sorte dà il $50\%$. Senza uccello ci si aspetterebbe quello.

**La lettura.** Lo sfondo da solo permette il $91\%$: una specie vive sull'acqua, l'altra nel bosco, e le foto lo dicono. Il modello funziona finché gli uccelli stanno al loro posto.
:::

```python Coprire per capire
figura = [
    "........",
    ".#####..",
    "...#....",
    "...#....",
    "...#..#.",
    "......#.",
    "........",
    "........",
]
I = [[int(c == "#") for c in riga] for riga in figura]
incrocio = [[1, 1, 1], [-1, 1, -1], [-1, 1, -1]]

def voto(I):
    return max(sum(incrocio[i][j] * I[r + i][c + j] for i in range(3) for j in range(3))
               for r in range(6) for c in range(6))

intero = voto(I)
print(intero)
for r in range(7):
    riga = ""
    for c in range(7):
        J = [x[:] for x in I]
        for i in range(2):
            for j in range(2):
                J[r + i][c + j] = 0
        riga += f"{intero - voto(J):2}"
    print(riga)
>>> uscita
5
 0 1 2 2 1 0 0
 0 1 3 3 1 0 0
 0 0 2 2 0 0 0
 0 0 1 1 0 0 0
 0 0 0 0 0 0 0
 0 0 0 0 0 0 0
 0 0 0 0 0 0 0
```

Il filtro cerca l'incrocio di una T. La tabella dice quanto cala il suo voto quando si copre un riquadro di due quadretti per due in ogni posto. I numeri si concentrano sull'incrocio; il segno in basso a destra, che non c'entra, resta a zero.

## Gli errori tipici {#errori}

::: errore Interpretazione umana di una mappa
Guardando le dieci immagini che accendono di più una mappa viene spontaneo dire «è la mappa dei gatti». Le altre migliaia che la accendono un po' meno raccontano spesso un'altra storia. Il nome si verifica cercando le eccezioni.
:::

::: errore Trasferimento fra domini lontani
Una descrizione nata da foto di strada e di animali aiuta con i funghi, meno con le radiografie, poco con gli spettri di una stella. Si prova: se con pochi dati la descrizione riusata va peggio di un modello semplice, è quella sbagliata.
:::

::: errore Prova raccolta nelle stesse condizioni
Dividere a caso le stesse sessanta foto fra imparare e provare lascia in entrambi i gruppi lo stesso prato e la stessa macchina fotografica. La prova che conta usa foto di un altro luogo, di un altro giorno, di un'altra mano.
:::

## Esercizi {#esercizi}

::: esercizio Parametri dell'ultimo strato [base]
Una rete già pronta descrive un'immagine con $1280$ numeri. Quanti pesi si addestrano per riconoscere $5$ tipi di foglie? Quanti esempi per peso si hanno con $2000$ foto?
>>> soluzione
**I pesi.** $5\cdot1281=6405$.
---
**Gli esempi per peso.** $\tfrac{2000}{6405}\approx 0{,}31$: serve un freno, e dopo la prova si può pensare di liberare qualche altro strato.
:::

::: esercizio Riquadro contenuto in un altro [base]
Un riquadro previsto contiene interamente quello vero ed è grande il doppio. Quanto vale l'IoU? E se è grande la metà ed è contenuto in quello vero?
>>> soluzione
**Il doppio.** Parte comune $1$, unione $2$: $0{,}5$.
---
**La metà.** Parte comune $0{,}5$, unione $1$: ancora $0{,}5$. La misura punisce allo stesso modo l'eccesso e il difetto.
:::

::: esercizio Ablazione di coppie di mappe [medio]
Una rete con tre mappe riconosce $90$ immagini su $100$. Senza $A$ ne riconosce $88$, senza $B$ $87$, senza $C$ $70$. Senza $A$ e $B$ insieme $40$. Che cosa si può dire di $A$, $B$ e $C$? Quale prova manca per un quadro completo?
>>> soluzione
**$A$ e $B$** perdono $2$ e $3$ da sole e $50$ insieme: dicono quasi la stessa cosa, e la rete ne ha bisogno almeno una.
---
**$C$** porta una notizia tutta sua, da cui dipendono $20$ immagini.
---
**Mancano** le coppie con $C$ e il caso senza nessuna, che dà il punto di partenza.
:::

::: esercizio Verifica di una scorciatoia [medio]
Un modello per i nei pericolosi va benissimo in prova. Un medico nota che in quasi tutte le foto dei nei pericolosi compare un righello. Proponi due prove, senza raccogliere foto nuove, per sapere se il modello guarda il righello. Poi proponi un rimedio.
>>> soluzione
**Prima prova.** Coprire il righello nelle foto che ce l'hanno: se la probabilità di pericolo scende molto, il modello lo usava.
---
**Seconda prova.** Incollare un righello nelle foto di nei innocui e guardare se la probabilità sale.
---
**Il rimedio.** Ritagliare le foto attorno al neo, oppure aggiungere righelli a caso in entrambe le classi, così che smettano di indicare la risposta. Poi riprovare, anche su foto di un altro ambulatorio.
:::

::: esercizio Segmentazione e classi sbilanciate [avanzato]
Una foto $256\times256$ va divisa in «strada» e «altro». La strada occupa il $10\%$. Un modello risponde sempre «altro». Quanti quadretti indovina? Quanto vale l'IoU della strada? Un secondo modello trova l'$80\%$ della strada e segna come strada anche il $5\%$ del resto: calcola le stesse misure.
>>> soluzione
**Il primo.** Indovina il $90\%$ dei quadretti, e l'IoU della strada è $0$: la quota di quadretti giusti qui inganna.
---
**Il secondo.** Strada trovata $0{,}08$, falsi $0{,}05\cdot0{,}9=0{,}045$, strada persa $0{,}02$. Quadretti giusti: $1-0{,}045-0{,}02=93{,}5\%$.
---
**L'IoU.** $\tfrac{0{,}08}{0{,}08+0{,}045+0{,}02}=\tfrac{0{,}08}{0{,}145}\approx 0{,}55$. Fra i due modelli i quadretti giusti differiscono di poco, l'IoU li separa nettamente.
:::

## Hai capito? {#domande}

::: domanda Scelta degli strati da riutilizzare
Hai duecento foto di conchiglie e una rete addestrata su foto di ogni genere. Da dove conviene cominciare?
(x) Tenere fermi gli strati a filtri e addestrare l'ultimo. | Bordi, trame e forme servono anche alle conchiglie; resta da imparare come leggerli.
( ) Tenere fermo l'ultimo strato e addestrare i primi. | L'ultimo parla delle classi vecchie: è proprio quello da cambiare.
( ) Riaddestrare tutto da pesi casuali. | Milioni di pesi con duecento foto: ricorderebbe tutto a memoria.
:::

::: domanda Mappa ridondante
Spegnendo una mappa le risposte giuste restano le stesse. Che cosa si può concludere?
(x) Su questi dati le altre bastano a sostituirla. | È una frase sulla mappa e sulle sue compagne, su questi casi.
( ) La mappa si può cancellare insieme a tutte quelle con lo stesso risultato. | Più mappe possono coprirsi a vicenda: insieme contano.
( ) La mappa si accende di rado. | Può accendersi spesso e ripetere ciò che dicono le altre.
:::

::: domanda Affidabilità di un'accuratezza elevata
Una rete distingue foto di mucche e di cammelli con il $99\%$ di successo. Le mostri una mucca su una spiaggia e risponde «cammello». Qual è la spiegazione più probabile?
( ) La rete ha troppi pochi strati. | Più strati userebbero la stessa scorciatoia, forse meglio.
( ) Un errore su cento è normale, e questo è capitato. | Può essere, e il tipo di errore suggerisce una causa da verificare.
(x) Ha imparato anche lo sfondo: erba per le mucche, sabbia per i cammelli. | Nei dati lo sfondo accompagnava l'etichetta, e la rete lo usa.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Gli strati a filtri costruiscono una descrizione dell'immagine, da bordi a oggetti; l'ultimo strato la legge.
- Una descrizione buona si riusa: con pochi dati si addestra soltanto l'ultimo passo.
- Spegnere una mappa o coprire un pezzo di immagine dice da che cosa dipende una risposta.
- Una rete sfrutta ogni regolarità dei dati, comprese quelle che non c'entrano.
:::

**Prima di questa lezione**: [Architetture convoluzionali](unit:reti-convoluzionali-3); [Fuga di informazione e cambi di distribuzione](unit:impostazione-e-validazione-4).

**Dopo questa lezione**: [Importanza delle variabili e spiegazioni](unit:spiegabilita-e-limiti-1); [Token e vettori delle parole](unit:transformer-1).

**Per approfondire**: M. Zeiler, R. Fergus, «Visualizing and Understanding Convolutional Networks», 2013; J. Zech e altri, «Variable generalization performance of a deep learning model to detect pneumonia in chest radiographs», *PLOS Medicine*, 2018; R. Geirhos e altri, «ImageNet-trained CNNs are biased towards texture», 2019.
