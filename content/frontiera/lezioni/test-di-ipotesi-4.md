---
unit: test-di-ipotesi-4
titolo: Confronti multipli
sottotitolo: Perché tante scoperte pubblicate svaniscono, e come difendersi
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Falsi positivi in venti prove
Un gruppo prova se una spezia protegge dal raffreddore. Ne prova venti, una per esperimento, con soglia $0{,}05$. Diciannove risultati sono deludenti. Uno, il cardamomo, dà $p=0{,}03$. Il comunicato dice: «Il cardamomo previene il raffreddore, risultato significativo». Che cosa manca nel comunicato?
:::

Mancano le altre diciannove. Se nessuna spezia servisse a niente, un risultato con $p<0{,}05$ uscirebbe comunque una volta su venti prove, in media. Il test del cardamomo è corretto, e la sua lettura sbagliata: la soglia era tarata per una domanda sola.

## L'idea in parole {#idea}

::: idea Più biglietti, più vincite
Ogni test senza effetto è un biglietto di una lotteria con il $5\%$ di vincita, e la vincita si chiama «significativo». Chi compra venti biglietti ne vince almeno uno quasi due volte su tre. Mostrare soltanto il biglietto vincente, senza dire quanti ne sono stati comprati, è il trucco più comune e spesso il più innocente della statistica.
:::

Un arciere che tira contro un muro e poi disegna il bersaglio attorno alla freccia fa sempre centro. Il merito si misura disegnando il bersaglio prima.

L'analogia ha due limiti.

- L'arciere sa di barare. Chi analizza dati compra biglietti senza accorgersene: toglie un caso strano, divide per età, prova un'altra misura.
- Un bersaglio disegnato dopo è inutile. Un'ipotesi nata dai dati è preziosa, purché la si metta alla prova con dati nuovi.

## L'esperimento guidato {#esperimento}

::: previsione Scoperte vere fra cento ipotesi
Si provano cento ipotesi. In dieci l'effetto esiste, e il test lo vede $85$ volte su $100$. Con la soglia $0{,}05$, quante delle ipotesi dichiarate saranno falsi allarmi, più o meno?
( ) Il $5\%$
(x) Circa un terzo.
( ) Circa il $90\%$.
( ) Nessuna, se il test è corretto.
>>> esito
Delle novanta senza effetto il $5\%$ supera la soglia: $4{,}5$. Delle dieci vere se ne trovano $8{,}5$. In tutto $13$ dichiarate, di cui circa un terzo false. Il $5\%$ è la quota di falsi allarmi fra le ipotesi senza effetto; la quota fra quelle dichiarate è un'altra cosa, ed è quella che interessa a chi legge.
:::

::: laboratorio verifica
{"vista":"molte","quanti":100,"veri":10,"effetto":0.6,"n":25,"regola":"nessuna","seme":1}
---
Ogni casella è un'ipotesi. Ripeti più volte le cento prove con la soglia semplice e conta i falsi allarmi. Poi prova le tre regole: quale li elimina quasi tutti, e quanti effetti veri perde? Infine porta a zero le ipotesi vere.
:::

Con zero ipotesi vere la soglia semplice continua a dichiarare cinque scoperte su cento, tutte false. La regola di Bonferroni tace quasi sempre. Quella di Benjamini e Hochberg sta in mezzo: accetta qualche falso allarme in cambio di molte scoperte in più.

## Il formalismo {#formalismo}

Con $m$ test indipendenti senza alcun effetto, la probabilità di almeno un falso allarme è $1-(1-\alpha)^m$: $64\%$ con $m=20$, $99{,}4\%$ con $m=100$.

::: definizione Errore di famiglia e quota di false scoperte
**Errore di famiglia**: la probabilità di anche un solo falso allarme fra gli $m$ test. **Quota di false scoperte**: il valore atteso del rapporto fra falsi allarmi e ipotesi dichiarate.
:::

Si ordinano i valori: $p_{(1)}\le p_{(2)}\le\dots\le p_{(m)}$.

| Regola | Che cosa dichiara | Garanzia |
|---|---|---|
| Bonferroni | i $p\le\tfrac\alpha m$ | errore di famiglia |
| Holm | dal più piccolo, finché $p_{(k)}\le\tfrac\alpha{m-k+1}$ | errore di famiglia |
| Benjamini e Hochberg | tutti fino all'ultimo $k$ con $p_{(k)}\le\tfrac{k\,\alpha}m$ | quota di false scoperte |

Holm garantisce quanto Bonferroni e dichiara sempre almeno altrettanto. La prima famiglia di regole conviene quando un solo errore è grave, la seconda quando le ipotesi dichiarate saranno ricontrollate.

**Quanto credere a una scoperta.** Se una quota $\pi$ delle ipotesi provate è vera, fra quelle dichiarate sono vere

$$\frac{\pi\,(1-\beta)}{\pi\,(1-\beta)+(1-\pi)\,\alpha}.$$

::: lettura Mille ipotesi
{"w":430,"h":196,"items":[{"t":"rect","vuoto":true,"p":[24,30,62,130],"c":"force3","parte":"v"},{"t":"rect","p":[24,56,62,104],"c":"force3","parte":"d"},{"t":"rect","vuoto":true,"p":[96,30,310,130],"c":"muted","parte":"f"},{"t":"rect","p":[96,153.5,310,6.5],"c":"force2","parte":"a"},{"t":"text","p":[55,20],"s":"100 veri","size":15,"c":"force3","parte":"v"},{"t":"text","p":[251,20],"s":"900 inesistenti","size":15,"c":"muted","parte":"f"},{"t":"text","p":[24,184],"s":"80 dichiarati","size":15,"c":"force3","a":"start","parte":"d"},{"t":"text","p":[406,184],"s":"45 falsi allarmi","size":15,"c":"force2","a":"end","parte":"a"}]}
---
$$\frac{\parte{d}{80}}{\parte{d}{80}+\parte{a}{45}}=0{,}64$$

[v] $\pi=0{,}1$ : cento ipotesi su mille sono vere
[d] $100\cdot 0{,}8$ : quelle vere che il test vede, con potenza $80\%$
[f] $1-\pi=0{,}9$ : novecento ipotesi senza effetto
[a] $900\cdot 0{,}05$ : quelle che superano la soglia per caso
:::

Con potenza $20\%$ la quota scende a $0{,}31$: due scoperte su tre sono false, e ogni singolo test è stato eseguito correttamente. È il teorema di Bayes, con la potenza al posto della sensibilità di un esame.

**Sbirciare.** Guardare i dati ogni dieci osservazioni e fermarsi al primo $p<0{,}05$ moltiplica i biglietti. Con cento osservazioni in tutto, i falsi allarmi passano dal $5\%$ al $20\%$; guardando dopo ogni osservazione superano il $35\%$.

::: approfondimento Attivazione cerebrale di un salmone
Nel $2009$ un gruppo di ricercatori americani mise in un apparecchio per la risonanza magnetica un salmone atlantico intero, comprato al mercato e morto. Gli mostrò fotografie di persone in varie situazioni, con la richiesta di indovinare che cosa provassero. L'analisi divide il cervello in migliaia di cubetti ed esegue un test per ognuno. Senza correzioni comparve una piccola zona «attiva» nel cervello del salmone. Con le correzioni per i test multipli sparì tutto. Lo scherzo era serio: in quegli anni molti studi sul cervello pubblicavano risultati privi di correzione. Gli autori vinsero un premio Ig Nobel, e la correzione è diventata la norma.
:::

## Le dimostrazioni {#dimostrazione}

**Bonferroni.** Sia $m_0\le m$ il numero di ipotesi senza effetto. Ognuna supera $\tfrac\alpha m$ con probabilità al massimo $\tfrac\alpha m$. La probabilità di un'unione è al massimo la somma: $m_0\cdot\tfrac\alpha m\le\alpha$. L'indipendenza è superflua. $\square$

**Holm.** Sia $k$ il posto, nell'ordine, della prima ipotesi senza effetto. Prima di lei ci sono $k-1$ ipotesi con effetto, quindi $k-1\le m-m_0$ e la sua soglia è $\tfrac\alpha{m-k+1}\le\tfrac\alpha{m_0}$. Per avere un falso allarme il più piccolo dei $p$ senza effetto deve stare sotto $\tfrac\alpha{m_0}$, e questo ha probabilità al massimo $m_0\cdot\tfrac\alpha{m_0}=\alpha$. $\square$

**Benjamini e Hochberg, con test indipendenti.** Sia $R$ il numero di ipotesi dichiarate e $i$ una senza effetto. Se $i$ è dichiarata, $R$ è uguale al numero $R_i$ che si otterrebbe mettendo $p_i=0$, e $R_i$ dipende soltanto dagli altri $p$. Quindi

$$E\left(\frac{\mathbf 1(i\ \text{dichiarata})}R\right)=\sum_{k=1}^m\frac1k\,P\Big(p_i\le\frac{k\alpha}m\Big)P(R_i=k)=\sum_{k=1}^m\frac1k\cdot\frac{k\alpha}m\,P(R_i=k)=\frac\alpha m.$$

Sommando sulle $m_0$ ipotesi senza effetto si ottiene $\tfrac{m_0}m\,\alpha\le\alpha$. $\square$

## Esempi svolti {#esempi}

::: esempio Bonferroni, Holm, Benjamini-Hochberg
Dieci test danno $p$ uguali a $0{,}001$; $0{,}008$; $0{,}012$; $0{,}030$; $0{,}040$; $0{,}20$; $0{,}35$; $0{,}50$; $0{,}70$; $0{,}90$. Quali si dichiarano con $\alpha=0{,}05$?

**Senza correzione.** I primi cinque.

**Bonferroni.** La soglia è $0{,}005$: soltanto il primo.

**Holm.** $0{,}001\le 0{,}005$; poi $0{,}008\le\tfrac{0{,}05}9\approx 0{,}0056$ è falso: ci si ferma a uno.

**Benjamini e Hochberg.** Le soglie sono $0{,}005;\ 0{,}010;\ 0{,}015;\ 0{,}020;\dots$ L'ultimo posto in regola è il terzo: se ne dichiarano tre.
:::

::: esempio Risultati attesi per caso in uno studio
Uno studio elenca cento confronti previsti e tredici con $p<0{,}05$. Un secondo studio elenca un solo confronto, con $p=0{,}04$, e nella nota si legge: «sono state esplorate anche altre misure». Quale è più informativo?

**Il primo.** Se non ci fosse niente se ne attendevano cinque. Tredici sono molti di più: $P(X\ge 13)\approx 0{,}0015$ per una binomiale. Una parte è quasi certamente vera, e una regola aiuta a dire quale.

**Il secondo.** Il numero dei biglietti è ignoto, e $0{,}04$ smette di avere un significato calcolabile.
:::

Il programma misura quanto costa sbirciare, su esperimenti in cui l'effetto manca del tutto.

```python Il prezzo di sbirciare
import random
from math import sqrt

random.seed(8)

def allarmi(n, ogni, prove=4000):
    presi = 0
    for _ in range(prove):
        s = 0.0
        for i in range(1, n + 1):
            s += random.gauss(0, 1)
            if i % ogni == 0 and abs(s) / sqrt(i) > 1.96:
                presi += 1
                break
    return presi / prove

for ogni in (100, 50, 20, 10, 5):
    print("uno sguardo ogni", ogni, f"{allarmi(100, ogni):.2f}")
>>> uscita
uno sguardo ogni 100 0.05
uno sguardo ogni 50 0.08
uno sguardo ogni 20 0.15
uno sguardo ogni 10 0.19
uno sguardo ogni 5 0.25
```

Un solo sguardo finale mantiene il $5\%$ promesso. Chi vuole guardare durante la raccolta può farlo onestamente con soglie più severe a ogni controllo, stabilite prima: è la prassi negli studi clinici.

## Gli errori tipici {#errori}

::: errore Pubblicazione dei soli test riusciti
Il numero dei tentativi fa parte del risultato. Un rapporto dice quante misure, quanti gruppi e quante esclusioni sono state provate.
:::

::: errore Conferma sui dati che hanno suggerito l'ipotesi
Un andamento curioso trovato esplorando supererà quasi certamente il test sugli stessi dati: è stato scelto per quello. Si divide il campione, oppure se ne raccoglie un altro.
:::

::: errore Estensione eccessiva della correzione
La famiglia da correggere è l'insieme delle domande a cui si risponde insieme. Mettervi ogni test mai eseguito porta soglie impossibili e fa sparire anche gli effetti veri. La scelta va dichiarata e motivata.
:::

## Esercizi {#esercizi}

::: esercizio Probabilità di un falso positivo su $14$ domande [base]
Un questionario confronta due gruppi su $14$ domande indipendenti, con $\alpha=0{,}05$. Se i gruppi sono uguali in tutto, con quale probabilità si trova almeno una differenza «significativa»? Quale soglia userebbe Bonferroni?
>>> soluzione
**La probabilità.** $1-0{,}95^{14}\approx 0{,}51$: più probabile che no.
---
**La soglia.** $\tfrac{0{,}05}{14}\approx 0{,}0036$.
:::

::: esercizio Applicazione di tre correzioni [base]
Applica le tre regole, con $\alpha=0{,}05$, a $0{,}003;\ 0{,}012;\ 0{,}021;\ 0{,}040;\ 0{,}30$.
>>> soluzione
**Bonferroni.** Soglia $0{,}01$: una sola.
---
**Holm.** $0{,}003\le 0{,}01$; $0{,}012\le 0{,}0125$; $0{,}021\le 0{,}0167$ è falso: due.
---
**Benjamini e Hochberg.** Soglie $0{,}01;\ 0{,}02;\ 0{,}03;\ 0{,}04;\ 0{,}05$. La quarta è rispettata, con l'uguale: quattro.
:::

::: esercizio Quota di risultati veri in un campo nuovo [medio]
In un campo nuovo una ipotesi su venti è vera e la potenza è $50\%$. Con $\alpha=0{,}05$, quale quota delle scoperte è vera? E con $\alpha=0{,}005$, se la potenza scende al $20\%$?
>>> soluzione
**Con $0{,}05$.** Su mille: $25$ vere trovate, $47{,}5$ falsi allarmi. $\tfrac{25}{72{,}5}\approx 0{,}34$.
---
**Con $0{,}005$.** $10$ vere e $4{,}75$ false: $\tfrac{10}{14{,}75}\approx 0{,}68$.
---
**La lettura.** Le scoperte sono più affidabili e molte di meno. Servono più dati per averne altrettante.
:::

::: esercizio Gradi di libertà dell'analista [medio]
Un analista può scegliere fra due misure, tre sottogruppi e due criteri per escludere i valori lontani. Quante analisi diverse ha a disposizione? Se fossero indipendenti e senza effetto, con quale probabilità almeno una avrebbe $p<0{,}05$? Il numero vero è più alto o più basso?
>>> soluzione
**Le analisi.** $2\cdot 3\cdot 2=12$.
---
**La probabilità.** $1-0{,}95^{12}\approx 0{,}46$.
---
**Il confronto.** Più bassa, perché le analisi usano in gran parte gli stessi dati e tendono ad andare d'accordo. Resta comunque ben sopra il $5\%$, anche per un analista che ne esegue una sola dopo aver guardato i dati per sceglierla.
:::

::: esercizio Correzione di Šidák [avanzato]
Con $m$ test indipendenti trova la soglia $\alpha'$ che rende l'errore di famiglia esattamente $\alpha$. Confrontala con $\tfrac\alpha m$ per $m=20$ e spiega quale delle due è valida anche quando i test sono legati.
>>> soluzione
**La soglia.** $1-(1-\alpha')^m=\alpha$ dà $\alpha'=1-(1-\alpha)^{1/m}$.
---
**Il confronto.** Con $m=20$: $0{,}00256$ contro $0{,}00250$. Per la disuguaglianza $(1-x)^m\ge 1-mx$ quella esatta è sempre un po' più generosa.
---
**La validità.** Bonferroni usa soltanto la disuguaglianza dell'unione e vale sempre. L'altra usa il prodotto delle probabilità, cioè l'indipendenza.
:::

## Hai capito? {#domande}

::: domanda Falsi allarmi in un anno di controlli
Un tecnico prova ogni giorno per un anno se una macchina è fuori taratura, con $\alpha=0{,}01$. La macchina è perfetta. Che cosa ti aspetti?
(x) Tre o quattro allarmi nell'anno. | $365\cdot 0{,}01\approx 3{,}7$, tutti falsi.
( ) Un allarme ogni cento anni. | È una volta ogni cento prove.
( ) Nessun allarme: la soglia è severa. | Severa per un giorno, e i giorni sono trecentosessantacinque.
:::

::: domanda Scelta fra due garanzie
Uno studio esamina ventimila geni per sceglierne un centinaio da studiare in laboratorio, uno per uno. Quale regola è adatta?
(x) Benjamini e Hochberg. | Qualche falso allarme è accettabile, purché la quota sia sotto controllo.
( ) Nessuna, perché si ricontrolla tutto. | Con $\alpha=0{,}05$ passerebbero mille geni per puro caso.
( ) Bonferroni, perché i test sono molti. | Eliminerebbe quasi tutti i geni interessanti per evitare anche un solo errore.
:::

::: domanda Raccolta interrotta in base al risultato
Un collega dice: «A $60$ osservazioni $p$ era $0{,}08$, ne ho aggiunte $20$ ed è diventato $0{,}04$». Qual è il problema?
(x) Il campione è cresciuto perché il primo risultato non bastava. | Sono due biglietti: i falsi allarmi superano il $5\%$ dichiarato.
( ) Nessuno: più dati migliorano sempre il test. | Lo migliorano quando la decisione di raccoglierli è indipendente dal risultato.
( ) Ottanta osservazioni sono poche. | Il numero va bene o male secondo l'effetto cercato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una soglia al $5\%$ vale per una domanda sola; con molte domande i falsi allarmi si accumulano.
- Bonferroni e Holm evitano ogni errore di famiglia; Benjamini e Hochberg controllano la quota di false scoperte.
- Quanto una scoperta è credibile dipende da quante ipotesi erano plausibili e dalla potenza.
- Analisi, soglie e momento di fermarsi si decidono prima di guardare.
:::

**Prima di questa lezione**: [Scelta del test](unit:test-di-ipotesi-3); [Probabilità condizionata e teorema di Bayes](unit:probabilita-e-teorema-di-bayes-1).

**Dopo questa lezione**: [Regressione lineare semplice](unit:regressione-1).

**Per approfondire**: Y. Benjamini e Y. Hochberg, «Controlling the False Discovery Rate», *Journal of the Royal Statistical Society B*, 1995; J. P. A. Ioannidis, «Why Most Published Research Findings Are False», *PLoS Medicine*, 2005.
