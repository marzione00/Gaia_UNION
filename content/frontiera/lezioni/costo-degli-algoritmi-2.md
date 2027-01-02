---
unit: costo-degli-algoritmi-2
titolo: O, Omega, Theta
sottotitolo: Dire quanto cresce un costo lasciando fuori ciò che dipende dalla macchina, e senza lasciar fuori troppo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Costo di una lista che cresce
Una lista di Python cresce di un elemento alla volta con `append`. La memoria è a blocchi: quando il blocco è pieno bisogna prenderne uno più grande e **ricopiare tutto**. Con un milione di elementi, una singola aggiunta può costare un milione di copie. Eppure i manuali dicono che `append` ha costo costante. Chi ha ragione?
:::

Hanno ragione tutti e due, e per capirlo serve un linguaggio preciso. «Costo costante», «costo lineare», «al più», «almeno», «in media sulle operazioni» sono affermazioni diverse, e confonderle porta a scelte sbagliate.

## L'idea in parole {#idea}

::: idea La carta geografica e la scala
Per dire che una città è lontana si può rispondere «tre ore», e il numero dipende dal mezzo. Oppure «più lontana di Bologna e più vicina di Napoli»: è meno preciso e vale per chiunque. La notazione $O$ fa la seconda cosa con i costi. Prende poche crescite note, $\log n$, $n$, $n\log n$, $n^2$, e dice fra quali cade la nostra, a meno di un fattore.
:::

Tre lettere, tre frasi. $O$: «cresce **al più** come». $\Omega$: «cresce **almeno** come». $\Theta$: «cresce **proprio** come», tutte e due insieme.

L'analogia ha due limiti.

- Fra Bologna e Napoli ci sono anche Firenze e Roma. Fra $n$ e $n^2$ ci sono infinite crescite, e a volte serve inventarne una.
- La posizione di una città è fissa. Una crescita si giudica **da un certo $n$ in poi**: prima può succedere qualunque cosa.

## L'esperimento guidato {#esperimento}

::: previsione Numero totale di copie
Una lista parte con un posto e **raddoppia** ogni volta che è piena. Aggiungendo $1025$ elementi, quante copie si fanno in tutto?
( ) Circa mezzo milione.
( ) Circa $10\,000$.
(x) $2047$.
( ) $11$.
>>> esito
Si copia quando la lista ha $1,2,4,\dots,1024$ elementi: la somma è $2^{11}-1=2047$. Divise per $1025$ aggiunte fanno circa due copie ciascuna. L'ultima ne costa $1024$ da sola, e quelle che verranno, fino a $2048$, sono gratis.
:::

::: laboratorio crescita
{"vista":"lista","scelte":[{"nome":"raddoppia","quanti":65,"crescita":"doppio"},{"nome":"otto posti in più","quanti":65,"crescita":8},{"nome":"un posto in più","quanti":65,"crescita":1}]}
---
Guarda la linea del costo medio per aggiunta nei tre casi. In quale si ferma? Allunga la lista: che cosa succede con otto posti in più per volta?
:::

Con il raddoppio il costo medio resta sotto $3$ per sempre. Aggiungendo un numero **fisso** di posti le copie formano una scala regolare e la media cresce senza limite: otto posti al posto di uno la dividono per otto, e la crescita resta la stessa.

## Il formalismo {#formalismo}

::: definizione O, Omega, Theta
Siano $f,g$ funzioni positive. Si scrive $f=O(g)$ se esistono $c>0$ e $n_0$ con $f(n)\le c\,g(n)$ per ogni $n\ge n_0$. Si scrive $f=\Omega(g)$ se esistono $c>0$ e $n_0$ con $f(n)\ge c\,g(n)$ per ogni $n\ge n_0$. Si scrive $f=\Theta(g)$ se valgono entrambe.
:::

::: lettura Fra due multipli della stessa curva
{"w":400,"h":220,"items":[{"t":"line","p":[40,190,348,190],"c":"muted","w":1.6},{"t":"line","p":[40,190,40,26],"c":"muted","w":1.6},{"t":"poly","pts":[[40.0,190.0],[43.0,190.0],[46.0,189.9],[49.0,189.9],[52.0,189.8],[55.0,189.6],[58.0,189.5],[61.0,189.3],[64.0,189.1],[67.0,188.8],[70.0,188.6],[73.0,188.3],[76.0,188.0],[79.0,187.6],[82.0,187.2],[85.0,186.8],[88.0,186.4],[91.0,185.9],[94.0,185.4],[97.0,184.9],[100.0,184.3],[103.0,183.7],[106.0,183.1],[109.0,182.5],[112.0,181.8],[115.0,181.1],[118.0,180.4],[121.0,179.6],[124.0,178.9],[127.0,178.0],[130.0,177.2],[133.0,176.3],[136.0,175.4],[139.0,174.5],[142.0,173.6],[145.0,172.6],[148.0,171.6],[151.0,170.5],[154.0,169.5],[157.0,168.4],[160.0,167.2],[163.0,166.1],[166.0,164.9],[169.0,163.7],[172.0,162.5],[175.0,161.2],[178.0,159.9],[181.0,158.6],[184.0,157.2],[187.0,155.9],[190.0,154.4],[193.0,153.0],[196.0,151.5],[199.0,150.1],[202.0,148.5],[205.0,147.0],[208.0,145.4],[211.0,143.8],[214.0,142.2],[217.0,140.5],[220.0,138.8],[223.0,137.1],[226.0,135.3],[229.0,133.6],[232.0,131.8],[235.0,129.9],[238.0,128.1],[241.0,126.2],[244.0,124.2],[247.0,122.3],[250.0,120.3],[253.0,118.3],[256.0,116.3],[259.0,114.2],[262.0,112.1],[265.0,110.0],[268.0,107.9],[271.0,105.7],[274.0,103.5],[277.0,101.3],[280.0,99.0],[283.0,96.7],[286.0,94.4],[289.0,92.0],[292.0,89.7],[295.0,87.3],[298.0,84.8],[301.0,82.4],[304.0,79.9],[307.0,77.4],[310.0,74.8],[313.0,72.2],[316.0,69.6],[319.0,67.0],[322.0,64.4],[325.0,61.7],[328.0,58.9],[331.0,56.2],[334.0,53.4],[337.0,50.6],[340.0,47.8]],"c":"force4","w":2.2,"parte":"a"},{"t":"poly","pts":[[40.0,190.0],[43.0,190.0],[46.0,190.0],[49.0,189.9],[52.0,189.9],[55.0,189.8],[58.0,189.7],[61.0,189.7],[64.0,189.5],[67.0,189.4],[70.0,189.3],[73.0,189.1],[76.0,189.0],[79.0,188.8],[82.0,188.6],[85.0,188.4],[88.0,188.2],[91.0,187.9],[94.0,187.7],[97.0,187.4],[100.0,187.2],[103.0,186.9],[106.0,186.6],[109.0,186.2],[112.0,185.9],[115.0,185.6],[118.0,185.2],[121.0,184.8],[124.0,184.4],[127.0,184.0],[130.0,183.6],[133.0,183.2],[136.0,182.7],[139.0,182.3],[142.0,181.8],[145.0,181.3],[148.0,180.8],[151.0,180.3],[154.0,179.7],[157.0,179.2],[160.0,178.6],[163.0,178.0],[166.0,177.5],[169.0,176.9],[172.0,176.2],[175.0,175.6],[178.0,175.0],[181.0,174.3],[184.0,173.6],[187.0,172.9],[190.0,172.2],[193.0,171.5],[196.0,170.8],[199.0,170.0],[202.0,169.3],[205.0,168.5],[208.0,167.7],[211.0,166.9],[214.0,166.1],[217.0,165.3],[220.0,164.4],[223.0,163.5],[226.0,162.7],[229.0,161.8],[232.0,160.9],[235.0,160.0],[238.0,159.0],[241.0,158.1],[244.0,157.1],[247.0,156.1],[250.0,155.2],[253.0,154.2],[256.0,153.1],[259.0,152.1],[262.0,151.1],[265.0,150.0],[268.0,148.9],[271.0,147.8],[274.0,146.7],[277.0,145.6],[280.0,144.5],[283.0,143.4],[286.0,142.2],[289.0,141.0],[292.0,139.8],[295.0,138.6],[298.0,137.4],[301.0,136.2],[304.0,134.9],[307.0,133.7],[310.0,132.4],[313.0,131.1],[316.0,129.8],[319.0,128.5],[322.0,127.2],[325.0,125.8],[328.0,124.5],[331.0,123.1],[334.0,121.7],[337.0,120.3],[340.0,118.9]],"c":"force3","w":2.2,"parte":"b"},{"t":"poly","pts":[[40.0,152.1],[43.0,154.6],[46.0,156.9],[49.0,159.0],[52.0,160.8],[55.0,162.4],[58.0,163.9],[61.0,165.2],[64.0,166.5],[67.0,167.6],[70.0,168.8],[73.0,170.0],[76.0,171.2],[79.0,172.4],[82.0,173.6],[85.0,174.8],[88.0,176.1],[91.0,177.2],[94.0,178.4],[97.0,179.4],[100.0,180.3],[103.0,181.0],[106.0,181.5],[109.0,181.8],[112.0,181.8],[115.0,181.6],[118.0,181.1],[121.0,180.3],[124.0,179.3],[127.0,178.0],[130.0,176.6],[133.0,175.1],[136.0,173.5],[139.0,172.0],[142.0,170.5],[145.0,169.1],[148.0,167.9],[151.0,166.9],[154.0,166.2],[157.0,165.8],[160.0,165.7],[163.0,165.8],[166.0,166.3],[169.0,167.0],[172.0,167.9],[175.0,168.9],[178.0,169.9],[181.0,170.9],[184.0,171.7],[187.0,172.4],[190.0,172.8],[193.0,172.6],[196.0,172.0],[199.0,171.0],[202.0,169.6],[205.0,167.7],[208.0,165.4],[211.0,162.9],[214.0,160.0],[217.0,157.0],[220.0,153.9],[223.0,150.8],[226.0,147.7],[229.0,144.9],[232.0,142.2],[235.0,139.9],[238.0,137.9],[241.0,136.3],[244.0,135.0],[247.0,134.2],[250.0,133.7],[253.0,133.6],[256.0,133.7],[259.0,134.1],[262.0,134.6],[265.0,135.1],[268.0,135.6],[271.0,136.0],[274.0,136.2],[277.0,136.0],[280.0,135.6],[283.0,134.8],[286.0,133.5],[289.0,131.8],[292.0,129.7],[295.0,127.1],[298.0,124.2],[301.0,121.0],[304.0,117.5],[307.0,113.8],[310.0,110.1],[313.0,106.4],[316.0,102.7],[319.0,99.3],[322.0,96.0],[325.0,93.1],[328.0,90.5],[331.0,88.3],[334.0,86.5],[337.0,85.1],[340.0,84.1]],"c":"force2","w":3,"parte":"f"},{"t":"line","p":[207.99999999999997,190,207.99999999999997,92.04],"c":"muted","w":1.6,"dash":true,"parte":"n"},{"t":"text","p":[207.99999999999997,209],"s":"n₀","c":"force","size":15,"parte":"n"},{"t":"text","p":[344,209],"s":"n","c":"muted","size":15},{"t":"text","p":[348,51.79999999999998],"s":"c₂ g","c":"force4","size":15,"a":"start","parte":"a"},{"t":"text","p":[348,88.07852915362548],"s":"f","c":"force2","size":17,"a":"start","parte":"f"},{"t":"text","p":[348,126.89999999999999],"s":"c₁ g","c":"force3","size":15,"a":"start","parte":"b"}]}
---
$$\parte{b}{c_1\,g(n)}\;\le\;\parte{f}{f(n)}\;\le\;\parte{a}{c_2\,g(n)}\qquad\text{per ogni}\ \parte{n}{n\ge n_0}$$

[f] $f$ : il costo vero, con tutte le sue irregolarità
[a] $c_2\,g$ : il soffitto: è la metà $O$ dell'affermazione
[b] $c_1\,g$ : il pavimento: è la metà $\Omega$
[n] $n_0$ : prima di qui la fascia può essere violata, e nessuno se ne preoccupa
:::

Il segno $=$ è un'abitudine storica: $O(g)$ è un **insieme** di funzioni, e $f=O(g)$ vuol dire che $f$ gli appartiene. Perciò $n=O(n^2)$ è vera, e scritta al contrario è priva di senso.

**Regole pratiche.** Se $\tfrac{f}{g}$ tende a un numero finito e positivo, $f=\Theta(g)$; se tende a $0$, $f=O(g)$ senza essere $\Theta$. In una somma resta il termine più grande: $3n^2+50n+7=\Theta(n^2)$. La base dei logaritmi sparisce, perché $\log_an=\tfrac{\log_bn}{\log_ba}$. Negli **esponenti** la base conta: $4^n=(2^n)^2$ è un'altra crescita.

**Di che cosa si parla.** Le tre lettere si applicano a una **funzione**, e prima bisogna dire quale. L'inserimento costa $\Theta(n^2)$ nel caso peggiore, $\Theta(n)$ nel migliore. La frase «è $O(n^2)$» detta dell'algoritmo intero è vera, e tace il resto.

::: definizione Costo ammortizzato
Una struttura ha **costo ammortizzato** al più $c$ se ogni sequenza di $m$ operazioni, a partire dalla struttura vuota, costa in tutto al più $c\,m$. Nessuna probabilità è in gioco: vale per **ogni** sequenza.
:::

Ora il problema iniziale ha una risposta: `append` costa $\Theta(n)$ nel caso peggiore, e ammortizzato $O(1)$. Chi scrive un milione di righe in un file può contare sul secondo; chi controlla il freno di un'auto deve guardare il primo.

::: approfondimento Origine della notazione O grande
La $O$ nacque nel $1894$ in un libro di teoria dei numeri di Paul Bachmann, per dire quanto può essere grande un errore, e fu resa popolare da Edmund Landau. Per ottant'anni restò ai matematici. Quando gli informatici la presero, cominciarono a usarla per tutto, anche per dire «almeno». Nel $1976$ Donald Knuth, stanco della confusione, scrisse una breve lettera a una rivista con un titolo scherzoso, in cui proponeva $\Omega$ per i limiti dal basso e $\Theta$ per quelli esatti. Aveva cercato nei vecchi testi chi avesse già usato quei simboli, e aveva chiesto il parere di molti colleghi per posta. La proposta concludeva che, senza obiezioni, le riviste avrebbero dovuto adottarla. Così è stato, e nelle conversazioni la $O$ continua a essere usata anche dove si intende $\Theta$.
:::

## Le dimostrazioni {#dimostrazione}

**Raddoppiare costa poco.** Per $m$ aggiunte le copie avvengono quando la lista ha $1,2,4,\dots,2^k$ elementi, con $2^k<m$. La somma è $2^{k+1}-1<2m$. Con le $m$ scritture il totale è minore di $3m$: costo ammortizzato al più $3$. $\square$

**Lo stesso, con un salvadanaio.** Ogni aggiunta paga $3$ monete: una per scrivere, due messe da parte. Quando la lista passa da $2^k$ a $2^{k+1}$ posti, gli ultimi $2^{k-1}$ arrivati hanno due monete ciascuno: $2^k$, quante bastano a copiare tutti. Il salvadanaio non va mai sotto zero, quindi il costo vero non supera quello pagato. $\square$

**Un aumento fisso è quadratico.** Con $d$ posti in più ogni volta, le copie sono $d'+(d'+d)+(d'+2d)+\dots$, circa $\tfrac md$ termini fino a $m$: la somma è circa $\tfrac{m^2}{2d}$. Quindi $\Theta(m)$ per aggiunta, qualunque sia $d$. $\square$

## Esempi svolti {#esempi}

::: esempio Dimostrazione con le costanti
Dimostra dalla definizione che $3n^2+50n+7=\Theta(n^2)$.

**Il pavimento.** $3n^2+50n+7\ge3n^2$ per ogni $n\ge1$: $c_1=3$.

**Il soffitto.** Per $n\ge1$ si ha $50n\le50n^2$ e $7\le7n^2$: $c_2=60$, $n_0=1$.

**Una fascia più stretta.** $c_2=4$ richiede $50n+7\le n^2$, vera da $n_0=51$. Soffitto più basso, $n_0$ più lontano. Per la definizione basta trovarne uno.
:::

::: esempio Costo ammortizzato di un contatore binario
Un contatore di $k$ bit parte da zero e aumenta di uno $m$ volte. Un aumento può cambiare fino a $k$ bit. Quanti ne cambia in media?

**Colonna per colonna.** Il bit $0$ cambia ogni volta, il bit $1$ una volta su due, il bit $j$ una volta ogni $2^j$.

**La somma.** $\sum_j\lfloor\tfrac m{2^j}\rfloor<m(1+\tfrac12+\tfrac14+\dots)=2m$.

**La conclusione.** Caso peggiore $\Theta(k)$, ammortizzato meno di $2$. I cambi lunghi, come da $01111$ a $10000$, sono rari quanto sono costosi.
:::

Il programma conta le copie di una lista che cresce in quattro modi, poi chiede a Python quando cambia davvero il blocco di memoria di una sua lista.

```python Quanto costa aggiungere
import sys

def copie(m, allarga):
    posti = 1
    totale = 0
    for n in range(m):
        if n == posti:
            totale += n
            posti = allarga(posti)
    return totale

modi = {
    "doppio": lambda p: 2 * p,
    "un ottavo in più": lambda p: p + p // 8 + 6,
    "+1000": lambda p: p + 1000,
    "+1": lambda p: p + 1,
}
print("copie per aggiunta")
for nome, f in modi.items():
    print(f"{nome:17}", *(f"{copie(m, f) / m:10.2f}" for m in (1_000, 10_000, 100_000)))

v, ultimo, cambi = [], 0, 0
for k in range(100_000):
    v.append(k)
    if sys.getsizeof(v) != ultimo:
        ultimo, cambi = sys.getsizeof(v), cambi + 1
print("cambi di blocco in una lista di Python:", cambi)
>>> uscita
copie per aggiunta
doppio                  1.02       1.64       1.31
un ottavo in più        7.05       7.81       8.46
+1000                   0.00       4.50      49.50
+1                    499.50    4999.50   49999.50
cambi di blocco in una lista di Python: 66
```

Allargarsi di un ottavo costa più copie del raddoppio, e la media si ferma lo stesso: conta che l'aumento sia **in proporzione**. Python fa così, e su centomila aggiunte cambia blocco qualche decina di volte.

## Gli errori tipici {#errori}

::: errore Limite superiore usato come stima esatta
«Questo metodo è $O(n^3)$, quello è $O(n^2)$, quindi il secondo è più veloce»: il primo potrebbe costare $n$, e la frase sarebbe vera. Per confrontare servono $\Theta$, oppure un limite dal basso sul primo.
:::

::: errore O grande associato al caso peggiore
$O$ e $\Omega$ sono relazioni fra funzioni. Il caso peggiore, il medio e il migliore sono tre funzioni, e di ciascuna si possono dire tutte e tre le lettere.
:::

::: errore Costante trascurata quando conta
Due metodi $\Theta(n)$ possono differire di mille volte. La notazione serve a scegliere fra crescite diverse; a parità di crescita si misura.
:::

## Esercizi {#esercizi}

::: esercizio Verifica di quattro relazioni [base]
Decidi: (a) $5n+3=O(n^2)$; (b) $n^2=O(5n+3)$; (c) $\log_2n=\Theta(\log_{10}n)$; (d) $2^{n+1}=O(2^n)$; (e) $2^{2n}=O(2^n)$.
>>> soluzione
**Vere.** (a), (c) con fattore $\log_210\approx3{,}32$, (d) con fattore $2$.
---
**False.** (b): $\tfrac{n^2}{5n+3}$ cresce senza limite. (e): $\tfrac{2^{2n}}{2^n}=2^n$, nessuna costante la contiene.
:::

::: esercizio Semplificazione con Theta [base]
Scrivi con $\Theta$, nel modo più semplice: $7n\log_2n+n^2$; $\tfrac{n(n-1)}2$; $3\sqrt n+\log_2n$; $\log_2(n^5)$; $n+n\,(1+\tfrac12+\dots+\tfrac1n)$.
>>> soluzione
**Le prime.** $\Theta(n^2)$; $\Theta(n^2)$; $\Theta(\sqrt n)$.
---
**Le altre.** $5\log_2n=\Theta(\log n)$; la somma armonica è $\Theta(\log n)$, quindi $\Theta(n\log n)$.
:::

::: esercizio Costo per un fattore di crescita generico [medio]
Una lista si allarga ogni volta di un fattore $\varphi>1$. Mostra che le copie per aggiunta sono al più circa $\tfrac{\varphi}{\varphi-1}$ subito dopo una copia. Quanto fa per $\varphi=2$, $1{,}5$, $1{,}125$? Quanta memoria resta vuota, al massimo?
>>> soluzione
**La somma.** Le copie sono $m+\tfrac m\varphi+\tfrac m{\varphi^2}+\dots\le m\,\tfrac1{1-1/\varphi}=m\,\tfrac\varphi{\varphi-1}$, dove $m$ sono gli elementi dell'ultima copia.
---
**I valori.** $2$; $3$; $9$.
---
**Lo spazio.** Appena allargata, la lista usa $\tfrac1\varphi$ dei posti: ne resta vuota la frazione $1-\tfrac1\varphi$, cioè $50\%$, $33\%$, $11\%$. Meno copie o meno spreco: si sceglie.
:::

::: esercizio Oscillazioni nel ridimensionamento [medio]
Una lista raddoppia quando è piena e si dimezza appena è piena a metà. Trova una sequenza di aggiunte e tolte che costa $\Theta(n)$ **ogni** volta. Perché dimezzare quando è piena a un quarto risolve?
>>> soluzione
**La sequenza.** Con $n=2^k$ posti pieni, aggiungi uno: raddoppia, $n$ copie. Togline uno: è a metà, si dimezza, $n$ copie. Aggiungi, togli, e così via.
---
**Il rimedio.** Dopo un cambio la lista è piena a metà. Per riempirla ne servono $\tfrac n2$ in più, con $n$ il numero di posti; per scendere a un quarto, $\tfrac n4$ in meno.
---
**Il costo.** Ogni cambio è preceduto da almeno $\tfrac n4$ operazioni e copia al più $n$ elementi: quattro monete a operazione bastano. Ammortizzato $O(1)$.
:::

::: esercizio Funzioni inconfrontabili [avanzato]
Trova due funzioni positive crescenti $f,g$ per cui $f=O(g)$ e $g=O(f)$ sono entrambe false. Poi dimostra che $\log_2n!=\Theta(n\log n)$ senza la formula di Stirling.
>>> soluzione
**Due scale sfasate.** Costruisci due scale che a turno restano ferme mentre l'altra esplode. $f$ è costante sugli intervalli di posto dispari e $g$ su quelli di posto pari; quando si muove, ciascuna sale fino a $n$ volte il valore dell'altra. Per esempio $f(n)=k!$ con $k$ il più grande pari $\le n$, $g(n)=k!$ con $k$ il più grande dispari $\le n$.
---
**Il controllo.** Per $n$ pari $\tfrac fg=\tfrac{n!}{(n-1)!}=n$, per $n$ dispari $\tfrac gf=n$: nessuna costante contiene l'uno o l'altro rapporto. $\square$
---
**Il fattoriale.** Soffitto: $n!\le n^n$, quindi $\log_2n!\le n\log_2n$. Pavimento: almeno $\tfrac n2$ fattori sono $\ge\tfrac n2$, quindi $\log_2n!\ge\tfrac n2\log_2\tfrac n2=\tfrac n2(\log_2n-1)\ge\tfrac n4\log_2n$ per $n\ge4$. $\square$
:::

## Hai capito? {#domande}

::: domanda Interpretazione di un limite superiore
Un algoritmo ha costo $O(n^2)$ nel caso peggiore. Quale frase è garantita?
( ) Raddoppiando $n$ il tempo quadruplica. | Potrebbe crescere di meno: $O$ è un soffitto.
( ) Su qualche ingresso fa almeno $n^2$ operazioni. | Sarebbe un'affermazione con $\Omega$.
(x) Per $n$ abbastanza grande nessun ingresso costa più di $c\,n^2$. | Con una certa costante $c$, uguale per tutti.
:::

::: domanda Costo medio e costo ammortizzato
In che cosa il costo ammortizzato è diverso dal costo medio su dati casuali?
(x) Vale per ogni sequenza di operazioni, senza ipotesi sul caso. | È un totale garantito, diviso per il numero di operazioni.
( ) Assicura che ogni operazione sia veloce. | Una singola operazione può costare moltissimo.
( ) È sempre più piccolo. | Le due quantità rispondono a domande diverse.
:::

::: domanda Cambio di base e crescita
Quale cambio di base modifica la crescita?
( ) Da $\log_2n$ a $\log_{10}n$. | Differiscono per il fattore $3{,}32$.
( ) Da $n\log_2n$ a $n\ln n$. | Anche qui c'è soltanto un fattore.
(x) Da $2^n$ a $10^n$. | Il rapporto è $5^n$, che cresce senza limite.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $O$ è un soffitto, $\Omega$ un pavimento, $\Theta$ entrambi: a meno di un fattore, da un certo $n$ in poi.
- Prima si dice quale costo si descrive, poi si usa la lettera.
- Allargarsi in proporzione rende $O(1)$ il costo ammortizzato di un'aggiunta.
- Il costo ammortizzato è un totale garantito; una singola operazione può essere cara.
:::

**Prima di questa lezione**: [Ordine di crescita](unit:costo-degli-algoritmi-1), [Array, liste, pile e code](unit:strutture-dati-1).

**Dopo questa lezione**: [Ricorrenze e teorema principale](unit:costo-degli-algoritmi-3).

**Per approfondire**: D. E. Knuth, *Big Omicron and Big Omega and Big Theta*, 1976; T. H. Cormen e altri, *Introduction to Algorithms*, i capitoli sulla crescita delle funzioni e sull'analisi ammortizzata.
