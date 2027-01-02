---
unit: piattaforme-fisiche-3
titolo: Ioni intrappolati e atomi neutri
sottotitolo: Qubit identici per natura, e due modi di farli parlare fra loro
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Interazione fra atomi isolati
Un atomo di rubidio nel vuoto è un qubit quasi perfetto: ha due livelli stabilissimi, è uguale a ogni altro atomo di rubidio dell'universo, dura secondi. Ne metti un secondo a cinque milionesimi di metro. I due si ignorano completamente, ed è proprio questo il motivo per cui durano. Come si fa una porta fra loro?
:::

La lezione precedente ha costruito un atomo di metallo, diverso da ogni altro e da regolare a mano. Qui si parte da atomi veri. Il problema si rovescia: la qualità è gratuita, l'incontro va organizzato. Bisogna accendere un'interazione forte per un milionesimo di secondo, e poi spegnerla del tutto.

## L'idea in parole {#idea}

::: idea Due modi di farsi sentire
Due persone sedute alle estremità di un'altalena a bilico si sentono senza toccarsi: se una si muove, l'altra lo avverte attraverso l'asse. Così fanno gli **ioni**, legati dalla repulsione elettrica in una fila che vibra tutta insieme. Due persone in una stanza, se una spalanca le braccia, occupano tutto lo spazio: l'altra deve tenerle chiuse. Così fanno gli **atomi neutri**, gonfiati per un istante fino a mille volte la loro misura.
:::

In entrambi i casi l'informazione sta in due livelli tranquilli, e l'interazione usa qualcos'altro: il movimento, o un livello altissimo. Finita la porta si torna ai livelli tranquilli, e tutto tace.

L'analogia ha due limiti.

- Chi sta sull'altalena sa di essere stato mosso. Alla fine di una porta fra ioni il movimento deve tornare identico a prima, altrimenti resterebbe legato ai qubit e li rovinerebbe.
- Le braccia si aprono una persona alla volta. Con due atomi vicini se ne eccita uno, e **nessuno** sa quale: è una sovrapposizione dei due casi.

## L'esperimento guidato {#esperimento}

Nel laboratorio due atomi di rubidio ricevono lo stesso laser. Il cerchio è la zona in cui un atomo eccitato impedisce all'altro di eccitarsi. In basso, quanto spesso se ne trova eccitato uno solo, e quanto spesso tutti e due.

::: previsione Frequenza di Rabi collettiva
Un atomo solo passa dal livello di riposo a quello alto in $250$ nanosecondi. Due atomi molto vicini, illuminati insieme, quanto impiegano a passare nello stato con **un** atomo eccitato?
( ) $500$ nanosecondi: devono dividersi il laser.
( ) $250$ nanosecondi, come da soli.
(x) $177$ nanosecondi.
( ) $125$ nanosecondi, la metà.
>>> esito
Due strade portano allo stesso stato, e le loro ampiezze si sommano. La forza cresce di $\sqrt2$, e il tempo si divide per $\sqrt2$. Questa accelerazione è la prova che i due atomi si muovono come una cosa sola.
:::

::: laboratorio macchine
{"vista":"blocco","distanza":5,"forza":2}
---
Allontana gli atomi mezzo micrometro alla volta: quando compare la curva di «tutti e due»? A quale distanza i due tornano a fare ciascuno per sé? Poi rimettili a $7$ micrometri e aumenta la forza del laser: il blocco si rafforza o si indebolisce?
:::

Il blocco cede attorno a $8$ micrometri, e a $12$ i due sono quasi indipendenti. Un laser più forte restringe il cerchio, perché supera un ostacolo più alto. Porte veloci chiedono quindi atomi più vicini.

## Il formalismo {#formalismo}

**Due livelli che non sentono nulla.** In un atomo o in uno ione $\ket0$ e $\ket1$ sono di solito due livelli **iperfini**: differiscono per l'orientamento del nucleo rispetto all'elettrone. Sono gli stessi degli orologi atomici, e per il cesio il salto di $9\,192\,631\,770$ hertz definisce il secondo. Tutti gli atomi hanno la stessa frequenza, senza bisogno di regolarla.

**Gli ioni: il movimento in comune.** Uno ione è carico, e un campo elettrico oscillante lo tiene sospeso. Due ioni si respingono e la trappola li riavvicina: stanno fermi a qualche micrometro. Se uno si sposta, l'altro si sposta. La fila ha i suoi modi di vibrare, come una corda: tutti insieme, con la frequenza $f$ della trappola, oppure in versi opposti, con frequenza $\sqrt3\,f$.

Un laser spinge ogni ione in un verso che dipende dal suo stato. Se i due stati sono uguali la fila si muove in un modo, se sono diversi in un altro, e la [fase](unit:porte-a-piu-qubit-2) che ne resta alla fine è diversa. È una porta controllata, e funziona anche fra due ioni lontani nella fila.

**Gli atomi neutri: il livello gigante.** Un laser porta l'elettrone in un livello altissimo, detto di **Rydberg**: per il rubidio, spesso il settantesimo. L'elettrone sta allora a un quarto di micrometro dal nucleo, e l'atomo diventa sensibilissimo ai vicini. Due atomi gonfiati a distanza $r$ hanno un'energia in più di $V=\tfrac{C_6}{r^6}$.

::: lettura Un livello fuori posto
{"w":452,"h":216,"items":[{"t":"line","p":[60,170,126,170],"c":"ax","w":3},{"t":"text","p":[42,175],"s":"gg","size":15,"c":"ax","i":true},{"t":"line","p":[60,108,126,108],"c":"ax","w":3},{"t":"text","p":[42,113],"s":"W","size":15,"c":"ax","i":true},{"t":"line","p":[60,46,126,46],"c":"force3","w":3},{"t":"text","p":[42,51],"s":"rr","size":15,"c":"force3","i":true},{"t":"arrow","p":[93,166,93,112],"c":"force","w":3,"parte":"o"},{"t":"text","p":[108,144],"s":"√2 Ω","size":14.5,"c":"force","a":"start","parte":"o"},{"t":"arrow","p":[93,104,93,50],"c":"force","w":3},{"t":"text","p":[93,204],"s":"lontani","size":15,"c":"ax"},{"t":"line","p":[274,170,340,170],"c":"ax","w":3},{"t":"text","p":[256,175],"s":"gg","size":15,"c":"ax","i":true},{"t":"line","p":[274,108,340,108],"c":"ax","w":3},{"t":"text","p":[256,113],"s":"W","size":15,"c":"ax","i":true},{"t":"line","p":[274,18,340,18],"c":"force3","w":3},{"t":"text","p":[256,23],"s":"rr","size":15,"c":"force3","i":true},{"t":"arrow","p":[307,166,307,112],"c":"force","w":3,"parte":"o"},{"t":"text","p":[322,144],"s":"√2 Ω","size":14.5,"c":"force","a":"start","parte":"o"},{"t":"line","p":[274,46,340,46],"c":"muted","w":1.6,"dash":"4 4"},{"t":"arrow","p":[307,104,307,50],"c":"muted","w":2.4},{"t":"arrow","p":[356,46,356,19],"c":"accent","w":2.4,"parte":"v"},{"t":"text","p":[368,38],"s":"V = C₆/r⁶","size":15,"c":"accent","i":true,"a":"start","parte":"v"},{"t":"text","p":[307,204],"s":"vicini","size":15,"c":"ax"}]}
---
$$\ket{gg}\xrightarrow{\ \parte{o}{\sqrt2\,\Omega}\ }\ket W=\tfrac{\ket{gr}+\ket{rg}}{\sqrt2}\qquad\parte{v}{E_{rr}\to E_{rr}+\frac{C_6}{r^6}}$$

[o] $\sqrt2\,\Omega$ : due strade verso lo stesso stato: il passaggio è più rapido che per un atomo solo
[v] $V$ : la loro repulsione sposta il livello con due atomi eccitati, e il laser non lo trova più
:::

::: legge Raggio di blocco
Un laser di forza $\Omega$ eccita un solo atomo fra tutti quelli che stanno entro

$$R_b=\Bigl(\frac{C_6}{\Omega}\Bigr)^{1/6}.$$

A distanza $r<R_b$ la probabilità di eccitarne due è al più dell'ordine di $\tfrac{\Omega^2}{2V^2}$.
:::

Per il livello $70$ del rubidio $C_6\approx8{,}6\cdot10^5$ megahertz per micrometro alla sesta. Con $\Omega=2$ megahertz il raggio è $8{,}7$ micrometri. La sesta potenza lo rende quasi insensibile ai dettagli: per dimezzarlo serve un laser $64$ volte più forte.

::: metodo Porta CZ in tre impulsi
Il laser agisce soltanto su chi è in $\ket1$. I due atomi sono dentro il raggio di blocco.

1. Sul controllo un impulso che porta $\ket1$ nel livello gigante.
2. Sul bersaglio un impulso doppio, andata e ritorno: se riesce lascia un segno meno. Se il controllo è gonfio, è bloccato e non succede nulla.
3. Sul controllo il ritorno, che completa un giro e lascia un altro segno meno.
:::

I segni sono $+$ per $\ket{00}$ e $-$ per gli altri tre. Con una $Z$ su ciascun atomo diventano $+,+,+,-$: una CZ. Nelle macchine di oggi si preferisce un solo impulso sui due atomi insieme, più breve e più preciso, e il principio è lo stesso.

**Chi parla con chi.** Su un chip ogni qubit ha i suoi vicini, e un [CNOT fra lontani](unit:universalita-e-compilazione-3) costa scambi. Ioni e atomi si possono **spostare**: gli ioni lungo le corsie di un chip, gli atomi afferrati da pinzette di luce. Ogni coppia può incontrarsi, e il prezzo è il tempo di viaggio.

::: approfondimento Sviluppo delle porte a due qubit
Ignacio Cirac e Peter Zoller proposero la porta fra ioni nel $1995$, e nello stesso anno il gruppo di David Wineland, con Christopher Monroe, la realizzò su uno ione solo, usando il suo movimento come secondo qubit. Il blocco fra atomi fu proposto nel $2000$ e mostrato su due atomi nel $2009$. A metà del $2026$ una macchina a ioni con $98$ qubit di bario dichiara una fedeltà media di $99{,}921\%$ per le porte fra due qubit, e in prove di laboratorio su pochi ioni si è superato il $99{,}99\%$; per gli atomi neutri il valore migliore pubblicato a quella data è $99{,}854\%$. Schiere di oltre seimila atomi sono già state tenute insieme, per ora senza farvi calcoli.
:::

## Le dimostrazioni {#dimostrazione}

**La radice di due.** Il laser agisce su ciascun atomo con la stessa forza. Da $\ket{gg}$ porta a $\tfrac\Omega2\bigl(\ket{gr}+\ket{rg}\bigr)=\tfrac{\sqrt2\,\Omega}2\ket W$. Se $\ket{rr}$ è fuori gioco restano due livelli, $\ket{gg}$ e $\ket W$, collegati con forza $\sqrt2\,\Omega$: oscillano come un [qubit spinto a risonanza](unit:osservabili-e-autovalori-4). $\square$

**Quanto è solido il blocco.** Da $\ket W$ a $\ket{rr}$ la forza è ancora $\sqrt2\,\Omega$, e lo scarto di frequenza è $V$. Quando $V$ è molto più grande, l'ampiezza di $\ket{rr}$ insegue quella di $\ket W$ senza mai riempirsi, e resta sotto $\tfrac{\sqrt2\,\Omega}{2V}$ volte quella. Il quadrato è $\tfrac{\Omega^2}{2V^2}$. $\square$

**I segni dei tre impulsi.** Un giro completo di un qubit fra due livelli lo riporta dov'era con un segno meno. $\ket{00}$ non vede nulla. $\ket{01}$: il bersaglio fa un giro. $\ket{10}$: il controllo fa mezzo giro, aspetta, fa l'altro mezzo. $\ket{11}$: come prima, e il bersaglio è bloccato. Un solo segno meno in tre casi su quattro. $\square$

## Esempi svolti {#esempi}

::: esempio Blocco di Rydberg a cinque micrometri
Con $\Omega=2$ megahertz e $r=5$ micrometri, quanto vale $V$? Quanto è solido il blocco? Quanto dura una CZ in tre impulsi?

**L'energia.** $\tfrac{862\,690}{5^6}\approx55$ megahertz, ventotto volte $\Omega$.

**Il blocco.** $\tfrac{2^2}{2\cdot55^2}\approx6{,}6\cdot10^{-4}$, lo stesso $0{,}07\%$ che si legge nel laboratorio.

**La durata.** Mezzo giro dura $\tfrac1{2\Omega}=250$ nanosecondi. Mezzo, uno intero, mezzo: in tutto un microsecondo.
:::

::: esempio Modi di vibrazione di due ioni
Due ioni di bario ($137$ unità di massa) stanno in una trappola da $1$ megahertz. A che distanza riposano?

**L'equilibrio.** La trappola spinge ciascuno con $m\omega^2\tfrac d2$, la repulsione con $\tfrac{k}{d^2}$, dove $k=2{,}31\cdot10^{-28}$ newton per metro quadro.

**La distanza.** $d^3=\tfrac{2k}{m\omega^2}=\tfrac{4{,}61\cdot10^{-28}}{2{,}27\cdot10^{-25}\cdot3{,}95\cdot10^{13}}\approx5{,}1\cdot10^{-17}$ metri cubi: $d\approx3{,}7$ micrometri.

**La lettura.** È più della lunghezza d'onda della luce: un laser ben focalizzato ne colpisce uno e lascia stare l'altro.
:::

::: esempio Distanza per un errore assegnato
Con $\Omega=4$ megahertz si vuole una probabilità di doppia eccitazione sotto l'uno per mille. A quale distanza massima possono stare gli atomi?

**L'energia.** $\tfrac{\Omega^2}{2V^2}=10^{-3}$ dà $V=\tfrac\Omega{\sqrt{0{,}002}}\approx22{,}4\,\Omega\approx89$ megahertz.

**La distanza.** $\bigl(\tfrac{862\,690}{89}\bigr)^{1/6}\approx4{,}6$ micrometri, il $60\%$ del raggio di blocco.

**Fuori dalla porta** gli atomi vanno allontanati di qualche raggio, altrimenti il laser legherebbe anche chi non deve.
:::

```python Due atomi sotto lo stesso laser
from math import pi, sin, sqrt

C6, OMEGA = 862_690.0, 2.0                           # MHz per micrometro alla sesta, MHz

def corsa(r, durata=1.0):
    """Ampiezze di gg, W, rr, passo per passo: massimo di rr e primo picco di W."""
    V, g = 2 * pi * C6 / r**6, 2 * pi * OMEGA / sqrt(2)
    H = ((0, g, 0), (g, 0, g), (0, g, V))
    dt = min(1e-3, 0.02 / V)
    s = [1 + 0j, 0j, 0j]

    def deriva(v):
        return [-1j * sum(H[i][k] * v[k] for k in range(3)) for i in range(3)]

    doppia, picco, t = 0.0, (0.0, 0.0), 0.0
    while t < durata:
        a = deriva(s)
        b = deriva([x + dt / 2 * y for x, y in zip(s, a)])
        c = deriva([x + dt / 2 * y for x, y in zip(s, b)])
        d = deriva([x + dt * y for x, y in zip(s, c)])
        s = [x + dt / 6 * (p + 2 * q + 2 * u + w) for x, p, q, u, w in zip(s, a, b, c, d)]
        t += dt
        doppia = max(doppia, abs(s[2]) ** 2)
        if t < 0.3:
            picco = max(picco, (abs(s[1]) ** 2, t))
    return doppia, picco

print(f"raggio di blocco: {(C6 / OMEGA) ** (1 / 6):.1f} micrometri")
for r in (5, 7, 9, 16):
    doppia, (w, t) = corsa(r)
    print(f"r = {r:2}: tutti e due {100 * doppia:6.2f}%, uno solo {100 * w:5.1f}% dopo {1000 * t:.0f} ns")

print("segni dopo i tre impulsi, e con una Z su ciascuno:")
for controllo in (0, 1):
    for bersaglio in (0, 1):
        segno = -1 if controllo or bersaglio else 1
        print(f"  {controllo}{bersaglio}: {segno:+d}  {segno * (-1) ** (controllo + bersaglio):+d}")
>>> uscita
raggio di blocco: 8.7 micrometri
r =  5: tutti e due   0.07%, uno solo  99.9% dopo 177 ns
r =  7: tutti e due   5.06%, uno solo  96.3% dopo 176 ns
r =  9: tutti e due  67.38%, uno solo  52.9% dopo 133 ns
r = 16: tutti e due  99.96%, uno solo  50.0% dopo 125 ns
segni dopo i tre impulsi, e con una Z su ciascuno:
  00: +1  +1
  01: -1  +1
  10: -1  +1
  11: -1  -1
```

A cinque micrometri il picco arriva dopo $177$ nanosecondi, cioè $\tfrac{250}{\sqrt2}$. A sedici i due atomi sono indipendenti: a metà strada ciascuno è eccitato una volta su due, e uno solo dei due nel $50\%$ dei casi.

## Gli errori tipici {#errori}

::: errore Eccitazione collettiva scambiata per sorteggio
«Il blocco lascia eccitare uno solo, a sorte.» Se fosse una sorte ci sarebbe una miscela, e nessuna oscillazione comune. $\ket W$ è una sovrapposizione, un vero stato intrecciato, e il ritmo $\sqrt2\,\Omega$ lo dimostra.
:::

::: errore Permanenza nel livello di Rydberg
Un atomo di Rydberg dura un centinaio di microsecondi e sente ogni campo elettrico vagante. Ci si passa il tempo di una porta e si ritorna subito: l'informazione vive nei livelli tranquilli.
:::

::: errore Durata delle porte trascurata
Una porta fra ioni dura decine o centinaia di microsecondi, e spostarli costa di più. Un circuito superconduttore fa una porta in poche decine di nanosecondi. Gli atomi vincono in qualità e in libertà di incontro, i circuiti in velocità: per un problema lungo conta anche questo.
:::

## Esercizi {#esercizi}

::: esercizio Raggio di blocco e frequenza di Rabi [base]
Calcola il raggio di blocco per $\Omega=1$ e per $\Omega=8$ megahertz, con $C_6=862\,690$.
>>> soluzione
**Il primo.** $862\,690^{1/6}\approx9{,}8$ micrometri.
---
**Il secondo.** $8^{1/6}=\sqrt2$, quindi $\tfrac{9{,}8}{\sqrt2}\approx6{,}9$ micrometri.
:::

::: esercizio Dipendenza dell'interazione dalla distanza [base]
Due atomi passano da $4$ a $8$ micrometri. Di quante volte si riduce $V$? Quanto vale nei due casi?
>>> soluzione
**Il fattore.** $2^6=64$.
---
**I valori.** $\tfrac{862\,690}{4096}\approx211$ megahertz, e $3{,}3$ megahertz.
:::

::: esercizio Vicini entro il raggio di blocco [medio]
Atomi disposti su una griglia quadrata di passo $4$ micrometri ricevono un laser con $\Omega=4$ megahertz. Quanti vicini blocca un atomo eccitato? Che cosa accade se il laser illumina l'intera griglia?
>>> soluzione
**Il raggio.** $\bigl(\tfrac{862\,690}4\bigr)^{1/6}\approx7{,}7$ micrometri.
---
**I vicini.** Quattro a distanza $4$, quattro in diagonale a $5{,}7$. A $8$ sono già fuori: otto in tutto.
---
**L'intera griglia.** Nessun atomo eccitato può averne un altro entro due passi. Il sistema cerca da solo gli insiemi di atomi abbastanza lontani, ed è un modo di affrontare problemi di grafi.
:::

::: esercizio Porta CZ da tre impulsi [medio]
Tre impulsi danno i segni $+,-,-,-$ a $\ket{00},\ket{01},\ket{10},\ket{11}$. Verifica che con una $Z$ su ciascun atomo si ottiene una CZ. Quali sarebbero i segni senza il blocco?
>>> soluzione
**Le due Z.** $Z\otimes Z$ dà $+,-,-,+$. Moltiplicando: $+,+,+,-$. È la CZ.
---
**Senza blocco.** Per $\ket{11}$ girerebbero entrambi, con due segni meno: $+,-,-,+$, cioè due $Z$ separate, che non legano nulla. Tutto l'intreccio viene dal segno di $\ket{11}$.
:::

::: esercizio Frequenza del modo di respiro [avanzato]
Due ioni riposano a distanza $d$, con $d^3=\tfrac{2k}{m\omega^2}$. Allontanali entrambi di un piccolo $u$ dal centro. Dimostra che oscillano con frequenza $\sqrt3\,\omega$, e che se si spostano dalla stessa parte la frequenza è $\omega$.
>>> soluzione
**Dalla stessa parte.** La distanza resta $d$, la repulsione resta uguale, e conta soltanto la molla della trappola: $\omega$.
---
**In versi opposti.** La distanza è $d+2u$. La forza su ciascuno, verso l'esterno, è $\tfrac k{(d+2u)^2}-m\omega^2\bigl(\tfrac d2+u\bigr)\approx-\tfrac{4k}{d^3}u-m\omega^2u$.
---
**Il conto.** $\tfrac{4k}{d^3}=2m\omega^2$: la forza è $-3m\omega^2u$, e la frequenza $\sqrt3\,\omega$. Il valore è indipendente dalla massa e dalla carica, ed è una prova molto usata per riconoscere due ioni. $\square$
:::

## Hai capito? {#domande}

::: domanda Origine dell'interazione fra atomi neutri
Due atomi neutri a cinque micrometri si ignorano. Che cosa permette una porta fra loro?
(x) Un passaggio breve in un livello altissimo, in cui l'atomo è enorme. | Lì l'energia cresce tanto da impedire che siano eccitati insieme.
( ) Un filo che li collega. | Restano sospesi nella luce: a legarli è il laser, per un istante.
( ) Il vuoto, che lascia passare la loro attrazione naturale. | Nei livelli bassi l'attrazione a quella distanza è trascurabile.
:::

::: domanda Identità degli atomi
Quale vantaggio hanno gli atomi rispetto ai transmon, prima ancora della coerenza?
( ) Fanno porte più veloci. | Sono più lente di decine o centinaia di volte.
( ) Si possono produrre in fabbrica su un chip. | È il vantaggio dei circuiti e del silicio.
(x) Hanno tutti esattamente la stessa frequenza. | Nessuna differenza di fabbricazione da misurare e compensare.
:::

::: domanda Compromesso fra velocità e raggio di blocco
Aumenti $\Omega$ di $64$ volte per avere porte più veloci. Che cosa succede al raggio di blocco?
( ) Resta uguale, perché dipende soltanto dall'atomo. | $R_b$ confronta $C_6$ con $\Omega$.
( ) Raddoppia. | Un laser più forte vince ostacoli più alti, e il raggio diminuisce.
(x) Si dimezza. | $64^{1/6}=2$, e gli atomi vanno avvicinati.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Atomi e ioni sono qubit identici e tranquilli: l'incontro si organizza dall'esterno, per il tempo di una porta.
- Gli ioni si parlano attraverso il movimento comune della fila.
- Gli atomi neutri si bloccano entro $R_b=(C_6/\Omega)^{1/6}$, e il blocco dà una CZ.
- Si possono spostare: ogni coppia può incontrarsi, al prezzo del tempo.
:::

**Prima di questa lezione**: [Il qubit transmon](unit:piattaforme-fisiche-2); [Rinculo di fase](unit:porte-a-piu-qubit-2).

**Dopo questa lezione**: [Metriche di prestazione](unit:piattaforme-fisiche-4).

**Per approfondire**: J. I. Cirac, P. Zoller, «Quantum computations with cold trapped ions», 1995; D. Jaksch e altri, «Fast quantum gates for neutral atoms», 2000; M. Saffman, T. G. Walker, K. Mølmer, «Quantum information with Rydberg atoms», 2010; A. Ransford e altri, «A 98-qubit trapped-ion quantum computer with all-to-all connectivity», 2026; S. J. Evered e altri, «High-fidelity entangling gates and nonlocal circuits with neutral atoms», 2026.
