---
unit: logica-digitale-3
titolo: Memorie sincrone e segnale di orologio
sottotitolo: Un filo che torna indietro trattiene un bit, e un orologio decide quando può cambiare
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Necessità di un elemento di memoria
Premi il pulsante dell'ascensore e lo lasci. La spia resta accesa finché la cabina arriva. Il pulsante è tornato come prima, eppure il circuito si comporta diversamente da un minuto fa. Come può un insieme di interruttori ricordare che qualcuno è passato?
:::

Le reti viste finora ne sono incapaci: a ingressi uguali danno uscite uguali, qualunque cosa sia accaduta prima. Serve una forma nuova. La forma è un anello: un'uscita che torna a fare da ingresso.

## L'idea in parole {#idea}

::: idea Due che si danno ragione a vicenda
Due porte si guardano. La prima dice «io sono accesa perché tu sei spenta». La seconda dice «io sono spenta perché tu sei accesa». Finché nessuno le disturba continuano così, per ore. Anche la situazione scambiata sta in piedi da sola. Due situazioni stabili sono un bit, e per cambiarlo basta una spinta breve.
:::

Un interruttore a bilico, di quelli che scattano, funziona nello stesso modo. Ha due posizioni di riposo, resta dove lo si lascia, e a metà corsa cade da una parte.

L'analogia ha due limiti.

- L'interruttore conserva la posizione anche a casa vuota. Le due porte hanno bisogno di corrente: spento il computer, il bit è perso.
- Una mano sposta un interruttore alla volta. In un processore cambiano milioni di bit nello stesso istante, ciascuno guardando i valori degli altri, e serve qualcuno che batta il tempo.

## L'esperimento guidato {#esperimento}

::: previsione Registro a scorrimento
Quattro memorie sono in fila. A ogni colpo di orologio ciascuna prende il valore che aveva quella alla sua sinistra; la prima prende l'ingresso. Partono tutte da $0$ e l'ingresso è $1$ per un colpo solo. Che cosa si vede dopo tre colpi?
( ) $1111$
( ) $1000$
(x) $0010$
( ) $1110$
>>> esito
Dopo il primo colpo $1000$, dopo il secondo $0100$, dopo il terzo $0010$. L'uno cammina di un posto per volta. È importante che ognuna copi il valore **di prima**: se copiassero in fretta quello appena arrivato, l'uno attraverserebbe tutta la fila in un colpo solo.
:::

::: laboratorio porte
{"vista":"onda","rete":"scorrimento","segnali":{"d":"1011000000"}}
---
Premi «avanti» e segui la forma del segnale $d$: dove la ritrovi? Tocca la prima riga per disegnare un ingresso tuo. Quanti colpi servono perché un valore esca dall'ultima memoria? Quanti valori passati ricorda la fila in ogni momento?
:::

La stessa forma ricompare in ogni riga, un colpo più tardi. Quattro memorie conservano gli ultimi quattro valori: è un **registro a scorrimento**, e serve a trasformare otto fili paralleli in un filo solo che spedisce un bit per volta.

## Il formalismo {#formalismo}

**Il primo anello.** Due porte NOR si passano le uscite: $q=\overline{r\lor q'}$ e $q'=\overline{s\lor q}$. Con $s=1$, $r=0$ si ottiene $q=1$. Con $s=0$, $r=1$ si ottiene $q=0$. Con $s=r=0$ le equazioni diventano $q=\bar q'$ e $q'=\bar q$, e hanno **due** soluzioni: resta quella che c'era. Con $s=r=1$ le uscite si spengono entrambe, e lasciando i due comandi insieme resta incerto quale vincerà: è una combinazione da evitare.

::: laboratorio porte
{"vista":"rete","scelte":[{"nome":"accendi e spegni","rete":"ricorda","valori":[0,0]},{"nome":"con un cancello","rete":"chiavistello","valori":[1,0]}]}
---
Nel primo circuito accendi $s$ e rispegnilo: che cosa è rimasto? Fai lo stesso con $r$. Nel secondo $d$ è il valore da ricordare e $k$ il cancello: cambia $d$ con $k$ spento, poi con $k$ acceso.
:::

Il secondo circuito è il **chiavistello**: con $k=1$ l'uscita segue $d$, con $k=0$ la tiene ferma. Ha un difetto: finché il cancello è aperto il valore attraversa, e in una catena di chiavistelli passerebbe da tutti.

::: definizione Memoria sincrona
Una **memoria sincrona**, in inglese *flip-flop*, guarda il suo ingresso $d$ soltanto nell'istante in cui l'orologio passa da $0$ a $1$. L'uscita $q$ assume quel valore e lo conserva fino al fronte successivo. Un **registro** di $n$ bit è un gruppo di $n$ memorie con lo stesso orologio. Una rete che contiene memorie si dice **sequenziale**: la sua uscita dipende anche dal passato.
:::

Si costruisce con due chiavistelli in fila e cancelli opposti, come una chiusa: quando si apre il secondo il primo è già chiuso, e il valore avanza di un passo soltanto.

::: lettura Un istante per guardare
{"w":420,"h":236,"items":[{"t":"poly","pts":[[40,64],[90,64],[90,34],[130,34],[130,64],[170,64],[170,34],[210,34],[210,64],[250,64],[250,34],[290,34],[290,64],[330,64],[330,34],[370,34],[370,64],[410,64]],"c":"force3","w":2.4,"parte":"k"},{"t":"text","p":[20,56],"s":"k","c":"force3","size":17,"parte":"k"},{"t":"line","p":[90,20,90,204],"c":"muted","w":1,"dash":true},{"t":"line","p":[170,20,170,204],"c":"muted","w":1,"dash":true},{"t":"line","p":[250,20,250,204],"c":"muted","w":1,"dash":true},{"t":"line","p":[330,20,330,204],"c":"muted","w":1,"dash":true},{"t":"poly","pts":[[40,124],[70,124],[70,94],[120,94],[120,124],[142,124],[142,94],[200,94],[200,124],[410,124]],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[20,116],"s":"d","c":"force","size":17,"parte":"d"},{"t":"poly","pts":[[40,184],[96,184],[96,154],[256,154],[256,184],[410,184]],"c":"force2","w":2.8,"parte":"q"},{"t":"text","p":[20,176],"s":"q","c":"force2","size":17,"parte":"q"},{"t":"poly","pts":[[76,84],[94,84],[94,132],[76,132]],"close":true,"c":"force4","w":2,"parte":"t"},{"t":"poly","pts":[[156,84],[174,84],[174,132],[156,132]],"close":true,"c":"force4","w":2,"parte":"t"},{"t":"poly","pts":[[236,84],[254,84],[254,132],[236,132]],"close":true,"c":"force4","w":2,"parte":"t"},{"t":"poly","pts":[[316,84],[334,84],[334,132],[316,132]],"close":true,"c":"force4","w":2,"parte":"t"},{"t":"text","p":[225,224],"s":"d si guarda soltanto qui","c":"force4","size":14,"parte":"t"}]}
---
$$\parte{q}{q_{\text{dopo}}}=\parte{d}{d_{\text{sul fronte}}}\qquad\parte{t}{t_{\text{prima}}+t_{\text{dopo}}}\qquad\parte{k}{T=\tfrac1f}$$

[k] $T=\tfrac1f$ : l'orologio: un'onda quadra, con i fronti di salita alle linee tratteggiate
[d] $d$ : l'ingresso può cambiare quanto vuole fra un fronte e l'altro
[t] $t$ : la finestra attorno al fronte in cui $d$ deve stare fermo
[q] $q$ : l'uscita copia ciò che $d$ valeva sul fronte, e ignora il buco fra il primo e il secondo
:::

::: legge Frequenza massima dell'orologio
Fra due fronti il segnale deve uscire da un registro, attraversare le porte e arrivare al registro seguente in tempo. Se $t_q$ è il ritardo del registro, $t_p$ quello del cammino più lungo fra le porte e $t_s$ l'anticipo richiesto, il periodo deve soddisfare $T\ge t_q+t_p+t_s$.
:::

Un processore da $4$ GHz batte ogni $0{,}25$ nanosecondi. In quel tempo la luce percorre sette centimetri e mezzo, e un segnale in un filo sottile molto meno. Per andare più veloce si accorciano i cammini, anche spezzandone uno lungo con un registro a metà strada.

::: approfondimento Metastabilità
Che cosa accade se $d$ cambia proprio sul fronte? L'anello può fermarsi per qualche istante in una posizione di mezzo, né acceso né spento, come una matita in piedi sulla punta. Prima o poi cade da una parte, e quando lo farà è incerto: la probabilità di trovarlo ancora in bilico dopo un tempo $t$ cala come $e^{-t/\tau}$, con $\tau$ di qualche picosecondo. Dentro un circuito con un solo orologio il problema si evita rispettando la finestra. Quando arriva un segnale da fuori, un tasto o un altro chip, l'incontro sfortunato è inevitabile. Il rimedio è far passare il segnale per due memorie di seguito: la prima ha un periodo intero per decidersi, e la seconda vede quasi sempre un valore già fermo. «Quasi sempre» si può rendere lungo come l'età dell'universo, e resta un quasi.
:::

## Le dimostrazioni {#dimostrazione}

**Senza anelli non c'è memoria.** In una rete senza anelli le porte si possono numerare in modo che ognuna riceva soltanto da ingressi e da porte precedenti. Per induzione su questo ordine, il valore di ogni porta è determinato dagli ingressi presenti. A ingressi uguali corrispondono uscite uguali, e la storia passata è irrilevante. Per ricordare un anello è necessario. $\square$

**Un anello con una negazione sola gira a vuoto.** Un'uscita collegata al proprio ingresso attraverso una negazione dovrebbe soddisfare $q=\bar q$, impossibile. In pratica il valore oscilla, con un periodo doppio del ritardo della porta. Con due negazioni l'equazione è $q=\bar{\bar q}$, vera per $0$ e per $1$: due punti di riposo. In generale conta la parità: un numero pari di negazioni ricorda, un numero dispari fa da orologio. $\square$

**La fila avanza di un posto.** Sul fronte tutte le memorie leggono i valori presenti **prima** del fronte, perché le uscite cambiano dopo un ritardo $t_q$ più lungo del tempo in cui l'ingresso va tenuto fermo. Quindi $q_i$ nuovo è uguale a $q_{i-1}$ vecchio. Dopo $k$ colpi $q_i$ contiene ciò che $d$ valeva $i+1$ colpi fa. $\square$

## Esempi svolti {#esempi}

::: esempio Memoria SR per una spia
Come si collega un anello di due NOR alla spia del problema?

**I comandi.** Il pulsante fa da $s$: una pressione breve porta $q$ a $1$. Il sensore del piano fa da $r$: quando la cabina arriva $q$ torna a $0$. La spia è $q$.

**Il caso scomodo.** Se qualcuno preme mentre la cabina è al piano, $s=r=1$. Conviene decidere chi vince, per esempio usando $s\land\bar r$ al posto di $s$: con la cabina presente il pulsante è ignorato.
:::

::: esempio Frequenza massima di un circuito
Un registro risponde in $30$ ps e vuole l'ingresso pronto $20$ ps prima del fronte. Fra due registri c'è un sommatore a catena da $32$ bit, con porte da $10$ ps. A quale frequenza può lavorare? E con un sommatore a torneo?

**A catena.** La profondità è $2\cdot32+1=65$ porte, cioè $650$ ps. $T\ge30+650+20=700$ ps, e $f\le1{,}43$ GHz.

**A torneo.** Con $1+2\cdot5=11$ porte bastano $110$ ps: $T\ge160$ ps, $f\le6{,}25$ GHz. Il cammino più lungo di **tutto** il circuito decide per tutti.
:::

Il programma simula l'anello di NOR porta per porta, poi una fila di memorie con e senza la regola del «valore di prima».

```python Un bit che resta, una fila che avanza
def anello(s, r, q, nq):
    for _ in range(10):
        nuovo = (int(not (r or nq)), int(not (s or q)))
        if nuovo == (q, nq):
            return q, nq
        q, nq = nuovo
    return "oscilla"

q, nq = 0, 1
for s, r in ((1, 0), (0, 0), (0, 1), (0, 0), (1, 1)):
    q, nq = anello(s, r, q, nq)
    print("s", s, "r", r, "->", q, nq)
print("rilascio insieme:", anello(0, 0, 0, 0))

giusta, sbagliata = [0, 0, 0, 0], [0, 0, 0, 0]
for d in (1, 0, 0):
    giusta = [d] + giusta[:3]
    sbagliata[0] = d
    for i in range(1, 4):
        sbagliata[i] = sbagliata[i - 1]
    print(giusta, sbagliata)
>>> uscita
s 1 r 0 -> 1 0
s 0 r 0 -> 1 0
s 0 r 1 -> 0 1
s 0 r 0 -> 0 1
s 1 r 1 -> 0 0
rilascio insieme: oscilla
[1, 0, 0, 0] [1, 1, 1, 1]
[0, 1, 0, 0] [0, 0, 0, 0]
[0, 0, 1, 0] [0, 0, 0, 0]
```

Con $s=r=0$ l'uscita dipende da ciò che è successo prima: $1$ dopo l'accensione, $0$ dopo lo spegnimento. Rilasciando insieme i due comandi, due porte perfettamente uguali oscillano; in un circuito vero una è appena più rapida, e vince. Nelle ultime righe la colonna di destra mostra una fila di chiavistelli lasciati aperti: l'uno passa da tutti in un colpo e sparisce al successivo.

## Gli errori tipici {#errori}

::: errore Variazione immediata dell'uscita
In una memoria sincrona l'ingresso può fare qualunque cosa fra due fronti, e l'uscita resta ferma. Chi legge un programma per circuiti come una lista di istruzioni eseguite in fila sbaglia quasi sempre su questo punto: gli aggiornamenti avvengono tutti insieme.
:::

::: errore Frequenza oltre il limite dei ritardi
Se il periodo scende sotto $t_q+t_p+t_s$ alcuni registri leggono valori provvisori, e i risultati diventano sbagliati in modo imprevedibile. Con il caldo le porte rallentano, e un circuito al limite funziona al mattino e sbaglia al pomeriggio.
:::

::: errore Stato iniziale non definito
All'accensione ogni anello cade da una parte a caso. Un circuito con memoria ha bisogno di un segnale che lo porti a uno stato noto, e senza quel segnale una prova riuscita dice poco.
:::

## Esercizi {#esercizi}

::: esercizio Evoluzione di una memoria SR [base]
Un anello di NOR parte con $q=0$. I comandi $(s,r)$ sono in ordine $(0,0)$, $(1,0)$, $(0,0)$, $(0,1)$, $(1,0)$, $(0,0)$. Scrivi $q$ dopo ciascuno.
>>> soluzione
**La regola.** $(1,0)$ accende, $(0,1)$ spegne, $(0,0)$ conserva.
---
**I valori.** $0,1,1,0,1,1$.
:::

::: esercizio Trasmissione seriale di un byte [base]
Un registro a scorrimento di $8$ memorie spedisce un byte su un filo solo. L'orologio va a $1$ MHz. Quanto dura la spedizione? Quanti byte al secondo passano?
>>> soluzione
**La durata.** Un bit per colpo, un colpo ogni microsecondo: $8$ microsecondi.
---
**Il ritmo.** $10^6/8=125\,000$ byte al secondo.
:::

::: esercizio Divisore di frequenza [medio]
Una memoria sincrona ha l'ingresso collegato alla propria uscita negata, $d=\bar q$. Che cosa fa $q$ nel tempo? Che cosa si ottiene mettendone tre in cascata, ognuna con l'orologio preso dall'uscita della precedente?
>>> soluzione
**Una.** A ogni fronte $q$ si ribalta: $0,1,0,1,\dots$ Il periodo di $q$ è il doppio di quello dell'orologio, quindi la frequenza è la metà.
---
**Tre.** Ognuna dimezza di nuovo: $f/2$, $f/4$, $f/8$. Un quarzo da $32\,768$ Hz seguito da quindici di queste memorie dà un colpo al secondo, perché $2^{15}=32\,768$: è il cuore di un orologio da polso.
:::

::: esercizio Suddivisione di un cammino in stadi [medio]
Fra due registri ci sono $800$ ps di porte. Il registro costa in tutto $50$ ps fra ritardo e anticipo. Qual è la frequenza massima? E inserendo registri in modo da dividere le porte in quattro tratti da $200$ ps? Quanto impiega un dato ad arrivare in fondo nei due casi?
>>> soluzione
**Un tratto.** $T=850$ ps, $f\approx1{,}18$ GHz.
---
**Quattro.** $T=250$ ps, $f=4$ GHz: esce un risultato ogni $250$ ps, $3{,}4$ volte più spesso.
---
**Il singolo dato.** Impiega $850$ ps nel primo caso e $4\cdot250=1000$ ps nel secondo. Aumentano i risultati al secondo, e ciascuno viaggia un po' più a lungo.
:::

::: esercizio Registro a retroazione lineare [avanzato]
Tre memorie in fila $q_2,q_1,q_0$ avanzano a ogni colpo: $q_0$ prende $q_1$, $q_1$ prende $q_2$, e $q_2$ prende $q_1\oplus q_0$. Parti da $001$ e scrivi gli stati successivi. Quanti colpi passano prima di tornare all'inizio? Quale stato è escluso, e perché?
>>> soluzione
**I passi.** $001\to100\to010\to101\to110\to111\to011\to001$.
---
**Quanti.** Sette, tutti gli stati tranne $000$.
---
**L'escluso.** Da $000$ si resta in $000$, perché $0\oplus0=0$. Inoltre il passo è invertibile: $q_1$, $q_2$ si leggono dallo stato nuovo, e $q_0$ si ricava dal terzo. Quindi in $000$ si arriva soltanto da $000$. Con più memorie questi circuiti generano file che sembrano casuali, usate per controllare i dati trasmessi. $\square$
:::

## Hai capito? {#domande}

::: domanda Riconoscimento di un circuito sequenziale
Con gli stessi ingressi un circuito dà a volte $0$ e a volte $1$, sempre in modo prevedibile. Che cosa si può dire?
(x) Contiene un anello, e conserva qualcosa del passato. | Senza anelli l'uscita dipende dai soli ingressi presenti.
( ) Una porta è guasta. | Un guasto sarebbe meno prevedibile, e la memoria spiega tutto.
( ) Ha più di un'uscita. | Il numero di uscite lascia aperta la questione.
:::

::: domanda Funzione del segnale di orologio
Perché in un processore quasi tutte le memorie cambiano sullo stesso fronte?
(x) Perché così tutti leggono valori ormai fermi, usciti dal passo precedente. | I valori provvisori si esauriscono fra un fronte e l'altro.
( ) Per consumare meno energia. | L'orologio è fra le voci di consumo più grandi.
( ) Perché i transistor sanno cambiare soltanto a orario. | Cambiano appena cambia il loro comando.
:::

::: domanda Ottimizzazione fuori dal cammino critico
Si raddoppia la velocità di un sommatore che **non** sta sul cammino più lungo. Di quanto può salire la frequenza dell'orologio?
( ) Della metà del guadagno. | Le migliorie fuori dal cammino critico lasciano il periodo com'è.
( ) Del doppio. | Succederebbe se tutto il circuito fosse quel sommatore.
(x) Di niente. | Il periodo è fissato dal cammino più lungo, rimasto uguale.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per ricordare serve un anello; con due negazioni ha due stati stabili.
- La memoria sincrona guarda l'ingresso soltanto sul fronte dell'orologio.
- Il periodo deve coprire il cammino più lungo: $T\ge t_q+t_p+t_s$.
- Un registro è un gruppo di memorie con lo stesso orologio.
:::

**Prima di questa lezione**: [Tavole di verità e sintesi dei circuiti](unit:logica-digitale-2).

**Dopo questa lezione**: [Macchine a stati finiti](unit:logica-digitale-4).

**Per approfondire**: D. Harris e S. Harris, *Digital Design and Computer Architecture*, capitolo 3.
