---
id: m05
titolo: Il neon del regolito
sottotitolo: Cinque riscaldamenti successivi di un campione di polvere, i rapporti fra gli isotopi del neon e la parte che viene dalla stella
tipo: dati
livello: applica
minuti: 40
luogo: sito:sonda
concetti: isotopi; abbondanza isotopica; spettrometria di massa; isotopi come traccianti; frazionamento isotopico; massa atomica media
fonti: V. S. Heber e altri, Isotopic mass fractionation of solar wind. Evidence from fast and slow solar wind collected by the Genesis mission, The Astrophysical Journal 759 (2012) 121; R. Wieler, Noble gases in the solar system, Reviews in Mineralogy and Geochemistry 47 (2002) 21-70; Libro della galassia, capitolo «Atomi, isotopi e massa media», paragrafo «Lo spettrometro di massa»
c-a1: 5.2
c-a2: 8.9
c-a3: 4.1
c-a4: 1.6
c-a5: 0.9
c-tot: a1+a2+a3+a4+a5
c-cos: a1*0.01+a2*0.04+a3*0.17+a4*0.52+a5*0.87
c-pcos: cos/tot*100
c-r1: 13.65
c-r2: 13.26
c-r3: 11.57
c-r4: 7.03
c-r5: 2.49
c-rb: (a1*r1+a2*r2+a3*r3+a4*r4+a5*r5)/tot
c-f3: (13.78-r3)/(13.78-0.80)*100
c-fsw: 1/a^2
---
## Il campione e il metodo {#metodo}

Il diario del laboratorio di {{colonia}} registra l'analisi di un campione di regolito raccolto accanto alla sonda di misura installata a qualche chilometro dalla cupola. Il campione è una polvere fine, con granelli di qualche decina di micrometri. Ingrid Solheim ne ha pesato pochi milligrammi, li ha chiusi in un piccolo crogiolo collegato allo spettrometro di massa e li ha scaldati a gradini: 400, 600, 800, 1000 e 1200 gradi. A ogni gradino i gas liberati dal campione sono stati purificati, i gas nobili più pesanti sono stati trattenuti su una superficie fredda, e il neon è stato misurato.

Il metodo dei riscaldamenti successivi sfrutta una differenza fisica fra le due possibili origini del neon nei granelli. Il neon portato dal vento della stella si è conficcato negli strati più esterni dei granelli, profondi pochi decimi di micrometro, in un reticolo danneggiato dagli urti stessi degli ioni: esce a temperature relativamente basse. Il neon prodotto dai raggi cosmici si è formato invece dentro i granelli, per reazioni nucleari sul magnesio, sul silicio e sull'alluminio dei minerali, ed è distribuito in tutto il reticolo cristallino intatto: esce soltanto a temperature alte, quando il minerale comincia a fondere.

## I dati {#dati}

| Gradino | Neon 22 liberato (unità arbitrarie) | $^{20}\mathrm{Ne}/^{22}\mathrm{Ne}$ | $^{21}\mathrm{Ne}/^{22}\mathrm{Ne}$ |
|---|---:|---:|---:|
| 400 °C | {{a1|1}} | {{r1|2}} | 0,041 |
| 600 °C | {{a2|1}} | {{r2|2}} | 0,066 |
| 800 °C | {{a3|1}} | {{r3|2}} | 0,172 |
| 1000 °C | {{a4|1}} | {{r4|2}} | 0,458 |
| 1200 °C | {{a5|1}} | {{r5|2}} | 0,744 |

La quantità di neon 22 è data in unità arbitrarie, proporzionali al numero di atomi, perché per l'interpretazione contano le proporzioni. Per confronto, servono tre composizioni di riferimento. Il neon del vento solare, misurato dalla missione Genesis che ne raccolse campioni in orbita fra il 2001 e il 2004, ha un rapporto $^{20}\mathrm{Ne}/^{22}\mathrm{Ne}$ di circa 13,78 e un rapporto $^{21}\mathrm{Ne}/^{22}\mathrm{Ne}$ di circa 0,033. Il neon prodotto dai raggi cosmici nelle rocce ha rapporti molto diversi, entrambi vicini a 0,8 o 0,9. Il neon dell'aria terrestre ha rapporti di circa 9,8 e 0,029. La stella di {{pianeta}} è una nana gialla simile al Sole, e il laboratorio adotta per il suo vento la composizione solare.

## La lettura {#lettura}

Il primo gradino libera neon con rapporti vicini a quelli del vento stellare. Salendo di temperatura il rapporto fra neon 20 e neon 22 diminuisce e quello fra neon 21 e neon 22 aumenta, fino all'ultimo gradino, dove i rapporti si avvicinano a quelli cosmogenici. In un grafico che riporti $^{20}\mathrm{Ne}/^{22}\mathrm{Ne}$ in funzione di $^{21}\mathrm{Ne}/^{22}\mathrm{Ne}$, i cinque punti stanno quasi su una retta che congiunge il punto del vento stellare con quello cosmogenico. È il comportamento atteso per una miscela di due componenti: ogni gradino contiene una parte dell'uno e una parte dell'altro, in proporzioni che cambiano con la temperatura.

La posizione di un punto sulla retta dice quanta parte del suo neon 22 è cosmogenica. Per il terzo gradino, con rapporto 11,57, la frazione di neon 22 cosmogenico è

$$f = \frac{13{,}78 - 11{,}57}{13{,}78 - 0{,}80} \approx {{f3|0}}\% .$$

Ripetendo il calcolo per tutti i gradini e pesando con le quantità liberate, il neon 22 cosmogenico risulta circa il {{pcos|0}}% del totale; il resto viene dalla stella. Il rapporto medio fra neon 20 e neon 22 dell'intero campione, ottenuto pesando ciascun gradino con la sua quantità di neon 22, è {{rb|2}}.

## Che cosa si impara {#significato}

Il dato più interessante per Kofi Mensah, il geologo, è la quantità di neon cosmogenico. Poiché i raggi cosmici producono neon 21 e neon 22 nei minerali a un ritmo noto, che dipende dalla composizione del minerale e dalla profondità, la quantità accumulata dice per quanto tempo il campione è rimasto entro il primo metro di suolo. Il dato interessante per Ingrid è invece la quantità di neon stellare, che dipende dal tempo di esposizione diretta della superficie dei granelli al vento della stella. Su {{pianeta}} questo vento è circa {{fsw|1}} volte più intenso che alla distanza della Terra dal Sole, e i granelli si saturano di gas stellare più in fretta dei granelli lunari.

La tabella mostra anche un uso delle abbondanze isotopiche che va oltre la massa atomica media. La massa media del neon di questo campione, calcolata con le abbondanze del primo gradino, sarebbe un po' diversa da quella del neon terrestre, ma per i chimici della colonia la differenza è irrilevante. Per i geologi, al contrario, sono proprio le piccole differenze fra i rapporti isotopici a contenere l'informazione.

## Le cautele {#cautele}

Ingrid elenca tre cautele nel diario. La prima riguarda le interferenze: alla massa 20 lo spettrometro riceve anche l'argon 40 doppiamente ionizzato e qualche molecola d'acqua con ossigeno 18, alla massa 22 l'anidride carbonica doppiamente ionizzata. Tutte vanno misurate e sottratte, oppure eliminate prima dell'analisi. La seconda riguarda la contaminazione: l'aria delle cupole contiene tracce di neon con rapporti vicini a quelli terrestri, e ogni perdita nella linea di purificazione aggiunge al campione neon con rapporto 9,8, che sposterebbe i punti fuori dalla retta. Per questo prima di ogni analisi si misura un bianco, cioè il gas raccolto con il crogiolo vuoto alla stessa temperatura. La terza riguarda il frazionamento: durante la diffusione fuori dal granello gli isotopi leggeri sono un po' più veloci, e i primi gradini possono risultare leggermente arricchiti di neon 20. L'effetto è piccolo rispetto alle differenze fra le componenti, ma limita la precisione con cui si ricostruisce la composizione del vento stellare.

## Domande di controllo {#controllo}

::: esercizio Il gradino a 1000 gradi [base]
Usando la formula della lettura, calcola la frazione di neon 22 cosmogenico nel gradino a 1000 gradi.
>>> soluzione
$f = (13{,}78 - 7{,}03)/(13{,}78 - 0{,}80) \approx 0{,}52$, cioè circa il 52%. Il gradino contiene circa metà neon stellare e metà neon cosmogenico.
:::

::: esercizio Un punto fuori dalla retta [medio]
In un'altra analisi un gradino dà $^{20}\mathrm{Ne}/^{22}\mathrm{Ne} = 10{,}5$ e $^{21}\mathrm{Ne}/^{22}\mathrm{Ne} = 0{,}030$, un punto lontano dalla retta fra le due componenti. Quale spiegazione è più probabile?
>>> soluzione
Il punto è vicino alla composizione dell'aria terrestre, 9,8 e 0,029. La spiegazione più probabile è una contaminazione con l'aria delle cupole, da verificare con il bianco e con un controllo delle tenute della linea.
:::
