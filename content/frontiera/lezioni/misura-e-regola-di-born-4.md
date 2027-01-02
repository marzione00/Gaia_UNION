---
unit: misura-e-regola-di-born-4
titolo: Teorema di non clonazione
sottotitolo: Che cosa è vietato copiare, e quante volte bisogna ripetere
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Banconota quantistica di Wiesner
Intorno al $1970$ uno studente, Stephen Wiesner, immaginò una banconota con venti fotoni intrappolati dentro. La banca sceglie a caso la polarizzazione di ognuno fra quattro, e annota l'elenco accanto al numero di serie. Chi la controlla in banca, conoscendo l'elenco, verifica ogni fotone. Il falsario ha la banconota in mano e tutto il tempo che vuole. Perché non riesce a farne due?
:::

Il suo articolo fu rifiutato, e uscì solo nel $1983$. Dentro c'era un principio di cui oggi si vive in ogni laboratorio di informazione quantistica: uno stato sconosciuto non ha fotocopie. Da qui discendono due conseguenze pratiche, e questa lezione le mette in fila. Per conoscere uno stato servono molte preparazioni, e bisogna saperle contare.

## L'idea in parole {#idea}

::: idea La fotocopiatrice che conosce solo due pagine
Immagina una fotocopiatrice addestrata su due pagine: una tutta bianca e una tutta nera. Su quelle è perfetta. Le dai un foglio grigio. La macchina è lineare: tratta il grigio come una miscela delle due pagine che conosce, e fa ciò che sa fare su ciascuna. Il risultato è una coppia di fogli che sono insieme bianchi o insieme neri. Due fogli grigi indipendenti sono un'altra cosa.
:::

La linearità, che ha reso possibile l'interferenza, qui diventa un divieto. Una porta quantistica che copia $\ket0$ e $\ket1$ è già costretta in tutto ciò che fa sulle loro combinazioni.

L'analogia ha due limiti.

- Una fotocopiatrice migliore copia anche il grigio. Nessuna porta, per quanto elaborata, copia uno stato qualunque.
- La fotocopiatrice lascia intatto l'originale. La macchina quantistica, sul foglio grigio, rovina anche quello.

## L'esperimento guidato {#esperimento}

La copiatrice del laboratorio è una porta controllata: il qubit da copiare fa da controllo, un qubit in $\ket0$ fa da foglio bianco.

::: previsione Copia di una sovrapposizione
Su $\ket0$ e $\ket1$ è perfetta. Le si dà $\ket+=\tfrac{\ket0+\ket1}{\sqrt2}$. Con quale probabilità il risultato supera l'esame «siete due copie di $\ket+$»?
( ) $100\%$
( ) $25\%$
(x) $50\%$
( ) $0\%$
>>> esito
Ne esce $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$, mentre due copie sarebbero $\tfrac12(\ket{00}+\ket{01}+\ket{10}+\ket{11})$. Il prodotto interno fra i due è $\tfrac1{\sqrt2}$, e il suo quadrato $\tfrac12$.
:::

::: laboratorio misura
{"vista":"copia","stato":45}
---
Muovi l'angolo da $0°$ a $90°$: per quali stati la somiglianza è completa? Dove è minima? Osserva quali barre blu mancano sempre, qualunque sia lo stato.
:::

Mancano sempre $01$ e $10$. La macchina produce due qubit d'accordo fra loro, e ciascuno dei due, preso da solo, ha perso la fase dell'originale.

## Il formalismo {#formalismo}

::: legge Teorema di non clonazione
Nessuna porta unitaria $U$ soddisfa $U\ket\psi\ket0=\ket\psi\ket\psi$ per ogni stato $\ket\psi$. Se due stati si possono copiare con la stessa macchina, sono uguali oppure perpendicolari. È il **teorema di non clonazione**.
:::

::: lettura Ciò che esce e ciò che si voleva
{"w":420,"h":184,"items":[{"t":"text","p":[120,24],"s":"ottenuto","size":15.5,"c":"accent","parte":"o"},{"t":"rect","p":[62,52,58,58],"c":"accent","vuoto":true,"r":4,"parte":"o"},{"t":"text","p":[91,87],"s":"α","size":18,"c":"ax","i":true,"parte":"o"},{"t":"rect","p":[120,52,58,58],"c":"muted","vuoto":true,"r":4,"parte":"o"},{"t":"text","p":[149,87],"s":"0","size":18,"c":"muted","i":false,"parte":"o"},{"t":"rect","p":[62,110,58,58],"c":"muted","vuoto":true,"r":4,"parte":"o"},{"t":"text","p":[91,145],"s":"0","size":18,"c":"muted","i":false,"parte":"o"},{"t":"rect","p":[120,110,58,58],"c":"accent","vuoto":true,"r":4,"parte":"o"},{"t":"text","p":[149,145],"s":"β","size":18,"c":"ax","i":true,"parte":"o"},{"t":"text","p":[91,46],"s":"0","size":14,"c":"muted"},{"t":"text","p":[50,86],"s":"0","size":14,"c":"muted"},{"t":"text","p":[149,46],"s":"1","size":14,"c":"muted"},{"t":"text","p":[50,144],"s":"1","size":14,"c":"muted"},{"t":"text","p":[312,24],"s":"due copie","size":15.5,"c":"force","parte":"v"},{"t":"rect","p":[254,52,58,58],"c":"force","vuoto":true,"r":4,"parte":"v"},{"t":"text","p":[283,87],"s":"α²","size":18,"c":"ax","i":true,"parte":"v"},{"t":"rect","p":[312,52,58,58],"c":"force","vuoto":true,"r":4,"parte":"v"},{"t":"text","p":[341,87],"s":"αβ","size":18,"c":"ax","i":true,"parte":"v"},{"t":"rect","p":[254,110,58,58],"c":"force","vuoto":true,"r":4,"parte":"v"},{"t":"text","p":[283,145],"s":"αβ","size":18,"c":"ax","i":true,"parte":"v"},{"t":"rect","p":[312,110,58,58],"c":"force","vuoto":true,"r":4,"parte":"v"},{"t":"text","p":[341,145],"s":"β²","size":18,"c":"ax","i":true,"parte":"v"},{"t":"text","p":[283,46],"s":"0","size":14,"c":"muted"},{"t":"text","p":[242,86],"s":"0","size":14,"c":"muted"},{"t":"text","p":[341,46],"s":"1","size":14,"c":"muted"},{"t":"text","p":[242,144],"s":"1","size":14,"c":"muted"}]}
---
$$(\alpha\ket0+\beta\ket1)\ket0\ \longrightarrow\ \parte{o}{\alpha\ket{00}+\beta\ket{11}}\ \neq\ \parte{v}{(\alpha\ket0+\beta\ket1)(\alpha\ket0+\beta\ket1)}$$

Le righe sono la cifra di sinistra, le colonne quella di destra.
[o] ottenuto : solo le caselle in cui le due cifre sono uguali
[v] due copie : tutte e quattro, con i prodotti delle ampiezze
:::

Il divieto riguarda gli stati **sconosciuti**. Conviene separare tre situazioni.

- **Uno stato di cui si ha la ricetta** si prepara quante volte si vuole. Le mille esecuzioni di un circuito sono mille preparazioni.
- **I bit ordinari** si copiano, perché $\ket0$ e $\ket1$ sono perpendicolari. La fotocopiatrice della vita quotidiana è salva.
- **Uno stato sconosciuto si può spostare**, da un qubit a un altro, purché l'originale vada distrutto. Lo farà il [teletrasporto](unit:teletrasporto-e-codifica-superdensa-2).

**Contare le prove.** Senza copie, una probabilità si conosce soltanto ripetendo preparazione e misura.

::: metodo Numero di prove necessario
1. **Per stimare una probabilità** $p$ con errore tipico $\varepsilon$ servono $n=\tfrac{p(1-p)}{\varepsilon^2}$ prove. Nel dubbio si mette $p=\tfrac12$, il caso peggiore: $n=\tfrac1{4\varepsilon^2}$.
2. **Per vedere almeno una volta** un esito di probabilità $p$, con rischio $\delta$ di non vederlo, servono $n=\tfrac{\ln\delta}{\ln(1-p)}$ prove.
3. **Se la risposta si può verificare**, come un divisore di un numero, basta il secondo conto. Altrimenti si vota a maggioranza.
:::

| $p$ | per vederlo al $99\%$ | per stimarlo con errore $0{,}01$ |
|---|---|---|
| $0{,}5$ | $7$ | $2500$ |
| $0{,}25$ | $17$ | $1875$ |
| $0{,}1$ | $44$ | $900$ |
| $0{,}01$ | $459$ | $99$ |

Il primo tipo di domanda è economico, il secondo caro. Un buon algoritmo quantistico è costruito in modo che la risposta esca intera, con probabilità alta, in poche prove; leggere le ampiezze una per una costerebbe quanto non avere un calcolatore quantistico.

::: approfondimento Clonazione approssimata ottimale
Se la copia perfetta è vietata, quanto ci si può avvicinare? Vladimír Bužek e Mark Hillery trovarono nel $1996$ una macchina che tratta tutti gli stati allo stesso modo: ognuna delle due copie supera l'esame con probabilità $\tfrac56$, e si dimostrò poi che di meglio non si può. È abbastanza per interessare una spia, e troppo poco per passare inosservata.
:::

## Le dimostrazioni {#dimostrazione}

**Con la linearità.** Supponiamo che $U$ copi $\ket0$ e $\ket1$: $U\ket{00}=\ket{00}$ e $U\ket{10}=\ket{11}$. Allora $U(\alpha\ket0+\beta\ket1)\ket0=\alpha\ket{00}+\beta\ket{11}$. Due copie avrebbero anche i termini $\alpha\beta\ket{01}+\alpha\beta\ket{10}$. Coincidono solo se $\alpha\beta=0$, cioè sugli stati che la macchina già conosceva. $\square$

**Con i prodotti interni.** Se $U$ copia $\ket\psi$ e $\ket\varphi$, dato che conserva i prodotti interni,

$$\braket\psi\varphi\braket00=\braket\psi\varphi\,\braket\psi\varphi.$$

Il numero $z=\braket\psi\varphi$ soddisfa $z=z^2$, quindi è $0$ oppure $1$. Il ragionamento vale anche con quanti qubit ausiliari si vogliono. $\square$

**Che cosa succederebbe con una copiatrice.** Da uno stato se ne farebbero mille, e si leggerebbe la sua direzione con ogni precisione. Due stati a $1°$ diventerebbero distinguibili, contro il limite di Helstrom. I due divieti sono lo stesso divieto. $\square$

## Esempi svolti {#esempi}

::: esempio Probabilità di successo di una contraffazione
Ogni fotone della banconota è in uno dei quattro stati $\ket0,\ket1,\ket+,\ket-$. Il falsario lo misura nella base $\ket0,\ket1$, e mette in **due** banconote due fotoni nello stato uscito. Con quale probabilità entrambe superano il controllo su quel fotone? E su venti?

**Se la base era quella giusta** le due copie sono perfette: $1$.

**Se era l'altra**, ogni copia supera il controllo una volta su due, e insieme $\tfrac14$.

**In media.** $\tfrac12\cdot1+\tfrac12\cdot\tfrac14=\tfrac58$. Su venti fotoni $\left(\tfrac58\right)^{20}\approx 8\cdot10^{-5}$: meno di una volta su diecimila.

**La lettura.** Con la strategia migliore si arriva a $\tfrac34$ per fotone, e bastano poche decine di fotoni in più per tornare al sicuro.
:::

::: esempio Ripetizione di un algoritmo verificabile
Un circuito dà la risposta giusta, che si può controllare, con probabilità $0{,}25$. Quante esecuzioni servono perché la probabilità di non averla mai vista scenda sotto uno su mille?

**Il conto.** $0{,}75^n<0{,}001$ dà $n>\tfrac{\ln0{,}001}{\ln0{,}75}\approx 24{,}01$: $25$ esecuzioni.

**La lettura.** Passare da uno su mille a uno su un milione costa altre $24$ esecuzioni. Il rischio cala in modo esponenziale, il lavoro cresce in modo lineare.
:::

::: esempio Numero di prove per uno scarto piccolo
Un circuito dovrebbe dare $1$ nel $50\%$ dei casi, e si sospetta che dia il $51\%$. Quante esecuzioni servono perché la differenza valga tre errori tipici? E per distinguere $50\%$ da $50{,}1\%$?

**La prima.** Serve $\varepsilon=\tfrac{0{,}01}3$, quindi $n=\tfrac{0{,}25}{\varepsilon^2}=\tfrac{0{,}25\cdot9}{0{,}0001}=22\,500$.

**La seconda.** Una differenza dieci volte più piccola costa cento volte di più: $2\,250\,000$.

**La lettura.** È la legge della radice quadrata, la stessa dei sondaggi. Qui però si può aggirare, facendo interferire le prove fra loro: è il guadagno della stima di fase e di ampiezza, che incontreremo negli algoritmi.
:::

```python Un falsario ostinato
from random import Random

def controllo(vero, copia, r):
    # stati come (base, valore): basi uguali, risposta certa; basi diverse, una moneta
    if vero[0] == copia[0]:
        return vero[1] == copia[1]
    return r.random() < 0.5

def tentativo(n, r):
    for _ in range(n):
        vero = (r.randrange(2), r.randrange(2))
        letto = vero[1] if vero[0] == 0 else r.randrange(2)
        falso = (0, letto)
        if not (controllo(vero, falso, r) and controllo(vero, falso, r)):
            return False
    return True

r = Random(12)
for n in (1, 2, 5, 10):
    riusciti = sum(tentativo(n, r) for _ in range(40000))
    print(f"{n:3} fotoni  {riusciti / 40000:.4f}  previsto {(5 / 8) ** n:.4f}")
>>> uscita
  1 fotoni  0.6241  previsto 0.6250
  2 fotoni  0.3921  previsto 0.3906
  5 fotoni  0.0956  previsto 0.0954
 10 fotoni  0.0095  previsto 0.0091
```

Con dieci fotoni il falsario riesce una volta su cento. La banca può rendere la frode improbabile quanto vuole aggiungendo fotoni, mentre conservarli per anni in un pezzo di carta resta, per ora, un sogno.

## Gli errori tipici {#errori}

::: errore Ripetibilità degli esperimenti negata dal teorema
Ripetere vuol dire seguire di nuovo la ricetta. Il divieto riguarda chi riceve uno stato e ne ignora la ricetta.
:::

::: errore Porta controllata usata come copiatrice
$C_{10}$ copia le **configurazioni**, e per questo trae in inganno. Su una sovrapposizione produce un intreccio: il primo qubit, da solo, si comporta da quel momento come una moneta, e un'interferenza prevista più avanti sparisce.
:::

::: errore Errore sistematico e numero di prove
Ripetere riduce l'errore casuale. Se la porta ruota sempre di $91°$ invece che di $90°$, un milione di prove danno con grande precisione il valore sbagliato.
:::

## Esercizi {#esercizi}

::: esercizio Osservazione di un esito raro [base]
Un esito ha probabilità $0{,}02$. Quante prove servono per vederlo almeno una volta con probabilità del $95\%$?
>>> soluzione
**La condizione.** $0{,}98^n<0{,}05$.
---
**Il conto.** $n>\tfrac{\ln0{,}05}{\ln0{,}98}\approx 148{,}3$: $149$ prove. Regola a mente: circa $\tfrac3p$.
:::

::: esercizio Azione della porta controllata su una sovrapposizione [base]
Applica la porta controllata a $\bigl(0{,}6\ket0+0{,}8\ket1\bigr)\ket0$. Scrivi il risultato e lo stato di due vere copie, e calcola la probabilità che il primo superi l'esame.
>>> soluzione
**Ottenuto.** $0{,}6\ket{00}+0{,}8\ket{11}$.
---
**Voluto.** $0{,}36\ket{00}+0{,}48\ket{01}+0{,}48\ket{10}+0{,}64\ket{11}$.
---
**L'esame.** $(0{,}6\cdot0{,}36+0{,}8\cdot0{,}64)^2=0{,}728^2\approx 0{,}53$.
:::

::: esercizio Costo di una tomografia a un qubit [medio]
Per ricostruire lo stato di un qubit si misurano tre assi, e si vuole un errore tipico di $0{,}01$ su ogni probabilità. Quante preparazioni servono, nel caso peggiore? Ogni preparazione dura $200$ microsecondi: quanto tempo occorre? E per un errore di $0{,}001$?
>>> soluzione
**Le preparazioni.** $3\cdot\tfrac1{4\cdot0{,}01^2}=3\cdot2500=7500$.
---
**Il tempo.** $7500\cdot200\ \mu\text{s}=1{,}5$ secondi.
---
**Dieci volte più precisi** costa cento volte di più: due minuti e mezzo.
:::

::: esercizio Amplificazione per voto a maggioranza [medio]
Una risposta sì o no è giusta con probabilità $\tfrac23$, e manca un modo di verificarla. Con tre esecuzioni e il voto a maggioranza, quanto spesso si indovina? Con cinque? Perché $\tfrac12$ sarebbe un disastro?
>>> soluzione
**Con tre.** $\left(\tfrac23\right)^3+3\left(\tfrac23\right)^2\tfrac13=\tfrac8{27}+\tfrac{12}{27}=\tfrac{20}{27}\approx 74\%$.
---
**Con cinque.** $\tfrac{32+80+80}{243}=\tfrac{192}{243}\approx 79\%$.
---
**Con $\tfrac12$** il voto resta una moneta per qualunque numero di prove. Serve un vantaggio, anche piccolo, purché fisso.
:::

::: esercizio Teorema di non cancellazione [avanzato]
Hai due copie dello stesso stato sconosciuto e vorresti una porta che ne azzeri una: $\ket\psi\ket\psi\to\ket\psi\ket0$. Mostra che è impossibile per tutti gli stati. Come si concilia con il fatto che un qubit si può sempre riportare in $\ket0$ misurandolo?
>>> soluzione
**L'impossibilità.** Sarebbe l'inversa della copia. Con i prodotti interni: $z^2=z$ per ogni coppia di stati, cioè $z=0$ o $z=1$.
---
**La misura** è irreversibile e lascia una traccia: il bit letto, e l'ambiente che lo ha registrato. L'informazione è uscita dal qubit, ed è finita altrove. Una porta unitaria, da sola, è priva di un altrove in cui metterla.
:::

## Hai capito? {#domande}

::: domanda Salvataggio dello stato di un calcolo
Un programmatore vuole salvare lo stato di un calcolo quantistico a metà, per poter ricominciare da lì in caso di guasto. Che cosa può fare?
( ) Copiarlo con porte controllate su altri qubit. | Produrrebbe un intreccio, e guasterebbe l'interferenza seguente.
( ) Misurarlo e annotare il risultato. | Resterebbe una sola configurazione.
(x) Rifare il calcolo dall'inizio, oppure proteggerlo con un codice che corregge gli errori. | I codici distribuiscono lo stato su più qubit senza farne copie.
:::

::: domanda Insiemi di stati clonabili
Una macchina copia perfettamente $\ket+$ e $\ket-$. Che cosa farà su $\ket0$?
(x) Produce una coppia intrecciata. | $\ket0$ è combinazione di $\ket+$ e $\ket-$, e la linearità decide il resto.
( ) Si blocca. | Una porta dà sempre un risultato.
( ) Lo copia, perché $\ket0$ è più semplice. | Per questa macchina $\ket0$ è una sovrapposizione.
:::

::: domanda Prove necessarie per una precisione doppia
Per stimare una probabilità hai usato $10\,000$ prove. Quante ne servono per dimezzare l'errore?
(x) $40\,000$ | L'errore cala come uno su radice di $n$.
( ) $100\,000\,000$ | Ridurrebbe l'errore di cento volte.
( ) $20\,000$ | Ridurrebbe l'errore solo di un fattore $1{,}4$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Nessuna macchina copia uno stato quantistico sconosciuto; segue dalla linearità, in due righe.
- Si copiano insieme soltanto stati uguali o perpendicolari: i bit ordinari sì, le sovrapposizioni no.
- Una porta controllata, usata come copia, crea un intreccio.
- Vedere un esito richiede circa $\tfrac1p$ prove, stimarne la probabilità circa $\tfrac1{\varepsilon^2}$.
- Un buon algoritmo fa uscire la risposta intera, e la ripete finché il rischio è trascurabile.
:::

**Prima di questa lezione**: [Distinguibilità di stati e limite di Helstrom](unit:misura-e-regola-di-born-3); [Proporzioni, differenze, ricampionamento](unit:intervalli-di-confidenza-3).

**Dopo questa lezione**: [Grandezze e valori misurati](unit:osservabili-e-autovalori-1); [Teletrasporto di uno stato](unit:teletrasporto-e-codifica-superdensa-2), dove lo stato si sposta senza copie; [Protocollo BB84](unit:distribuzione-di-chiavi-bb84-1), che ne fa una protezione.

**Per approfondire**: W. K. Wootters, W. H. Zurek, «A single quantum cannot be cloned», 1982; S. Wiesner, «Conjugate coding», 1983; N. D. Mermin, *Quantum Computer Science: An Introduction*, capitoli 1 e 6.
