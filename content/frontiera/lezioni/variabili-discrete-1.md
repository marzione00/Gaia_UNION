---
unit: variabili-discrete-1
titolo: Variabili aleatorie e valore atteso
sottotitolo: Pesi su un'asta, un punto di equilibrio, e quanto vale davvero un biglietto
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Vincita attesa di una lotteria
Alla sagra del paese si vendono cento biglietti a due euro. Uno vince cinquanta euro, cinque vincono dieci euro, gli altri niente. Qual è il prezzo giusto di un biglietto? E chi organizza quanto può aspettarsi di guadagnare?
:::

Il risultato di un biglietto è un numero, zero oppure dieci oppure cinquanta, scelto dal caso con probabilità note. Oggetti di questo tipo sono ovunque: i punti di una partita, i pezzi difettosi in una scatola, i tentativi prima di indovinare una combinazione. Per descriverli bastano due elenchi, i valori possibili e i loro pesi. Per riassumerli con un solo numero serve un'idea in più, che un falegname conosce bene: il punto in cui un'asta carica resta in equilibrio.

## L'idea in parole {#idea}

::: idea Il punto di equilibrio
Segniamo su un'asta leggera i valori possibili e appendiamo a ciascuno un peso uguale alla sua probabilità. L'asta resta orizzontale se la si appoggia in un punto preciso: è il **valore atteso**. Un peso piccolo lontano può spostarlo quanto un peso grande vicino.
:::

Il valore atteso è anche ciò che si ottiene in media ripetendo la prova molte volte. Comprando mille biglietti in mille sagre uguali, circa dieci vincerebbero cinquanta euro e circa cinquanta ne vincerebbero dieci: mille euro in tutto, un euro a biglietto.

L'analogia ha due limiti.

- Il fulcro dell'asta è un punto che si tocca. Il valore atteso può essere un numero che non esce mai, come tre e mezzo per un dado.
- L'asta in equilibrio nasconde quanto sono lontani i pesi. Due aste con lo stesso fulcro possono avere i pesi raccolti al centro oppure agli estremi, e per distinguerle serve una seconda misura.

## L'esperimento guidato {#esperimento}

::: previsione Prezzo equo di un gioco
Un banco paga in euro il punteggio di un dado. Quale prezzo rende il gioco equo, cioè in pari dopo moltissime partite?
( ) $3$ euro, il valore centrale.
(x) $3{,}50$ euro.
( ) $6$ euro, perché si può vincere sei.
( ) Nessuno: dipende dalla fortuna.
>>> esito
I sei valori hanno lo stesso peso $\tfrac16$, e la media è $\tfrac{1+2+3+4+5+6}{6}=\tfrac{21}{6}=3{,}5$. In nessuna partita si vincono tre euro e mezzo: il prezzo equo riguarda la serie, e la singola partita resta imprevedibile.
:::

::: laboratorio leggi
{"legge":"binomiale","n":10,"p":0.3,"intervallo":[3,3]}
---
Dieci tiri a canestro, ciascuno a segno tre volte su dieci. Ogni barra è la probabilità di un numero di canestri. Il triangolo verde è il fulcro. Sposta $p$ a passi e segui il fulcro e la varianza.
:::

Il fulcro sta in $10p$: tre canestri con $p=0{,}3$, cinque con $p=0{,}5$, nove con $p=0{,}9$. La varianza, che misura quanto i pesi sono sparsi, ha un andamento diverso: $2{,}1$, poi $2{,}5$, poi $0{,}9$. Con un tiratore infallibile o disastroso il risultato è quasi certo; l'incertezza è massima a metà strada. Anche il valore più probabile, qui, coincide con il fulcro, e la sua probabilità è soltanto $0{,}267$: tre volte su quattro si ottiene altro.

## Il formalismo {#formalismo}

::: definizione Variabile aleatoria discreta
Una **variabile aleatoria** $X$ associa un numero a ogni esito. È discreta se i suoi valori si possono elencare, $x_1,x_2,\dots$ La sua **funzione di probabilità** è $p(x)=P(X=x)$, con $p(x)\ge 0$ e $\sum_x p(x)=1$.
:::

::: definizione Valore atteso
$E(X)=\sum_x x\,p(x)$, quando la somma dei valori assoluti $\sum_x|x|\,p(x)$ è finita.
:::

::: lettura L'asta della sagra
{"w":430,"h":182,"items":[{"t":"rect","p":[50,92,361.0,8],"c":"body","r":4},{"t":"line","p":[62.0,96,62.0,122],"c":"force","w":2,"parte":"z"},{"t":"rect","vuoto":true,"p":[38.0,122,48,44],"c":"force","r":3,"parte":"z"},{"t":"text","p":[62.0,149],"s":"0,94","size":14,"c":"force","parte":"z"},{"t":"text","p":[52.0,83],"s":"0 €","size":15,"c":"force","a":"end","parte":"z"},{"t":"line","p":[129.0,96,129.0,122],"c":"force2","w":2,"parte":"d"},{"t":"rect","vuoto":true,"p":[118.0,122,22,22],"c":"force2","r":3,"parte":"d"},{"t":"text","p":[147.0,139],"s":"0,05","size":14,"c":"force2","a":"start","parte":"d"},{"t":"text","p":[129.0,83],"s":"10 €","size":15,"c":"force2","parte":"d"},{"t":"line","p":[397.0,96,397.0,122],"c":"force3","w":2,"parte":"c"},{"t":"rect","vuoto":true,"p":[390.5,122,13,13],"c":"force3","r":3,"parte":"c"},{"t":"text","p":[383.5,139],"s":"0,01","size":14,"c":"force3","a":"end","parte":"c"},{"t":"text","p":[397.0,83],"s":"50 €","size":15,"c":"force3","parte":"c"},{"t":"arrow","p":[68.7,34,68.7,90],"c":"accent","w":3,"parte":"m"},{"t":"text","p":[78.7,36],"s":"equilibrio in 1","size":14.5,"c":"accent","a":"start","parte":"m"}]}
---
$$E(X)=\parte{z}{0\cdot 0{,}94}+\parte{d}{10\cdot 0{,}05}+\parte{c}{50\cdot 0{,}01}=\parte{m}{1}$$

[z] $0\cdot 0{,}94$ : novantaquattro biglietti senza premio: molto peso, nessuno spostamento
[d] $10\cdot 0{,}05$ : i cinque premi da dieci euro spostano il fulcro di mezzo euro
[c] $50\cdot 0{,}01$ : il premio unico, lontano e leggero, lo sposta di un altro mezzo euro
[m] $1$ : il fulcro: la vincita media di un biglietto
:::

Un biglietto costa due euro e ne restituisce in media uno. Il guadagno netto è $Y=X-2$, con $E(Y)=1-2=-1$. Per l'organizzatore il conto è certo, perché vende tutti i biglietti: incassa $200$ euro e ne paga $100$.

| Riassunto | Che cosa dice | Che cosa nasconde |
|---|---|---|
| valore atteso | la media di una lunga serie | quanto varia ogni prova |
| valore più probabile | l'esito singolo più frequente | tutto il resto |
| mediana | il valore che divide a metà le probabilità | quanto sono lontani gli estremi |

Per il biglietto i tre riassunti sono $1$, $0$ e $0$. Chi compra guarda di solito il premio più grande, che è un quarto numero.

::: approfondimento Vantaggio del banco nella roulette
Nella roulette europea i numeri sono $37$, da $0$ a $36$, e i rossi $18$. Puntando un euro sul rosso si vince un euro con probabilità $\tfrac{18}{37}$ e lo si perde con probabilità $\tfrac{19}{37}$: il valore atteso è $-\tfrac1{37}$, circa $-2{,}7$ centesimi. Una sera qualunque può finire bene per chi gioca. Il casinò, invece, raccoglie centinaia di migliaia di puntate, e la sua media si stringe attorno al valore atteso: per lui il gioco d'azzardo è un'attività quasi prevedibile. Lo stesso accade alle assicurazioni. La differenza fra le due parti sta nel numero delle prove, e una lezione successiva spiega quanto in fretta la media si stabilizza.
:::

## Le dimostrazioni {#dimostrazione}

**L'equilibrio.** Sia $m=E(X)$. La somma dei momenti rispetto a $m$ è $\sum_x(x-m)\,p(x)=\sum_x x\,p(x)-m\sum_x p(x)=m-m\cdot 1=0$. I pesi a destra e quelli a sinistra si compensano, e $m$ è l'unico punto con questa proprietà, perché rispetto a un altro punto $c$ la somma vale $m-c$. $\square$

**La previsione migliore.** Si vuole annunciare un numero $c$ prima della prova, pagando poi il quadrato dell'errore $(X-c)^2$. Il costo medio è $\sum_x(x-c)^2p(x)$. Scrivendo $x-c=(x-m)+(m-c)$ e sviluppando, il doppio prodotto vale $2(m-c)\sum_x(x-m)p(x)=0$, e resta $\sum_x(x-m)^2p(x)+(m-c)^2$. Il primo termine è fisso, il secondo si annulla per $c=m$. Il valore atteso è la previsione che minimizza l'errore quadratico medio, e il costo che resta è la **varianza** letta nel laboratorio. $\square$

## Esempi svolti {#esempi}

::: esempio Premio equo di un'assicurazione
In un anno una casa da $200\,000$ euro brucia con probabilità una su $2000$. L'assicurazione chiede $180$ euro. È un affare?

**La perdita attesa.** $200\,000\cdot\tfrac1{2000}=100$ euro l'anno.

**Il confronto.** In media si pagano $80$ euro più del rischio coperto. Con il solo valore atteso si rinuncerebbe.

**Che cosa manca.** Una famiglia ha una casa sola e una perdita così grande la rovinerebbe: per lei la media di mille anni è irrilevante. La compagnia ha centomila case, e per lei la media è quasi una certezza. Tutte e due le parti possono guadagnarci.
:::

::: esempio Distribuzione del massimo di due dadi
Si lanciano due dadi e si tiene il punteggio più alto, $M$. Quanto vale in media?

**I pesi.** $M\le k$ quando entrambi i dadi sono al massimo $k$: $\tfrac{k^2}{36}$. Quindi $P(M=k)=\tfrac{k^2-(k-1)^2}{36}=\tfrac{2k-1}{36}$: $\tfrac1{36},\tfrac3{36},\tfrac5{36},\tfrac7{36},\tfrac9{36},\tfrac{11}{36}$.

**La media.** $\tfrac{1+6+15+28+45+66}{36}=\tfrac{161}{36}\approx 4{,}47$.

**La lettura.** Poter scegliere fra due dadi vale quasi un punto in più rispetto a uno solo.
:::

::: esempio Giochi con la stessa media e rischio diverso
Il gioco A paga sempre $1$ euro. Il gioco B paga $1000$ euro con probabilità $\tfrac1{1000}$, altrimenti niente. Che cosa li distingue?

**La media.** $1$ in entrambi.

**Lo sparpagliamento.** In A la varianza è $0$. In B è $(1000-1)^2\cdot\tfrac1{1000}+(0-1)^2\cdot\tfrac{999}{1000}=998{,}001+0{,}999=999$.

**L'esperienza.** Giocando cento volte a B si resta a mani vuote con probabilità $0{,}999^{100}\approx 0{,}905$. La media promette un euro a partita, e nove giocatori su dieci non vedono niente.
:::

## Gli errori tipici {#errori}

::: errore Valore atteso confuso con valore più probabile
La vincita attesa della sagra è un euro, e nessun biglietto paga un euro. «Atteso» significa medio, in una lunga serie.
:::

::: errore Media priva dei pesi
$\tfrac{0+10+50}{3}=20$ tratta i tre premi come ugualmente probabili. Ogni valore va moltiplicato per la sua probabilità.
:::

::: errore Funzione applicata alla media
Il quadrato medio di un dado è $\tfrac{1+4+9+16+25+36}{6}=\tfrac{91}{6}\approx 15{,}2$, mentre $3{,}5^2=12{,}25$. In generale $E(X^2)$ supera $E(X)^2$, e la differenza è proprio la varianza.
:::

## Esercizi {#esercizi}

::: esercizio Normalizzazione di una distribuzione [base]
$X$ vale $1$, $2$, $3$ con probabilità $0{,}2$, $0{,}5$ e $k$. Trova $k$, il valore atteso e il valore più probabile.
>>> soluzione
**Il peso.** $k=1-0{,}7=0{,}3$.
---
**La media.** $0{,}2+1{,}0+0{,}9=2{,}1$. Il valore più probabile è $2$.
:::

::: esercizio Numero di teste in due lanci [base]
Si lanciano due monete eque e si contano le teste. Scrivi la funzione di probabilità e calcola il valore atteso.
>>> soluzione
**I pesi.** $P(0)=\tfrac14$, $P(1)=\tfrac12$, $P(2)=\tfrac14$: «una testa» raccoglie due esiti.
---
**La media.** $0+\tfrac12+\tfrac24=1$.
:::

::: esercizio Rendimento atteso di una puntata [medio]
Un gioco restituisce tre volte la puntata con probabilità $0{,}3$, altrimenti la trattiene. Quanto si perde in media puntando $10$ euro? Quale probabilità renderebbe il gioco equo?
>>> soluzione
**Il ritorno medio.** $30\cdot 0{,}3=9$ euro: si perde un euro ogni dieci puntati.
---
**L'equità.** $30p=10$, cioè $p=\tfrac13$.
:::

::: esercizio Problema del giornalaio [medio]
Un'edicola vende $1$, $2$ o $3$ copie di una rivista con probabilità $0{,}3$, $0{,}5$, $0{,}2$. Ogni copia costa $2$ euro, si vende a $5$, e l'invenduto si butta. Quante copie conviene ordinare?
>>> soluzione
**Una copia.** Si vende sempre: $5-2=3$ euro.
---
**Due copie.** Vendite medie $1\cdot 0{,}3+2\cdot 0{,}7=1{,}7$: guadagno $8{,}5-4=4{,}5$.
---
**Tre copie.** Vendite medie $0{,}3+1{,}0+0{,}6=1{,}9$: guadagno $9{,}5-6=3{,}5$.
---
**La regola.** Due copie. La terza si venderebbe con probabilità $0{,}2$: rende in media un euro e ne costa due.
:::

::: esercizio Paradosso di San Pietroburgo [avanzato]
Si lancia una moneta finché esce testa. Se accade al lancio $k$ si vincono $2^k$ euro. Quanto vale in media la vincita? E se il banco possiede solo $2^{20}$ euro, poco più di un milione, e paga al massimo quelli?
>>> soluzione
**Senza limiti.** $\sum_{k\ge 1}2^k\cdot\tfrac1{2^k}=1+1+1+\dots$: la somma cresce senza fine, e il valore atteso manca.
---
**Con il limite.** I primi venti termini danno $20$. Tutti i casi oltre il ventesimo, di probabilità $\tfrac1{2^{20}}$, pagano $2^{20}$: un altro euro. In tutto $21$ euro.
---
**La lettura.** Un milione di euro in cassa vale ventuno euro di prezzo equo. L'infinito veniva da vincite che nessuno può pagare.
:::

## Hai capito? {#domande}

::: domanda Significato del valore atteso
Un gioco ha valore atteso di $2$ euro a partita. Che cosa si può affermare?
( ) In ogni partita si vincono circa $2$ euro. | Il valore atteso può essere lontano da ogni vincita possibile.
( ) Dopo dieci partite si avranno $20$ euro. | $20$ è la media del totale; il totale effettivo varia attorno a essa.
(x) In moltissime partite il guadagno medio si avvicina a $2$ euro. | È il significato del valore atteso, precisato dalla legge dei grandi numeri.
:::

::: domanda Variazione del valore atteso
$X$ ha valore atteso $10$. Il valore $20$, di probabilità $0{,}1$, viene sostituito da $50$. Quanto vale il nuovo valore atteso?
(x) $13$. | Il peso $0{,}1$ si sposta di $30$, e il fulcro di $0{,}1\cdot 30=3$.
( ) $40$. | Il fulcro si sposta di $30$ soltanto se si muovono tutti i pesi.
( ) $10$: conta il valore più probabile. | Ogni valore contribuisce con il proprio peso, anche se è raro.
:::

::: domanda Valore atteso con un premio raro
Un gioco costa $1$ euro e ne paga $500$ con probabilità $\tfrac1{400}$. A chi conviene?
( ) Al banco, perché quasi tutti perdono. | Quasi tutti perdono un euro, e chi vince porta via più della somma perduta dagli altri.
( ) A nessuno: è equo. | Sarebbe equo con un premio di $400$ euro.
(x) A chi gioca, in media. | $\tfrac{500}{400}=1{,}25$ euro di ritorno per ogni euro speso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una variabile discreta è un elenco di valori con i loro pesi, di somma uno.
- Il valore atteso è il punto di equilibrio dei pesi e la media di una lunga serie.
- È la previsione con il più piccolo errore quadratico medio.
- La stessa media può nascondere giochi molto diversi: serve anche una misura dello sparpagliamento.
:::

**Prima di questa lezione**: [Eventi, regole, indipendenza](unit:probabilita-e-teorema-di-bayes-2).

**Dopo questa lezione**: [Varianza e principali leggi discrete](unit:variabili-discrete-2).

**Per approfondire**: F. Mosteller, *Fifty Challenging Problems in Probability*; J. K. Blitzstein e J. Hwang, *Introduction to Probability*, il capitolo sul valore atteso.
