---
unit: standard-e-migrazione-post-quantum-4
titolo: Scambi ibridi e piano di migrazione
sottotitolo: Due segreti di origine diversa in una chiave sola, il loro peso sulla rete, e l'ordine in cui cambiare
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scelta fra un sistema vecchio e uno giovane
Le curve ellittiche hanno quarant'anni di esami alle spalle, e cadranno con la [macchina quantistica](unit:standard-e-migrazione-post-quantum-1). ML-KEM resiste a quella macchina, per quanto si sa, e ha pochi anni di vita. Nel luglio del $2022$ un altro candidato dello stesso concorso, SIKE, fu infranto in un'ora su un calcolatore qualunque, dopo undici anni di studi favorevoli. Ada deve scegliere oggi la serratura per dati da custodire vent'anni. Quale?
:::

Tutte e due. Si fanno due scambi, si ricavano due segreti e si mescolano in una chiave sola. Chi vuole la chiave deve infrangerli **entrambi**. È la forma che ha preso la navigazione in rete, e resta da vedere quanto costa.

## L'idea in parole {#idea}

::: idea Due corde di fabbriche diverse
Un alpinista si lega a due corde. Una è di un tipo collaudato da generazioni, e si sa che cede al gelo. L'altra è di una fibra nuova, che al gelo resiste, e che nessuno ha ancora visto invecchiare. Le due corde passano per ancoraggi diversi. Finché una delle due tiene, l'alpinista resta appeso. Il rischio di cadere è il rischio che cedano insieme, per ragioni che nulla hanno in comune.
:::

L'analogia ha due limiti.

- Una corda che si sfilaccia si vede, e si torna a valle. Una serratura infranta tace, e chi la usa continua.
- Due corde legate allo stesso moschettone valgono un moschettone. Il punto in cui i due segreti si uniscono va costruito con la stessa cura.

## L'esperimento guidato {#esperimento}

Il laboratorio pesa una **stretta di mano**, cioè i messaggi con cui un programma e un servizio si accordano prima di scambiarsi dati. Ogni casella è un pacchetto di rete. Le caselle gialle superano la quantità che il servizio può spedire prima di ricevere una conferma.

::: previsione Ritardo di uno scambio ibrido
Lo scambio ibrido aggiunge $2272$ byte a una stretta di mano. Su una linea da $10$ megabit al secondo, con $80$ millisecondi fra andata e ritorno, di quanto si allunga l'apertura di una pagina?
( ) Di $80$ millisecondi: serve un viaggio in più.
( ) Raddoppia.
(x) Di circa due millisecondi.
( ) Di circa mezzo secondo.
>>> esito
$2272\cdot8$ bit a $10$ megabit al secondo sono $1{,}8$ millisecondi. Tutto entra nel primo invio, e i viaggi restano gli stessi. Lo scambio di chiavi è la parte facile della migrazione; il peso vero sta nelle firme.
:::

::: laboratorio migrazione
{"vista":"misto","viaggio":80,"scelte":[{"nome":"oggi, prima del passaggio","scambio":"X25519","firma":"ECDSA P-256"},{"nome":"scambio ibrido","scambio":"X25519MLKEM768","firma":"ECDSA P-256"},{"nome":"scambio ibrido e firme nuove","scambio":"X25519MLKEM768","firma":"ML-DSA-44"}]}
---
Passa dalla prima situazione alla seconda e guarda le due luci: che cosa diventa verde, e che cosa resta rosso? Poi cambia le firme: quante caselle gialle compaiono, e quanto cresce l'attesa? Prova infine SLH-DSA.
:::

Con ML-DSA-44 i byte del servizio diventano $16\,844$ e superano il primo invio, di $14\,600$: il servizio si ferma ad aspettare, e l'attesa passa da $80$ a $160$ millisecondi.

## Il formalismo {#formalismo}

::: definizione Scambio ibrido
Si eseguono due scambi di chiavi indipendenti, che danno i segreti $K_1$ e $K_2$, e si ricava la chiave di lavoro

$$K=H(K_1\,\Vert\,K_2\,\Vert\,\text{messaggi scambiati}),$$

dove $H$ è una funzione d'impronta e $\Vert$ significa «di seguito».
:::

::: legge Sicurezza di uno scambio ibrido
Se almeno uno dei due scambi è sicuro, e $H$ si comporta come una funzione scelta a sorte, allora $K$ è indistinguibile da una chiave casuale.
:::

::: lettura Combinazione di due segreti
{"w":424,"h":180,"items":[{"t":"rect","p":[18,28,126,44],"c":"force","r":6,"vuoto":true,"parte":"x"},{"t":"text","p":[81,56],"s":"X25519","size":15,"c":"force","parte":"x"},{"t":"arrow","p":[150,50,212,88],"c":"force","w":2.6,"parte":"x"},{"t":"rect","p":[18,104,126,44],"c":"accent","r":6,"vuoto":true,"parte":"k"},{"t":"text","p":[81,132],"s":"ML-KEM-768","size":15,"c":"accent","parte":"k"},{"t":"arrow","p":[150,126,212,92],"c":"accent","w":2.6,"parte":"k"},{"t":"rect","p":[220,68,62,44],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[251,97],"s":"H","size":19,"c":"ax","i":true},{"t":"arrow","p":[288,90,338,90],"c":"force2","w":3,"parte":"c"},{"t":"text","p":[374,96],"s":"K","size":22,"c":"force2","i":true,"parte":"c"},{"t":"text","p":[81,18],"s":"cade con Shor","size":14,"c":"force","parte":"x"},{"t":"text","p":[81,168],"s":"giovane","size":14,"c":"accent","parte":"k"},{"t":"text","p":[300,142],"s":"basta che uno dei due regga","size":14.5,"c":"force2","parte":"c"}]}
---
$$\parte{c}{K}=H(\parte{k}{K_{\text{ML-KEM}}}\,\Vert\,\parte{x}{K_{\text{X25519}}}\,\Vert\,\dots)$$

[x] $K_{\text{X25519}}$ : solido contro le macchine ordinarie, perduto con quella quantistica
[k] $K_{\text{ML-KEM}}$ : pensato per resistere a entrambe, e giovane
[c] $K$ : richiede di conoscere tutti e due i segreti
:::

Nella navigazione in rete il gruppo si chiama **X25519MLKEM768**. Il programma spedisce $1184+32=1216$ byte, il servizio risponde con $1088+32=1120$. Nell'agosto del $2026$ è diventato una norma tecnica della rete, l'RFC $10024$, quando i programmi più diffusi lo usavano già da tempo.

**Le firme pesano di più.** Una stretta di mano contiene un solo scambio di chiavi, e di solito cinque firme e due chiavi pubbliche: quelle dei certificati, quelle dei registri che li sorvegliano, e quella che il servizio fa sul momento. Il conto è del laboratorio, che aggiunge una parte fissa di $250$ e $1000$ byte:

| Scambio | Firme | Byte dal servizio | Viaggi |
|---|---|---|---|
| X25519 | ECDSA P-256 | $1480$ | $1$ |
| X25519MLKEM768 | ECDSA P-256 | $2568$ | $1$ |
| X25519MLKEM768 | ML-DSA-44 | $16\,844$ | $2$ |
| X25519MLKEM768 | SLH-DSA-128s | $41\,464$ | $2$ |

::: legge Soglia del primo invio
All'inizio di un collegamento un servizio può spedire circa dieci pacchetti, $14\,600$ byte, prima di ricevere una conferma. Oltre quella soglia l'attesa cresce di un intero viaggio di andata e ritorno.
:::

Per questo le firme si migrano dopo, e si studiano modi per spedirne meno: un [albero di Merkle](unit:standard-e-migrazione-post-quantum-3) che riassuma molti certificati in una radice sola, o certificati già noti al programma.

::: metodo Piano di migrazione
1. **Inventario.** Si elencano programmi, apparecchi e contratti che usano RSA o curve ellittiche, comprese le librerie nascoste in altri prodotti.
2. **Priorità.** Si ordinano secondo la [durata del segreto e il tempo di sostituzione](unit:standard-e-migrazione-post-quantum-1).
3. **Scambi di chiavi.** Si attiva la forma ibrida dove programmi e servizi la offrono già: spesso basta un aggiornamento.
4. **Firme longeve.** Programmi di avvio, documenti d'archivio, radici di fiducia.
5. **Firme ordinarie.** Certificati e autenticazione, quando i formati nuovi sono disponibili.
6. **Ritiro.** Si spengono i sistemi vecchi, e si verifica che nessuno li accetti ancora per ripiego.
:::

::: definizione Agilità crittografica
Un sistema è **agile** quando l'algoritmo si può sostituire senza riscrivere il resto: il nome dell'algoritmo viaggia con i dati, i formati ammettono lunghezze diverse, la scelta sta in un punto solo.
:::

Oggi si prepara la migrazione presente, e anche la prossima.

::: approfondimento Caduta di SIKE
SIKE proteggeva le chiavi con percorsi fra curve ellittiche. Aveva le chiavi più corte del concorso, ed era arrivato fra i finalisti di riserva. Wouter Castryck e Thomas Decru usarono un teorema di geometria del $1997$ e lo aprirono con un solo processore. Tre anni prima due grandi aziende della rete lo avevano provato con milioni di utenti, in forma **ibrida** con una curva ordinaria: il giorno dell'annuncio nessuna di quelle conversazioni risultò leggibile. L'episodio spiega perché l'agenzia francese e quella tedesca raccomandino la forma ibrida. Altre, come quella statunitense per le reti di sicurezza nazionale, la ritengono facoltativa, perché due sistemi sono anche due programmi in cui sbagliare.
:::

## Le dimostrazioni {#dimostrazione}

**Con la somma.** Prendiamo la combinazione più semplice, $K=K_1\oplus K_2$, e supponiamo che chi attacca conosca $K_1$. Se $K_2$ è uniforme e ignoto, $K$ è il risultato di un [cifrario a uso unico](unit:distribuzione-di-chiavi-bb84-1) con chiave $K_2$: uniforme anch'esso, qualunque sia $K_1$. I ruoli sono simmetrici. $\square$

**Perché si usa l'impronta.** La somma protegge da chi ascolta. Chi può anche **modificare** i messaggi altera quello dello scambio infranto, e osserva come cambia $K$: con la somma cambia in modo prevedibile. Con $K=H(K_1\Vert K_2\Vert\text{messaggi})$ ogni modifica, anche di un bit, dà una chiave senza relazione con la precedente. Se $H$ è una funzione a sorte, chi ignora $K_2$ non ha mai chiesto il suo valore in quel punto, e $K$ gli appare casuale. $\square$

## Esempi svolti {#esempi}

::: esempio Dimensioni dello scambio ibrido
Ricava i byte delle due parti di X25519MLKEM768 dalle [misure di ML-KEM](unit:crittografia-su-reticoli-4). Quanti pacchetti da $1460$ byte occupa il primo messaggio del programma, che ne contiene altri $250$?

**Le parti.** Chiave pubblica e punto della curva: $1184+32=1216$. Messaggio cifrato e punto: $1088+32=1120$.

**I pacchetti.** $250+1216=1466$: due, per sei byte. Alcuni apparecchi di rete, abituati a un primo messaggio in un pacchetto solo, all'inizio interrompevano il collegamento.
:::

::: esempio Firme e viaggi
Con ML-DSA-44 chiave e firma occupano $1312$ e $2420$ byte. Conta i byte del servizio e i viaggi.

**I byte.** $1000+1120+2\cdot1312+5\cdot2420=16\,844$.

**I viaggi.** $16\,844>14\,600$: due. Su una rete mobile da $80$ millisecondi l'attesa raddoppia.
:::

::: esempio Piano per uno studio medico
Uno studio ha un sito per prenotare, un archivio di cartelle presso un fornitore, la posta elettronica, tessere per aprire le porte. In quale ordine interviene?

**Primo.** Il collegamento con l'archivio: segreti di trent'anni. Si chiede al fornitore lo scambio ibrido, per iscritto.

**Secondo.** Posta e sito: di solito un aggiornamento dei programmi.

**Ultimo.** Le tessere: firme verificate sul momento, da cambiare alla prossima sostituzione.
:::

```python Chiave combinata e peso delle strette di mano
from hashlib import sha256
from math import ceil

def combina(k1, k2, messaggi):
    return sha256(k1 + k2 + messaggi).hexdigest()[:24]

curva, reticolo, detti = b"\x11" * 32, b"\x22" * 32, b"ciao"
print("chiave                       ", combina(reticolo, curva, detti))
print("un bit diverso nel primo segreto  ", combina(b"\x23" + reticolo[1:], curva, detti)[:24])
print("un messaggio ritoccato            ", combina(reticolo, curva, detti + b"!")[:24])

scambi = {"X25519": (32, 32), "X25519MLKEM768": (1216, 1120), "SecP384r1MLKEM1024": (1665, 1665)}
firme = {"ECDSA P-256": (64, 64), "ML-DSA-44": (1312, 2420), "ML-DSA-65": (1952, 3309), "SLH-DSA-128s": (32, 7856)}
print(f"\n{'scambio':20}{'firma':14}{'cliente':>8}{'servizio':>10}  pacchetti  viaggi")
for s, (va, torna) in scambi.items():
    for f, (chiave, segno) in firme.items():
        cliente, servizio = 250 + va, 1000 + torna + 2 * chiave + 5 * segno
        viaggi, finestra, resta = 1, 14600, servizio
        while resta > finestra:                         # a ogni conferma il servizio può spedire il doppio
            viaggi, resta, finestra = viaggi + 1, resta - finestra, 2 * finestra
        print(f"{s:20}{f:14}{cliente:8}{servizio:10}{ceil(servizio / 1460):11}{viaggi:8}")
>>> uscita
chiave                        5182d301ccd923c1ca35167f
un bit diverso nel primo segreto   d6eda24bc34553a76fa79036
un messaggio ritoccato             8cb60c652284fa44eb5c85bf

scambio             firma          cliente  servizio  pacchetti  viaggi
X25519              ECDSA P-256        282      1480          2       1
X25519              ML-DSA-44          282     15756         11       2
X25519              ML-DSA-65          282     21481         15       2
X25519              SLH-DSA-128s       282     40376         28       2
X25519MLKEM768      ECDSA P-256       1466      2568          2       1
X25519MLKEM768      ML-DSA-44         1466     16844         12       2
X25519MLKEM768      ML-DSA-65         1466     22569         16       2
X25519MLKEM768      SLH-DSA-128s      1466     41464         29       2
SecP384r1MLKEM1024  ECDSA P-256       1915      3113          3       1
SecP384r1MLKEM1024  ML-DSA-44         1915     17389         12       2
SecP384r1MLKEM1024  ML-DSA-65         1915     23114         16       2
SecP384r1MLKEM1024  SLH-DSA-128s      1915     42009         29       2
```

Cambiare lo scambio sposta appena i numeri. Cambiare le firme li moltiplica per sei, o per sedici.

## Gli errori tipici {#errori}

::: errore Scelta fra i due scambi
Offrire al programma **uno** dei due scambi, a seconda di quello che conosce, dà la sicurezza del peggiore: un intruso sulla linea può cancellare dall'elenco quello nuovo. Ibrido significa eseguirli entrambi, sempre.
:::

::: errore Migrazione limitata allo scambio di chiavi
Con lo scambio ibrido le conversazioni sono protette, e il servizio si presenta ancora con una firma vecchia. Il giorno della macchina un intruso potrà fingersi quel servizio. Il lavoro finisce quando le firme vecchie vengono rifiutate.
:::

::: errore Realizzazione propria di un algoritmo
La matematica di ML-KEM sta in una pagina, e un programma che la esegue in tempi leggermente diversi secondo il segreto lo rivela a chi cronometra. Si usano librerie esaminate da molti, e si controllano con gli esempi ufficiali.
:::

## Esercizi {#esercizi}

::: esercizio Gruppo di categoria cinque [base]
Il gruppo SecP384r1MLKEM1024 unisce ML-KEM-1024 a una curva i cui punti occupano $97$ byte. Quanti byte spediscono le due parti?
>>> soluzione
**Il programma.** $1568+97=1665$.
---
**Il servizio.** Anche il messaggio cifrato è di $1568$ byte: di nuovo $1665$.
:::

::: esercizio Sensore su una linea lenta [base]
Un sensore trasmette a $5$ kilobit al secondo. Quanto dura lo scambio con X25519, $64$ byte in tutto? E con X25519MLKEM768, $2336$ byte? Che cosa si può fare per renderlo sopportabile?
>>> soluzione
**I tempi.** $\tfrac{64\cdot8}{5000}=0{,}10$ secondi e $\tfrac{2336\cdot8}{5000}=3{,}7$ secondi.
---
**Il rimedio.** Fare lo scambio di rado e ricavare da una chiave molte chiavi, oppure scriverne una segreta in fabbrica: i cifrari a chiave segreta reggono, e pesano poco.
:::

::: esercizio Rischio di tre scelte [medio]
Per dati da custodire vent'anni si stima, a occhio, un rischio del $5\%$ che ML-KEM ceda a un attacco nuovo, e del $50\%$ che arrivi la macchina quantistica. I due eventi si suppongono indipendenti. Quale rischio si corre con ciascun sistema e con l'ibrido? Quando l'indipendenza è dubbia?
>>> soluzione
**I rischi.** ML-KEM da solo $5\%$, la curva da sola $50\%$, l'ibrido $0{,}05\cdot0{,}5=2{,}5\%$.
---
**Il dubbio.** Se l'attacco nuovo a ML-KEM fosse quantistico, richiederebbe la stessa macchina che abbatte la curva: i due eventi cadrebbero insieme, e l'ibrido non aggiungerebbe nulla. Contro gli attacchi ordinari, invece, il guadagno resta.
:::

::: esercizio Firme nel primo invio [medio]
Con lo scambio ibrido, due chiavi pubbliche e la parte fissa, quante firme ML-DSA-44 entrano nei $14\,600$ byte? E se i certificati fossero riassunti da un albero, con una firma sola, una chiave e $700$ byte di cammino?
>>> soluzione
**Lo spazio.** $14\,600-1000-1120-2\cdot1312=9856$ byte, e $\tfrac{9856}{2420}=4{,}07$: quattro firme. Ne servono cinque.
---
**Con l'albero.** $1000+1120+1312+2420+700=6552$ byte: cinque pacchetti, un solo viaggio.
:::

::: esercizio Ritorno forzato al sistema vecchio [avanzato]
Un intruso sulla linea cancella X25519MLKEM768 dall'elenco degli scambi proposti, per spingere le parti su X25519 e registrare. Alla fine della stretta di mano le parti si scambiano un'impronta di tutti i messaggi, calcolata con la chiave appena ottenuta. Basta a fermarlo oggi? E quando avrà una macchina quantistica?
>>> soluzione
**Oggi.** Le due parti hanno visto elenchi diversi, e le impronte non coincidono. Per falsificarle l'intruso dovrebbe conoscere la chiave di X25519 in quel momento: gli manca. Il collegamento si interrompe.
---
**Con la macchina.** Se la ricava in pochi secondi, mentre le parti aspettano, può fabbricare le impronte e farsi passare per entrambe. Il controllo cade insieme allo scambio vecchio.
---
**La conseguenza.** Prima di quel giorno il sistema vecchio va **spento** del tutto: finché una parte lo accetta come ripiego, l'intruso può chiederlo. $\square$
:::

## Hai capito? {#domande}

::: domanda Protezione offerta dall'ibrido
In uno scambio X25519MLKEM768 qualcuno trova un modo di infrangere ML-KEM con un calcolatore ordinario. Che cosa succede alle conversazioni registrate?
(x) Restano protette finché manca la macchina quantistica. | Regge ancora la curva ellittica.
( ) Diventano leggibili subito. | Manca ancora il segreto della curva.
( ) Restano protette per sempre. | La curva cadrà con l'algoritmo di Shor.
:::

::: domanda Parte più onerosa della migrazione
In una stretta di mano, perché le firme nuove pesano più dello scambio nuovo?
(x) Lo scambio è uno, le firme sono di solito cinque, e portano con sé le chiavi per verificarle. | Insieme superano il primo invio.
( ) I reticoli sono inadatti a firmare. | ML-DSA è una firma su reticoli.
( ) Una firma nuova è sempre più lunga di una chiave nuova. | Conta soprattutto quante ce ne sono.
:::

::: domanda Primo passo di un'azienda
Un'azienda vuole cominciare la migrazione domani. Da che cosa parte?
( ) Dalla sostituzione di AES con un cifrario nuovo. | AES regge.
(x) Dall'inventario di dove usa crittografia a chiave pubblica. | Senza elenco mancano le priorità, e si dimentica l'anello debole.
( ) Dall'acquisto di una linea di distribuzione quantistica. | Risolve un caso particolare, e richiede firme comunque.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Uno scambio ibrido mescola con un'impronta due segreti di origine diversa: per leggerlo bisogna infrangerli entrambi.
- X25519MLKEM768 aggiunge circa due chilobyte e pochi millisecondi.
- Le firme pesano di più, perché in una stretta di mano sono molte: oltre $14\,600$ byte serve un viaggio in più.
- Il piano va dall'inventario al ritiro dei sistemi vecchi, che finisce quando nessuno li accetta più.
- Un sistema agile permette di cambiare ancora, quando servirà.
:::

**Prima di questa lezione**: [Firme basate su impronte](unit:standard-e-migrazione-post-quantum-3); [Reticoli a moduli e ML-KEM](unit:crittografia-su-reticoli-4).

**Dopo questa lezione**: [Teorema di non clonazione](unit:misura-e-regola-di-born-4), per rileggere con altri occhi da dove viene la sicurezza di una linea.

**Per approfondire**: IETF, RFC 10024, sui gruppi ibridi per TLS 1.3, 2026; W. Castryck, T. Decru, «An efficient key recovery attack on SIDH», *Eurocrypt*, 2023; NIST, *Recommendations for Key-Encapsulation Mechanisms*, SP 800-227, 2025.
