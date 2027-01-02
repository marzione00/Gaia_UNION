---
unit: correzione-degli-errori-2
titolo: Codice di Shor
sottotitolo: Chi ripara gli scambi e i segni ripara qualunque cosa, e nove qubit bastano
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Aumento degli errori di segno
Il codice con tre qubit ripara gli scambi. Un rovescio del segno, $Z$, su uno qualunque dei tre porta $\alpha\ket{000}+\beta\ket{111}$ in $\alpha\ket{000}-\beta\ket{111}$, e nessuna domanda se ne accorge. I qubit esposti sono tre, e il danno è tre volte più probabile. E poi ci sono le rotazioni di ogni angolo, le cadute di energia, i qubit persi. Serve un codice per ognuno?
:::

No. Bastano gli scambi e i segni. Un codice che ripara $X$ e $Z$ su un qubit ripara **tutto** ciò che può succedere a quel qubit, senza che nessuno abbia fatto l'elenco dei guasti possibili. È il fatto più sorprendente dell'intera teoria, e la ragione per cui una macchina quantistica affidabile è pensabile.

## L'idea in parole {#idea}

::: idea Righe e colonne
Un quaderno ha tre pagine, e su ogni pagina la stessa parola è scritta tre volte. Se una lettera è macchiata si confrontano le tre scritte della pagina. Se una pagina intera è capovolta si confrontano le pagine fra loro. Due confronti diversi, uno dentro la pagina e uno fra le pagine, scoprono due guasti diversi.
:::

Così lavorano i nove qubit di Peter Shor. Dentro ogni blocco di tre si cercano gli scambi, con le due domande che conosci. Fra i blocchi si confrontano i segni, con altre due.

L'analogia ha due limiti.

- Una pagina capovolta si vede guardandola. Il segno di un blocco è invisibile a chi guarda i suoi qubit: si trova soltanto confrontando due blocchi interi.
- Sul quaderno macchie e capovolgimenti sono due incidenti separati. Un errore quantistico è di solito una sovrapposizione di entrambi, e saranno le domande a separarli.

## L'esperimento guidato {#esperimento}

Nel laboratorio si sceglie un tipo di errore e si toccano i qubit. Le luci dentro i blocchi confrontano le cifre dei vicini, le due a destra confrontano i segni di due blocchi.

::: previsione Degenerazione degli errori di segno
Una $Z$ colpisce il qubit $7$. Le domande sanno dire quale dei tre qubit del primo blocco è stato colpito?
( ) Sì, con le luci dentro il blocco.
( ) Sì, con le due luci a destra.
(x) No, ed è indifferente.
( ) No, e quindi l'errore resta.
>>> esito
Una $Z$ su $8$, su $7$ o su $6$ ha lo stesso effetto: rovescia il segno del blocco. Il rimedio ne applica una su $8$, e il segno torna giusto. Due errori con lo stesso effetto hanno lo stesso rimedio, e il nome del colpevole è superfluo.
:::

::: laboratorio sindromi
{"vista":"nove","x":[],"z":[7],"tipo":"X"}
---
Aggiungi una $X$ sul qubit $4$: il codice ripara i due errori insieme? Prova poi una $Y$ da sola. Infine cerca due errori che lo ingannano: due $X$ nello stesso blocco, due in blocchi diversi, due $Z$ nello stesso blocco, due in blocchi diversi. Quali coppie sopravvivono?
:::

Due $X$ ingannano soltanto se stanno nello stesso blocco, due $Z$ soltanto se stanno in blocchi diversi. Nello stesso blocco due $Z$ si annullano: rovesciano il segno due volte.

## Il formalismo {#formalismo}

**Guardare di fianco.** La porta $H$ scambia i ruoli: $HZH=X$. Un rovescio del segno, visto nella base $\ket+,\ket-$, è uno scambio. Il codice $\alpha\ket{+++}+\beta\ket{---}$ ripara quindi i segni con lo stesso ragionamento della [lezione precedente](unit:correzione-degli-errori-1).

**Uno dentro l'altro.** Si parte dal codice per i segni e si protegge ognuno dei suoi tre qubit con il codice per gli scambi. $\ket\pm$ diventa $\tfrac{\ket{000}\pm\ket{111}}{\sqrt2}$, e

$$\ket{0_L}=\Bigl(\tfrac{\ket{000}+\ket{111}}{\sqrt2}\Bigr)^{\otimes3},\qquad\ket{1_L}=\Bigl(\tfrac{\ket{000}-\ket{111}}{\sqrt2}\Bigr)^{\otimes3}.$$

La $L$ sta per **logico**: il qubit protetto, distinto dai nove **fisici** che lo contengono.

::: lettura Otto domande
{"w":436,"h":212,"items":[{"t":"rect","p":[26,20,210,48],"c":"muted","r":10,"vuoto":true},{"t":"line","p":[74,44,115,44],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[58,44,15],"c":"body"},{"t":"poly","pts":[[73.0,44.0],[72.7,46.9],[71.9,49.7],[70.5,52.3],[68.6,54.6],[66.3,56.5],[63.7,57.9],[60.9,58.7],[58.0,59.0],[55.1,58.7],[52.3,57.9],[49.7,56.5],[47.4,54.6],[45.5,52.3],[44.1,49.7],[43.3,46.9],[43.0,44.0],[43.3,41.1],[44.1,38.3],[45.5,35.7],[47.4,33.4],[49.7,31.5],[52.3,30.1],[55.1,29.3],[58.0,29.0],[60.9,29.3],[63.7,30.1],[66.3,31.5],[68.6,33.4],[70.5,35.7],[71.9,38.3],[72.7,41.1],[73.0,44.0]],"c":"ax","w":1.8},{"t":"text","p":[58,49],"s":"8","size":14.5,"c":"ax"},{"t":"line","p":[147,44,188,44],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[131,44,15],"c":"body"},{"t":"poly","pts":[[146.0,44.0],[145.7,46.9],[144.9,49.7],[143.5,52.3],[141.6,54.6],[139.3,56.5],[136.7,57.9],[133.9,58.7],[131.0,59.0],[128.1,58.7],[125.3,57.9],[122.7,56.5],[120.4,54.6],[118.5,52.3],[117.1,49.7],[116.3,46.9],[116.0,44.0],[116.3,41.1],[117.1,38.3],[118.5,35.7],[120.4,33.4],[122.7,31.5],[125.3,30.1],[128.1,29.3],[131.0,29.0],[133.9,29.3],[136.7,30.1],[139.3,31.5],[141.6,33.4],[143.5,35.7],[144.9,38.3],[145.7,41.1],[146.0,44.0]],"c":"ax","w":1.8},{"t":"text","p":[131,49],"s":"7","size":14.5,"c":"ax"},{"t":"circle","p":[204,44,15],"c":"body"},{"t":"poly","pts":[[219.0,44.0],[218.7,46.9],[217.9,49.7],[216.5,52.3],[214.6,54.6],[212.3,56.5],[209.7,57.9],[206.9,58.7],[204.0,59.0],[201.1,58.7],[198.3,57.9],[195.7,56.5],[193.4,54.6],[191.5,52.3],[190.1,49.7],[189.3,46.9],[189.0,44.0],[189.3,41.1],[190.1,38.3],[191.5,35.7],[193.4,33.4],[195.7,31.5],[198.3,30.1],[201.1,29.3],[204.0,29.0],[206.9,29.3],[209.7,30.1],[212.3,31.5],[214.6,33.4],[216.5,35.7],[217.9,38.3],[218.7,41.1],[219.0,44.0]],"c":"ax","w":1.8},{"t":"text","p":[204,49],"s":"6","size":14.5,"c":"ax"},{"t":"rect","p":[26,82,210,48],"c":"muted","r":10,"vuoto":true},{"t":"line","p":[74,106,115,106],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[58,106,15],"c":"body"},{"t":"poly","pts":[[73.0,106.0],[72.7,108.9],[71.9,111.7],[70.5,114.3],[68.6,116.6],[66.3,118.5],[63.7,119.9],[60.9,120.7],[58.0,121.0],[55.1,120.7],[52.3,119.9],[49.7,118.5],[47.4,116.6],[45.5,114.3],[44.1,111.7],[43.3,108.9],[43.0,106.0],[43.3,103.1],[44.1,100.3],[45.5,97.7],[47.4,95.4],[49.7,93.5],[52.3,92.1],[55.1,91.3],[58.0,91.0],[60.9,91.3],[63.7,92.1],[66.3,93.5],[68.6,95.4],[70.5,97.7],[71.9,100.3],[72.7,103.1],[73.0,106.0]],"c":"ax","w":1.8},{"t":"text","p":[58,111],"s":"5","size":14.5,"c":"ax"},{"t":"line","p":[147,106,188,106],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[131,106,15],"c":"body"},{"t":"poly","pts":[[146.0,106.0],[145.7,108.9],[144.9,111.7],[143.5,114.3],[141.6,116.6],[139.3,118.5],[136.7,119.9],[133.9,120.7],[131.0,121.0],[128.1,120.7],[125.3,119.9],[122.7,118.5],[120.4,116.6],[118.5,114.3],[117.1,111.7],[116.3,108.9],[116.0,106.0],[116.3,103.1],[117.1,100.3],[118.5,97.7],[120.4,95.4],[122.7,93.5],[125.3,92.1],[128.1,91.3],[131.0,91.0],[133.9,91.3],[136.7,92.1],[139.3,93.5],[141.6,95.4],[143.5,97.7],[144.9,100.3],[145.7,103.1],[146.0,106.0]],"c":"ax","w":1.8},{"t":"text","p":[131,111],"s":"4","size":14.5,"c":"ax"},{"t":"circle","p":[204,106,15],"c":"body"},{"t":"poly","pts":[[219.0,106.0],[218.7,108.9],[217.9,111.7],[216.5,114.3],[214.6,116.6],[212.3,118.5],[209.7,119.9],[206.9,120.7],[204.0,121.0],[201.1,120.7],[198.3,119.9],[195.7,118.5],[193.4,116.6],[191.5,114.3],[190.1,111.7],[189.3,108.9],[189.0,106.0],[189.3,103.1],[190.1,100.3],[191.5,97.7],[193.4,95.4],[195.7,93.5],[198.3,92.1],[201.1,91.3],[204.0,91.0],[206.9,91.3],[209.7,92.1],[212.3,93.5],[214.6,95.4],[216.5,97.7],[217.9,100.3],[218.7,103.1],[219.0,106.0]],"c":"ax","w":1.8},{"t":"text","p":[204,111],"s":"3","size":14.5,"c":"ax"},{"t":"rect","p":[26,144,210,48],"c":"muted","r":10,"vuoto":true},{"t":"line","p":[74,168,115,168],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[58,168,15],"c":"body"},{"t":"poly","pts":[[73.0,168.0],[72.7,170.9],[71.9,173.7],[70.5,176.3],[68.6,178.6],[66.3,180.5],[63.7,181.9],[60.9,182.7],[58.0,183.0],[55.1,182.7],[52.3,181.9],[49.7,180.5],[47.4,178.6],[45.5,176.3],[44.1,173.7],[43.3,170.9],[43.0,168.0],[43.3,165.1],[44.1,162.3],[45.5,159.7],[47.4,157.4],[49.7,155.5],[52.3,154.1],[55.1,153.3],[58.0,153.0],[60.9,153.3],[63.7,154.1],[66.3,155.5],[68.6,157.4],[70.5,159.7],[71.9,162.3],[72.7,165.1],[73.0,168.0]],"c":"ax","w":1.8},{"t":"text","p":[58,173],"s":"2","size":14.5,"c":"ax"},{"t":"line","p":[147,168,188,168],"c":"force","w":3,"parte":"i"},{"t":"circle","p":[131,168,15],"c":"body"},{"t":"poly","pts":[[146.0,168.0],[145.7,170.9],[144.9,173.7],[143.5,176.3],[141.6,178.6],[139.3,180.5],[136.7,181.9],[133.9,182.7],[131.0,183.0],[128.1,182.7],[125.3,181.9],[122.7,180.5],[120.4,178.6],[118.5,176.3],[117.1,173.7],[116.3,170.9],[116.0,168.0],[116.3,165.1],[117.1,162.3],[118.5,159.7],[120.4,157.4],[122.7,155.5],[125.3,154.1],[128.1,153.3],[131.0,153.0],[133.9,153.3],[136.7,154.1],[139.3,155.5],[141.6,157.4],[143.5,159.7],[144.9,162.3],[145.7,165.1],[146.0,168.0]],"c":"ax","w":1.8},{"t":"text","p":[131,173],"s":"1","size":14.5,"c":"ax"},{"t":"circle","p":[204,168,15],"c":"body"},{"t":"poly","pts":[[219.0,168.0],[218.7,170.9],[217.9,173.7],[216.5,176.3],[214.6,178.6],[212.3,180.5],[209.7,181.9],[206.9,182.7],[204.0,183.0],[201.1,182.7],[198.3,181.9],[195.7,180.5],[193.4,178.6],[191.5,176.3],[190.1,173.7],[189.3,170.9],[189.0,168.0],[189.3,165.1],[190.1,162.3],[191.5,159.7],[193.4,157.4],[195.7,155.5],[198.3,154.1],[201.1,153.3],[204.0,153.0],[206.9,153.3],[209.7,154.1],[212.3,155.5],[214.6,157.4],[216.5,159.7],[217.9,162.3],[218.7,165.1],[219.0,168.0]],"c":"ax","w":1.8},{"t":"text","p":[204,173],"s":"0","size":14.5,"c":"ax"},{"t":"poly","pts":[[240,52],[262,52],[262,98],[240,98]],"c":"accent","w":3,"parte":"f"},{"t":"poly","pts":[[240,114],[262,114],[262,160],[240,160]],"c":"accent","w":3,"parte":"f"},{"t":"text","p":[282,40],"s":"uguali?","size":14.5,"c":"force","a":"start","parte":"i"},{"t":"text","p":[282,60],"s":"due volte per blocco","size":14.5,"c":"force","a":"start","parte":"i"},{"t":"text","p":[282,126],"s":"stesso segno?","size":14.5,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[282,146],"s":"due volte in tutto","size":14.5,"c":"accent","a":"start","parte":"f"}]}
---
$$\parte{i}{Z_8Z_7,\ Z_7Z_6,\ Z_5Z_4,\ Z_4Z_3,\ Z_2Z_1,\ Z_1Z_0}\qquad\parte{f}{X_8X_7X_6X_5X_4X_3,\ \ X_5X_4X_3X_2X_1X_0}$$

[i] sei domande : le cifre dei vicini, dentro ogni blocco. Trovano una $X$
[f] due domande : i segni di due blocchi vicini. Una $Z$ in un blocco li rende diversi
:::

$X_8X_7X_6$ scambia $\ket{000}$ e $\ket{111}$: vale $+1$ sul blocco con il più, $-1$ su quello con il meno. Il prodotto su due blocchi è $+1$ se i segni sono uguali, e tace su quale sia: di nuovo, una domanda sull'errore che ignora il dato.

::: legge Sufficienza degli errori $X$ e $Z$
Qualunque operazione su un qubit si scrive come

$$E=a\,I+b\,X+c\,Y+d\,Z,\qquad Y=iXZ.$$

Un codice che ripara $X$ e $Z$ su un qubit ripara ogni $E$ su quel qubit.
:::

Il motivo è lo stesso delle rotazioni della lezione precedente. Dopo $E$ lo stato è una sovrapposizione di quattro casi, con quattro sindromi diverse. La misura ne sceglie uno, e da quel momento l'errore **è** $I$, $X$, $Y$ oppure $Z$. I numeri $a,b,c,d$ decidono soltanto con quale probabilità.

**Quanti qubit servono, al minimo.** Con $n$ qubit gli errori da distinguere sono $1+3n$: nessuno, oppure uno dei tre tipi su uno degli $n$. Ognuno ha bisogno di uno spazio suo, di due dimensioni, per ospitare il dato.

::: legge Limite di Hamming quantistico
Se a ogni errore corrisponde una sindrome diversa, serve

$$2\,(1+3n)\le2^n,$$

che è falso fino a $n=4$ e diventa un'uguaglianza a $n=5$. La condizione si chiama **limite di Hamming quantistico**.
:::

Un codice con cinque qubit esiste, e riempie lo spazio esattamente. I nove di Shor sono più del necessario, e in cambio hanno domande semplici. Quelli della prossima lezione sono sette.

::: metodo Procedimento di correzione
1. Leggi le due domande di ogni blocco: $10$, $11$, $01$ indicano il primo, il secondo, il terzo qubit. Applica $X$.
2. Leggi le due domande fra i blocchi: con la stessa regola indicano un blocco. Applica $Z$ su un suo qubit qualunque.
3. Una $Y$ accende entrambi i tipi di domande, e si ripara da sola con i due passi.
:::

::: approfondimento Origine dei codici quantistici
Nel $1995$ l'algoritmo di Shor aveva un anno, e molti lo consideravano un esercizio elegante: il rumore avrebbe distrutto ogni calcolo prima della fine. Rolf Landauer proponeva di aggiungere agli articoli sull'argomento un'avvertenza: l'apparato aveva poche speranze di funzionare. Lo stesso Shor rispose con lo schema dei nove qubit. L'anno dopo Andrew Steane ne trovò uno con sette, e altri due gruppi quello con cinque. In meno di un anno una fisica ritenuta fragile era diventata, almeno sulla carta, riparabile.
:::

## Le dimostrazioni {#dimostrazione}

**Le quattro matrici bastano.** $I,X,Y,Z$ sono quattro matrici $2\times2$ indipendenti, e lo spazio di quelle matrici ha dimensione quattro: ogni $E$ è una loro combinazione. $\square$

**La misura separa i quattro casi.** Siano $\ket\Psi$ lo stato protetto e $E$ un errore sul qubit $q$. $E\ket\Psi=a\ket\Psi+bX_q\ket\Psi+cY_q\ket\Psi+dZ_q\ket\Psi$. Ogni addendo è un autostato di tutte le otto domande, con risposte diverse dagli altri: nessuna luce, solo quelle nel blocco, tutte e due i tipi, solo quelle fra i blocchi. Misurare le domande proietta su uno di essi, senza toccare $\alpha$ e $\beta$, e il rimedio lo riporta a $\ket\Psi$. $\square$

**Anche i rumori.** Un [canale](unit:matrici-densita-e-canali-3) è una somma di operatori $K_k$, e ognuno è un $E$. Se ogni addendo si ripara, si ripara la somma. $\square$

**Le due domande miste sono compatibili.** $X_8\cdots X_3$ e $Z_8Z_7$ hanno in comune i qubit $8$ e $7$. Su ognuno $XZ=-ZX$, e i due segni si annullano: si possono misurare insieme. $\square$

## Esempi svolti {#esempi}

::: esempio Sindrome e correzione di $Y_4$
Scrivi le otto risposte e il rimedio per $Y_4$.

**La parte $X$.** Il qubit $4$ è in mezzo al secondo blocco: risposte $00\ 11\ 00$.

**La parte $Z$.** Il secondo blocco ha il segno rovesciato, diverso dal primo e dal terzo: $11$.

**Il rimedio.** $X_4$, e $Z$ su un qubit del secondo blocco, per esempio $Z_5$. L'errore $Y_4$ e il rimedio insieme fanno $Z_4Z_5$, che su $\tfrac{\ket{000}\pm\ket{111}}{\sqrt2}$ non ha effetto.
:::

::: esempio Perdita di un qubit
Qualcuno toglie il qubit $4$ e ne mette al suo posto uno qualunque, senza dirlo. Il dato si salva?

**Il rumore.** Sostituire un qubit con uno a caso equivale ad applicare $I$, $X$, $Y$ o $Z$ con probabilità $\tfrac14$ ciascuno.

**La correzione.** Ognuno dei quattro casi si ripara, quindi il dato torna perfetto.

**La lettura.** Se si può perdere un qubit intero, nessun qubit da solo contiene informazione sul dato: la sua [matrice densità](unit:matrici-densita-e-canali-2) è $\tfrac12I$ per ogni $\alpha$ e $\beta$.
:::

::: esempio Convenienza del codice a nove qubit
Ogni qubit subisce un errore con probabilità $p$, che è $X$, $Y$ o $Z$ alla pari. Le coppie di errori possibili sono $36\cdot9=324$, e $144$ ingannano il codice. Quanto vale l'errore finale per $p=1\%$?

**Il conto.** Una coppia precisa di errori ha probabilità $\bigl(\tfrac p3\bigr)^2$: in tutto $144\cdot\tfrac{p^2}9=16p^2$.

**Il valore.** $0{,}16\%$, sei volte meno dell'errore di partenza. Con $p=0{,}1\%$ il guadagno sale a sessanta volte.

**Il confine.** Il quadrato da solo metterebbe il pareggio a $\tfrac1{16}$. Contando anche i casi con tre errori e più, sta attorno all'$8{,}5\%$: oltre, proteggere costa più di quanto rende.
:::

```python Tutte le coppie di errori sui nove qubit
from itertools import combinations, product

BLOCCHI = ((8, 7, 6), (5, 4, 3), (2, 1, 0))
INDICA = {(1, 0): 0, (1, 1): 1, (0, 1): 2}
TIPI = {"X": (1, 0), "Z": (0, 1), "Y": (1, 1)}

def resta(errori):
    """Che cosa resta sul dato dopo il rimedio: scambio, segno."""
    x, z = [0] * 9, [0] * 9
    for q, t in errori:
        x[q] ^= TIPI[t][0]
        z[q] ^= TIPI[t][1]
    for b in BLOCCHI:
        s = (x[b[0]] ^ x[b[1]], x[b[1]] ^ x[b[2]])
        if any(s):
            x[b[INDICA[s]]] ^= 1
    segni = [z[a] ^ z[b] ^ z[c] for a, b, c in BLOCCHI]
    s = (segni[0] ^ segni[1], segni[1] ^ segni[2])
    if any(s):
        segni[INDICA[s]] ^= 1
    # tre segni rovesciati scambiano il dato; un blocco tutto rovesciato ne cambia il segno
    return segni[0], sum(x[b[0]] for b in BLOCCHI) % 2

singoli = [((q, t),) for q in range(9) for t in TIPI]
print("errori singoli riparati:", sum(resta(e) == (0, 0) for e in singoli), "/", len(singoli))
guasti = {}
for a, b in combinations(range(9), 2):
    for t, u in product(TIPI, repeat=2):
        chiave = "".join(sorted(t + u))
        male, tutti = guasti.get(chiave, (0, 0))
        guasti[chiave] = (male + (resta(((a, t), (b, u))) != (0, 0)), tutti + 1)
for chiave, (male, tutti) in sorted(guasti.items()):
    print(f"{chiave}: {male:3} su {tutti}")
totale = sum(male for male, _ in guasti.values())
print("coppie che ingannano:", totale, "coefficiente", totale / 9)
>>> uscita
errori singoli riparati: 27 / 27
XX:   9 su 36
XY:  18 su 72
XZ:   0 su 72
YY:  36 su 36
YZ:  54 su 72
ZZ:  27 su 36
coppie che ingannano: 144 coefficiente 16.0
```

Uno scambio e un segno insieme, su qubit diversi, si riparano sempre: i due tipi di domande lavorano in modo indipendente. Le coppie di segni falliscono tre volte più spesso di quelle di scambi.

## Gli errori tipici {#errori}

::: errore Identificazione univoca dell'errore
Il codice restituisce il dato giusto. Il nome del guasto, a volte, resta sconosciuto. Errori diversi con lo stesso effetto condividono la sindrome e il rimedio. Un codice così si dice *degenere*, ed è un vantaggio.
:::

::: errore Numero di errori correggibili
Il codice ripara **un** errore qualunque. Alcune coppie si riparano per fortuna, altre no. Per resistere a due errori qualunque serve un codice più grande.
:::

::: errore Correzione eseguita una sola volta
La correzione ripara gli errori avvenuti fino a quel momento, e un secondo dopo ne arrivano altri. Le domande si ripetono di continuo, per tutto il calcolo, e bisogna farle prima che gli errori diventino due.
:::

## Esercizi {#esercizi}

::: esercizio Interpretazione di una sindrome completa [base]
Le risposte sono $00\ 00\ 01$ dentro i blocchi e $00$ fra i blocchi. Quale rimedio applichi?
>>> soluzione
**Il blocco.** Il terzo, con i qubit $2,1,0$: $2$ e $1$ uguali, $1$ e $0$ diversi.
---
**Il rimedio.** $X_0$. Nessun segno da correggere.
:::

::: esercizio Errore di segno nel terzo blocco [base]
Avviene $Z_2$. Quali luci si accendono? Quale rimedio?
>>> soluzione
**Le luci.** Nessuna dentro i blocchi. Fra i blocchi: primo e secondo uguali, secondo e terzo diversi, cioè $01$.
---
**Il rimedio.** Una $Z$ su $2$, su $1$ o su $0$: l'effetto è lo stesso.
:::

::: esercizio Limite quantistico di Hamming [medio]
Verifica la disuguaglianza $2(1+3n)\le2^n$ per $n=3,4,5,7$. Quante sindromi restano inutilizzate con sette qubit?
>>> soluzione
**I casi.** $n=3$: $20>8$. $n=4$: $26>16$. $n=5$: $32=32$. $n=7$: $44<128$.
---
**Le sindromi.** Con sette qubit e un dato ci sono $\tfrac{128}2=64$ sindromi, e gli errori singoli ne usano $22$. Le altre $42$ corrispondono a coppie, uno scambio e un segno, che si riparano lo stesso.
:::

::: esercizio Correzione di una porta $S$ indesiderata [medio]
Il qubit $3$ subisce $S=\begin{pmatrix}1&0\\0&i\end{pmatrix}$. Scrivila come $aI+dZ$. Con quale probabilità le domande segnalano un errore?
>>> soluzione
**I coefficienti.** $a+d=1$ e $a-d=i$: $a=\tfrac{1+i}2$, $d=\tfrac{1-i}2$.
---
**La probabilità.** $|d|^2=\tfrac12$. Metà delle volte la misura annulla $S$, metà la completa in $Z$, che si ripara. Uno spostamento di fase di un quarto di giro è sparito in ogni caso.
:::

::: esercizio Operatori logici del codice [avanzato]
Dimostra che $\bar Z=X_8X_7X_6$ e $\bar X=Z_8Z_5Z_2$ agiscono sul qubit logico come $Z$ e $X$, commutano con tutte le domande e fra loro anticommutano.
>>> soluzione
**L'azione.** $X_8X_7X_6$ vale $+1$ su $\ket{0_L}$ e $-1$ su $\ket{1_L}$: è $Z$. $Z_8Z_5Z_2$ rovescia il segno di tutti e tre i blocchi, e scambia $\ket{0_L}$ con $\ket{1_L}$: è $X$.
---
**Con le domande.** $\bar Z$ incontra le $ZZ$ del primo blocco su due qubit: due segni meno, che si annullano. $\bar X$ incontra ogni domanda di sei $X$ su due qubit, uno per blocco: lo stesso.
---
**Fra loro.** Hanno in comune soltanto il qubit $8$: un segno meno, quindi $\bar X\bar Z=-\bar Z\bar X$. $\square$
:::

## Hai capito? {#domande}

::: domanda Discretizzazione degli errori continui
Un qubit può essere girato di qualunque angolo, perdere energia, sparire. Quanti tipi di errore deve saper riparare un codice?
( ) Tre, uno per ogni asse, con tre codici separati. | Riparati $X$ e $Z$, $Y$ si ripara da sola.
(x) Due, scambio e segno. | $Y$ è il loro prodotto, e tutto il resto una combinazione.
( ) Infiniti, uno per ogni angolo. | Ogni errore è una combinazione di quattro, e la misura ne sceglie una.
:::

::: domanda Coppia di errori di segno nello stesso blocco
Avvengono $Z_8$ e $Z_7$. Che cosa fa il codice?
( ) Segnala un errore e lo ripara male. | Nessuna luce si accende: i due segni si annullano.
(x) Non vede nulla, e il dato è intatto. | $Z_8Z_7$ è proprio una delle domande: lo stato protetto non la sente.
( ) Non vede nulla, e il dato è rovinato. | Il dato è intatto, perché il segno del blocco è tornato quello di prima.
:::

::: domanda Soglia di convenienza
Il codice con nove qubit ha un errore finale di circa $16p^2$. Quando peggiora le cose?
( ) Quando $p$ è molto piccolo, perché la protezione è inutile. | Proprio lì il guadagno è più grande.
( ) Mai: più qubit vuol dire più protezione. | I qubit in più sono anche bersagli in più.
(x) Quando $p$ supera qualche per cento. | $16p^2$ raggiunge $p$ a $\tfrac1{16}$, e il conto completo all'$8{,}5\%$: oltre, i qubit in più portano più errori di quanti ne riparano.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un rovescio del segno è uno scambio visto nella base $\ket+,\ket-$.
- Ogni errore su un qubit è una combinazione di $I,X,Y,Z$, e la misura della sindrome ne lascia uno.
- I nove qubit di Shor riparano un errore qualunque con otto domande: sei dentro i blocchi, due fra i blocchi.
- Il numero minimo di qubit per riparare un errore qualunque è cinque.
:::

**Prima di questa lezione**: [Codice a ripetizione](unit:correzione-degli-errori-1); [Canali quantistici](unit:matrici-densita-e-canali-3).

**Dopo questa lezione**: [Codice di Steane e stabilizzatori](unit:correzione-degli-errori-3).

**Per approfondire**: P. W. Shor, «Scheme for reducing decoherence in quantum computer memory», 1995; R. Laflamme, C. Miquel, J. P. Paz, W. H. Zurek, «Perfect quantum error correcting code», 1996; E. Knill, R. Laflamme, «Theory of quantum error-correcting codes», 1997; N. D. Mermin, *Quantum Computer Science*, capitolo 5.
