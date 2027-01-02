---
unit: regressione-3
titolo: Regressione multipla
sottotitolo: Che cosa vuol dire «a parità del resto», e quando si può dire
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Effetto apparente del concime
In dieci parcelle si misurano concime e raccolto. La retta scende: più concime, meno raccolto. Il fornitore protesta. Guardando meglio, cinque parcelle stanno in un campo ricco, dove i contadini ne usano poco, e cinque in un campo povero, dove abbondano. Quanto rende davvero un chilo di concime?
:::

La retta unica mescola due effetti: quello del concime e quello del campo. Per separarli si potrebbe calcolare una retta per ogni campo. Il modello lineare fa di meglio: aggiunge una colonna che dice in quale campo si è, e stima tutto insieme.

## L'idea in parole {#idea}

::: idea Confrontare chi si somiglia
Il coefficiente di una colonna, quando le altre sono presenti, confronta osservazioni che differiscono in quella colonna e sono uguali nelle altre. «Un chilo in più, nello stesso campo.» Quando nessuna coppia di osservazioni è davvero uguale nel resto, il modello costruisce il confronto per calcolo, supponendo che gli effetti si sommino.
:::

È ciò che fa chi giudica due corridori che hanno gareggiato in giorni diversi: toglie il vento, toglie la pendenza, e confronta quello che rimane.

L'analogia ha due limiti.

- Vento e pendenza si conoscono. Il modello toglie soltanto ciò che qualcuno ha misurato e messo in una colonna.
- Togliere il vento è sempre lecito. Togliere una conseguenza dell'effetto che si studia cancella proprio l'effetto.

## L'esperimento guidato {#esperimento}

::: previsione Coefficiente a parità di campo
Con la sola colonna del concime la pendenza è $-0{,}45$ quintali per chilo. Aggiungendo la colonna «campo povero», quanto diventa?
( ) Resta $-0{,}45$: il concime è lo stesso.
( ) Circa zero: tutto era dovuto al campo.
(x) Circa $+0{,}6$.
( ) Circa $-6$.
>>> esito
Diventa $+0{,}63$, con errore $0{,}03$. Il campo povero rende $6{,}5$ quintali in meno a parità di concime, e siccome riceve più concime la retta unica attribuiva a questo la colpa di quello. Cambiare le colonne presenti ha cambiato la domanda, e quindi la risposta.
:::

::: laboratorio regressione
{"vista":"cause","gruppi":[{"nome":"campo ricco","coppie":[[1,6.1],[2,6.9],[3,7.2],[4,8.1],[5,8.6]]},{"nome":"campo povero","coppie":[[5,2.2],[6,2.7],[7,3.6],[8,3.9],[9,4.8]]}],"nomi":["concime","raccolto"],"modello":"sola"}
---
I dati sono costruiti. Passa dal modello con una retta sola a quello con due rette parallele, poi a quello con due rette libere. Segui la pendenza, il suo errore e la dispersione $s$. L'ultimo passaggio migliora qualcosa?
:::

Con le rette parallele $s$ scende da $2{,}1$ a $0{,}14$. Lasciandole libere resta $0{,}15$, e la differenza fra le due pendenze è $0{,}02\pm 0{,}17$: nessun motivo per complicare il modello.

## Il formalismo {#formalismo}

Le grandezze da cui dipende $y$ si chiamano **variabili esplicative**. Un gruppo entra nel modello con una colonna **indicatrice**: $1$ se l'osservazione vi appartiene, $0$ altrimenti.

::: lettura Due rette parallele
{"w":430,"h":222,"items":[{"t":"line","p":[28,196,404,196],"c":"muted","w":1.6},{"t":"line","p":[28,18,28,196],"c":"muted","w":1.6},{"t":"line","p":[43.2,61.6,392.8,135.6],"c":"accent","w":2.4,"dash":true,"parte":"s"},{"t":"line","p":[43.2,92.6,256,29.1],"c":"force","w":3,"parte":"c"},{"t":"line","p":[180,168.1,392.8,104.6],"c":"force2","w":3,"parte":"c"},{"t":"arrow","p":[199.0,48.4,199.0,159.1],"c":"force3","w":2.4,"parte":"g"},{"t":"text","p":[191.0,134.8],"s":"−6,46","size":15,"c":"force3","a":"end","parte":"g"},{"t":"text","p":[259.8,32.2],"s":"campo ricco","size":15,"c":"force","a":"start","parte":"c"},{"t":"text","p":[396.6,161.8],"s":"campo povero","size":15,"c":"force2","a":"end","parte":"c"},{"t":"text","p":[396.6,82.6],"s":"tutti insieme","size":15,"c":"accent","a":"end","parte":"s"},{"t":"text","p":[216,214],"s":"concime","size":14,"c":"muted"},{"t":"text","p":[34,14],"s":"raccolto","size":14,"c":"muted","a":"start"},{"t":"circle","p":[66,86.2,5],"c":"force"},{"t":"circle","p":[104,71.8,5],"c":"force"},{"t":"circle","p":[142,66.4,5],"c":"force"},{"t":"circle","p":[180,50.2,5],"c":"force"},{"t":"circle","p":[218,41.2,5],"c":"force"},{"t":"circle","p":[218,156.4,5],"c":"force2"},{"t":"circle","p":[256,147.4,5],"c":"force2"},{"t":"circle","p":[294,131.2,5],"c":"force2"},{"t":"circle","p":[332,125.8,5],"c":"force2"},{"t":"circle","p":[370,109.6,5],"c":"force2"}]}
---
$$y=5{,}49+\parte{c}{0{,}63\,x}\;\parte{g}{-\,6{,}46\,g}$$

[c] $0{,}63$ : l'effetto di un chilo in più nello stesso campo; è la pendenza comune delle due rette
[g] $-6{,}46$ : la distanza verticale fra le due rette; $g=1$ nel campo povero
[s] $-0{,}45$ : la pendenza della retta unica, che ignora il campo
:::

Con $k$ gruppi servono $k-1$ indicatrici: quello senza colonna fa da riferimento. Una colonna in più sarebbe la differenza fra la colonna di uno e le altre, e $X^{\mathsf T}X$ perderebbe l'inversa.

**Interazione.** Se l'effetto di $x$ cambia da un gruppo all'altro si aggiunge la colonna prodotto $gx$. Con $y=b_0+b_1x+b_2g+b_3gx$ la pendenza è $b_1$ nel gruppo di riferimento e $b_1+b_3$ nell'altro.

::: legge Distorsione da variabile omessa
Se il modello giusto è $y=b_0+b_1x+b_2z$ e si omette $z$, la pendenza che si trova è $b_1+b_2\,d$, dove $d$ è la pendenza della retta di $z$ su $x$.
:::

La distorsione sparisce in due casi: $z$ è ininfluente su $y$, oppure è scollegata da $x$. Il secondo è ciò che ottiene un sorteggio, ed è per questo che un esperimento può permettersi di ignorare tutto quello che nessuno ha misurato.

**Colonne che si somigliano.** L'errore standard di $b_j$ è $\tfrac s{\sqrt{S_{jj}}}\cdot\sqrt{\tfrac1{1-R_j^2}}$, dove $R_j^2$ misura quanto la colonna $j$ si ricostruisce dalle altre. Il fattore $\tfrac1{1-R_j^2}$ si chiama **inflazione della varianza**.

| Che cosa è $z$ | Metterla nel modello? |
|---|---|
| causa di $x$ e di $y$ | sì: è la confusione da togliere |
| causa soltanto di $y$ | utile: riduce $s$ |
| conseguenza di $x$ sulla via verso $y$ | no, se interessa l'effetto complessivo |
| conseguenza di $x$ e di $y$ | no: crea un legame finto |

La tabella richiede di sapere come funziona il fenomeno. Nessun calcolo sui soli dati può riempirla.

::: approfondimento Udny Yule e la povertà inglese
Il primo grande uso della regressione con più variabili nelle scienze sociali è di George Udny Yule. Nel $1899$ studiò se in Inghilterra i sussidi dati fuori dagli ospizi facessero crescere il numero dei poveri assistiti, tenendo conto della popolazione e della quota di anziani. Trovò un effetto forte e lo scrisse con parole decise. In una nota aggiunse che, a rigore, dove aveva scritto «dovuto a» il lettore doveva intendere «associato a». È passato più di un secolo, le colonne sono diventate centinaia, e quella nota andrebbe ancora stampata sotto molte tabelle.
:::

## Le dimostrazioni {#dimostrazione}

**Che cosa stima un coefficiente fra gli altri (Frisch, Waugh, Lovell).** Sia $Z$ l'insieme delle altre colonne. Si adatta $x$ con $Z$ e si tengono i residui $\tilde x$; lo stesso per $y$, residui $\tilde y$. Scrivendo $y=Zc+b\,x+e$ con $e$ perpendicolare a $Z$ e a $x$, e togliendo a ogni termine la sua ombra su $Z$, resta $\tilde y=b\,\tilde x+e$. Poiché $e\perp\tilde x$, il numero $b$ è la pendenza della retta di $\tilde y$ su $\tilde x$: l'effetto di ciò che in $x$ resta inspiegato dalle altre. $\square$

**La variabile dimenticata.** Si scrive $z=a+d\,x+r$, con $r$ perpendicolare a $x$ e alla colonna di uno. Sostituendo, $y=(b_0+b_2a)+(b_1+b_2d)\,x+(b_2r+e)$. L'ultima parentesi è perpendicolare alle due colonne rimaste: quelli scritti sono proprio i coefficienti della retta unica. $\square$

**L'inflazione.** Dal primo punto $\operatorname{Var}(b_j)=\tfrac{\sigma^2}{\sum\tilde x_i^2}$, e $\sum\tilde x_i^2=(1-R_j^2)\,S_{jj}$ per definizione di $R_j^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo della distorsione di una pendenza
Ricostruire la pendenza $-0{,}45$ della retta unica dai coefficienti $0{,}63$ e $-6{,}46$.

**La retta di $g$ su $x$.** Le $x$ hanno media $5$ e $S_{xx}=60$. La somma dei prodotti con $g$ è $0+1+2+3+4=10$, quindi $d=\tfrac16$.

**La somma.** $0{,}63-6{,}46\cdot\tfrac16\approx 0{,}63-1{,}08=-0{,}45$.

**La lettura.** Ogni chilo in più porta con sé, in media, un sesto di «campo povero». La retta unica somma l'effetto del chilo e quello del campo che lo accompagna.
:::

::: esempio Controllo per una variabile intermedia
Si studia se correre fa dimagrire. Nel modello entrano i minuti di corsa e le calorie consumate in un giorno. Il coefficiente della corsa risulta quasi zero. La corsa è inutile?

**Che cosa misura.** L'effetto di correre di più a parità di calorie consumate, cioè consumandone meno in altro modo.

**Il guaio.** Le calorie sono la via attraverso cui la corsa agisce. Tenerle ferme blocca la via.

**La correzione.** Per l'effetto complessivo si toglie quella colonna e si lasciano età, altezza e abitudini precedenti.
:::

Il programma risolve le equazioni normali con l'eliminazione, prima senza e poi con la colonna del campo.

```python Con e senza il campo
def minimi(X, y):
    p = len(X[0])
    A = [[sum(r[i] * r[j] for r in X) for j in range(p)] + [sum(r[i] * v for r, v in zip(X, y))]
         for i in range(p)]
    for k in range(p):
        A[k] = [v / A[k][k] for v in A[k]]
        for i in range(p):
            if i != k:
                A[i] = [a - A[i][k] * b for a, b in zip(A[i], A[k])]
    return [r[p] for r in A]

x = [1, 2, 3, 4, 5, 5, 6, 7, 8, 9]
g = [0] * 5 + [1] * 5
y = [6.1, 6.9, 7.2, 8.1, 8.6, 2.2, 2.7, 3.6, 3.9, 4.8]
modelli = {
    "sola": [[1, a] for a in x],
    "parallele": [[1, a, b] for a, b in zip(x, g)],
    "libere": [[1, a, b, a * b] for a, b in zip(x, g)],
}
for nome, X in modelli.items():
    b = minimi(X, y)
    resto = sum((v - sum(c * r for c, r in zip(b, q))) ** 2 for v, q in zip(y, X))
    print(f"{nome:9}", [round(c + 0.0, 2) for c in b], f"{resto:.2f}")
>>> uscita
sola      [7.64, -0.45] 34.92
parallele [5.49, 0.63, -6.46] 0.14
libere    [5.52, 0.62, -6.56, 0.02] 0.14
```

L'ultimo numero di ogni riga è la somma dei residui al quadrato. Il campo la fa crollare; la quarta colonna la lascia dov'era.

## Gli errori tipici {#errori}

::: errore Controllo completo presunto
Si controlla per ciò che si è misurato, e nella forma in cui lo si è messo. Una causa ignota, o misurata male, lascia passare parte della confusione.
:::

::: errore Confronto di coefficienti in unità diverse
$0{,}63$ per chilo e $-6{,}46$ per campo misurano cose diverse. Per confrontarli si chiede di quanto cambia $y$ per una variazione realistica di ognuna.
:::

::: errore Variabile eliminata per il valore $p$
Se due colonne si somigliano, entrambe possono avere errori enormi, e insieme essere indispensabili. Si guarda l'$F$ delle due insieme e che cosa significano.
:::

## Esercizi {#esercizi}

::: esercizio Interpretazione di tre coefficienti [base]
Stipendio mensile $=1200+40\times$ anni di lavoro $+300\times$ diploma, con diploma $0$ o $1$. Quanto guadagna in media chi ha dieci anni e il diploma? Che cosa dice il $300$?
>>> soluzione
**La previsione.** $1200+400+300=1900$.
---
**Il $300$.** La differenza media fra chi ha il diploma e chi non lo ha, a parità di anni di lavoro. Nel modello è la stessa per ogni anzianità, perché manca l'interazione.
:::

::: esercizio Variabili indicatrici per le stagioni [base]
Quante colonne indicatrici servono per la stagione? Se l'inverno fa da riferimento, che cosa sono i coefficienti? Che cosa cambia scegliendo l'estate?
>>> soluzione
**Le colonne.** Tre.
---
**I coefficienti.** Le differenze fra ognuna delle altre stagioni e l'inverno; la costante è la media dell'inverno.
---
**Il riferimento.** Cambiano i numeri, restano uguali le previsioni e le differenze fra stagioni.
:::

::: esercizio Segno di una distorsione [medio]
Si stima l'effetto delle ore di studio sul voto ignorando la preparazione iniziale. Chi parte peggio studia di più, e la preparazione aiuta il voto. L'effetto trovato è troppo grande o troppo piccolo? E se studiasse di più chi parte meglio?
>>> soluzione
**I segni.** $b_2>0$ e $d<0$: il termine $b_2d$ è negativo, e l'effetto risulta troppo piccolo, forse negativo.
---
**L'altro caso.** $d>0$: l'effetto dello studio viene esagerato, perché si prende il merito della preparazione.
:::

::: esercizio Collinearità [medio]
Nel modello entrano la statura misurata al mattino e quella misurata alla sera, con correlazione $0{,}99$. Di quanto cresce l'errore standard di ognuna rispetto a colonne scollegate? Le previsioni peggiorano? Che cosa faresti?
>>> soluzione
**L'inflazione.** $\tfrac1{1-0{,}9801}\approx 50$: l'errore è circa $7$ volte più grande.
---
**Le previsioni.** Quasi uguali: la somma dei due effetti è ben stimata, incerto è come si divide.
---
**Il rimedio.** Usare la media delle due misure, o una sola.
:::

::: esercizio Termine di interazione [avanzato]
$y=10+2x+3g+1{,}5\,gx$, con $g=1$ per i trattati. Trova la pendenza nei due gruppi, l'effetto del trattamento per $x=0$ e per $x=4$. Come va riscritta $x$ perché il coefficiente di $g$ sia l'effetto in $x=4$?
>>> soluzione
**Le pendenze.** $2$ nei controlli, $3{,}5$ nei trattati.
---
**L'effetto.** $3+1{,}5x$: vale $3$ in $x=0$ e $9$ in $x=4$. Con un'interazione l'effetto del trattamento smette di essere un numero solo.
---
**La riscrittura.** Con $u=x-4$: $y=18+2u+9g+1{,}5\,gu$. Il coefficiente di $g$ è ora $9$. Il modello è identico, ed è cambiato il punto in cui lo si legge.
:::

## Hai capito? {#domande}

::: domanda Significato di un coefficiente condizionato
In un modello con superficie e numero di stanze, il coefficiente delle stanze è negativo. Che cosa significa?
( ) Le case con più stanze costano meno. | In generale costano di più, perché sono più grandi.
( ) C'è un errore nei dati. | Il segno è del tutto plausibile, una volta letta la condizione.
(x) A parità di superficie, dividere in più stanze abbassa il prezzo medio. | Il confronto è fra case ugualmente grandi.
:::

::: domanda Assegnazione casuale e variabili di controllo
In un esperimento il concime è assegnato per sorteggio. Serve ancora la colonna del campo?
( ) No, è vietato aggiungerla. | È lecito, se decisa prima, e spesso conviene.
( ) Sì, altrimenti la stima è distorta. | Il sorteggio rende concime e campo scollegati in media.
(x) Per la correttezza no; per la precisione sì. | Toglie dai residui una parte grande della varietà.
:::

::: domanda Variabile successiva al trattamento
Si studia se un corso migliora i voti finali. Quale colonna conviene lasciare fuori?
( ) L'età. | Può influire sul voto, e toglierla dai residui aiuta.
(x) La fiducia in sé misurata dopo il corso. | È una conseguenza del corso: tenerla ferma nasconde una parte dell'effetto.
( ) Il voto prima del corso. | È una possibile causa comune: va messo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un coefficiente confronta osservazioni uguali nelle altre colonne: cambiando le colonne cambia la domanda.
- Omettere una causa comune aggiunge $b_2d$ alla pendenza.
- I gruppi entrano con colonne di zero e uno; un prodotto lascia variare l'effetto.
- Quali colonne mettere lo decide la conoscenza del fenomeno.
:::

**Prima di questa lezione**: [Il modello lineare](unit:regressione-2); [Correlazione, causalità, confondimento](unit:variabili-congiunte-4).

**Dopo questa lezione**: [Diagnostica del modello](unit:regressione-4).

**Per approfondire**: G. U. Yule, «An Investigation into the Causes of Changes in Pauperism in England», *Journal of the Royal Statistical Society*, 1899; D. A. Freedman, *Statistical Models: Theory and Practice*, i capitoli 1 e 6.
