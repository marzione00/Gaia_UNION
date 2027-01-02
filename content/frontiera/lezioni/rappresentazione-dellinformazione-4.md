---
unit: rappresentazione-dellinformazione-4
titolo: Codifica di testi, immagini, suoni
sottotitolo: Come un carattere, una fotografia e una canzone diventano file di byte, e perché a volte tornano indietro storpiati
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Codifica letta con la convenzione sbagliata
Arriva un messaggio in cui ogni «perché» è scritto «perchÃ©». Le lettere senza accento sono a posto, quelle con l'accento sono diventate due segni strani. Il messaggio si è rovinato lungo il viaggio? Si può riparare?
:::

I byte sono arrivati intatti. Chi scriveva usava una convenzione, chi legge ne usa un'altra, e l'incidente è lo stesso della prima lezione: una fila, due letture. Le due convenzioni coincidono sulle lettere più comuni, e così la differenza si nota soltanto sugli accenti.

## L'idea in parole {#idea}

::: idea Un elenco numerato e un modo di spedirlo
Per scrivere testi servono due accordi separati. Il primo è un **elenco**: ogni carattere di ogni lingua riceve un numero, come le schede di una biblioteca. Il secondo dice **in quali byte** si scrive quel numero. L'elenco ha più di un milione di posti, e quasi tutti i testi usano i primi: conviene spendere pochi byte per i numeri piccoli e di più per quelli grandi.
:::

Con le immagini e i suoni l'idea è diversa e altrettanto semplice: si misura. Una fotografia è una griglia di misure di luce, un suono è una fila di misure di pressione prese a intervalli regolari. Ogni misura è un numero, e i numeri sappiamo già scriverli.

Il paragone con le schede di biblioteca ha due limiti.

- Un libro ha una scheda sola. Certi caratteri si ottengono in due modi: «è» è il numero $232$, oppure una «e» seguita dal numero che vuol dire «accento grave sulla lettera precedente». A video sono uguali, e i byte sono diversi.
- Una scheda dice dove sta il libro. Il numero di un carattere tace sul disegno: la forma la decide il tipo di caratteri scelto da chi legge.

## L'esperimento guidato {#esperimento}

::: previsione Lunghezza in byte di un testo
Il testo «caffè ☕» ha sette caratteri, contando lo spazio. Quanti byte occupa in UTF-8, la scrittura usata da quasi tutto il web?
( ) $7$, uno per carattere.
( ) $14$, due per carattere.
(x) $10$
( ) $28$, quattro per carattere.
>>> esito
«c», «a», «f», «f» e lo spazio prendono un byte ciascuno, «è» ne prende due, la tazzina tre: $5+2+3=10$. La lunghezza in byte dipende da **quali** caratteri ci sono, e per saperla bisogna guardarli tutti.
:::

::: laboratorio bit
{"vista":"testo","scelte":[{"nome":"una lettera accentata","testo":"caffè","scelto":4},{"nome":"una parola greca","testo":"λόγος","scelto":0},{"nome":"una faccina","testo":"ok 😀","scelto":3}]}
---
Tocca un carattere e guarda dove finiscono le cifre del suo numero: quelle colorate portano il numero, quelle grigie sono segnaletica. Come comincia il primo byte quando i byte sono due? E tre? E quattro? Poi scrivi il tuo nome: quanti byte prende?
:::

Il primo byte annuncia quanti ne seguono: $110$ per due, $1110$ per tre, $11110$ per quattro. Quelli che seguono cominciano tutti con $10$. Nessun byte può essere scambiato per un altro ruolo, e per questo un programma che si aggancia a metà di un testo ritrova da solo l'inizio del carattere successivo.

## Il formalismo {#formalismo}

**I testi.** L'elenco si chiama **Unicode**, e il numero di un carattere è il suo **punto di codice**, scritto in esadecimale dopo `U+`. La «A» è `U+0041`, la «è» `U+00E8`, la tazzina `U+2615`.

::: definizione Codifica UTF-8
Il punto di codice si scrive in base due e le sue cifre riempiono i posti $x$, da destra, nella prima forma abbastanza lunga.

| Numeri | Byte | Cifre utili |
|---|---|---|
| da $0$ a $127$ | $0xxxxxxx$ | $7$ |
| da $128$ a $2047$ | $110xxxxx\;\;10xxxxxx$ | $11$ |
| da $2048$ a $65\,535$ | $1110xxxx\;\;10xxxxxx\;\;10xxxxxx$ | $16$ |
| da $65\,536$ a $1\,114\,111$ | $11110xxx\;\;10xxxxxx\;\;10xxxxxx\;\;10xxxxxx$ | $21$ |
:::

La prima riga è identica al vecchio codice ASCII degli anni Sessanta: ogni testo inglese di allora è già un testo UTF-8 valido. È una delle ragioni della sua diffusione.

::: lettura Le undici cifre di «è»
{"w":420,"h":166,"items":[{"t":"text","p":[14,34],"s":"è","c":"ax","size":24,"a":"start"},{"t":"text","p":[48,34],"s":"U+00E8 = 232","c":"muted","size":16,"a":"start"},{"t":"poly","pts":[[190,16],[210,16],[210,42],[190,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[200.0,34.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[210,16],[230,16],[230,42],[210,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[220.0,34.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[230,16],[250,16],[250,42],[230,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[240.0,34.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[250,16],[270,16],[270,42],[250,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[260.0,34.25],"s":"1","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[270,16],[290,16],[290,42],[270,42]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[280.0,34.25],"s":"1","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[290,16],[310,16],[310,42],[290,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[300.0,34.25],"s":"1","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[310,16],[330,16],[330,42],[310,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[320.0,34.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[330,16],[350,16],[350,42],[330,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[340.0,34.25],"s":"1","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[350,16],[370,16],[370,42],[350,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[360.0,34.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[370,16],[390,16],[390,42],[370,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[380.0,34.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[390,16],[410,16],[410,42],[390,42]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[400.0,34.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[30,100],[50,100],[50,128],[30,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[40.0,119.25],"s":"1","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[50,100],[70,100],[70,128],[50,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[60.0,119.25],"s":"1","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[70,100],[90,100],[90,128],[70,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[80.0,119.25],"s":"0","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[90,100],[110,100],[110,128],[90,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[100.0,119.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[110,100],[130,100],[130,128],[110,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[120.0,119.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[130,100],[150,100],[150,128],[130,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[140.0,119.25],"s":"0","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[150,100],[170,100],[170,128],[150,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[160.0,119.25],"s":"1","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[170,100],[190,100],[190,128],[170,128]],"close":true,"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[180.0,119.25],"s":"1","c":"force","size":15,"parte":"a"},{"t":"poly","pts":[[230,100],[250,100],[250,128],[230,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[240.0,119.25],"s":"1","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[250,100],[270,100],[270,128],[250,128]],"close":true,"c":"force4","w":1.8,"parte":"g"},{"t":"text","p":[260.0,119.25],"s":"0","c":"force4","size":15,"parte":"g"},{"t":"poly","pts":[[270,100],[290,100],[290,128],[270,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[280.0,119.25],"s":"1","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[290,100],[310,100],[310,128],[290,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[300.0,119.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[310,100],[330,100],[330,128],[310,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[320.0,119.25],"s":"1","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[330,100],[350,100],[350,128],[330,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[340.0,119.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[350,100],[370,100],[370,128],[350,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[360.0,119.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"poly","pts":[[370,100],[390,100],[390,128],[370,128]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[380.0,119.25],"s":"0","c":"force2","size":15,"parte":"b"},{"t":"arrow","p":[240.0,46,140.0,94],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[350,46,330,94],"c":"force2","w":2,"parte":"b"},{"t":"text","p":[110,152],"s":"C3","c":"ax","size":18,"parte":"x"},{"t":"text","p":[310,152],"s":"A8","c":"ax","size":18,"parte":"x"}]}
---
$$232=\parte{a}{00011}\,\parte{b}{101000}_2\;\to\;\parte{g}{110}\,\parte{a}{00011}\;\;\parte{g}{10}\,\parte{b}{101000}=\parte{x}{\text{C3 A8}}$$

[a] $00011$ : le cinque cifre di sinistra vanno nel primo byte
[b] $101000$ : le sei cifre di destra vanno nel secondo
[g] $110,\,10$ : la segnaletica: «qui comincia un carattere di due byte», «qui prosegue»
[x] $\text{C3 A8}$ : i due byte in esadecimale; letti uno per volta con la vecchia convenzione europea diventano «Ã» e «¨»
:::

**I numeri lunghi.** Un intero di quattro byte va messo in quattro posti consecutivi, e l'ordine è un'altra convenzione. Con l'ordine detto **big-endian** il byte più significativo viene per primo, come quando scriviamo a mano. Con **little-endian** viene per ultimo. I processori più diffusi usano il secondo, i protocolli di rete il primo.

**Le immagini e i suoni.** Una fotografia è una griglia di $m\times n$ punti, i **pixel**. Di solito ognuno ha tre byte, uno per il rosso, uno per il verde e uno per il blu, da $0$ a $255$. Un suono si misura $f$ volte al secondo, la **frequenza di campionamento**, e ogni misura si arrotonda a $b$ bit.

::: legge Dimensione dei dati senza compressione
$$\text{immagine}=m\cdot n\cdot3\ \text{byte}\qquad\text{suono}=\frac{f\cdot b\cdot\text{canali}\cdot\text{secondi}}8\ \text{byte}$$
:::

Quanto spesso va misurato un suono per non perderne nulla, e come JPEG e MP3 riducono di dieci volte questi numeri, è materia di [Identità di Parseval e campionamento](unit:serie-di-potenze-e-di-fourier-4) e di [Codifica senza perdite](unit:entropia-e-informazione-3).

::: approfondimento Origine di UTF-8
All'inizio degli anni Novanta Unicode esisteva già, e il modo proposto per scriverlo creava problemi: usava byte che nei sistemi Unix avevano un significato speciale, come lo zero e la barra. Nel settembre del 1992 Ken Thompson e Rob Pike ne discussero a cena in una tavola calda del New Jersey. Thompson disegnò lo schema dei byte su una tovaglietta di carta, e in pochi giorni l'intero loro sistema operativo lo usava. L'idea decisiva è che nei caratteri lunghi ogni byte ha il primo bit acceso: un programma vecchio che cerca una barra o uno spazio è al riparo dal trovarne di falsi in mezzo a un ideogramma. Una convenzione nuova ha avuto successo perché rispettava quelle precedenti.
:::

## Le dimostrazioni {#dimostrazione}

**La lettura è una sola.** I primi bit dividono i byte in cinque famiglie: $0$, $10$, $110$, $1110$, $11110$. Nessuno di questi inizi è l'inizio di un altro, quindi ogni byte appartiene a una famiglia soltanto. Chi legge dall'inizio trova un capofila, sa quanti byte seguono, li raccoglie e si trova davanti al capofila successivo. Per induzione, il testo si divide in caratteri in un modo solo. $\square$

**Ci si riaggancia presto.** Se si comincia da un punto qualsiasi, si scartano i byte che iniziano con $10$. Sono al più tre di seguito, poi arriva un capofila. Un byte perso rovina un carattere e lascia intatti gli altri. $\square$

**Cercare un testo dentro un altro.** Se la fila di byte di una parola compare in un testo valido, il suo primo byte è un capofila, e quindi sta all'inizio di un carattere del testo. Dunque la parola compare davvero, carattere per carattere: la ricerca si può fare sui byte senza decifrarli. $\square$

## Esempi svolti {#esempi}

::: esempio Dimensione di immagini e suoni non compressi
Quanto occupa senza compressione una fotografia di $4000\times3000$ pixel? E un disco di $74$ minuti, con due canali, $44\,100$ misure al secondo e $16$ bit per misura?

**La fotografia.** $12$ milioni di pixel per tre byte: $36$ MB. Il telefono ne salva circa quattro: il resto è lavoro della compressione.

**Il disco.** $44\,100\cdot16\cdot2=1\,411\,200$ bit al secondo. Per $4440$ secondi, diviso otto: $783$ milioni di byte.
:::

::: esempio Ordine dei byte
Un file contiene i byte `2A 01 00 00`. Quale intero sono nei due ordini?

**Little-endian.** Il primo byte pesa di meno: $42+1\cdot256=298$.

**Big-endian.** Il primo pesa di più: $42\cdot2^{24}+1\cdot2^{16}=704\,708\,608$.

**Come accorgersene.** Un file che dice di contenere settecento milioni di righe, e pesa pochi chilobyte, è quasi certamente letto nell'ordine sbagliato.
:::

Il programma ripara il messaggio del problema, mostra le due «è» che sembrano uguali e decifra UTF-8 da zero.

```python Riparare, confrontare, decifrare
import unicodedata

rotto = "perché".encode("utf-8").decode("latin-1")
print(rotto, "->", rotto.encode("latin-1").decode("utf-8"))

una, due = "\u00e8", "e\u0300"
print(una == due, len(una), len(due), unicodedata.normalize("NFC", due) == una)

def decifra(dati):
    punti, i = [], 0
    while i < len(dati):
        b = dati[i]
        altri = 0 if b < 128 else 1 if b < 224 else 2 if b < 240 else 3
        n = b if altri == 0 else b & (63 >> altri)
        for c in dati[i + 1 : i + 1 + altri]:
            n = n * 64 + (c & 63)
        punti.append(n)
        i += 1 + altri
    return punti

dati = "è€😀".encode("utf-8")
print(dati.hex(" "), decifra(dati), [ord(c) for c in "è€😀"])
>>> uscita
perchÃ© -> perché
False 1 2 True
c3 a8 e2 82 ac f0 9f 98 80 [232, 8364, 128512] [232, 8364, 128512]
```

La riparazione funziona perché l'errore era reversibile: si rimettono i byte com'erano e li si legge con la convenzione giusta. Se il messaggio fosse stato salvato sostituendo i segni ignoti con dei punti interrogativi, l'informazione sarebbe andata persa.

## Gli errori tipici {#errori}

::: errore Lunghezza confusa con numero di byte
Tagliare un testo al centesimo byte può spezzare un carattere a metà. Contare i caratteri, contare i byte e misurare la larghezza sullo schermo sono tre domande diverse, e certe faccine sono fatte di più punti di codice uniti insieme.
:::

::: errore Codifica non dichiarata
Un programma che apre un testo «con la codifica del sistema» funziona sul computer di chi lo ha scritto e sbaglia su un altro. Conviene nominare UTF-8 in ogni apertura, e dichiararlo nelle pagine web.
:::

::: errore Dettaglio atteso da un ingrandimento
Raddoppiare i pixel di una fotografia già scattata quadruplica i byte e lascia la stessa informazione. Lo stesso vale per una registrazione convertita a più bit per misura: le misure fini mancavano in partenza.
:::

## Esercizi {#esercizi}

::: esercizio Decodifica di quattro byte [base]
Che testo è `43 69 C3 B2`? Le lettere maiuscole cominciano da «A» $=65$, le minuscole da «a» $=97$; «ò» è `U+00F2`.
>>> soluzione
**I primi due.** `43` $=67$, «C». `69` $=105$, «i».
---
**Gli ultimi due.** $110\,00011$ e $10\,110010$: le cifre utili sono $00011\,110010=11110010_2=242=$ `F2`, «ò». Il testo è «Ciò».
:::

::: esercizio Dimensione di una schermata [base]
Quanti byte servono per una schermata di $1920\times1080$ pixel? E per un secondo di video a $60$ immagini?
>>> soluzione
**Una schermata.** $1920\cdot1080\cdot3=6\,220\,800$ byte, circa $6{,}2$ MB.
---
**Un secondo.** $60$ volte tanto: circa $373$ MB. Un film di due ore passerebbe i $2{,}6$ TB, e per questo ogni video che vediamo è compresso.
:::

::: esercizio Codifica UTF-8 di un simbolo [medio]
Il simbolo «€» è `U+20AC`. Scrivi i suoi byte in UTF-8.
>>> soluzione
**La forma.** `20AC` $=8364$, fra $2048$ e $65\,535$: tre byte, sedici cifre utili.
---
**Le cifre.** $0010\,0000\,1010\,1100$, divise in $4+6+6$: $0010$, $000010$, $101100$.
---
**I byte.** $1110\,0010$, $10\,000010$, $10\,101100$: `E2 82 AC`.
:::

::: esercizio Caratteri in un messaggio di $140$ byte [medio]
Un servizio accetta messaggi di $140$ byte. Quanti caratteri ci stanno se il testo è in inglese senza accenti? E se è in greco, con lettere tutte fra `U+0370` e `U+03FF`? E se sono soltanto faccine da `U+1F600` in su?
>>> soluzione
**In inglese.** Un byte ciascuno: $140$.
---
**In greco.** `0370` $=880$ e `03FF` $=1023$, entrambi sotto $2048$: due byte, $70$ caratteri.
---
**Faccine.** `1F600` $=128\,512$, sopra $65\,535$: quattro byte, $35$ faccine.
:::

::: esercizio Codifiche non minime e sicurezza [avanzato]
La barra «/» è il numero $47$, cioè $101111_2$. Scrivila nella forma a due byte. Lo standard vieta questa scrittura: quali guai creerebbe a un controllo che respinge i nomi di file contenenti una barra?
>>> soluzione
**I due byte.** Undici cifre utili, $00000\,101111$: $110\,00000$ e $10\,101111$, cioè `C0 AF`.
---
**Il guaio.** Il controllo cerca il byte `2F`: manca, e il nome passa. Più avanti un altro programma decifra `C0 AF` e ottiene una barra. Il nome apre una cartella che doveva restare chiusa.
---
**La regola.** Vale soltanto la forma più corta, così ogni carattere ha **una** scrittura e il controllo sui byte equivale a quello sui caratteri. In pratica: prima si decifra, poi si controlla. $\square$
:::

## Hai capito? {#domande}

::: domanda Diagnosi di un errore di codifica
Al posto di ogni lettera accentata compaiono due segni strani. Che cosa è successo?
( ) Il tipo di caratteri è privo delle lettere accentate. | In quel caso si vedrebbe un quadratino per lettera.
( ) Il file si è corrotto durante la copia. | Un danno colpirebbe a caso, anche le lettere senza accento.
(x) Un testo in UTF-8 è letto come se ogni byte fosse un carattere. | I due byte della lettera accentata vengono mostrati separati.
:::

::: domanda Byte di continuazione in UTF-8
Leggendo un testo UTF-8 da un punto qualsiasi si trova un byte che comincia con $10$. Che cosa se ne deduce?
(x) Siamo nel mezzo di un carattere. | I byte che proseguono cominciano sempre così.
( ) È una lettera dell'alfabeto latino. | Quelle hanno il primo bit spento.
( ) Comincia un carattere di due byte. | L'inizio di un carattere di due byte è $110$.
:::

::: domanda Dimensione di un'immagine ridotta
Un'immagine senza compressione viene ridotta alla metà in larghezza e alla metà in altezza. Come cambiano i byte?
( ) Diventano la metà. | Succederebbe riducendo un lato solo.
( ) Restano uguali, perché i colori sono gli stessi. | I byte per pixel restano tre, e i pixel calano.
(x) Diventano un quarto. | I pixel sono il prodotto dei due lati.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Unicode dà un numero a ogni carattere, UTF-8 dice in quali byte scriverlo.
- In UTF-8 il primo byte annuncia la lunghezza e gli altri cominciano con $10$.
- Per gli interi lunghi va dichiarato l'ordine dei byte.
- Immagini e suoni sono misure: la dimensione è quante misure per quanti bit.
:::

**Prima di questa lezione**: [Numerazione binaria](unit:rappresentazione-dellinformazione-1), [Numeri in virgola mobile](unit:rappresentazione-dellinformazione-3).

**Dopo questa lezione**: [Porte logiche](unit:logica-digitale-1), [Identità di Parseval e campionamento](unit:serie-di-potenze-e-di-fourier-4).

**Per approfondire**: The Unicode Consortium, *The Unicode Standard*, capitolo 2; C. Petzold, *Code*.
