---
id: m09
titolo: Il calcolo dell'elio
sottotitolo: Stimare l'energia dell'atomo di elio con il principio variazionale, ricavare una carica efficace dal calcolo e metterla alla prova sugli ioni con due elettroni
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: sito:abbandonato
concetti: approssimazione orbitale; carica nucleare efficace e regole di Slater; schermo e penetrazione; energia di ionizzazione
fonti: E. A. Hylleraas, Neue Berechnung der Energie des Heliums im Grundzustande, sowie des tiefsten Terms von Ortho-Helium, Zeitschrift für Physik 54 (1929) 347-366; P. W. Atkins, R. Friedman, Molecular Quantum Mechanics, 5ª edizione, Oxford University Press, 2011, capitolo 7; A. Kramida, Yu. Ralchenko, J. Reader e NIST ASD Team, NIST Atomic Spectra Database, versione 5, energie di ionizzazione; Libro della galassia, capitolo «Periodicità e carica efficace», riquadro «Una stima per l'elio»
---
## Che cosa si vuole dimostrare {#obiettivo}

In un magazzino abbandonato vicino a {{colonia}}, che la scuola usa come aula per le lezioni sul campo, Matías Lagos scrive alla lavagna l'obiettivo della giornata. Per l'atomo di elio, con due elettroni, manca una soluzione esatta. Si può però stimare la sua energia con un metodo che usa soltanto le funzioni d'onda dell'idrogeno e un'idea semplice, e il calcolo produce da solo una carica nucleare efficace. Si vuole mostrare che la stima è vicina al valore misurato, che la carica efficace che ne esce coincide quasi con quella delle regole di Slater, e dove il metodo smette di funzionare.

## Primo tentativo: ignorare la repulsione {#senza}

Se i due elettroni dell'elio non si respingessero, ciascuno si comporterebbe come l'unico elettrone di uno ione con carica nucleare $Z = 2$, con energia $-13{,}6\un{eV} \times Z^2 = -54{,}4$ elettronvolt. L'energia totale sarebbe $-108{,}8$ elettronvolt. Il valore sperimentale si ottiene sommando le due energie di ionizzazione dell'elio, 24,59 e 54,42 elettronvolt, e cambiando segno: $-79{,}01$ elettronvolt. Il primo tentativo sbaglia del 38 per cento. La repulsione fra gli elettroni conta, e molto.

## Il principio variazionale {#variazionale}

Il metodo variazionale offre una strada migliore. Il suo enunciato è semplice: qualunque funzione d'onda di prova si scelga, l'energia media calcolata con essa è maggiore o uguale all'energia vera dello stato fondamentale. Se la funzione di prova contiene un parametro regolabile, conviene scegliere il valore del parametro che rende minima l'energia: si ottiene la migliore stima possibile con quella forma di funzione.

Come funzione di prova si sceglie il prodotto di due orbitali $1s$ di tipo idrogenoide, uno per elettrone, con una carica $\zeta$ al posto di $Z$. L'idea fisica è chiara: ciascun elettrone vede il nucleo parzialmente schermato dall'altro, e la carica $\zeta$ rappresenta proprio quella schermatura, da determinare con il calcolo.

## L'energia in funzione di $\zeta$ {#funzione}

Conviene usare come unità di energia l'hartree, che vale 27,211 elettronvolt, cioè il doppio dell'energia di ionizzazione dell'idrogeno. In queste unità un elettrone in un orbitale $1s$ di carica $\zeta$ ha un'energia cinetica media $\zeta^2/2$ e una distanza media inversa dal nucleo $\langle 1/r\rangle = \zeta$. L'energia media dei due elettroni contiene tre termini: l'energia cinetica, $2 \times \zeta^2/2$; l'attrazione verso il nucleo di carica reale $Z$, $2 \times (-Z\zeta)$; la repulsione media fra i due elettroni, che un integrale classico della teoria dà uguale a $\tfrac58\zeta$. In tutto

$$E(\zeta) = \zeta^2 - 2Z\zeta + \frac58\,\zeta.$$

## Da dove viene il termine di repulsione {#repulsione}

Il terzo termine merita un commento. Se si immagina ciascun elettrone come una nube sferica di carica distribuita secondo l'orbitale $1s$, la repulsione fra le due nubi si calcola come quella fra due distribuzioni di carica della fisica classica, e il risultato è proprio $\tfrac58\zeta$ hartree. L'attrazione di un elettrone verso il nucleo vale invece $Z\zeta$: il confronto dice che, in media, i due elettroni si respingono con un'intensità pari a poco più della metà di quella con cui ciascuno è attratto da una carica unitaria posta nel nucleo. Gli elettroni stanno spesso da parti opposte del nucleo, e la distanza fra loro è in media maggiore della distanza di ciascuno dal centro. La stima tratta però le due nubi come indipendenti: è qui che manca la correlazione fra le posizioni dei due elettroni.

## Il minimo {#minimo}

Ponendo uguale a zero la derivata rispetto a $\zeta$ si trova

$$2\zeta - 2Z + \frac58 = 0\qquad\Longrightarrow\qquad \zeta = Z - \frac{5}{16}.$$

Sostituendo nell'espressione dell'energia si ottiene $E = -\zeta^2$ hartree. Per l'elio, $\zeta = 2 - 0{,}3125 = 1{,}6875$, e l'energia vale $-2{,}848$ hartree, cioè $-77{,}49$ elettronvolt. L'errore rispetto al valore sperimentale scende dal 38 per cento a meno del 2. Una funzione d'onda costruita con gli orbitali dell'idrogeno, con un solo parametro scelto bene, descrive l'atomo di elio quasi correttamente.

## La carica efficace che esce dal calcolo {#zeff}

Il risultato contiene una sorpresa. Il valore ottimale $\zeta = Z - 0{,}3125$ dice che ciascun elettrone vede il nucleo come se la sua carica fosse ridotta di circa tre decimi di unità dall'altro elettrone. Le regole di Slater, ricavate nel 1930 dagli spettri e dalle dimensioni degli atomi, assegnano a un elettrone $1s$ che ne schermi un altro proprio il contributo 0,30. Due strade indipendenti, un calcolo variazionale e un insieme di regole empiriche, portano allo stesso numero: la carica efficace è meno arbitraria di quanto sembri.

Il valore piccolo della schermatura ha anche un significato. Due elettroni dello stesso orbitale si trovano mediamente alla stessa distanza dal nucleo, e ciascuno passa circa metà del tempo più vicino al nucleo dell'altro: si schermano poco. È lo stesso motivo per cui, lungo un periodo, gli elettroni dello stesso guscio si schermano a vicenda soltanto per una frazione di carica, e la carica efficace cresce.

## Gli ioni con due elettroni {#ioni}

La formula si applica a tutti gli ioni con due elettroni. Per lo ione litio $\mathrm{Li^+}$, con $Z = 3$, si ottiene $\zeta = 2{,}6875$ e un'energia di $-196{,}5$ elettronvolt, contro i $-198{,}1$ misurati: l'errore scende sotto l'uno per cento. Per lo ione berillio $\mathrm{Be^{2+}}$ l'errore è dello 0,4 per cento. L'approssimazione migliora al crescere della carica nucleare, perché l'attrazione del nucleo domina sempre di più sulla repulsione fra gli elettroni, e la parte trattata in modo approssimato pesa sempre meno.

Per lo ione idruro $\mathrm{H^-}$, con $Z = 1$, il calcolo fallisce in modo istruttivo. Si ottiene $\zeta = 0{,}6875$ e un'energia di $-12{,}86$ elettronvolt, più alta dei $-13{,}61$ di un atomo di idrogeno con un elettrone libero lontano: il metodo prevede che lo ione idruro non esista. Lo ione idruro invece esiste, legato da circa 0,75 elettronvolt, ed è importante in molti composti dei metalli. Il calcolo trascura un effetto: i due elettroni si evitano istante per istante, uno vicino al nucleo quando l'altro è lontano. Questa correlazione fra le loro posizioni vale circa un elettronvolt, poco per l'elio, decisivo per lo ione idruro.

## Che cosa resta fuori {#correlazione}

Nel 1929 Egil Hylleraas introdusse nella funzione di prova la distanza fra i due elettroni, e ottenne l'energia dell'elio con un errore di poche parti su diecimila. Oggi calcoli dello stesso tipo, con migliaia di termini, riproducono l'energia dell'elio con più cifre di quante se ne possano misurare. Il metodo è lo stesso della lavagna: una funzione di prova, un principio variazionale, un minimo. Cambiano soltanto la ricchezza della funzione e la potenza dei calcolatori.

## Domande {#esercizi}

::: esercizio Lo ione berillio [medio]
Calcola $\zeta$ e l'energia stimata dello ione $\mathrm{Be^{2+}}$, con $Z = 4$, in hartree e in elettronvolt. Confrontala con il valore sperimentale, $-371{,}6$ elettronvolt.
>>> soluzione
$\zeta = 4 - 0{,}3125 = 3{,}6875$; $E = -\zeta^2 \approx -13{,}60$ hartree, cioè circa $-370{,}0$ elettronvolt: l'errore è dello 0,4 per cento.
:::

::: esercizio La prima ionizzazione dell'elio [avanzato]
Usa la stima variazionale per calcolare la prima energia di ionizzazione dell'elio, sapendo che lo ione $\mathrm{He^+}$ ha energia $-54{,}4$ elettronvolt. Confrontala con il valore misurato, 24,59 elettronvolt.
>>> soluzione
$I_1 = -54{,}4 - (-77{,}49) \approx 23{,}1$ elettronvolt, circa il 6 per cento in meno del valore misurato: un errore piccolo sull'energia totale diventa più grande su una differenza.
:::
