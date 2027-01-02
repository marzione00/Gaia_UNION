---
unit: variabili-congiunte-1
titolo: Leggi congiunte e condizionate
sottotitolo: Padri e figli, pioggia e ritardi: che cosa dice un numero su un altro
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Regressione verso la media
Un padre molto alto ha figli alti, in media meno di lui. Un padre molto basso ha figli bassi, in media meno di lui. Francis Galton lo notò a fine Ottocento e ne fu turbato: se ogni generazione torna verso la statura media, fra qualche secolo saremo tutti uguali?
:::

La popolazione resta varia da una generazione all'altra, e il ritorno verso la media avviene lo stesso. Per capire come le due cose convivano bisogna guardare due numeri insieme: la statura del padre e quella del figlio, come coordinate di un punto. Da soli i due numeri hanno ciascuno la propria campana. Insieme hanno qualcosa in più, un legame, che nessuna delle due campane lascia vedere.

## L'idea in parole {#idea}

::: idea Una nuvola e le sue ombre
Ogni coppia è un punto, e molte coppie formano una nuvola. Illuminandola dall'alto si ottiene un'ombra sull'asse orizzontale: è la distribuzione del primo numero. Illuminandola di lato si ottiene la distribuzione del secondo. Le due ombre dicono quanto è larga e quanto è alta la nuvola. La sua inclinazione, cioè il legame, si vede soltanto guardando la nuvola intera, oppure tagliandola a fette.
:::

Una fetta verticale contiene tutte le coppie con lo stesso primo numero. Guardare la fetta significa rispondere alla domanda: sapendo il primo, che cosa ci si aspetta dal secondo?

L'analogia ha due limiti.

- Le ombre di un oggetto dipendono da dove sta la luce. Qui le direzioni sono due, fissate dagli assi, e nuvole molto diverse possono avere le stesse ombre.
- Una nuvola inclinata mostra un legame e tace sulla ragione. L'ombrello e la pioggia vanno insieme, e aprire l'ombrello lascia il cielo com'è.

## L'esperimento guidato {#esperimento}

::: previsione Previsione da un valore estremo
Le stature sono misurate in deviazioni standard dalla media. Il legame fra padri e figli, detto correlazione, è circa $0{,}5$. Un padre sta due deviazioni sopra la media. Quanto ci si aspetta dal figlio?
( ) Due deviazioni sopra la media.
(x) Una deviazione sopra la media.
( ) La media.
( ) Una deviazione sotto la media, per compensazione.
>>> esito
La previsione è la correlazione moltiplicata per il valore noto: $0{,}5\cdot 2=1$. Il padre eccezionale lo è in parte per ragioni che trasmette e in parte per circostanze soltanto sue. La prima parte passa al figlio, la seconda si rimescola.
:::

::: laboratorio congiunte
{"vista":"nuvola","rho":0.5,"taglio":2}
---
Ogni punto è una coppia padre e figlio. La striscia raccoglie i padri vicini a due deviazioni. Guarda dove sta il centro della striscia e quanto è lunga la barra verticale. Poi muovi la correlazione verso zero, verso uno e sotto zero.
:::

Nella striscia i figli hanno media $1$ e deviazione $\sqrt{1-0{,}25}\approx 0{,}87$. Alcuni superano il padre, la maggior parte sta sotto. La popolazione resta varia proprio grazie a quella barra: i figli dei padri alti sono meno eccezionali in media, e i nuovi giganti nascono anche da padri ordinari, che sono molti di più. Con correlazione zero la barra ha lunghezza uno in ogni striscia, e la nuvola è rotonda; con correlazione uno la nuvola si riduce a una retta e il ritorno verso la media sparisce.

## Il formalismo {#formalismo}

Per due variabili discrete si usa una tabella. Prendiamo $X$, che vale $1$ se piove e $0$ altrimenti, e $Y$, i minuti di ritardo di un treno: $0$, $10$ o $20$.

::: definizione Funzione di probabilità congiunta
$p(x,y)=P(X=x\text{ e }Y=y)$. Le **marginali** sono le leggi delle singole variabili: $p_X(x)=\sum_y p(x,y)$ e $p_Y(y)=\sum_x p(x,y)$.
:::

::: definizione Legge condizionata
Se $p_X(x)>0$, la legge di $Y$ sapendo che $X=x$ è $p(y\mid x)=\dfrac{p(x,y)}{p_X(x)}$: la riga $x$ della tabella, riportata a somma uno.
:::

::: lettura La tabella della pioggia
{"w":420,"h":204,"items":[{"t":"text","p":[151.0,36],"s":"0 min","size":14,"c":"muted"},{"t":"text","p":[217.0,36],"s":"10 min","size":14,"c":"muted"},{"t":"text","p":[283.0,36],"s":"20 min","size":14,"c":"muted"},{"t":"text","p":[363.0,36],"s":"totale","size":14,"c":"muted"},{"t":"text","p":[106,75],"s":"asciutto","size":14,"c":"muted","a":"end"},{"t":"text","p":[106,117],"s":"pioggia","size":14,"c":"muted","a":"end"},{"t":"text","p":[106,171],"s":"totale","size":14,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[120,50,62,38],"c":"body","r":5},{"t":"text","p":[151.0,75],"s":"0,50","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[186,50,62,38],"c":"body","r":5},{"t":"text","p":[217.0,75],"s":"0,15","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[252,50,62,38],"c":"body","r":5},{"t":"text","p":[283.0,75],"s":"0,05","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[332,50,62,38],"c":"muted","r":5},{"t":"text","p":[363.0,75],"s":"0,70","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[120,92,62,38],"c":"body","r":5},{"t":"text","p":[151.0,117],"s":"0,05","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[186,92,62,38],"c":"body","r":5},{"t":"text","p":[217.0,117],"s":"0,10","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[252,92,62,38],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[283.0,117],"s":"0,15","size":15.5,"c":"accent","parte":"c"},{"t":"rect","vuoto":true,"p":[332,92,62,38],"c":"force","r":5,"parte":"r"},{"t":"text","p":[363.0,117],"s":"0,30","size":15.5,"c":"force","parte":"r"},{"t":"rect","vuoto":true,"p":[120,146,62,38],"c":"muted","r":5},{"t":"text","p":[151.0,171],"s":"0,55","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[186,146,62,38],"c":"muted","r":5},{"t":"text","p":[217.0,171],"s":"0,25","size":15.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[252,146,62,38],"c":"force3","r":5,"parte":"m"},{"t":"text","p":[283.0,171],"s":"0,20","size":15.5,"c":"force3","parte":"m"},{"t":"rect","vuoto":true,"p":[332,146,62,38],"c":"muted","r":5},{"t":"text","p":[363.0,171],"s":"1","size":15.5,"c":"ax"}]}
---
$$\begin{aligned}P(Y=20\mid X=1)&=\frac{\parte{c}{0{,}15}}{\parte{r}{0{,}30}}=0{,}5\\ P(Y=20)&=\parte{m}{0{,}20}\end{aligned}$$

[c] $0{,}15$ : la casella: piove e il treno ha venti minuti di ritardo
[r] $0{,}30$ : il margine della riga: la probabilità che piova
[m] $0{,}20$ : il margine della colonna: venti minuti di ritardo, con qualunque tempo
:::

Le parole «margine» e «marginale» vengono proprio da qui: nei registri si scrivevano i totali ai bordi del foglio. Dalla tabella ai margini si va sommando. Dai margini alla tabella manca la strada: ogni casella può essere spostata senza cambiare i totali, come nelle parole crociate con troppe soluzioni.

| Domanda | Dove si legge |
|---|---|
| quanto è probabile che piova con dieci minuti di ritardo? | una casella |
| quanto è probabile un ritardo di dieci minuti? | il margine di una colonna |
| piove: quanto ritardo mi aspetto? | la riga, divisa per il suo margine |
| il treno è in ritardo: avrà piovuto? | la colonna, divisa per il suo margine |

Con questi numeri il ritardo medio è di $6{,}5$ minuti. Nei giorni di pioggia sale a $13{,}3$, negli altri scende a $3{,}6$. Le ultime due domande della tabella usano la stessa casella con denominatori diversi: è il teorema di Bayes, disegnato.

::: approfondimento Regressione verso la media in altri ambiti
Il fenomeno di Galton compare ovunque due misure siano legate in modo imperfetto. Gli istruttori di volo raccontavano che un rimprovero dopo una manovra pessima funzionava, e una lode dopo una ottima peggiorava la successiva. Daniel Kahneman fece notare che sarebbe accaduto anche in silenzio: una manovra pessima è in parte sfortuna, e la successiva è di solito migliore. Lo stesso inganno riguarda la squadra che licenzia l'allenatore nel momento peggiore, il paziente che prende un rimedio quando sta malissimo, gli incroci in cui si installa un semaforo dopo un anno di molti incidenti. Per attribuire il miglioramento all'intervento serve un gruppo di confronto, scelto allo stesso modo e lasciato stare.
:::

## Le dimostrazioni {#dimostrazione}

**I margini sono leggi.** I termini sono positivi, e $\sum_xp_X(x)=\sum_x\sum_yp(x,y)=1$, perché la tabella intera somma a uno. Anche ogni riga condizionata somma a uno: $\sum_y\tfrac{p(x,y)}{p_X(x)}=\tfrac{p_X(x)}{p_X(x)}$. $\square$

**La media come media di medie.** $E(Y)=\sum_yy\sum_xp(x,y)=\sum_xp_X(x)\sum_yy\,p(y\mid x)$. Il ritardo medio è la media dei ritardi medi nei due tipi di giornata, pesata con la loro frequenza: $0{,}3\cdot 13{,}33+0{,}7\cdot 3{,}57=4+2{,}5=6{,}5$. $\square$

## Esempi svolti {#esempi}

::: esempio Probabilità condizionate per righe e per colonne
Le caselle sono: senza pioggia $0{,}50$, $0{,}15$, $0{,}05$; con pioggia $0{,}05$, $0{,}10$, $0{,}15$, per ritardi di $0$, $10$, $20$ minuti. Il treno arriva con venti minuti di ritardo. Quanto è probabile che piova?

**La colonna.** $0{,}05+0{,}15=0{,}20$.

**La quota.** $\tfrac{0{,}15}{0{,}20}=0{,}75$, contro lo $0{,}30$ di partenza.

**Il confronto.** Un treno puntuale porta invece la probabilità di pioggia a $\tfrac{0{,}05}{0{,}55}\approx 0{,}09$. Il ritardo informa sul tempo, e il tempo sul ritardo.
:::

::: esempio Legge congiunta di un dado e di una somma
Si lanciano due dadi; $X$ è il primo punteggio, $S$ la somma. Come cambia la legge di $S$ se $X=5$? E sapendo che $S=10$, quanto può valere $X$?

**Dato il primo.** $S=5+$ secondo dado: uniforme da $6$ a $11$, con media $8{,}5$ al posto di $7$.

**Data la somma.** Le coppie $(4,6)$, $(5,5)$, $(6,4)$: $X$ è $4$, $5$ o $6$, ciascuno con probabilità $\tfrac13$.

**Un caso speciale.** Per $S=7$ tutti i valori di $X$ restano ugualmente probabili: sapere che la somma è sette è inutile per indovinare il primo dado.
:::

::: esempio Marginali uguali e congiunte diverse
Due monete eque. Nel primo esperimento si lanciano separatamente; nel secondo sono incollate, e danno sempre la stessa faccia. Che cosa distingue le due tabelle?

**Separate.** Quattro caselle da $\tfrac14$.

**Incollate.** Due caselle da $\tfrac12$ sulla diagonale, zero altrove.

**I margini.** $\tfrac12$ e $\tfrac12$ in entrambi i casi. Chi osserva una moneta alla volta trova i due esperimenti indistinguibili. Con i qubit questa differenza diventerà il tema centrale.
:::

## Gli errori tipici {#errori}

::: errore Congiunta dedotta dalle marginali
Conoscere quanti fumano e quanti si ammalano dice poco su quanti fumatori si ammalano. Il legame sta nelle caselle.
:::

::: errore Regressione verso la media letta come causa
Niente spinge i figli verso la media. Un valore eccezionale contiene di solito un po' di fortuna, e la fortuna si ripete raramente.
:::

::: errore Condizionamento sul margine sbagliato
«Piove, quanto ritardo?» divide per il totale della riga; «è in ritardo, piove?» per il totale della colonna. Dopo aver diviso, i numeri della riga o della colonna devono sommare a uno.
:::

## Esercizi {#esercizi}

::: esercizio Completamento di una tabella congiunta [base]
$X$ e $Y$ valgono $0$ o $1$. $P(X=0,Y=0)=0{,}4$, $P(X=0)=0{,}6$, $P(Y=0)=0{,}5$. Trova le altre caselle e $P(Y=1\mid X=1)$.
>>> soluzione
**Le caselle.** $(0,1)$: $0{,}2$. $(1,0)$: $0{,}1$. $(1,1)$: $0{,}3$.
---
**La condizionata.** $\tfrac{0{,}3}{0{,}4}=0{,}75$.
:::

::: esercizio Media condizionata dalla tabella [base]
Con la tabella della pioggia calcola il ritardo medio nei giorni di pioggia e in quelli asciutti.
>>> soluzione
**Con pioggia.** $\tfrac{10\cdot 0{,}10+20\cdot 0{,}15}{0{,}30}=\tfrac{4}{0{,}3}\approx 13{,}3$ minuti.
---
**Senza.** $\tfrac{10\cdot 0{,}15+20\cdot 0{,}05}{0{,}70}=\tfrac{2{,}5}{0{,}7}\approx 3{,}6$ minuti.
:::

::: esercizio Legge congiunta di minimo e massimo [medio]
Si lanciano due dadi; $A$ è il minore e $B$ il maggiore dei punteggi. Quanto vale $P(A=2,B=5)$? E $P(A=3,B=3)$? Quanto vale la legge di $A$ dato $B=2$?
>>> soluzione
**Punteggi diversi.** $(2,5)$ e $(5,2)$: $\tfrac2{36}$.
---
**Punteggi uguali.** Soltanto $(3,3)$: $\tfrac1{36}$.
---
**Dato $B=2$.** Le coppie sono $(1,2)$, $(2,1)$, $(2,2)$: $A=1$ con probabilità $\tfrac23$, $A=2$ con $\tfrac13$.
:::

::: esercizio Previsione di un secondo voto [medio]
In un corso i voti di due prove hanno correlazione $0{,}6$ e le stesse media, $24$, e deviazione, $3$. Uno studente ha preso $30$ alla prima. Quale voto ci si aspetta alla seconda, con quale deviazione standard?
>>> soluzione
**In deviazioni.** $\tfrac{30-24}3=2$; la previsione è $0{,}6\cdot 2=1{,}2$ deviazioni.
---
**In voti.** $24+1{,}2\cdot 3=27{,}6$.
---
**La dispersione.** $3\sqrt{1-0{,}36}=2{,}4$. Un $27$ alla seconda prova sarebbe del tutto ordinario, senza che lo studente abbia smesso di studiare.
:::

::: esercizio Congiunte compatibili con due marginali [avanzato]
$X$ e $Y$ valgono $0$ o $1$, ciascuna con probabilità $\tfrac12$. Descrivi tutte le tabelle congiunte possibili con un solo parametro. Quali valori sono ammessi, e a che cosa corrispondono gli estremi?
>>> soluzione
**Il parametro.** Sia $t=P(X=1,Y=1)$. I margini obbligano le altre caselle: $P(1,0)=P(0,1)=\tfrac12-t$ e $P(0,0)=t$.
---
**I limiti.** Tutte le caselle devono essere positive o nulle: $0\le t\le\tfrac12$.
---
**Gli estremi.** $t=\tfrac12$: sempre uguali. $t=0$: sempre opposte. $t=\tfrac14$: indipendenti.
---
**La lettura.** I margini lasciano libero un numero, e quel numero misura il legame.
:::

## Hai capito? {#domande}

::: domanda Limiti dell'informazione marginale
Conosci le distribuzioni di $X$ e di $Y$, separatamente. Che cosa puoi ricavare?
( ) La tabella congiunta. | Molte tabelle hanno gli stessi margini.
(x) $E(X+Y)$. | La media della somma usa soltanto i margini, qualunque sia il legame.
( ) Se sono indipendenti. | L'indipendenza si legge nelle caselle.
:::

::: domanda Prestazione eccezionale e stagione successiva
Un atleta ha una stagione straordinaria e quella dopo è buona, meno della precedente. La spiegazione più semplice?
( ) La fama lo ha distratto. | È possibile, e per sostenerlo serve un confronto con atleti che hanno avuto stagioni simili.
( ) È in declino. | Un declino si vede su molte stagioni.
(x) Una stagione straordinaria contiene anche fortuna, che si ripete raramente. | È il ritorno verso la media, atteso con ogni correlazione minore di uno.
:::

::: domanda Indipendenza dalle righe normalizzate
In una tabella congiunta tutte le righe, divise per il proprio margine, sono identiche. Che cosa significa?
(x) Conoscere $X$ è inutile per prevedere $Y$. | La legge condizionata è la stessa per ogni $x$: le variabili sono indipendenti.
( ) $X$ e $Y$ hanno la stessa legge. | Le due leggi possono essere diversissime.
( ) $Y$ è costante. | Ogni riga può avere più valori diversi da zero.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La legge congiunta contiene i margini, e i margini perdono il legame.
- Condizionare è prendere una riga o una colonna e riportarla a somma uno.
- Con un legame imperfetto un valore estremo ne annuncia uno meno estremo.
- La media di $Y$ è la media, pesata, delle medie condizionate.
:::

**Prima di questa lezione**: [Variabili aleatorie e valore atteso](unit:variabili-discrete-1).

**Dopo questa lezione**: [Covarianza e indipendenza](unit:variabili-congiunte-2).

**Per approfondire**: D. Kahneman, *Pensieri lenti e veloci*, il capitolo sulla regressione verso la media; J. K. Blitzstein e J. Hwang, *Introduction to Probability*, il capitolo 7.
