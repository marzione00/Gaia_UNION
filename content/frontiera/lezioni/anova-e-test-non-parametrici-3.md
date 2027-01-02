---
unit: anova-e-test-non-parametrici-3
titolo: Confronti, blocchi, interazioni
sottotitolo: Dopo il primo F: quali gruppi, a parità di che cosa, e quando gli effetti si sommano
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Esperimento a due fattori
Sessanta cavie ricevono vitamina C, come succo d'arancia oppure come vitamina pura, a tre dosi. Alla fine si misura la lunghezza delle cellule che fanno crescere i denti. Il succo è migliore della vitamina pura? Alle dosi basse di oltre cinque unità, alla dose alta di niente. La domanda «è migliore?» ha due risposte diverse. Come se ne accorge un'analisi?
:::

Un esperimento con due fattori risponde a tre domande insieme: l'effetto del primo, l'effetto del secondo, e se l'uno cambia con l'altro. Questa lezione mostra come porre domande più precise del semplice «c'è una differenza», e come disporre le prove perché le risposte siano nette.

## L'idea in parole {#idea}

::: idea Confrontare in casa propria
Tre farine vanno provate in quattro forni, e ogni forno cuoce a modo suo. Se ogni farina finisse in forni diversi, la differenza fra forni coprirebbe quella fra farine. Se ogni forno prova tutte e tre, il confronto avviene dentro ogni forno e la sua mano sparisce dal conto. Il forno è un **blocco**.
:::

::: idea Quando due effetti si parlano
Il sale migliora la zuppa, il limone migliora la zuppa. Insieme possono dare la somma dei due miglioramenti, oppure rovinarla. Se l'effetto di un fattore dipende dal livello dell'altro c'è un'**interazione**, e parlare dell'effetto del sale in generale diventa impreciso.
:::

L'immagine ha due limiti.

- Nella zuppa il gusto è uno solo. L'interazione dipende dalla scala: effetti che si moltiplicano si parlano sui valori e smettono di farlo sui logaritmi.
- Un forno si può scegliere. Molti blocchi si subiscono: il giorno, il lotto, la persona.

## L'esperimento guidato {#esperimento}

::: previsione Grafico di interazione
Si disegna la crescita media per dose, una spezzata per il succo e una per la vitamina pura. Che aspetto ha il disegno se i due fattori sono indipendenti nei loro effetti?
( ) Le due spezzate si incrociano.
(x) Le due spezzate sono parallele.
( ) Le due spezzate coincidono.
( ) Una delle due è orizzontale.
>>> esito
Parallele: il passaggio dal succo alla vitamina toglie la stessa quantità a ogni dose. Le due spezzate vere partono distanti $5{,}3$, restano distanti $5{,}9$ e si toccano alla dose più alta. L'analisi dà all'interazione $F=4{,}1$ e $p=0{,}022$: la mancanza di parallelismo è difficile da attribuire al caso.
:::

::: laboratorio varianza
{"vista":"fattori","righe":["succo d'arancia","vitamina pura"],"colonne":["0,5 mg","1 mg","2 mg"],"fattori":["la sostanza","la dose"],"C":[[[15.2,21.5,17.6,9.7,14.5,10,8.2,9.4,16.5,9.7],[19.7,23.3,23.6,26.4,20,25.2,25.8,21.2,14.5,27.3],[25.5,26.4,22.4,24.5,24.8,30.9,26.4,27.3,29.4,23]],[[4.2,11.5,7.3,5.8,6.4,10,11.2,11.2,5.2,7],[16.5,16.5,15.2,17.3,22.5,17.3,13.6,14.5,18.8,15.5],[23.6,18.5,33.9,25.5,26.4,32.5,26.7,21.5,23.3,29.5]]],"sposta":0}
---
Sposta l'ultima casella verso il basso finché le spezzate diventano parallele: che cosa fa l'$F$ dell'interazione? Poi scambia i due fattori fra asse e linee. Quale dei due disegni racconta meglio la storia?
:::

## Il formalismo {#formalismo}

**I confronti dopo l'analisi.** Per due gruppi con $n$ dati ciascuno l'errore standard della differenza usa la varianza comune: $\sqrt{\tfrac{2\,QM_d}n}$, con i gradi di tutti i gruppi. I valori $p$ delle coppie si correggono, per esempio con la regola di Holm.

::: definizione Disegno a blocchi
In ogni blocco compaiono tutti i trattamenti, in ordine sorteggiato. Il modello è $y_{ij}=\mu+\alpha_j+\beta_i+\varepsilon_{ij}$, con $\alpha_j$ effetto del trattamento e $\beta_i$ del blocco. La dispersione dovuta ai blocchi si toglie dal resto.
:::

::: definizione Modello a due fattori
Con $a$ livelli del primo, $b$ del secondo e $n$ dati in ogni casella, $y_{ijl}=\mu+\alpha_i+\beta_j+\gamma_{ij}+\varepsilon_{ijl}$. L'**interazione** $\gamma_{ij}$ è ciò che resta di una casella dopo la somma dei due effetti: $\bar y_{ij}-\bar y_{i\cdot}-\bar y_{\cdot j}+\bar y$. Ha $(a-1)(b-1)$ gradi.
:::

::: lettura Due spezzate che si raggiungono
{"w":430,"h":242,"items":[{"t":"line","p":[44,192,400,192],"c":"muted","w":1.6},{"t":"line","p":[44,24,44,192],"c":"muted","w":1.6},{"t":"poly","pts":[[86,137.4],[206,71.1],[326,47.6]],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[86,137.4,5.5],"c":"force","parte":"a"},{"t":"circle","p":[206,71.1,5.5],"c":"force","parte":"a"},{"t":"circle","p":[326,47.6,5.5],"c":"force","parte":"a"},{"t":"poly","pts":[[86,174.1],[206,112.6],[326,47.0]],"c":"force2","w":3,"parte":"v"},{"t":"circle","p":[86,174.1,5.5],"c":"force2","parte":"v"},{"t":"circle","p":[206,112.6,5.5],"c":"force2","parte":"v"},{"t":"circle","p":[326,47.0,5.5],"c":"force2","parte":"v"},{"t":"line","p":[86,145.4,86,166.1],"c":"force3","w":2.2,"dash":true,"parte":"d"},{"t":"line","p":[206,79.1,206,104.6],"c":"force3","w":2.2,"dash":true,"parte":"d"},{"t":"text","p":[78,160],"s":"5,3","size":15,"c":"force3","a":"end","parte":"d"},{"t":"text","p":[199,100],"s":"5,9","size":15,"c":"force3","a":"end","parte":"d"},{"t":"text","p":[340,66],"s":"−0,1","size":15,"c":"force3","a":"start","parte":"d"},{"t":"text","p":[140,74],"s":"arancia","size":15,"c":"force","a":"end","parte":"a"},{"t":"text","p":[270,128],"s":"vitamina pura","size":15,"c":"force2","a":"start","parte":"v"},{"t":"text","p":[86,211],"s":"0,5","size":14,"c":"muted"},{"t":"text","p":[206,211],"s":"1","size":14,"c":"muted"},{"t":"text","p":[326,211],"s":"2","size":14,"c":"muted"},{"t":"text","p":[220,232],"s":"dose, milligrammi al giorno","size":14,"c":"muted"},{"t":"text","p":[50,20],"s":"lunghezza","size":14,"c":"muted","a":"start"}]}
---
$$\parte{a}{\bar y_{1j}}-\parte{v}{\bar y_{2j}}=\parte{d}{5{,}3},\ \parte{d}{5{,}9},\ \parte{d}{-0{,}1}$$

[a] $\bar y_{1j}$ : le medie con il succo d'arancia: $13{,}2;\ 22{,}7;\ 26{,}1$
[v] $\bar y_{2j}$ : le medie con la vitamina pura: $8{,}0;\ 16{,}8;\ 26{,}1$
[d] $\text{distanza}$ : l'effetto della sostanza a ogni dose; se fosse sempre uguale mancherebbe l'interazione
:::

| Origine | Somma | Gradi | $F$ | $p$ |
|---|---|---|---|---|
| sostanza | $205{,}4$ | $1$ | $15{,}6$ | $0{,}0002$ |
| dose | $2426{,}4$ | $2$ | $92{,}0$ | minuscolo |
| interazione | $108{,}3$ | $2$ | $4{,}1$ | $0{,}022$ |
| resto | $712{,}1$ | $54$ | | |

**L'ordine di lettura.** Si guarda prima l'interazione. Se c'è, gli effetti principali sono medie di cose diverse, e si raccontano gli effetti a ogni livello: il succo conviene fino a un milligrammo, oltre è indifferente.

::: approfondimento Disegni fattoriali
La vecchia regola del laboratorio diceva di cambiare una cosa sola per volta. Nel $1926$ Fisher la rovesciò: la natura, scrisse, risponde meglio a un questionario ben costruito che a una domanda isolata, e spesso si rifiuta di rispondere a una finché non se ne pone un'altra. Provare insieme tutte le combinazioni dei fattori ha due vantaggi. Ogni osservazione serve a stimare tutti gli effetti, quindi se ne sprecano meno. E soltanto così si vedono le interazioni, che chi cambia una cosa per volta incontra di solito più tardi, in produzione o in corsia.
:::

## Le dimostrazioni {#dimostrazione}

**La scomposizione con i blocchi.** Con un dato per ogni coppia si scrive

$$y_{ij}-\bar y=(\bar y_{\cdot j}-\bar y)+(\bar y_{i\cdot}-\bar y)+(y_{ij}-\bar y_{\cdot j}-\bar y_{i\cdot}+\bar y).$$

I tre termini, visti come vettori, sono perpendicolari: il primo dipende solo da $j$ e ha somma zero su $j$, il secondo solo da $i$ e ha somma zero su $i$, il terzo ha somma zero su ogni riga e ogni colonna. I quadrati quindi si sommano, e il numero dei gradi è $(k-1)+(b-1)+(k-1)(b-1)=kb-1$. $\square$

**Che cosa guadagna un blocco.** Il resto senza blocchi contiene $\operatorname{Var}(\beta)+\sigma^2$, con i blocchi soltanto $\sigma^2$. Si perdono $b-1$ gradi e si guadagna un rapporto $1+\tfrac{\operatorname{Var}(\beta)}{\sigma^2}$ nella precisione. Con due trattamenti il calcolo è quello delle [coppie](unit:intervalli-di-confidenza-3). $\square$

## Esempi svolti {#esempi}

::: esempio Confronti a coppie con la correzione di Holm
Per i tre gruppi di piante $QM_d=0{,}389$ con $27$ gradi e dieci piante per gruppo. Confrontare le coppie con la correzione di Holm.

**L'errore.** $\sqrt{\tfrac{2\cdot 0{,}389}{10}}\approx 0{,}279$ per ogni coppia.

**I valori p.** Trattamenti $1$ e $2$: differenza $0{,}865$, $p=0{,}0045$. Controllo e $2$: $0{,}494$, $p=0{,}088$. Controllo e $1$: $0{,}371$, $p=0{,}194$.

**La correzione.** $3\cdot 0{,}0045=0{,}013$; $2\cdot 0{,}088=0{,}175$; $0{,}194$.

**La lettura.** I due trattamenti differiscono fra loro. Che uno dei due differisca dal controllo resta da dimostrare: una situazione strana solo in apparenza, perché il controllo sta in mezzo.
:::

::: esempio Analisi di un disegno a blocchi
Altezza del pane in centimetri, dati costruiti. Forno $1$: $9{,}1;\ 10{,}2;\ 11{,}0$. Forno $2$: $7{,}3;\ 8{,}1;\ 9{,}3$. Forno $3$: $11{,}8;\ 12{,}6;\ 13{,}9$. Forno $4$: $8{,}2;\ 9{,}6;\ 10{,}1$. La farina conta?

**Ignorando i forni.** Farine $7{,}8$ con $2$ gradi, resto $33{,}9$ con $9$: $F\approx 1{,}0$. Nessun indizio.

**Con i forni.** Dal resto escono $33{,}7$ dovuti ai forni; rimane $0{,}23$ con $6$ gradi: $F\approx 102{,}5$.

**La lettura.** In ogni forno l'ordine delle farine è lo stesso. Un'analisi che lo ignora vede soltanto forni diversi.
:::

Il programma ripete i due calcoli.

```python Con i forni e senza
T = [[9.1, 10.2, 11.0], [7.3, 8.1, 9.3], [11.8, 12.6, 13.9], [8.2, 9.6, 10.1]]
b, k = len(T), len(T[0])
m = sum(map(sum, T)) / (b * k)
farine = b * sum((sum(r[j] for r in T) / b - m) ** 2 for j in range(k))
forni = k * sum((sum(r) / k - m) ** 2 for r in T)
totale = sum((y - m) ** 2 for r in T for y in r)

senza = totale - farine
con = senza - forni
print(f"{farine:.2f} {forni:.2f} {con:.2f}")
print("senza i forni", f"F = {farine / (k - 1) / (senza / (b * k - k)):.1f}")
print("con i forni", f"F = {farine / (k - 1) / (con / ((k - 1) * (b - 1))):.1f}")
>>> uscita
7.80 33.71 0.23
senza i forni F = 1.0
con i forni F = 102.5
```

## Gli errori tipici {#errori}

::: errore Effetto medio in presenza di interazione
«Il succo dà in media $3{,}7$ unità in più.» È la media di $5{,}3$, $5{,}9$ e $-0{,}1$, e nessuna cavia l'ha vista. Si descrive l'effetto a ogni dose.
:::

::: errore Interazione dedotta da test separati
«Nelle femmine l'effetto è significativo, nei maschi no, quindi dipende dal sesso.» I due effetti possono essere quasi uguali, con $p$ ai due lati della soglia. L'interazione va misurata direttamente, con il proprio errore.
:::

::: errore Blocchi omessi dall'analisi
Se le prove sono state organizzate per giorno, il giorno va nella tavola. Lasciarlo fuori gonfia il resto e butta la fatica fatta per organizzarle.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento di un'interazione [base]
Due tabelle di medie, con fertilizzante in riga e irrigazione in colonna. A: $10,14$ e $12,16$. B: $10,14$ e $12,20$. Calcola in entrambe l'interazione come differenza fra le due differenze di riga.
>>> soluzione
**A.** $(16-12)-(14-10)=0$: gli effetti si sommano, $4$ per l'acqua e $2$ per il fertilizzante.
---
**B.** $(20-12)-(14-10)=4$: con il fertilizzante l'acqua rende il doppio.
:::

::: esercizio Numero di confronti e soglie [base]
Con quattro gruppi quante coppie si confrontano? Quali soglie usa Holm per il più piccolo e per il secondo valore $p$, con $\alpha=0{,}05$? Se interessa soltanto il confronto di tre trattamenti con il controllo, che cosa cambia?
>>> soluzione
**Le coppie.** Sei. Le soglie: $\tfrac{0{,}05}6\approx 0{,}0083$ e $\tfrac{0{,}05}5=0{,}010$.
---
**Il controllo.** I confronti sono tre, decisi prima: si parte da $0{,}0167$. Chiedere meno rende le risposte più facili.
:::

::: esercizio Tavola della varianza a due fattori [medio]
Caselle con tre dati ognuna: $8,10,12$; $11,13,15$ nella prima riga, $9,11,13$; $20,22,24$ nella seconda. Calcola le medie, le somme per righe, colonne, interazione e resto, e i tre rapporti $F$.
>>> soluzione
**Le medie.** Caselle $10,13,11,22$; righe $11{,}5$ e $16{,}5$; colonne $10{,}5$ e $17{,}5$; generale $14$.
---
**Gli effetti.** Righe: $12\cdot 2{,}5^2=75$. Colonne: $12\cdot 3{,}5^2=147$. Interazione: ogni casella dista $2$ dalla somma degli effetti, $12\cdot 4=48$.
---
**Il resto.** $4\cdot 8=32$ con $8$ gradi: $4$.
---
**I rapporti.** $18{,}75$; $36{,}75$; $12$. Tutti oltre la soglia $5{,}32$. L'effetto delle righe viene quasi tutto dalla seconda colonna: $1$ nella prima, $9$ nella seconda.
:::

::: esercizio Efficienza dei blocchi [medio]
Nell'esempio del pane il quadrato medio del resto è $0{,}038$ con i blocchi e $3{,}77$ senza. Quante cotture per farina servirebbero, senza blocchi, per la stessa precisione di quattro forni?
>>> soluzione
**La precisione.** L'errore di una media è $\sqrt{\tfrac{QM}n}$: serve $\tfrac{3{,}77}n=\tfrac{0{,}038}4$.
---
**Il numero.** $n\approx 397$. I dati sono costruiti per essere estremi, e il principio è quello: organizzare bene sostituisce centinaia di prove.
:::

::: esercizio Contrasti lineari [avanzato]
Un **contrasto** è $L=\sum c_i\bar y_i$ con $\sum c_i=0$. Trova la sua varianza con $n$ dati per gruppo. Per le piante calcola il contrasto fra controllo, $5{,}03$, e la media dei due trattamenti, $4{,}66$ e $5{,}53$, con il suo $t$. Che cosa ne concludi?
>>> soluzione
**La varianza.** $\tfrac{\sigma^2}n\sum c_i^2$, perché le medie sono indipendenti.
---
**Il contrasto.** $c=(1,-\tfrac12,-\tfrac12)$: $L=5{,}03-5{,}09=-0{,}06$. L'errore è $\sqrt{0{,}389\cdot\tfrac{1{,}5}{10}}\approx 0{,}24$, e $t\approx -0{,}25$.
---
**La conclusione.** «Trattare», in media, lascia le cose come stanno, perché i due trattamenti spingono in versi opposti. Il primo $F$ segnalava una differenza che questa domanda non vede, e una domanda diversa sì.
:::

## Hai capito? {#domande}

::: domanda Interazione con effetti opposti
Un farmaco abbassa la pressione nei giovani e la alza negli anziani, della stessa quantità. Che cosa mostra la tavola?
( ) Niente: gli effetti si cancellano. | Si cancellano nella media, e l'interazione li conserva.
( ) Un forte effetto del farmaco. | In media sui due gruppi l'effetto è zero.
(x) Nessun effetto principale del farmaco e una forte interazione. | Chi guardasse soltanto la media lo direbbe inutile.
:::

::: domanda Vantaggio dei blocchi
Quale vantaggio porta provare ogni trattamento in ogni giorno di lavoro?
( ) Raddoppia i dati. | Il numero resta lo stesso; cambia la loro disposizione.
( ) Permette di fare a meno del sorteggio. | L'ordine dentro il giorno va comunque sorteggiato.
(x) Le differenze fra giorni escono dal resto, e il confronto fra trattamenti diventa più preciso. | Il giorno influisce ugualmente su tutti.
:::

::: domanda Raccomandazione condizionata alla dose
Nell'esperimento sui denti, che cosa si può raccomandare?
( ) Sempre il succo: il suo effetto medio è significativo. | Alla dose alta la differenza è nulla.
( ) Una sostanza qualsiasi: gli effetti si compensano. | Alle dosi basse la differenza è di oltre cinque unità.
(x) Il succo per dosi fino a un milligrammo; oltre, quello che costa meno. | L'interazione dice dove la scelta conta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Dopo $F$ si confrontano le coppie con la varianza comune e i valori $p$ corretti.
- Un blocco toglie dal rumore una fonte di varietà nota.
- Due fattori insieme danno tre risposte; l'interazione si legge per prima.
- Spezzate parallele: gli effetti si sommano. Altrimenti si racconta ogni livello.
:::

**Prima di questa lezione**: [Tavola della varianza e legge F](unit:anova-e-test-non-parametrici-2); [Confronti multipli](unit:test-di-ipotesi-4).

**Dopo questa lezione**: [Test basati sui ranghi](unit:anova-e-test-non-parametrici-4).

**Per approfondire**: R. A. Fisher, «The Arrangement of Field Experiments», *Journal of the Ministry of Agriculture*, 1926; G. E. P. Box, J. S. Hunter e W. G. Hunter, *Statistics for Experimenters*, i capitoli 4 e 5. I dati sui denti vengono da C. I. Bliss, 1952.
