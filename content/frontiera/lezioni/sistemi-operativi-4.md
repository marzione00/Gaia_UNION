---
unit: sistemi-operativi-4
titolo: Creazione dei processi e scrittura sicura dei file
sottotitolo: Che cosa succede fra il tasto invio e il primo risultato, e come un file sopravvive a un'interruzione di corrente
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Esecuzione di un comando
Scrivi `conta relazione.txt` in un terminale e premi invio. Dopo un attimo compare un numero. In mezzo un programma ha chiesto di farne partire un altro, qualcuno ha trovato un file per nome fra un milione, ha controllato che tu potessi leggerlo, e il risultato è arrivato sullo schermo. Chi ha fatto che cosa? E se a metà del salvataggio di quel file fosse mancata la corrente, che cosa avresti trovato alla riaccensione?
:::

Nessuno di questi lavori lo può fare un programma da solo. Tutti passano da un gruppo ristretto di richieste al sistema operativo, qualche centinaio in tutto, quasi invariate dagli anni Settanta. Con una decina di loro si spiega l'intera scena.

## L'idea in parole {#idea}

::: idea Uno sportello con il vetro
In una banca il denaro sta dietro un vetro. Il cliente compila un modulo, lo passa sotto, e aspetta. L'impiegato controlla firma e diritto, fa l'operazione, restituisce una ricevuta. Il cliente non entra mai nel caveau. Un programma è il cliente, il **nucleo** del sistema operativo è l'impiegato, il modulo è una **chiamata di sistema**.
:::

Il vetro è un bit dentro il processore. Quando è acceso si possono eseguire tutte le istruzioni e toccare i dispositivi. Quando è spento le istruzioni pericolose sono vietate. I programmi girano con il bit spento, e l'unico modo di accenderlo è l'istruzione `syscall`, che nello stesso tempo **salta** in un punto scelto dal nucleo. Si entra soltanto dalla porta con l'impiegato.

L'analogia ha due limiti.

- L'impiegato è una persona diversa dal cliente. Il nucleo lavora sullo stesso processore, al posto del programma, con una memoria che il programma non vede.
- Allo sportello si va di rado. Un programma fa migliaia di richieste al secondo, e ciascuna costa quanto qualche centinaio di addizioni: conviene raccoglierle.

## L'esperimento guidato {#esperimento}

::: previsione Valore restituito da `fork`
La chiamata `fork` crea una copia del processo che la esegue. La copia ha la sua memoria e riprende dallo stesso punto. Un programma ha `x` uguale a $1$, chiama `fork`, e la copia aggiunge $41$ a `x`. Quanto vale `x` nel processo originale?
(x) $1$
( ) $42$
( ) Dipende da chi arriva prima.
( ) `x` sparisce, perché appartiene alla copia.
>>> esito
Dopo `fork` ci sono due processi, ciascuno con la propria casa: stesso indirizzo per `x`, due quadri diversi appena uno dei due scrive. La modifica della copia resta sua. Per comunicare i due devono chiedere al sistema un canale.
:::

::: laboratorio processore
{"codice":[".data","saluto: .ascii \"Ciao\\n\"",".text","mov rax, 1  # servizio 1: scrivere","mov rdi, 1  # su quale canale","lea rsi, saluto","mov rdx, 5  # quanti byte","syscall","mov rax, 60  # servizio 60: finire","mov rdi, 0  # codice: tutto bene","syscall"],"registri":{}}
---
È il più piccolo programma che dica qualcosa. Avanza fino al primo `syscall`: prima di quella riga i registri si riempiono e fuori non accade nulla. Che cosa contiene `rax` subito dopo? Riduci il numero di byte: che cosa si vede? Togli le ultime tre righe: come finisce il programma?
:::

La risposta del sistema arriva in `rax`: quanti byte sono stati scritti davvero. Un programma accurato la controlla sempre, perché il disco può essere pieno e il canale chiuso.

## Il formalismo {#formalismo}

::: definizione Chiamate di sistema per i processi
- `fork` crea una copia del processo. Al genitore restituisce il numero del figlio, al figlio restituisce $0$: è così che ciascuno sa chi è.
- `exec` sostituisce il programma dentro il processo: stessa casa, arredamento nuovo. Se riesce, il programma di prima è finito.
- `exit` termina il processo e lascia un numero, $0$ se tutto è andato bene.
- `wait` ferma il genitore finché un figlio finisce, e gli consegna quel numero.
:::

::: lettura Come nasce un programma
{"w":420,"h":186,"items":[{"t":"text","p":[14,22],"s":"il terminale","c":"force","size":15,"a":"start","parte":"p"},{"t":"line","p":[14,60,150,60],"c":"force","w":3,"parte":"p"},{"t":"line","p":[150,60,330,60],"c":"force","w":1.6,"dash":true,"parte":"w"},{"t":"line","p":[330,60,408,60],"c":"force","w":3,"parte":"p"},{"t":"circle","p":[96,60,5],"c":"force3","parte":"f"},{"t":"text","p":[96,46],"s":"fork","c":"force3","size":15,"parte":"f"},{"t":"circle","p":[150,60,5],"c":"force3","parte":"w"},{"t":"text","p":[150,46],"s":"wait","c":"force3","size":15,"parte":"w"},{"t":"arrow","p":[96,66,120,138],"c":"force3","w":2,"parte":"f"},{"t":"line","p":[120,146,190,146],"c":"force","w":3,"parte":"f"},{"t":"text","p":[130,170],"s":"una copia","c":"force","size":14,"parte":"f"},{"t":"circle","p":[190,146,5],"c":"force4","parte":"e"},{"t":"text","p":[190,132],"s":"exec","c":"force4","size":15,"parte":"e"},{"t":"line","p":[195,146,300,146],"c":"force2","w":3,"parte":"e"},{"t":"text","p":[265,170],"s":"il programma nuovo","c":"force2","size":14,"parte":"e"},{"t":"circle","p":[300,146,5],"c":"force4","parte":"x"},{"t":"text","p":[322,134],"s":"exit","c":"force4","size":15,"a":"start","parte":"x"},{"t":"arrow","p":[304,140,328,68],"c":"force4","w":2,"parte":"x"}]}
---
$$\parte{f}{\texttt{fork}}\;\to\;\parte{e}{\texttt{exec}}\;\to\;\parte{x}{\texttt{exit}}\;\to\;\parte{w}{\texttt{wait}}$$

[p] il terminale : un programma come gli altri, che legge comandi e ne avvia di nuovi
[f] $\texttt{fork}$ : da un processo se ne ottengono due; per un attimo sono identici
[e] $\texttt{exec}$ : la copia carica il programma richiesto e dimentica quello vecchio
[w] $\texttt{wait}$ : il genitore dorme; un `&` in fondo al comando gli dice di proseguire senza aspettare
[x] $\texttt{exit}$ : il codice di uscita sveglia il genitore, che mostra di nuovo il cursore
:::

Fra `fork` ed `exec` la copia può preparare l'ambiente: per esempio aprire un file al posto dello schermo. È così che funziona `conta relazione.txt > esito.txt`, e il programma `conta` ne resta all'oscuro.

**I file.** Per il sistema un file è una fila di byte con una **scheda**, detta *inode*: proprietario, permessi, lunghezza, date, e l'elenco dei blocchi del disco che lo contengono. Il nome nella scheda manca. I nomi stanno nelle **cartelle**, che sono file speciali con righe «nome, numero di scheda». Per trovare `/casa/ada/relazione.txt` si legge la cartella principale, vi si cerca `casa`, si legge quella, e così via.

La scheda contiene pochi indirizzi di blocchi, abbastanza per i file piccoli. Per quelli grandi contiene l'indirizzo di un blocco pieno di indirizzi, e poi di un blocco di blocchi di indirizzi. È la stessa idea delle tabelle di pagine: un albero che cresce soltanto dove serve.

::: legge Sostituzione atomica di un file
Per salvare una nuova versione di un file: si scrive il contenuto in un file provvisorio nella stessa cartella; si chiede al sistema di portarlo davvero sul disco, con `fsync`; si **rinomina** il provvisorio con il nome definitivo. Il sistema garantisce che la rinomina avvenga tutta o per niente. Un'operazione di questo tipo si dice **atomica**.
:::

::: approfondimento Contenitori e isolamento
Un processo vede il mondo attraverso le chiamate di sistema: l'elenco dei file, dei processi, delle schede di rete. Se il nucleo risponde a quel processo con elenchi **diversi**, il processo crede di trovarsi su un'altra macchina. Su Linux questi elenchi separati si chiamano spazi dei nomi, e insieme ai limiti di memoria e di processore formano un contenitore. Dentro, il primo processo ha il numero $1$, la cartella principale è una cartella qualunque del vero disco, e la rete ha un indirizzo suo. Un contenitore parte in una frazione di secondo, perché è un processo come gli altri. Una **macchina virtuale** va più a fondo: finge un intero computer, su cui si avvia un nucleo suo. Isola di più e pesa di più. La gran parte dei servizi in rete gira oggi in contenitori, spesso dentro macchine virtuali.
:::

## Le dimostrazioni {#dimostrazione}

**Il salvataggio sicuro.** Si guardi che cosa trova chi apre il file dopo un'interruzione in un momento qualsiasi. **Prima** della rinomina il nome definitivo porta ancora alla vecchia scheda, intatta: si legge la versione vecchia, e avanza un file provvisorio da cancellare. **Dopo** la rinomina il nome porta alla scheda nuova, e il suo contenuto era già sul disco grazie a `fsync`: si legge la versione nuova. **Durante** la rinomina, per la garanzia, ci si trova in uno dei due casi. Una versione a metà è impossibile. $\square$

**Come fa il sistema a garantire «tutto o niente».** Prima di toccare le cartelle scrive in una zona apposita, il **giornale**, l'elenco completo delle modifiche, e in fondo un segno di chiusura. Poi le esegue. Alla riaccensione rilegge il giornale. Se il segno manca, scarta l'elenco: le cartelle non erano ancora state toccate. Se c'è, riesegue tutte le modifiche, anche quelle già fatte: scrivere due volte lo stesso valore nello stesso posto lascia lo stesso risultato. $\square$

## Esempi svolti {#esempi}

::: esempio Collegamenti e contatore dei nomi
Nella cartella ci sono le righe «`a`, scheda $77$» e «`b`, scheda $77$». Si cancella `a`. Che cosa succede al contenuto?

**La cancellazione.** Si toglie la riga della cartella, e il contatore dei nomi nella scheda passa da $2$ a $1$.

**Il contenuto.** Resta, raggiungibile come `b`. I blocchi si liberano quando il contatore arriva a zero e nessun processo tiene il file aperto. Per questo un registro cancellato può continuare a occupare il disco finché il programma che lo scrive non viene riavviato.
:::

::: esempio Dimensione massima di un file
Una scheda ha dodici indirizzi diretti, uno a un blocco di indirizzi, uno a due livelli, uno a tre livelli. I blocchi sono da $4$ KiB e un indirizzo occupa $4$ byte.

**Quanti per blocco.** $4096/4=1024$ indirizzi.

**I contributi.** Diretti: $48$ KiB. Un livello: $1024\cdot4$ KiB $=4$ MiB. Due livelli: $4$ GiB. Tre livelli: $4$ TiB.

**La lezione.** Il tetto è poco sopra i $4$ TiB, e un file da una pagina si raggiunge senza intermediari. La maggior parte dei file è piccola, e il disegno li favorisce.
:::

Il programma crea davvero un figlio, gli parla con un canale, poi mostra due nomi per la stessa scheda e un salvataggio sicuro.

```python Padri, figli, schede
import os
import tempfile

leggo, scrivo = os.pipe()
x = 1
figlio = os.fork()
if figlio == 0:
    x += 41
    os.write(scrivo, f"nel figlio x = {x}".encode())
    os._exit(7)
os.close(scrivo)
print(os.read(leggo, 100).decode())
_, stato = os.waitpid(figlio, 0)
print("nel genitore x =", x, "| codice di uscita", os.waitstatus_to_exitcode(stato))

with tempfile.TemporaryDirectory() as cartella:
    os.chdir(cartella)
    with open("a", "w", encoding="utf-8") as f:
        f.write("vecchia")
    os.link("a", "b")
    print(os.stat("a").st_ino == os.stat("b").st_ino, os.stat("a").st_nlink)

    with open("a.prova", "w", encoding="utf-8") as f:
        f.write("nuova")
        f.flush()
        os.fsync(f.fileno())
    os.replace("a.prova", "a")
    print(open("a").read(), open("b").read(), os.stat("b").st_nlink)
    os.chdir("/")
>>> uscita
nel figlio x = 42
nel genitore x = 1 | codice di uscita 7
True 2
nuova vecchia 1
```

Il figlio ha cambiato la sua `x` e lasciato intatta quella del genitore. Nella seconda parte la rinomina ha legato il nome `a` a una scheda nuova: chi legge `b` trova ancora la versione vecchia, rimasta con un nome solo.

## Gli errori tipici {#errori}

::: errore Scrittura affidata alla memoria del nucleo
Quando `write` ritorna, i byte sono nella memoria del nucleo, che li porterà al disco con calma, anche dopo mezzo minuto. Se la corrente manca prima, si perdono. Per i dati importanti si chiede `fsync` e si aspetta la risposta.
:::

::: errore Riscrittura diretta di un file
Aprire un file in scrittura lo **svuota** subito. Fra quel momento e la fine del salvataggio, un errore lascia un file vuoto o a metà, e la versione vecchia è già andata. Il giro del file provvisorio costa una riga in più.
:::

::: errore Codice di uscita ignorato
Un programma che fallisce lo dice con un numero diverso da zero, e spesso in silenzio. Una sequenza di comandi che prosegue comunque può cancellare gli originali dopo una copia mai riuscita.
:::

## Esercizi {#esercizi}

::: esercizio Numero di processi creati da `fork` [base]
Un programma esegue `fork` tre volte di seguito, senza controllare il risultato. Quanti processi ci sono alla fine? E se poi ciascuno scrive una riga, quante righe compaiono, e in che ordine?
>>> soluzione
**I processi.** Ogni chiamata è eseguita da tutti quelli presenti e li raddoppia: $2^3=8$.
---
**Le righe.** Otto. L'ordine lo decide chi distribuisce il processore, e può cambiare a ogni esecuzione.
:::

::: esercizio Risoluzione di un percorso [base]
Quante schede e quante cartelle si leggono, partendo dalla scheda della cartella principale, per arrivare alla scheda di `/casa/ada/relazione.txt`? Perché la seconda volta è quasi istantaneo?
>>> soluzione
**Il cammino.** Scheda e contenuto di `/`, di `casa`, di `ada`, poi la scheda del file: quattro schede e tre cartelle.
---
**La seconda volta.** Schede e cartelle lette da poco sono rimaste in memoria. È ancora una cache.
:::

::: esercizio Raggruppamento delle scritture [medio]
Una chiamata di sistema costa circa $200$ ns, e copiare un byte $0{,}1$ ns. Quanto dura scrivere un file di un milione di byte con una chiamata per byte? E a pezzi da $4096$? Con quale grandezza la chiamata costa quanto la copia?
>>> soluzione
**Un byte alla volta.** $10^6\cdot200{,}1$ ns $\approx0{,}2$ secondi.
---
**A pezzi.** $245$ chiamate: $49\,000+100\,000$ ns, circa $0{,}15$ ms. Più di mille volte meno.
---
**Il pareggio.** $0{,}1\,n=200$: duemila byte. Le librerie raccolgono da sole qualche migliaio di byte prima di chiamare.
:::

::: esercizio Comunicazione tramite una pipe [medio]
Nel comando `genera | filtra` il sistema crea un canale con una memoria di $64$ KiB. Che cosa succede se `genera` è molto più veloce? E se `filtra` finisce subito? Che vantaggio c'è rispetto a scrivere un file provvisorio e leggerlo dopo?
>>> soluzione
**Chi scrive è veloce.** Quando il canale è pieno `write` lo ferma, e lo sveglia appena si libera posto: i due vanno al passo del più lento.
---
**Chi legge finisce.** Alla scrittura seguente il primo riceve un avviso che nessuno ascolta, e di solito termina.
---
**Il vantaggio.** Lavorano insieme, il primo risultato esce subito, e bastano $64$ KiB anche per dati infiniti.
:::

::: esercizio Idempotenza di un giornale [avanzato]
Il giornale contiene la riga «aggiungi $10$ alla lunghezza del file». La macchina si spegne a metà e alla riaccensione si riesegue tutto. Perché questa riga è pericolosa? Come va scritta? Dimostra che con la forma giusta il recupero funziona anche se la corrente manca **durante** il recupero, quante volte si vuole.
>>> soluzione
**Il pericolo.** Se la modifica era già stata eseguita, rifarla aggiunge $10$ due volte.
---
**La forma giusta.** «La lunghezza **è** $310$»: il valore finale al posto della differenza.
---
**La prova.** Ogni riga $r_i$ scrive valori fissi in posti fissi. Eseguire $r_1,\dots,r_m$ e poi ricominciare da $r_1$ dà alla fine, in ogni posto, il valore dell'ultima riga che lo riguarda, qualunque cosa contenesse prima. Un recupero interrotto lascia i posti in uno stato qualunque, e il giornale intatto; il recupero seguente li porta tutti allo stato finale. Vale per ogni numero di interruzioni, purché prima o poi un recupero arrivi in fondo. $\square$
:::

## Hai capito? {#domande}

::: domanda Effetto di `exec` sul processo
Un processo chiama `exec` con successo. Che cosa resta del programma che ha fatto la chiamata?
(x) Nulla: il processo esegue il programma nuovo dall'inizio. | Restano il numero del processo e i file aperti.
( ) Riprende dalla riga seguente quando il nuovo finisce. | Per questo si usa prima `fork`, e aspetta il genitore.
( ) Continua in parallelo con quello nuovo. | Due programmi insieme richiedono due processi.
:::

::: domanda Controllo dei permessi nel nucleo
Un programma scritto male prova a leggere un file riservato. Dove viene fermato?
( ) Nella libreria del linguaggio. | Una libreria si può aggirare: gira con gli stessi poteri del programma.
( ) Nel disco, che riconosce l'utente. | Il disco obbedisce al nucleo e ignora gli utenti.
(x) Nel nucleo, che confronta la richiesta con i permessi sulla scheda. | È l'unica strada verso il disco.
:::

::: domanda Interruzione durante un salvataggio atomico
Con il salvataggio per rinomina la corrente manca mentre si scrive il file provvisorio. Che cosa trova l'utente?
(x) La versione precedente, intera. | Il nome definitivo porta ancora alla vecchia scheda.
( ) Nessun file con quel nome. | Il nome si sposta soltanto alla fine, in un colpo.
( ) Un file mescolato, metà vecchio e metà nuovo. | I due contenuti stanno in blocchi diversi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un programma chiede, il nucleo controlla ed esegue: `syscall` è l'unica porta.
- `fork` copia, `exec` sostituisce, `exit` finisce, `wait` aspetta.
- I nomi stanno nelle cartelle, i dati e i permessi nelle schede.
- File provvisorio, `fsync`, rinomina: un salvataggio che regge a ogni interruzione.
:::

**Prima di questa lezione**: [Regole di sostituzione delle pagine](unit:sistemi-operativi-3), [Analisi del codice compilato](unit:istruzioni-e-assembly-4).

**Dopo questa lezione**: [Protocolli a strati e commutazione di pacchetto](unit:reti-1). Il giornale torna in [Transazioni](unit:basi-di-dati-4).

**Per approfondire**: W. Stevens e S. Rago, *Advanced Programming in the UNIX Environment*; R. Arpaci-Dusseau e A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, la parte sulla persistenza.
