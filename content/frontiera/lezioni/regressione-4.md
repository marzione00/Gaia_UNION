---
unit: regressione-4
titolo: Diagnostica del modello
sottotitolo: Che cosa raccontano i residui, e quanto conta un punto solo
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Influenza di un solo punto
Cinque misure stanno quasi in fila, con pendenza $1$. La sesta è lontana, a destra, e più bassa di quanto ci si aspettava. Con sei punti la pendenza scende a $0{,}13$ e il test la dichiara compatibile con zero. Un punto su sei ha cancellato una legge evidente. Come ci si accorge che è successo?
:::

Il riassunto numerico tace. Pendenza, errore standard e $R^2$ si calcolano per qualunque nuvola, anche quando la retta è la forma sbagliata o quando la decide un'osservazione sola. I controlli servono a sapere se quei numeri descrivono i dati.

## L'idea in parole {#idea}

::: idea Guardare ciò che è avanzato
Se il modello ha colto tutto ciò che c'era da cogliere, i residui sono rumore: sparsi attorno a zero, senza forma. Ogni disegno che vi si riconosce è informazione rimasta fuori. Un arco dice che manca una curva, un ventaglio che la dispersione cresce, due nuvole separate che manca un gruppo.
:::

::: idea Chi sta lontano comanda
Una retta è come un'altalena in equilibrio sul centro delle $x$. Chi siede vicino al perno può spingere quanto vuole e la inclina appena. Chi siede in fondo la muove con un dito. Questa capacità si chiama **leva**, e dipende soltanto dalla posizione, prima ancora di guardare $y$.
:::

L'analogia ha due limiti.

- Sull'altalena si vede chi sta spingendo. Un punto di grande leva tira la retta verso di sé, e il suo residuo diventa piccolo: sembra il più ubbidiente.
- Chi pesa sull'altalena disturba il gioco. Un punto lontano e in accordo con gli altri è prezioso, perché precisa la pendenza più di tutti.

## L'esperimento guidato {#esperimento}

::: previsione Residui mascherati da un punto influente
Nei sei punti del problema si guarda la lista dei residui. Quello del sesto punto, che ha rovinato la retta, sarà
( ) di gran lunga il più grande.
(x) nella media: più piccolo di quelli di due punti innocenti.
( ) zero, perché la retta passa per lui.
( ) il più piccolo di tutti.
>>> esito
I residui sono $-1{,}5;\ -0{,}8;\ 0{,}4;\ 0{,}8;\ 2{,}0;\ -1{,}0$. Il sesto ha attirato la retta fino quasi a sé e ha scaricato gli errori sugli altri. Se si calcola la retta senza di lui e poi si confronta, manca il bersaglio di $8{,}9$: è questo il numero che lo tradisce.
:::

::: laboratorio regressione
{"vista":"peso","coppie":[[1,2.1],[2,2.9],[3,4.2],[4,4.8],[5,6.1],[12,4]],"scelto":5,"guarda":"punti"}
---
Sposta in su e in giù il sesto punto e segui la retta, poi fai lo stesso con il terzo. Passa ai residui e alle leve. Metti il sesto punto a $12{,}9$: che cosa succede alla sua leva, e che cosa all'errore della pendenza?
:::

## Il formalismo {#formalismo}

Le previsioni si ottengono dai dati moltiplicando per una matrice: $\hat y=Hy$, con $H=X(X^{\mathsf T}X)^{-1}X^{\mathsf T}$, che proietta sul piano delle colonne.

::: definizione Leva, residuo standardizzato, distanza di Cook
La **leva** $h_i$ è il posto $i$ sulla diagonale di $H$: quanto $\hat y_i$ si sposta se $y_i$ cresce di uno. Per una retta $h_i=\tfrac1n+\tfrac{(x_i-\bar x)^2}{S_{xx}}$. Le leve stanno fra $\tfrac1n$ e $1$ e la loro somma è $p$. Il **residuo standardizzato** è $r_i=\tfrac{e_i}{s\sqrt{1-h_i}}$. La **distanza di Cook** è $D_i=\tfrac{r_i^2}p\cdot\tfrac{h_i}{1-h_i}$: quanto si muovono tutte le previsioni togliendo il dato $i$.
:::

Come regola pratica si guardano da vicino le leve oltre $\tfrac{2p}n$, i residui standardizzati oltre $2$ o $3$, le distanze di Cook vicine o superiori a $1$. Il sesto punto ha leva $0{,}89$ e distanza $16$.

::: legge Residuo con un dato escluso
La previsione di $y_i$ fatta senza il dato $i$ sbaglia di $\dfrac{e_i}{1-h_i}$.
:::

Per il sesto punto $\tfrac{-0{,}96}{1-0{,}8925}\approx -8{,}9$. La somma dei quadrati di questi errori misura quanto il modello prevede dati che non ha visto, e costa quanto una regressione sola.

::: lettura Tre grafici dei residui
{"w":430,"h":146,"items":[{"t":"rect","vuoto":true,"p":[14,14,124,96],"c":"muted","parte":"o"},{"t":"line","p":[20,62,132,62],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[28,71,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[40,48,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[52,66,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[64,52,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[76,77,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[88,57,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[100,50,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[112,72,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[124,59,4.2],"c":"force3","parte":"o"},{"t":"text","p":[76,134],"s":"in ordine","size":15,"c":"force3","parte":"o"},{"t":"rect","vuoto":true,"p":[154,14,124,96],"c":"muted","parte":"c"},{"t":"line","p":[160,62,272,62],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[168,40,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[180,54,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[192,67,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[204,75,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[216,78,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[228,74,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[240,66,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[252,54,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[264,41,4.2],"c":"force2","parte":"c"},{"t":"text","p":[216,134],"s":"una curva","size":15,"c":"force2","parte":"c"},{"t":"rect","vuoto":true,"p":[294,14,124,96],"c":"muted","parte":"v"},{"t":"line","p":[300,62,412,62],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[308,59,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[320,66,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[332,56,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[344,71,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[356,49,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[368,77,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[380,42,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[392,87,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[404,35,4.2],"c":"force2","parte":"v"},{"t":"text","p":[356,134],"s":"un ventaglio","size":15,"c":"force2","parte":"v"}]}
---
$$e=y-\hat y\qquad\parte{o}{\operatorname{Var}(e_i)\approx\sigma^2}\quad\parte{c}{E(e_i)\ne 0}\quad\parte{v}{\operatorname{Var}(e_i)\ \text{varia}}$$

[o] $\text{in ordine}$ : nessuna forma: il modello ha preso ciò che c'era
[c] $\text{una curva}$ : positivi, negativi, positivi: manca una colonna, per esempio $x^2$
[v] $\text{un ventaglio}$ : la dispersione cresce con il valore previsto: spesso basta passare ai logaritmi
:::

| Che cosa si vede | Che cosa falsa | Che cosa fare |
|---|---|---|
| un arco | le previsioni | aggiungere una colonna, o trasformare |
| un ventaglio | gli errori standard | logaritmi, o minimi quadrati pesati |
| residui vicini che si somigliano | gli errori standard, troppo piccoli | tenere conto del [tempo](unit:serie-temporali-1) |
| code pesanti | gli intervalli con pochi dati | ripescare, o stimatori robusti |

::: approfondimento Dati precedenti al lancio del Challenger
Il $27$ gennaio $1986$ gli ingegneri che avevano costruito i razzi dello Shuttle Challenger chiesero di rimandare il lancio: era prevista una temperatura vicina allo zero, e temevano per le guarnizioni di gomma. Mostrarono un elenco dei voli in cui le guarnizioni si erano danneggiate, e in quell'elenco la temperatura sembrava ininfluente: danni a $12$ gradi e danni a $24$. Mancavano dal grafico i voli senza danni, giudicati privi d'informazione. La commissione d'inchiesta li rimise al loro posto. Sotto i $18$ gradi circa tutti e quattro i voli avevano avuto danni; sopra, tre su una ventina. Il lancio partì a circa $2$ gradi, molto fuori dai dati, e lo Shuttle si spezzò dopo $73$ secondi. I dati per dubitare esistevano, scelti nel modo sbagliato.
:::

## Le dimostrazioni {#dimostrazione}

**La somma delle leve.** $\operatorname{tr}H=\operatorname{tr}\big((X^{\mathsf T}X)^{-1}X^{\mathsf T}X\big)=\operatorname{tr}I_p=p$. Poiché $H$ è una proiezione, $H=H^2$ e $h_i=\sum_jh_{ij}^2\ge h_i^2$, quindi $h_i\le 1$. $\square$

**La varianza di un residuo.** $e=(I-H)y$ e $I-H$ è ancora una proiezione, quindi $\operatorname{Var}(e)=\sigma^2(I-H)$: il residuo $i$ ha varianza $\sigma^2(1-h_i)$. Chi ha una grande leva ha residui piccoli per costruzione. $\square$

**Il dato tolto.** Sia $\tilde y_i$ la previsione per il dato $i$ fatta senza di lui. Si sostituisca $y_i$ con $\tilde y_i$ e si rifaccia la regressione con tutti: la retta calcolata senza $i$ resta la migliore, perché ora $i$ le sta esattamente sopra. La previsione è lineare nei dati, e cambiando $y_i$ in $\tilde y_i$ si sposta di $h_i(\tilde y_i-y_i)$. Quindi $\tilde y_i=\hat y_i+h_i(\tilde y_i-y_i)$. Sottraendo da $y_i$, $y_i-\tilde y_i=e_i+h_i(y_i-\tilde y_i)$, cioè $y_i-\tilde y_i=\tfrac{e_i}{1-h_i}$. $\square$

## Esempi svolti {#esempi}

::: esempio Residui di un modello incurvato
Otto punti hanno $x=1,\dots,8$ e $y=1{,}5;\ 3;\ 5{,}5;\ 9;\ 13{,}5;\ 19;\ 25{,}5;\ 33$. La retta è $-6{,}5+4{,}5x$ con $R^2=0{,}95$. Va bene?

**I residui.** $3{,}5;\ 0{,}5;\ -1{,}5;\ -2{,}5;\ -2{,}5;\ -1{,}5;\ 0{,}5;\ 3{,}5$: un arco perfetto.

**La correzione.** Con la colonna $x^2$ i dati sono $1+0{,}5x^2$, senza resto.

**Il danno.** In $x=12$ la retta prevede $47{,}5$ e la legge vera dà $73$. Il $5\%$ di varianza rimasto fuori conteneva tutta la forma.
:::

::: esempio Trattamento di un punto influente
Un'analisi ha un'osservazione con $D=3$. Quali strade sono oneste?

**Risalire alla fonte.** Un errore di trascrizione si corregge; uno strumento guasto si esclude, dicendolo.

**Mostrare entrambe le analisi.** Con e senza: se le conclusioni cambiano, il risultato è che i dati non bastano a decidere.

**Chiedersi se ha ragione lui.** Forse la legge cambia oltre una certa $x$, e quel punto è il più interessante di tutti.

**La strada chiusa.** Toglierlo perché rovina il risultato, in silenzio.
:::

Il programma calcola le leve dei sei punti e verifica la formula del dato tolto rifacendo ogni volta la retta.

```python Chi comanda la retta
x = [1, 2, 3, 4, 5, 12]
y = [2.1, 2.9, 4.2, 4.8, 6.1, 4.0]

def retta(x, y):
    n = len(x)
    mx, my = sum(x) / n, sum(y) / n
    b = sum((u - mx) * (v - my) for u, v in zip(x, y)) / sum((u - mx) ** 2 for u in x)
    return my - b * mx, b

a, b = retta(x, y)
m = sum(x) / 6
S = sum((u - m) ** 2 for u in x)
print("con tutti", f"{b:.2f}")
for i in range(6):
    h = 1 / 6 + (x[i] - m) ** 2 / S
    e = y[i] - a - b * x[i]
    a2, b2 = retta(x[:i] + x[i + 1:], y[:i] + y[i + 1:])
    print(f"{x[i]:3} {h:.2f} {e:5.2f} {e / (1 - h):6.2f} {y[i] - a2 - b2 * x[i]:6.2f} {b2:5.2f}")
>>> uscita
con tutti 0.13
  1 0.32 -1.48  -2.19  -2.19  0.03
  2 0.25 -0.80  -1.07  -1.07  0.09
  3 0.20  0.37   0.46   0.46  0.13
  4 0.17  0.85   1.02   1.02  0.13
  5 0.17  2.02   2.43   2.43  0.11
 12 0.89 -0.96  -8.93  -8.93  0.99
```

Le colonne sono $x$, la leva, il residuo, l'errore senza quel dato secondo la formula, lo stesso calcolato rifacendo la retta, e la pendenza senza quel dato. Le due colonne centrali coincidono, e soltanto l'ultima riga cambia la pendenza da $0{,}1$ a $1$.

## Gli errori tipici {#errori}

::: errore Influenza cercata fra i residui grandi
Un punto molto influente nasconde il proprio residuo. Si guardano la leva e la distanza di Cook, oppure i residui con il dato tolto.
:::

::: errore Affidamento al solo $R^2$
$R^2=0{,}95$ convive con una forma sbagliata, e $R^2=0{,}10$ con un modello corretto in un mondo rumoroso. Il grafico dei residui distingue i due casi in un'occhiata.
:::

::: errore Strutture apparenti in pochi residui
Con pochi residui l'occhio trova archi e ventagli ovunque. Prima di cambiare modello conviene guardare qualche nuvola simulata con vero rumore, per sapere quanto è strana la propria.
:::

## Esercizi {#esercizi}

::: esercizio Interpretazione di tre grafici dei residui [base]
Che cosa suggerisce ognuno di questi grafici dei residui? (a) Negativi a sinistra, positivi al centro, negativi a destra. (b) Fra $-1$ e $1$ per previsioni piccole, fra $-20$ e $20$ per quelle grandi. (c) Un residuo di $9$, gli altri fra $-1$ e $1$.
>>> soluzione
**(a)** Una curvatura verso il basso: aggiungere $x^2$ o trasformare.
---
**(b)** Dispersione proporzionale al valore: passare a $\ln y$.
---
**(c)** Un'osservazione da controllare alla fonte. Se la sua leva è piccola la pendenza è salva, mentre $s$ risulta gonfiata.
:::

::: esercizio Calcolo delle leve [base]
Per $x=0,1,2,9$ calcola le leve di una retta e verifica che la somma sia $2$.
>>> soluzione
**La base.** $\bar x=3$, scarti $-3,-2,-1,6$, $S_{xx}=50$.
---
**Le leve.** $0{,}25+\tfrac9{50}=0{,}43$; $0{,}33$; $0{,}27$; $0{,}25+\tfrac{36}{50}=0{,}97$.
---
**La somma.** $2{,}00$. Il quarto punto decide quasi da solo: la retta gli passa a un trentesimo della distanza che lo separerebbe da lei senza di lui.
:::

::: esercizio Leva elevata e bassa influenza [medio]
Nei sei punti, metti il sesto a $12{,}9$, dove lo vorrebbe la retta degli altri cinque, $1{,}05+0{,}99x$. Di quanto migliora l'errore della pendenza rispetto ai cinque punti soli, a parità di $\sigma$? Usa $S_{xx}=10$ e $S_{xx}=77{,}5$.
>>> soluzione
**Il rapporto.** $\sqrt{\tfrac{77{,}5}{10}}\approx 2{,}8$: l'errore diventa quasi tre volte più piccolo.
---
**La lettura.** La leva è la stessa di prima, $0{,}89$. In accordo con gli altri è un regalo, in disaccordo un allarme.
:::

::: esercizio Residui di validazione incrociata [medio]
Un modello con $p=2$ e $n=5$ ha residui $1,-2,0,2,-1$ e leve $0{,}6;\ 0{,}3;\ 0{,}2;\ 0{,}3;\ 0{,}6$. Calcola la somma dei quadrati dei residui e quella degli errori con il dato tolto. Che cosa dice il confronto?
>>> soluzione
**I residui.** $1+4+0+4+1=10$.
---
**Gli errori.** $2{,}5;\ -2{,}86;\ 0;\ 2{,}86;\ -2{,}5$: quadrati $6{,}25+8{,}16+0+8{,}16+6{,}25\approx 28{,}8$.
---
**Il confronto.** Su dati nuovi il modello sbaglia molto di più di quanto dicono i residui: con cinque punti e due coefficienti ogni dato aiuta a prevedere se stesso.
:::

::: esercizio Trasformazione per varianza crescente [avanzato]
La deviazione di $y$ è proporzionale alla media: $\sigma_y=c\,\mu$. Usando $g(y)\approx g(\mu)+g'(\mu)(y-\mu)$ trova una trasformazione $g$ che renda costante la dispersione. E se $\sigma_y=c\sqrt\mu$, come per i conteggi di Poisson?
>>> soluzione
**La regola.** La deviazione di $g(y)$ è circa $|g'(\mu)|\,\sigma_y$.
---
**Il primo caso.** $g'(\mu)\cdot c\mu$ è costante se $g'(\mu)=\tfrac1\mu$: $g=\ln$.
---
**Il secondo.** $g'(\mu)=\tfrac1{\sqrt\mu}$ dà $g=2\sqrt{\ }$. Per un conteggio di Poisson $\sqrt y$ ha deviazione circa $\tfrac12$ qualunque sia la media.
:::

## Hai capito? {#domande}

::: domanda Residuo nullo di un punto isolato
Un punto lontano da tutti gli altri ha residuo quasi zero. Che cosa ne deduci?
(x) Ancora niente: va calcolata la previsione fatta senza di lui. | Il residuo da solo confonde accordo e prepotenza.
( ) Che conferma il modello. | Potrebbe averlo piegato a sé.
( ) Che si può togliere senza conseguenze. | Con una leva grande toglierlo può cambiare tutto.
:::

::: domanda Verifica di un modello con $R^2$ elevato
Un modello ha $R^2=0{,}98$. Quale verifica può ancora smentirlo?
( ) Nessuna: un valore così alto basta. | L'esempio della parabola aveva $0{,}95$ con la forma sbagliata.
(x) Il grafico dei residui contro le previsioni. | Una forma riconoscibile indica una legge diversa, per piccola che sia.
( ) Un $p$ più piccolo di $0{,}001$ sulla pendenza. | Direbbe soltanto che la pendenza è diversa da zero.
:::

::: domanda Casi senza eventi omessi
Perché nel caso del Challenger era importante mostrare anche i voli andati bene?
(x) Perché quasi tutti erano a temperature alte: il legame sta nel confronto fra danni e assenza di danni. | Scegliendo i dati in base al risultato il legame sparisce.
( ) Per dimostrare che le guarnizioni di solito tenevano. | Era noto, e lasciava aperta la domanda sul freddo.
( ) Per avere un campione più grande. | Il numero aiuta; il punto è un altro.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- I residui di un buon modello sono senza forma: archi, ventagli e gruppi indicano che cosa manca.
- La leva misura quanto un punto può comandare; la distanza di Cook quanto comanda davvero.
- $\tfrac{e_i}{1-h_i}$ è l'errore che si farebbe senza quel dato.
- Un punto influente si indaga e si dichiara; toglierlo in silenzio è falsificare.
:::

**Prima di questa lezione**: [Regressione multipla](unit:regressione-3).

**Dopo questa lezione**: [Variabilità fra i gruppi ed entro i gruppi](unit:anova-e-test-non-parametrici-1).

**Per approfondire**: S. R. Dalal, E. B. Fowlkes e B. Hoadley, «Risk Analysis of the Space Shuttle», *Journal of the American Statistical Association*, 1989; J. Fox, *Applied Regression Analysis and Generalized Linear Models*, i capitoli 11 e 12.
