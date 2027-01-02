---
unit: raggruppamento-1
titolo: Variabilità interna ed esterna ai gruppi
sottotitolo: Imparare senza risposte: dividere una nuvola in parti compatte
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Due classi di lampi gamma
Negli anni novanta un satellite registrava ogni giorno un lampo di raggi gamma da un punto diverso del cielo. Nessuno sapeva che cosa fossero. Disponendo le durate su una riga comparvero due mucchi: i lampi brevi, sotto i due secondi, e i lunghi. Qualcuno li aveva divisi prima di sapere **che cosa** stava dividendo.
:::

Finora ogni dato aveva una risposta accanto: la specie, il prezzo, la cifra. Qui le risposte mancano, e si cerca una struttura. È l'apprendimento **senza supervisione**. La prima domanda è la più difficile: che cosa vuol dire «gruppo»?

## L'idea in parole {#idea}

::: idea Tre fontane per una piazza
In una piazza piena di gente vuoi mettere tre fontane. Ognuno andrà alla più vicina. Dove le metti, perché la strada fatta da tutti sia la più breve? Se la gente sta in tre capannelli, la risposta è ovvia: una fontana per capannello. Risolvendo il problema delle fontane hai trovato i gruppi, senza che nessuno te li abbia indicati.
:::

Un gruppo, in questa idea, è la clientela di una fontana.

L'analogia ha due limiti.

- Le fontane si trovano sempre, anche se la gente è sparsa in modo uniforme. Il metodo restituisce tre gruppi a chi ne chiede tre.
- Due capannelli intrecciati, come due file che si incrociano, una fontana li divide male.

## L'esperimento guidato {#esperimento}

::: previsione Divisione di un gruppo unico
Una nuvola di ottanta punti è nata da un solo centro. Chiedi al metodo tre gruppi. Che cosa risponde?
( ) Un messaggio d'errore: i gruppi mancano.
( ) Un gruppo grande e due vuoti.
(x) Tre fette di dimensioni simili, dai bordi netti.
( ) Tre gruppi a caso, diversi a ogni prova.
>>> esito
Le tre fette sono ordinate, convincenti e prive di significato. La somma dei quadrati è scesa da $402$ a $166$: scenderebbe in qualunque nuvola. Se i gruppi esistono è un'altra domanda, quella della quarta lezione.
:::

::: laboratorio raggruppa
{"vista":"medie"}
---
Fai un passo alla volta: i punti scelgono la croce più vicina, poi ogni croce va al centro dei suoi punti. Poi prova la nuvola senza gruppi.
:::

## Il formalismo {#formalismo}

::: lettura k medie
{"w":426,"h":194,"items":[{"t":"line","p":[60.4,64.0,40,50],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[40,50,6],"c":"force"},{"t":"line","p":[60.4,64.0,72,34],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[72,34,6],"c":"force"},{"t":"line","p":[60.4,64.0,96,62],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[96,62,6],"c":"force"},{"t":"line","p":[60.4,64.0,60,82],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[60,82,6],"c":"force"},{"t":"line","p":[60.4,64.0,34,92],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[34,92,6],"c":"force"},{"t":"circle","p":[60.4,64.0,9],"c":"accent","parte":"c"},{"t":"line","p":[214.8,139.2,196,120],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[196,120,6],"c":"force2"},{"t":"line","p":[214.8,139.2,232,110],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[232,110,6],"c":"force2"},{"t":"line","p":[214.8,139.2,250,146],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[250,146,6],"c":"force2"},{"t":"line","p":[214.8,139.2,212,168],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[212,168,6],"c":"force2"},{"t":"line","p":[214.8,139.2,184,152],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[184,152,6],"c":"force2"},{"t":"circle","p":[214.8,139.2,9],"c":"accent","parte":"c"},{"t":"line","p":[339.2,58.0,318,40],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[318,40,6],"c":"force3"},{"t":"line","p":[339.2,58.0,352,30],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[352,30,6],"c":"force3"},{"t":"line","p":[339.2,58.0,376,62],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[376,62,6],"c":"force3"},{"t":"line","p":[339.2,58.0,340,84],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[340,84,6],"c":"force3"},{"t":"line","p":[339.2,58.0,310,74],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[310,74,6],"c":"force3"},{"t":"circle","p":[339.2,58.0,9],"c":"accent","parte":"c"},{"t":"text","p":[90,176],"s":"cerchi grandi: i centri","size":15.5,"c":"accent","parte":"c"},{"t":"text","p":[346,176],"s":"fili: le distanze","size":15.5,"c":"ax","parte":"w"}]}
---
Dati $n$ punti e un numero $k$, si cercano i centri $c_1,\dots,c_k$ e l'assegnazione $g(i)$ che rendono minima

$$\parte{w}{W}=\sum_{i=1}^n\big\lVert x_i-\parte{c}{c_{g(i)}}\big\rVert^2$$

Nel disegno $k=3$: tre gruppi di cinque punti, ognuno legato al proprio centro da un filo.
[w] inerzia : la somma dei quadrati delle distanze dal proprio centro; piccola se i gruppi sono compatti
[c] centro : la media dei punti del gruppo, che di solito non coincide con nessuno di loro
:::

Fissati i centri, ogni punto va al più vicino. Fissati i gruppi, il centro migliore è la loro **media**: è il numero che rende minima la somma dei quadrati, come nei minimi quadrati. Le due condizioni insieme danno il metodo della prossima lezione.

::: legge Scomposizione della dispersione totale
La dispersione totale si divide in due parti:

$$\sum_i\lVert x_i-\bar x\rVert^2=\sum_i\lVert x_i-c_{g(i)}\rVert^2+\sum_mn_m\lVert c_m-\bar x\rVert^2.$$

Rendere compatti i gruppi equivale ad allontanare fra loro i centri.
:::

È la stessa identità dell'analisi della varianza. Là i gruppi erano dati e si chiedeva se le medie differiscono. Qui sono scelti apposta perché differiscano, quindi quella prova applicata a gruppi trovati così darebbe sempre un risultato clamoroso, e sbagliato.

**Che cosa si dà per scontato.** Gruppi rotondi, di larghezza simile, separati da confini dritti: il confine fra due centri è la retta a metà strada. E misure confrontabili, perché le distanze le mescolano.

**A che cosa serve.** Tre usi molto diversi portano lo stesso nome. Si può cercare una struttura vera, come nei lampi. Si può riassumere: diecimila punti diventano venti centri, e si lavora su quelli. Si può preparare un altro metodo, per esempio cercando i vicini soltanto dentro il gruppo giusto. Nel primo caso i gruppi vanno difesi con altre prove, negli altri due basta che siano utili a chi li adopera.

| | Classificazione | Raggruppamento |
|---|---|---|
| i dati | con la risposta | senza |
| si cerca | una regola | una struttura |
| si controlla | su casi nuovi | con l'accordo fra prove, e con chi conosce il campo |

::: approfondimento Origine dei lampi gamma
Nel $1993$ Chryssa Kouveliotou e i suoi colleghi mostrarono, su qualche centinaio di lampi, che le durate formano due famiglie divise intorno ai due secondi. Il gruppo venne prima della spiegazione. Pochi anni dopo i lampi lunghi furono associati al collasso di stelle massicce. Per i brevi si aspettò il $17$ agosto $2017$: un segnale di onde gravitazionali rivelò due stelle di neutroni che si fondevano, e meno di due secondi dopo arrivò un lampo breve. Un raggruppamento è un'ipotesi: vale quando qualcuno, con altre misure, la conferma.
:::

## Le dimostrazioni {#dimostrazione}

**La media è il centro migliore.** Per un gruppo di $m$ punti con media $\bar x$ e un punto qualunque $c$,

$$\sum_i\lVert x_i-c\rVert^2=\sum_i\lVert x_i-\bar x\rVert^2+m\lVert\bar x-c\rVert^2,$$

perché $\sum_i(x_i-\bar x)=0$ cancella il doppio prodotto. Il minimo è in $c=\bar x$. $\square$

**La divisione della dispersione.** Si applica la stessa formula a ogni gruppo, con $c$ uguale alla media generale, e si somma sui gruppi. $\square$

**Confini dritti.** $\lVert x-a\rVert^2\le\lVert x-b\rVert^2$ equivale a $2(b-a)\cdot x\le\lVert b\rVert^2-\lVert a\rVert^2$: i termini $\lVert x\rVert^2$ si cancellano, e resta un semispazio. La regione di ogni centro è un'intersezione di semispazi, quindi convessa. $\square$

## Esempi svolti {#esempi}

::: esempio Inerzia minima per quattro dati
Dividi $1$, $2$, $9$, $10$ in due gruppi con l'inerzia più bassa. Quanto vale la dispersione totale, e quanta ne spiegano i gruppi?

**I gruppi.** $\{1,2\}$ e $\{9,10\}$, centri $1{,}5$ e $9{,}5$: inerzia $4\cdot0{,}25=1$.

**Il totale.** Media $5{,}5$: $20{,}25+12{,}25+12{,}25+20{,}25=65$. Fra i gruppi: $2\cdot16+2\cdot16=64$.

**La lettura.** $65=1+64$: i gruppi raccontano il $98\%$ della dispersione.
:::

::: esempio Effetto delle unità di misura
Quattro persone: $(1{,}60\,\text{m};\,50\,\text{kg})$, $(1{,}90;\,52)$, $(1{,}61;\,70)$, $(1{,}89;\,71)$. Quali sono i due gruppi? E se l'altezza è in centimetri?

**In metri.** Le altezze differiscono di $0{,}3$, i pesi di $20$: decide il peso. Gruppi: i primi due, gli ultimi due.

**In centimetri.** Differenze di $30$ contro $20$: decide l'altezza. Gruppi: bassi e alti.

**La lettura.** I gruppi dipendono da una scelta di unità. Per questo si dividono le misure per il loro scarto quadratico, o si dice con chiarezza perché una conta di più.
:::

::: esempio Quantizzazione dei colori
Una fotografia usa tre byte per punto. Raggruppi i colori in $16$ e scrivi, per ogni punto, il numero del suo gruppo. Quanto si risparmia, con un milione di punti?

**Prima.** $24$ milioni di bit.

**Dopo.** Quattro bit per punto, $4$ milioni, più la tavolozza di $16\cdot24=384$ bit: un sesto.

**La lettura.** Qui importa poco se i gruppi «esistono». L'inerzia è l'errore di colore, e i gruppi sono uno strumento.
:::

```python Tutte le divisioni, e quella buona
from itertools import combinations

punti = [(1, 1), (2, 1), (1.5, 2), (6, 5), (7, 5.5), (6.5, 6.5), (7.5, 6)]

def media(gruppo):
    return tuple(sum(c) / len(gruppo) for c in zip(*gruppo))

def inerzia(gruppo):
    m = media(gruppo)
    return sum((x - m[0]) ** 2 + (y - m[1]) ** 2 for x, y in gruppo)

prove = []
primo, altri = punti[0], punti[1:]
for quanti in range(len(altri)):
    for scelti in combinations(altri, quanti):
        a = [primo, *scelti]
        b = [p for p in altri if p not in scelti]
        prove.append((inerzia(a) + inerzia(b), a, b))
prove.sort()
print(len(prove), "divisioni;", f"totale {inerzia(punti):.2f}")
for w, a, b in prove[:3]:
    print(f"{w:6.2f}", len(a), len(b))
a, b = prove[0][1:]
print("centri", *(tuple(round(v, 2) for v in media(g)) for g in (a, b)))
>>> uscita
63 divisioni; totale 84.36
  3.67 3 4
 27.44 4 3
 36.30 2 5
centri (1.5, 1.33) (6.75, 5.75)
```

Sette punti si dividono in due gruppi in $63$ modi, e si possono provare tutti. Con i settantotto punti del laboratorio e tre gruppi i modi sono circa $10^{36}$: serve un metodo che li eviti.

## Gli errori tipici {#errori}

::: errore Gruppi accettati senza verifica
Il metodo ne restituisce sempre $k$. Prima di dare loro un nome si controlla se ricompaiono con altri dati, e se differiscono in misure che il metodo non ha visto.
:::

::: errore Variabili non standardizzate
Reddito in euro ed età in anni: i gruppi saranno fasce di reddito. Ogni misura entra con il peso che le danno le sue unità.
:::

::: errore Codici categorici trattati come numeri
Se «rosso» è $1$, «verde» $2$ e «blu» $3$, la media fra rosso e blu è verde. Per le categorie servono distanze pensate apposta.
:::

## Esercizi {#esercizi}

::: esercizio Centro e inerzia di due gruppi [base]
Trova centro e inerzia del gruppo $\{2,4,9\}$ e del gruppo $\{(0,0),(4,0),(2,3)\}$.
>>> soluzione
**Il primo.** Centro $5$; inerzia $9+1+16=26$.
---
**Il secondo.** Centro $(2,1)$; distanze al quadrato $5$, $5$, $4$: inerzia $14$.
:::

::: esercizio Assegnazione al centro più vicino [base]
Con centri $(1,1)$ e $(5,3)$ assegna $(2,3)$, $(3,2)$, $(4,1)$. Trova l'equazione del confine.
>>> soluzione
**Le distanze al quadrato.** $(2,3)$: $5$ e $9$, al primo. $(3,2)$: $5$ e $5$, sul confine. $(4,1)$: $9$ e $5$, al secondo.
---
**Il confine.** $2(4,2)\cdot x=34-2$, cioè $2x+y=8$.
:::

::: esercizio Inerzia dalle distanze a coppie [medio]
Mostra che l'inerzia di un gruppo di $m$ punti è $\tfrac1m\sum_{i<j}\lVert x_i-x_j\rVert^2$. Verificalo su $\{2,4,9\}$. A che cosa serve?
>>> soluzione
**Il conto.** $\sum_{i,j}\lVert x_i-x_j\rVert^2=2m\sum_i\lVert x_i-\bar x\rVert^2$, perché sviluppando intorno a $\bar x$ i doppi prodotti si annullano. Le coppie ordinate sono il doppio di quelle con $i<j$.
---
**La verifica.** $\tfrac{4+49+25}3=26$.
---
**L'uso.** Bastano le distanze fra i dati: si può raggruppare con un kernel, senza coordinate.
:::

::: esercizio Numero di divisioni in due gruppi [medio]
In quanti modi $n$ punti si dividono in due gruppi non vuoti? Quanti sono per $n=10$ e per $n=40$? A un miliardo di prove al secondo, quanto tempo serve nel secondo caso?
>>> soluzione
**Il conto.** Ogni punto sceglie un lato, i due lati si possono scambiare, il lato vuoto si toglie: $2^{n-1}-1$.
---
**I numeri.** $511$; $2^{39}-1\approx5{,}5\cdot10^{11}$, circa nove minuti. Con $n=70$ servirebbero quasi ventimila anni.
:::

::: esercizio Gruppi contigui in una dimensione [avanzato]
I dati sono numeri. Mostra che la divisione migliore in due gruppi è sempre «quelli sotto una soglia, quelli sopra». Quante prove bastano? Trova la divisione migliore di $1,2,3,8,20$.
>>> soluzione
**Il motivo.** Nella divisione migliore ogni punto sta con il centro più vicino, altrimenti spostandolo l'inerzia calerebbe. Con due centri su una retta il confine è il loro punto medio.
---
**Le prove.** Ordinati i dati, ci sono $n-1$ soglie.
---
**L'esempio.** $\{1,2,3,8\}\,|\,\{20\}$: centro $3{,}5$, inerzia $6{,}25+2{,}25+0{,}25+20{,}25=29$. $\{1,2,3\}\,|\,\{8,20\}$: $2+72=74$. Vince la prima, con il $20$ da solo.
:::

## Hai capito? {#domande}

::: domanda Test sulla variabile usata per raggruppare
Dividi i clienti in due gruppi con le $k$ medie sulla spesa, poi con un test chiedi se la spesa media differisce fra i gruppi. Il test dice di sì, con probabilità $10^{-30}$. Che cosa hai imparato?
(x) Nulla: i gruppi sono stati scelti perché la spesa differisse. | Si controlla con una misura che il raggruppamento non ha usato.
( ) Che i due gruppi esistono davvero. | Succederebbe anche dividendo in due una nuvola qualunque.
( ) Che servono più gruppi. | La prova tace anche su questo.
:::

::: domanda Gruppi non convessi
Due gruppi hanno la forma di due mezzelune incastrate. Che cosa fanno le $2$ medie?
( ) Le separano: sono due gruppi evidenti. | Per l'occhio. Il metodo conosce soltanto la distanza da due centri.
(x) Tagliano la figura con una retta, mescolando le due forme. | I confini sono sempre dritti e le regioni convesse.
( ) Restituiscono un gruppo solo. | Con $k=2$ ne restituiscono due.
:::

::: domanda Centro privo di un dato corrispondente
Raggruppando famiglie, un centro ha $1{,}7$ figli. C'è un errore?
(x) No: il centro è una media, e riassume il gruppo senza farne parte. | Se serve un caso vero si sceglie il membro più centrale.
( ) Sì, va arrotondato a ogni passo. | Così si perderebbe la garanzia che l'inerzia cali.
( ) Sì, i figli sono numeri interi. | I dati sono interi, le loro medie possono non esserlo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Raggruppare è cercare una struttura quando le risposte mancano.
- Le $k$ medie rendono minima la somma dei quadrati delle distanze dal proprio centro.
- Presuppongono gruppi rotondi, confini dritti, misure sulla stessa scala.
- Restituiscono sempre $k$ gruppi: che esistano va mostrato con altre prove.
:::

**Prima di questa lezione**: [Regola di Bayes e vicini più prossimi](unit:classificazione-1); [Variabilità fra i gruppi ed entro i gruppi](unit:anova-e-test-non-parametrici-1).

**Dopo questa lezione**: [Algoritmo delle k medie e modelli a miscuglio](unit:raggruppamento-2).

**Per approfondire**: G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, capitolo 12; C. Kouveliotou e altri, «Identification of Two Classes of Gamma-Ray Bursts», *Astrophysical Journal Letters*, 1993.
