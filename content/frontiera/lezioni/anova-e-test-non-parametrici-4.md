---
unit: anova-e-test-non-parametrici-4
titolo: Test basati sui ranghi
sottotitolo: Che cosa resta di un test quando dei numeri si conserva solo il posto in fila
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Effetto di un valore anomalo sul test $t$
Due gruppi di cinque misure: $3{,}1;\ 4{,}2;\ 5{,}0;\ 6{,}4;\ 7{,}7$ e $5{,}6;\ 6{,}9;\ 8{,}1;\ 9{,}3;\ 12$. Il secondo è più alto, e il test di Student dà $p=0{,}055$. Se l'ultimo valore fosse $60$ al posto di $12$ la differenza fra le medie sarebbe molto più grande, e il $p$ di Student salirebbe a $0{,}29$. Un indizio in più a favore ha indebolito la conclusione. Perché?
:::

Il valore lontano sposta la media, e gonfia ancora di più la deviazione. Il test lo interpreta come rumore. Chi guardasse soltanto l'ordine vedrebbe la stessa cosa nei due casi: il numero più grande sta nel secondo gruppo, quanto grande è irrilevante.

## L'idea in parole {#idea}

::: idea Una gara in cui conta l'arrivo
In una corsa campestre fra due squadre si sommano i posti d'arrivo dei corridori, e i distacchi restano fuori dal conto. Chi si perde nel bosco e arriva dopo un'ora prende l'ultimo posto, come se fosse arrivato un minuto dopo il penultimo. La squadra più forte occupa i posti bassi. Se le squadre sono pari, i posti sono distribuiti come da un sorteggio, e un sorteggio si sa contare.
:::

L'analogia ha due limiti.

- Nella corsa il regolamento decide che contano i posti. Nei dati lo decide chi analizza, e rinuncia a sapere di quanto un gruppo supera l'altro nelle unità originali.
- Due corridori raramente arrivano insieme. Nei dati arrotondati le parità sono comuni, e si dà a tutti la media dei posti occupati.

## L'esperimento guidato {#esperimento}

::: previsione Invarianza dei ranghi
Si sostituiscono i valori con i loro posti in fila, da $1$ a $10$, e si confrontano le somme dei posti dei due gruppi. Passando dall'ultimo valore $12$ a $60$, il $p$ del test sui posti
(x) resta identico.
( ) scende, perché la differenza è più grande.
( ) sale come quello di Student.
( ) diventa impossibile da calcolare.
>>> esito
Resta $0{,}056$. Il valore occupa il decimo posto in entrambi i casi. Con dati puliti il test sui posti dà quasi lo stesso risultato di Student, e un valore impazzito lo lascia indifferente.
:::

::: laboratorio varianza
{"vista":"posti","gruppi":[[3.1,4.2,5,6.4,7.7],[5.6,6.9,8.1,9.3,12]],"nomi":["A","B"],"estremo":null,"massimo":60}
---
Allontana il valore più grande e confronta i due $p$. Poi riportalo indietro fino a superare gli altri uno alla volta: quando cambiano i posti? Conta le coppie, una da A e una da B, in cui vince A.
:::

## Il formalismo {#formalismo}

Il **rango** di un dato è il suo posto nella fila di tutti i dati, dal più piccolo; chi è alla pari riceve la media dei posti occupati.

::: definizione Test di Mann e Whitney
Dati due gruppi di $n$ e $m$ osservazioni, $U$ è il numero di coppie, una per gruppo, in cui vince il primo; le parità valgono mezzo. Con $R$ la somma dei ranghi del primo gruppo, $U=R-\tfrac{n(n+1)}2$. Se le due popolazioni sono uguali, tutte le $\binom{n+m}n$ disposizioni dei posti sono equiprobabili.
:::

::: lettura Dai valori ai posti
{"w":430,"h":200,"items":[{"t":"line","p":[24,48,414,48],"c":"muted","w":1.6},{"t":"line","p":[24,150,414,150],"c":"muted","w":1.6},{"t":"text","p":[24,24],"s":"i valori","size":14,"c":"muted","a":"start"},{"t":"text","p":[24,192],"s":"i posti","size":14,"c":"muted","a":"start"},{"t":"line","p":[69.4,54,42.0,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[69.4,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[42.0,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[42.0,172],"s":"1","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[91.2,54,81.5,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[91.2,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[81.5,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[81.5,172],"s":"2","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[107.0,54,121.0,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[107.0,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[121.0,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[121.0,172],"s":"3","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[118.9,54,160.5,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[118.9,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[160.5,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[160.5,172],"s":"4","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[134.7,54,200.0,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[134.7,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[200.0,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[200.0,172],"s":"5","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[144.6,54,239.5,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[144.6,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[239.5,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[239.5,172],"s":"6","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[160.5,54,279.0,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[160.5,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[279.0,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[279.0,172],"s":"7","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[168.4,54,318.5,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[168.4,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[318.5,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[318.5,172],"s":"8","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[192.1,54,358.0,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[192.1,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[358.0,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[358.0,172],"s":"9","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[404.0,54,397.5,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[404.0,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[397.5,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[397.5,172],"s":"10","size":14.5,"c":"force2","parte":"b"},{"t":"text","p":[404.0,32],"s":"20","size":15,"c":"force2","parte":"b"}]}
---
$$U=\parte{a}{(1+2+3+5+7)}-\frac{5\cdot 6}2=3\qquad\frac U{\parte{a}{5}\cdot\parte{b}{5}}=0{,}12$$

[a] $\text{primo gruppo}$ : posti $1,2,3,5,7$: vince $3$ coppie su $25$
[b] $\text{secondo gruppo}$ : posti $4,6,8,9,10$; il valore $20$ è soltanto il decimo
:::

Per gruppi grandi $U$ è quasi normale, con media $\tfrac{nm}2$ e varianza $\tfrac{nm(n+m+1)}{12}$. La quota $\tfrac U{nm}$ è una misura dell'effetto facile da leggere: la probabilità che un dato del primo gruppo superi uno del secondo.

| Con i valori | Con i ranghi |
|---|---|
| Student, due gruppi | Mann e Whitney |
| Student, coppie | Wilcoxon: ranghi delle differenze senza segno, poi si sommano quelli delle positive |
| analisi della varianza | Kruskal e Wallis |
| correlazione | Spearman: la correlazione fra i ranghi |

**Quanto costa rinunciare ai valori.** Meno di quanto sembri. Per dati a campana il test sui ranghi ha un'efficienza di $\tfrac3\pi\approx 0{,}955$: servono $105$ dati dove Student ne vuole $100$. Per dati con code pesanti conviene di molto, e in nessun caso l'efficienza scende sotto $0{,}864$.

**Che cosa verifica.** «Le due popolazioni sono uguali.» Se una differisce soltanto per uno spostamento, il test riguarda anche le mediane. Se le forme sono diverse può segnalare una differenza anche con mediane uguali.

::: approfondimento Frank Wilcoxon
Frank Wilcoxon era un chimico e provava insetticidi e fungicidi per un'azienda americana. Doveva confrontare trattamenti a decine, e i calcoli di Student a mano erano lunghi. Nel $1945$ propose in quattro pagine di sostituire i numeri con i loro posti e di sommare quelli: bastavano una matita e una tabellina. Era convinto di avere trovato una scorciatoia un po' rozza. Due anni dopo Henry Mann e il suo allievo Donald Whitney studiarono la stessa idea con gli strumenti della matematica, e negli anni seguenti si scoprì che la scorciatoia perde pochissimo quando Student è al suo meglio, e lo supera spesso quando è in difficoltà.
:::

## Le dimostrazioni {#dimostrazione}

**La legge di $U$ è la stessa per tutti i dati.** Se le $N=n+m$ osservazioni sono indipendenti e con la stessa legge continua, ogni ordine è ugualmente probabile, per simmetria. Quindi l'insieme dei posti del primo gruppo è un sottoinsieme di $n$ elementi fra $N$ scelto a caso, qualunque sia la legge dei dati. $\square$

**Media e varianza.** Un posto preso a caso ha media $\tfrac{N+1}2$ e varianza $\tfrac{N^2-1}{12}$. La somma $R$ di $n$ posti estratti senza ripetizione ha media $\tfrac{n(N+1)}2$, e varianza $n\cdot\tfrac{N^2-1}{12}\cdot\tfrac{N-n}{N-1}=\tfrac{nm(N+1)}{12}$. Sottraendo $\tfrac{n(n+1)}2$ la media diventa $\tfrac{n(N+1)}2-\tfrac{n(n+1)}2=\tfrac{nm}2$. $\square$

**Perché $R$ conta le coppie vinte.** Il posto di un dato del primo gruppo è uno, più i compagni che supera, più gli avversari che supera. Sommando sui dati del primo gruppo, i primi due pezzi danno $1+2+\dots+n$, il terzo $U$. $\square$

## Esempi svolti {#esempi}

::: esempio Applicazione del test di Mann e Whitney
Eseguire il test di Mann e Whitney sui due gruppi del problema, contando le disposizioni.

**Le coppie.** $6{,}4$ batte $5{,}6$; $7{,}7$ batte $5{,}6$ e $6{,}9$; gli altri tre valori di A perdono sempre. $U=3$ su $25$.

**Le disposizioni.** Sono $\binom{10}5=252$. Quelle con $U=0,1,2,3$ sono $1,1,2,3$: in tutto $7$.

**Il valore p.** Con le due code $\tfrac{14}{252}\approx 0{,}056$.
:::

::: esempio Test dei ranghi con segno
Le quindici differenze di Darwin avevano $p=0{,}050$ con Student e $0{,}007$ con i soli segni. Che cosa dice il test di Wilcoxon?

**I ranghi.** Si ordinano le differenze senza segno. Le due negative, $-6{,}0$ e $-8{,}375$, occupano i posti $10$ e $14$: somma $24$. Le positive hanno il resto, $120-24=96$.

**Il valore p.** Fra i $2^{15}$ modi di assegnare i segni, quelli almeno così sbilanciati danno $p\approx 0{,}041$.

**La lettura.** I segni ignorano che le due sconfitte sono fra le più grandi; Student le sente per intero; i ranghi stanno in mezzo. Scegliere il test dopo avere visto i tre $p$ sarebbe barare.
:::

Il programma elenca le $252$ disposizioni, e poi prova che un valore estremo lascia fermo il risultato.

```python Contare le coppie vinte
from itertools import combinations

def vinte(a, b):
    return sum((x > y) + (x == y) / 2 for x in a for y in b)

def esatto(a, b):
    tutti, n = a + b, len(a)
    centro = n * len(b) / 2
    visto = abs(vinte(a, b) - centro)
    casi = estremi = 0
    for s in combinations(range(len(tutti)), n):
        p = [tutti[i] for i in s]
        q = [tutti[i] for i in range(len(tutti)) if i not in s]
        casi += 1
        estremi += abs(vinte(p, q) - centro) >= visto
    return vinte(a, b), estremi, casi, round(estremi / casi, 3)

A = [3.1, 4.2, 5.0, 6.4, 7.7]
print(esatto(A, [5.6, 6.9, 8.1, 9.3, 12]))
print(esatto(A, [5.6, 6.9, 8.1, 9.3, 60]))
print(esatto([1, 2, 3], [4, 5, 6]))
>>> uscita
(3.0, 14, 252, 0.056)
(3.0, 14, 252, 0.056)
(0.0, 2, 20, 0.1)
```

L'ultima riga mostra il limite dei campioni minuscoli: con tre contro tre anche la separazione perfetta ha $p=0{,}1$.

## Gli errori tipici {#errori}

::: errore Test sui ranghi con dati non validi
I ranghi difendono dai valori lontani e dalle forme strane. Osservazioni legate fra loro o gruppi scelti male li ingannano quanto Student.
:::

::: errore Valore $p$ senza misura dell'effetto
Un test sui ranghi tace sulla grandezza dell'effetto. Accanto si scrivono le mediane, la differenza tipica e la quota di coppie vinte.
:::

::: errore Assenza completa di ipotesi presunta
Cade l'ipotesi della campana. Restano l'indipendenza dei dati e, per parlare di mediane, che le due forme siano simili.
:::

## Esercizi {#esercizi}

::: esercizio Assegnazione dei ranghi con parità [base]
Assegna i ranghi a $3;\ 5;\ 5;\ 8;\ 1$. Quanto fa la loro somma, e perché resta la stessa anche con le parità?
>>> soluzione
**I ranghi.** $2;\ 3{,}5;\ 3{,}5;\ 5;\ 1$.
---
**La somma.** $15=\tfrac{5\cdot6}2$. Dare a due dati la media dei posti $3$ e $4$ conserva la loro somma.
:::

::: esercizio Calcolo della statistica $U$ [base]
Per $A=\{2,4,5\}$ e $B=\{1,3,6\}$ calcola $U$ contando le coppie e poi con la formula dei ranghi. Quale quota di coppie vince A?
>>> soluzione
**Le coppie.** $2$ batte $1$; $4$ batte $1$ e $3$; $5$ batte $1$ e $3$: $U=5$.
---
**I ranghi.** I posti di A sono $2,4,5$: $11-6=5$.
---
**La quota.** $\tfrac59\approx 0{,}56$: quasi pari.
:::

::: esercizio Valore $p$ minimo raggiungibile [medio]
Calcola il minimo $p$ a due code per $3$ contro $3$, $4$ contro $4$ e $5$ contro $5$. Da quale numero un esperimento può arrivare sotto $0{,}05$? E sotto $0{,}01$?
>>> soluzione
**I minimi.** $\tfrac2{20}=0{,}10$; $\tfrac2{70}\approx 0{,}029$; $\tfrac2{252}\approx 0{,}0079$.
---
**Le risposte.** Da quattro per gruppo, e da cinque.
:::

::: esercizio Test di Wilcoxon su sei differenze [medio]
Le differenze di sei coppie sono $1{,}2;\ -0{,}4;\ 2{,}1;\ 0{,}9;\ 3{,}0;\ 0{,}7$. Esegui il test di Wilcoxon contando i segni possibili.
>>> soluzione
**I ranghi.** In valore assoluto: $0{,}4\to1$, $0{,}7\to2$, $0{,}9\to3$, $1{,}2\to4$, $2{,}1\to5$, $3{,}0\to6$. La somma delle negative è $1$.
---
**I casi.** Fra i $64$ modi di scegliere i segni, la somma delle negative è al massimo $1$ in due: nessuna negativa, oppure soltanto la più piccola.
---
**Il valore p.** $\tfrac{2\cdot 2}{64}\approx 0{,}063$.
:::

::: esercizio Coefficiente di Spearman [avanzato]
Senza parità mostra che la correlazione fra due liste di ranghi è $1-\dfrac{6\sum d_i^2}{n(n^2-1)}$, con $d_i$ la differenza dei posti. Calcolala per gli ordini $1,2,3,4,5$ e $2,1,4,3,5$.
>>> soluzione
**La base.** Le due liste contengono gli stessi numeri da $1$ a $n$, quindi hanno la stessa media e la stessa somma di scarti al quadrato, $S=\tfrac{n(n^2-1)}{12}$.
---
**Le differenze.** Con $u_i$ e $v_i$ gli scarti dalla media, $\sum d_i^2=\sum(u_i-v_i)^2=2S-2\sum u_iv_i$.
---
**La correlazione.** $\tfrac{\sum u_iv_i}S=1-\tfrac{\sum d_i^2}{2S}$, che è la formula.
---
**L'esempio.** $\sum d_i^2=1+1+1+1+0=4$: $1-\tfrac{24}{120}=0{,}8$.
:::

## Hai capito? {#domande}

::: domanda Situazioni favorevoli ai ranghi
In quale situazione il test sui ranghi è nettamente preferibile a quello di Student?
( ) Due gruppi di tre osservazioni. | Con tre contro tre i ranghi non possono scendere sotto $0{,}1$.
(x) Quindici tempi di attesa per gruppo, con qualche valore enorme. | I valori enormi gonfiano la deviazione e lasciano fermi i posti.
( ) Mille misure quasi normali per gruppo. | I due test darebbero la stessa risposta, e le medie si raccontano meglio.
:::

::: domanda Dati ordinali
I clienti rispondono «scarso, discreto, buono, ottimo». Perché i ranghi sono adatti?
( ) Le risposte sono parole, e con le parole ogni calcolo è vietato. | Si possono contare e, qui, ordinare.
( ) Perché mancano parità. | Con quattro risposte le parità sono moltissime, e la formula le corregge.
(x) Le risposte hanno un ordine, e nessuno sa se il passo da discreto a buono vale quanto quello da buono a ottimo. | I ranghi usano soltanto ciò che si sa.
:::

::: domanda Trasformazioni monotone e ranghi
Si prende il logaritmo di tutti i dati, positivi. Che cosa succede a $U$ e al $t$ di Student?
(x) $U$ resta uguale, $t$ cambia. | Il logaritmo cresce e conserva l'ordine; le distanze cambiano.
( ) Restano uguali entrambi. | Medie e deviazioni dei logaritmi sono altre.
( ) Cambiano entrambi. | L'ordine resta quello, e con lui $U$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Sostituendo i valori con i posti, un dato lontano conta quanto l'ultimo della fila.
- Se i gruppi sono uguali tutte le disposizioni sono equiprobabili, e $p$ si ottiene contando.
- Si perde pochissimo con dati a campana e si guadagna con code pesanti.
- La quota di coppie vinte dice quanto è grande l'effetto.
:::

**Prima di questa lezione**: [Confronti, blocchi, interazioni](unit:anova-e-test-non-parametrici-3); [Quantili, scarti, asimmetria](unit:statistica-descrittiva-2).

**Dopo questa lezione**: [Scomposizione di una serie](unit:serie-temporali-1).

**Per approfondire**: F. Wilcoxon, «Individual Comparisons by Ranking Methods», *Biometrics Bulletin*, 1945; M. Hollander, D. A. Wolfe ed E. Chicken, *Nonparametric Statistical Methods*, i capitoli 3 e 4.
