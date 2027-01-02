---
unit: impostazione-e-validazione-1
titolo: Generalizzazione e sovradattamento
sottotitolo: Come si riconosce una macchina che ha imparato
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Memorizzazione e generalizzazione
Due studenti si preparano sugli stessi cinquanta esercizi risolti. Al controllo, sugli stessi cinquanta, il primo li fa tutti giusti e il secondo ne sbaglia sei. Chi dei due sceglieresti per risolvere l'esercizio cinquantuno?
:::

Con questi soli dati è impossibile dirlo. Il primo può aver capito tutto, oppure aver imparato a memoria le soluzioni. Per saperlo serve un esercizio che nessuno dei due ha visto. Una macchina che impara dai dati va giudicata nello stesso modo, e la sua memoria è molto migliore di quella di uno studente.

## L'idea in parole {#idea}

::: idea Tre pile di esercizi
Prima di cominciare si dividono i dati in tre pile. Sulla prima la macchina **impara**. Con la seconda si **sceglie** fra macchine diverse, come con le verifiche in corso d'anno. La terza resta in una busta chiusa e si apre una volta sola, alla fine: è l'**esame**.
:::

La macchina qui è una ricetta: riceve esempi e restituisce una regola. La regola prende un caso nuovo e dà una risposta: un numero, una categoria, una probabilità. Tutto il capitolo studia una domanda sola: quanto sbaglierà la regola sui casi che verranno?

L'analogia con la scuola ha due limiti.

- Uno studente si accorge di aver soltanto memorizzato. La macchina non dà alcun segnale, e il suo punteggio sui dati visti è ottimo.
- A scuola gli esercizi dell'esame somigliano a quelli del libro perché li scrive un insegnante. Nel mondo i casi futuri possono venire da un posto diverso, e nessuna busta chiusa protegge da questo.

## L'esperimento guidato {#esperimento}

::: previsione Errore e flessibilità del modello
Dodici punti seguono un'onda, con un poco di rumore. Su di loro si adatta un polinomio di grado $0$, poi $1$, $2$, fino a $11$. Che cosa succede agli errori sui dodici punti visti e su duecento punti nuovi?
( ) Scendono entrambi, sempre più lentamente.
(x) Il primo scende fino a zero, il secondo scende e poi risale.
( ) Scendono insieme e poi risalgono insieme.
( ) Il primo scende, il secondo resta costante.
>>> esito
Con dodici coefficienti la curva passa per tutti i dodici punti, rumore compreso. Fra un punto e l'altro si agita, e sui punti nuovi sbaglia migliaia di volte più della migliore.
:::

::: laboratorio validazione
{"vista":"gradi","scelte":[{"nome":"onda","curva":"onda","n":12,"rumore":0.25,"seme":2},{"nome":"gobba","curva":"gobba","n":12,"rumore":0.15,"seme":4},{"nome":"gradino","curva":"gradino","n":20,"rumore":0.2,"seme":3}],"grado":1}
---
Alza il grado un passo alla volta e guarda le due linee in basso. Poi, con il grado a $9$, aumenta i punti da $12$ a $60$: che cosa fa la curva agitata?
:::

Con dodici punti il grado $3$ sbaglia meno di tutti sui punti nuovi: $0{,}10$ in media, contro $1{,}09$ del grado $9$. Con sessanta punti il grado $9$ scende a $0{,}07$, quasi pari al grado $3$. La libertà giusta dipende da quanti dati si hanno: molti punti tengono ferma anche una curva flessibile.

## Il formalismo {#formalismo}

Gli esempi sono coppie $(x_i,y_i)$, estratte una per una, senza legami fra loro, dalla stessa popolazione $P$. Una **regola** $f$ dà la risposta $f(x)$. Una **perdita** $L(y,f(x))$ dice quanto costa sbagliare: $(y-f(x))^2$ per i numeri; $1$ se la categoria è sbagliata e $0$ se è giusta, per le classificazioni.

::: lettura Rischio vero e rischio visto
{"w":420,"h":234,"items":[{"t":"line","p":[44,44.0,400,44.0],"c":"muted","w":1},{"t":"text","p":[36,49.0],"s":"1","size":13.5,"c":"muted","a":"end"},{"t":"line","p":[44,106.0,400,106.0],"c":"muted","w":1},{"t":"text","p":[36,111.0],"s":"0,1","size":13.5,"c":"muted","a":"end"},{"t":"line","p":[44,168.0,400,168.0],"c":"muted","w":1},{"t":"text","p":[36,173.0],"s":"0,01","size":13.5,"c":"muted","a":"end"},{"t":"poly","pts":[[44,52.8],[82,76.5],[120,76.5],[158,120.4],[196,121.9],[234,134.9],[272,138.4],[310,148.0],[348,182.2],[386,187.2]],"c":"force","w":2.6,"parte":"s"},{"t":"circle","p":[44,52.8,4.5],"c":"force","parte":"s"},{"t":"circle","p":[82,76.5,4.5],"c":"force","parte":"s"},{"t":"circle","p":[120,76.5,4.5],"c":"force","parte":"s"},{"t":"circle","p":[158,120.4,4.5],"c":"force","parte":"s"},{"t":"circle","p":[196,121.9,4.5],"c":"force","parte":"s"},{"t":"circle","p":[234,134.9,4.5],"c":"force","parte":"s"},{"t":"circle","p":[272,138.4,4.5],"c":"force","parte":"s"},{"t":"circle","p":[310,148.0,4.5],"c":"force","parte":"s"},{"t":"circle","p":[348,182.2,4.5],"c":"force","parte":"s"},{"t":"circle","p":[386,187.2,4.5],"c":"force","parte":"s"},{"t":"poly","pts":[[44,58.2],[82,77.7],[120,77.8],[158,105.5],[196,103.5],[234,95.1],[272,87.7],[310,79.4],[348,57.4],[386,41.7]],"c":"force2","w":2.6,"parte":"v"},{"t":"circle","p":[44,58.2,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[82,77.7,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[120,77.8,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[158,105.5,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[196,103.5,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[234,95.1,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[272,87.7,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[310,79.4,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[348,57.4,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[386,41.7,4.5],"c":"force2","parte":"v"},{"t":"text","p":[44,206],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[82,206],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[120,206],"s":"2","size":13.5,"c":"muted"},{"t":"text","p":[158,206],"s":"3","size":13.5,"c":"muted"},{"t":"text","p":[196,206],"s":"4","size":13.5,"c":"muted"},{"t":"text","p":[234,206],"s":"5","size":13.5,"c":"muted"},{"t":"text","p":[272,206],"s":"6","size":13.5,"c":"muted"},{"t":"text","p":[310,206],"s":"7","size":13.5,"c":"muted"},{"t":"text","p":[348,206],"s":"8","size":13.5,"c":"muted"},{"t":"text","p":[386,206],"s":"9","size":13.5,"c":"muted"},{"t":"text","p":[222,226],"s":"grado del polinomio","size":14,"c":"muted"},{"t":"text","p":[340,36],"s":"punti nuovi","size":15.5,"c":"force2","a":"end","parte":"v"},{"t":"text","p":[234,158],"s":"punti visti","size":15.5,"c":"force","parte":"s"}]}
---
I dodici punti dell'onda, grado per grado. A ogni riga orizzontale, scendendo, l'errore diventa dieci volte più piccolo. I punti nuovi stimano il rischio vero.

$$R(f)=\parte{v}{E_P\,[L(y,f(x))]}\qquad \hat R(f)=\parte{s}{\frac1n\sum_{i=1}^nL(y_i,f(x_i))}$$

[v] rischio vero : l'errore medio su tutti i casi possibili, quello che interessa e che nessuno può calcolare
[s] rischio visto : l'errore medio sugli $n$ esempi a disposizione
:::

Scegliere la regola con il rischio visto più piccolo sembra naturale. È anche ciò che fanno i minimi quadrati. Il guaio è che la regola scelta e il metro con cui la si misura sono fatti con gli stessi numeri.

::: legge Stima del rischio su dati nuovi
Se $f$ è stata scelta senza guardare gli $m$ esempi della busta chiusa, il suo rischio visto su di loro ha media $R(f)$ e varianza $\tfrac{\operatorname{Var}(L)}m$. Per una classificazione con quota di errori $e$, l'errore standard della misura è $\sqrt{\tfrac{e(1-e)}m}$.
:::

Lo scarto fra i due rischi si chiama **sovradattamento** quando la regola va molto meglio sui dati visti che su quelli nuovi. Se va male su entrambi, la regola è troppo rigida: **sottoadattamento**.

| Sui dati visti | Sui dati nuovi | Che cosa sta succedendo | Che cosa provare |
|---|---|---|---|
| male | male | regola troppo rigida | più libertà, colonne migliori |
| bene | male | rumore imparato a memoria | meno libertà, più dati |
| bene | bene | la regola funziona, su questa popolazione | provarla altrove |
| male | bene | di solito un caso, o un errore nei calcoli | ricontrollare tutto |

**Il prezzo della scelta.** Anche la seconda pila si consuma. Chi prova cento regole e tiene la migliore sulla pila di scelta riceve un punteggio troppo generoso: ha vinto anche la fortuna. Per questo la terza pila si apre una volta sola.

::: legge Limite uniforme su un insieme finito di regole
Se si confrontano $M$ regole decise in anticipo, con perdite fra $0$ e $1$, su $n$ esempi, allora con probabilità almeno $1-\delta$ per tutte insieme vale $R(f)\le\hat R(f)+\sqrt{\tfrac{\ln(M/\delta)}{2n}}$.
:::

Il numero di regole entra con un logaritmo: provarne cento al posto di una, con mille esempi e $\delta=0{,}05$, allarga il margine da $0{,}039$ a $0{,}062$. Il numero di esempi entra con una radice al denominatore: per dimezzare il margine ne servono quattro volte tanti.

::: approfondimento Vapnik, Červonenkis e la teoria dell'apprendimento
Alla fine degli anni sessanta Vladimir Vapnik e Aleksej Červonenkis cercarono quando il rischio visto si avvicina a quello vero anche se le regole fra cui scegliere sono infinite. La risposta è una misura di flessibilità: il più grande numero di punti che la famiglia di regole riesce a dividere in tutti i modi possibili. Le rette del piano dividono in ogni modo tre punti, mai quattro. Se quel numero è finito, con abbastanza dati i due rischi si avvicinano, qualunque sia la popolazione. Le reti neurali di oggi hanno una flessibilità enorme e funzionano ugualmente: capire perché è ancora una domanda aperta.
:::

## Le dimostrazioni {#dimostrazione}

**La busta chiusa è onesta.** La regola $f$ è fissata prima di aprire la busta, quindi le perdite $L_1,\dots,L_m$ sono variabili indipendenti con la stessa legge e media $R(f)$. La media di $m$ copie indipendenti ha la stessa media e varianza divisa per $m$. Per una perdita che vale $0$ o $1$ la varianza è $e(1-e)$. $\square$

**Perché sui dati visti la misura è generosa.** Sia $\hat f$ la regola con il rischio visto minimo in una famiglia, e $f^*$ quella con il rischio vero minimo. Allora $\hat R(\hat f)\le\hat R(f^*)$, e passando alle medie $E[\hat R(\hat f)]\le R(f^*)\le E[R(\hat f)]$. In media il rischio visto sta sotto quello della regola migliore, e quello vero sta sopra. $\square$

**Molte regole insieme.** Per una regola sola la disuguaglianza di Hoeffding dice che $P(R(f)-\hat R(f)>\varepsilon)\le e^{-2n\varepsilon^2}$. La probabilità che accada per almeno una delle $M$ regole è al più la somma, $M\,e^{-2n\varepsilon^2}$. Ponendola uguale a $\delta$ si trova $\varepsilon=\sqrt{\tfrac{\ln(M/\delta)}{2n}}$. $\square$

## Esempi svolti {#esempi}

::: esempio Confronto fra due regole su quattro punti
Gli esempi sono $(0,1)$, $(1,2)$, $(2,2)$, $(3,4)$. Una regola è la retta dei minimi quadrati, l'altra è la cubica che passa per tutti e quattro. Quanto sbagliano sui dati visti, e che cosa prevedono per $x=4$?

**La retta.** $f(x)=0{,}9+0{,}9\,x$, con errore quadratico medio $0{,}175$. Prevede $4{,}5$.

**La cubica.** Errore zero sui dati visti. Prevede $11$ per $x=4$ e $26$ per $x=5$.

**La lettura.** L'errore zero dice soltanto che quattro coefficienti bastano a inseguire quattro numeri. Se il quinto punto fosse $(4,5)$, la retta sbaglierebbe di $0{,}5$ e la cubica di $6$.
:::

::: esempio Incertezza di un errore stimato
Una regola sbaglia $12$ casi su $100$ messi da parte. Quanto vale il suo rischio vero? E se i casi fossero $1000$, con $120$ errori?

**Con cento casi.** L'errore standard è $\sqrt{\tfrac{0{,}12\cdot0{,}88}{100}}\approx 0{,}032$: il rischio sta circa fra il $6\%$ e il $18\%$.

**Con mille.** $\sqrt{\tfrac{0{,}12\cdot0{,}88}{1000}}\approx 0{,}010$: fra il $10\%$ e il $14\%$.

**La lettura.** Due regole con $12$ e $14$ errori su cento sono indistinguibili. Vantaggi così piccoli chiedono buste molto più grandi.
:::

::: esempio Regola di pura memoria
Una regola tiene l'elenco degli esempi. Se il caso è nell'elenco dà la risposta scritta, altrimenti risponde sempre «no». I casi con risposta «sì» sono il $30\%$. Che rischio ha?

**Sui dati visti.** Zero.

**Sui casi nuovi.** Sbaglia tutti i «sì»: il $30\%$, quanto una regola che ignora il caso e dice sempre «no».

**La lettura.** Ogni confronto parte da qui. Un rischio del $28\%$ sembra discreto finché non si scopre che dire sempre «no» dà il $30\%$.
:::

```python Tre pile e due regole
from math import pi, sin
from random import Random

caso = Random(7)

def misura(n):
    x = [caso.random() for _ in range(n)]
    return [(v, sin(2 * pi * v) + caso.gauss(0, 0.3)) for v in x]

def vicini(esempi, k):
    def regola(x):
        scelti = sorted(esempi, key=lambda e: abs(e[0] - x))[:k]
        return sum(y for _, y in scelti) / k
    return regola

def rischio(f, dati):
    return sum((y - f(x)) ** 2 for x, y in dati) / len(dati)

imparo, scelgo, esame = misura(60), misura(200), misura(200)
esiti = {}
for k in (1, 3, 7, 15, 40):
    f = vicini(imparo, k)
    esiti[k] = rischio(f, scelgo)
    print(k, f"{rischio(f, imparo):.3f}", f"{esiti[k]:.3f}")
migliore = min(esiti, key=esiti.get)
print("scelto", migliore)
print("esame", f"{rischio(vicini(imparo, migliore), esame):.3f}")
>>> uscita
1 0.000 0.160
3 0.087 0.127
7 0.103 0.103
15 0.144 0.128
40 0.306 0.305
scelto 7
esame 0.095
```

La regola dei vicini risponde con la media dei $k$ esempi più vicini. Con $k=1$ ogni esempio è il vicino di se stesso, e l'errore sui dati visti è zero. La scelta si fa guardando la seconda colonna, e il numero finale viene da dati mai usati prima.

## Gli errori tipici {#errori}

::: errore Errore misurato sui dati di addestramento
«Il modello è preciso al $99\%$» è una frase vuota finché manca la pila su cui è stato misurato. Sui dati visti anche un elenco telefonico arriva al $100\%$.
:::

::: errore Uso ripetuto dei dati di prova
Dopo un esame deludente si cambia qualcosa e si riprova sulla stessa busta. Al terzo tentativo quella busta è diventata una pila di scelta, e il suo punteggio è generoso come tutti gli altri.
:::

::: errore Popolazione di provenienza ignorata
La garanzia vale per casi estratti dalla stessa popolazione. Una regola imparata su fotografie di giorno può essere ottima sulla busta, anch'essa di giorno, e inutile di notte.
:::

## Esercizi {#esercizi}

::: esercizio Diagnosi di sovradattamento e sottoadattamento [base]
Tre regole hanno questi errori (visti, nuovi): A $(2\%,25\%)$, B $(22\%,24\%)$, C $(9\%,11\%)$. Dire sempre la categoria più frequente dà il $25\%$. Che cosa diresti di ognuna?
>>> soluzione
**A** ha imparato a memoria: ottima sui dati visti, sui nuovi vale quanto dire sempre la stessa cosa.
---
**B** è troppo rigida: i due errori sono vicini, e poco migliori della risposta fissa.
---
**C** è l'unica che ha imparato qualcosa che vale anche altrove.
:::

::: esercizio Numerosità dei dati di prova [base]
Ti aspetti un rischio vicino al $10\%$ e vuoi un errore standard di $0{,}01$. Quanti casi metti nella busta? E per $0{,}005$?
>>> soluzione
**Il conto.** $m=\tfrac{0{,}1\cdot0{,}9}{0{,}01^2}=900$.
---
**La metà.** $3600$: quattro volte tanti.
:::

::: esercizio Errore di addestramento del vicino più prossimo [medio]
Una regola risponde con la categoria dell'esempio più vicino. In ogni punto le categorie sono due, con probabilità $0{,}8$ e $0{,}2$, senza che la posizione conti. Quanto vale l'errore sui dati visti, quello sui nuovi, e quello della regola che dice sempre la categoria frequente?
>>> soluzione
**Sui visti.** Zero: ogni esempio trova se stesso.
---
**Sui nuovi.** Si sbaglia quando caso ed esempio hanno categorie diverse: $2\cdot0{,}8\cdot0{,}2=0{,}32$.
---
**Il confronto.** La regola fissa sbaglia $0{,}20$. Seguire il vicino significa imitare anche i casi strani.
:::

::: esercizio Distorsione da selezione fra cinquanta regole [medio]
Con duecento esempi di scelta confronti $50$ regole, decise prima di guardarli. La migliore ha un errore visto di $0{,}18$. Con $\delta=0{,}05$, fino a quanto può arrivare il suo rischio vero? E quale margine avresti con una regola sola?
>>> soluzione
**Cinquanta.** $\sqrt{\tfrac{\ln(1000)}{400}}\approx 0{,}131$, quindi al più $0{,}31$.
---
**Una.** $\sqrt{\tfrac{\ln(20)}{400}}\approx 0{,}087$, quindi al più $0{,}27$.
---
**La lettura.** La formula è prudente, perché vale per qualunque popolazione. Il suo messaggio resta: il margine cresce con il numero di prove, piano, e cala con i dati, piano anch'esso.
:::

::: esercizio Ottimismo dell'errore di addestramento [avanzato]
La regola è una costante, la media $\bar y$ di $n$ esempi con varianza $\sigma^2$. Trova la media del rischio visto $\tfrac1n\sum(y_i-\bar y)^2$ e quella del rischio vero $E(y-\bar y)^2$ su un caso nuovo. Quanto vale la differenza?
>>> soluzione
**Il visto.** $E\big[\sum(y_i-\bar y)^2\big]=(n-1)\sigma^2$, quindi in media $\sigma^2\big(1-\tfrac1n\big)$.
---
**Il vero.** Il caso nuovo è indipendente da $\bar y$: le varianze si sommano, $\sigma^2\big(1+\tfrac1n\big)$.
---
**La differenza.** $\tfrac{2\sigma^2}n$. Con $p$ coefficienti al posto di uno diventa $\tfrac{2p\,\sigma^2}n$, se le $x$ restano le stesse: ogni coefficiente compra la stessa quota di generosità.
:::

## Hai capito? {#domande}

::: domanda Funzione dei dati di validazione
Perché, oltre a quella dell'esame, si tiene una pila per scegliere?
(x) Perché chi è stato scelto con dei dati riceve da quei dati un punteggio generoso. | La scelta consuma l'onestà della pila; l'esame deve restare intatto.
( ) Perché due misure sono più precise di una. | La precisione dipende da quanti casi ci sono, e una pila unica più grande farebbe meglio.
( ) Perché la macchina deve imparare due volte. | Sulla seconda pila la macchina risponde soltanto.
:::

::: domanda Significato di un errore nullo
Una regola ha errore zero sui mille esempi con cui ha imparato. Che cosa se ne ricava sul suo rischio vero?
(x) Quasi nulla, finché non la si prova su casi nuovi. | Dipende da quanta libertà aveva e da quanto rumore c'era.
( ) È alto: la regola ha certamente imparato il rumore. | Se il rumore manca, una regola giusta ha errore zero.
( ) È zero, o vicinissimo. | Un elenco che ricorda tutto ha errore zero e può sbagliare ovunque altrove.
:::

::: domanda Scelta fra più dati e più flessibilità
Una regola sbaglia il $30\%$ sui dati visti e il $31\%$ sui nuovi. Hai la possibilità di raccogliere dieci volte più dati. Conviene?
( ) No, bisogna togliere coefficienti. | Togliere libertà a una regola già troppo rigida la peggiora.
(x) Prima conviene una regola più libera, o colonne più informative. | Il limite è la rigidità, e i dati in più non la curano.
( ) Sì, più dati migliorano sempre una regola. | Qui i due errori sono già vicini: altri dati possono togliere al massimo quel punto di distanza.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Interessa l'errore sui casi futuri; quello sui dati visti è in media troppo ottimista.
- Tre pile: per imparare, per scegliere, per l'esame. L'ultima si apre una volta sola.
- Troppa libertà insegue il rumore, troppo poca ignora il disegno: la misura giusta dipende dai dati.
- Il primo avversario di ogni regola è la risposta fissa, quella che ignora il caso.
:::

**Prima di questa lezione**: [Il modello lineare](unit:regressione-2); [Regressione, taratura, incertezza](unit:ortogonalita-e-minimi-quadrati-4).

**Dopo questa lezione**: [Distorsione, varianza, rumore](unit:impostazione-e-validazione-2).

**Per approfondire**: G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, capitolo 2; S. Shalev-Shwartz, S. Ben-David, *Understanding Machine Learning*, capitoli da 2 a 6.
