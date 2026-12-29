---
unit: test-versioni-e-progettazione-1
titolo: Progettazione dei test e copertura
sottotitolo: Scegliere pochi casi che facciano cadere molti programmi sbagliati, e misurare quanto le prove guardano davvero
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Trecento prove, tutte verdi
Una piscina calcola il prezzo del biglietto dall'età: gratis sotto i sei anni, ridotto da sessantacinque in su. Il programma ha trecento prove automatiche, tutte superate. Il primo giorno un bambino che compie sei anni entra gratis. Si aprono le prove: età $30$, $31$, $32$, $33$… Trecento persone intorno ai quarant'anni. Quante prove servivano davvero, e **quali**?
:::

## L'idea in parole {#idea}

::: idea Le sentinelle ai confini
Chi deve sorvegliare un paese mette poche guardie, e le mette ai **confini**: in mezzo a una regione uniforme una guardia vede ciò che vedrebbero tutte le altre. Un programma divide i suoi ingressi in regioni, e in ciascuna si comporta in un modo solo. Gli errori vivono dove una regione finisce e ne comincia un'altra: un `<` al posto di `<=`, un numero spostato di uno.
:::

L'analogia ha due limiti.

- Su una carta i confini si vedono. In un programma bisogna trovarli, leggendo che cosa è stato chiesto e che cosa è stato scritto, e spesso i due disegni differiscono: è lì l'errore.
- Una guardia che non vede nessuno assicura che lì non passa nessuno. Una prova superata assicura una cosa sola: quel caso, quella volta, va bene.

## L'esperimento guidato {#esperimento}

::: previsione Tutte le righe percorse
La funzione `prezzo` ha due scelte. Tre prove, età $30$, $4$ e $70$, ne percorrono ogni riga e ogni uscita. Si mettono apposta nel codice dieci errori piccoli, uno alla volta: un segno scambiato, un numero spostato di uno. Quanti ne scoprono le tre prove?
( ) Tutti e dieci: ogni riga è stata eseguita.
( ) Nove.
(x) Quattro.
( ) Nessuno.
>>> esito
I sei che sfuggono stanno tutti sui confini: `<= 6`, `< 7`, `> 65`, `>= 66`, e i due sul numero di persone. Le età $30$, $4$ e $70$ sono troppo lontane per accorgersene. Cinque prove scelte sui confini, $5$, $6$, $64$ con nove persone, $65$, e dieci persone, li scoprono tutti.
:::

::: laboratorio cantiere
{"vista":"copertura","scelte":[{"nome":"biglietti","codice":["def prezzo(eta, gruppo):","    if eta < 6:","        return 0","    p = 10","    if eta >= 65 or gruppo > 9:","        p = 7","    return p"],"prove":["30, 2","4, 2","70, 2","6, 2"],"accese":3},{"nome":"anni bisestili","codice":["def bisestile(a):","    return a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)"],"prove":["2024","2023","1900","2000"],"accese":1},{"nome":"uno sconto","codice":["def sconto(pezzi, socio):","    s = 0","    if pezzi >= 10:","        s = 20","    if socio and s < 15:","        s = s + 5","    return s"],"prove":["12, True","1, False","9, True","10, True"],"accese":1}]}
---
Nel primo esempio scrivi le prove che mancano finché tutti gli errori sono scoperti. Il secondo ha una riga sola, percorsa per intero da una prova: quanti errori sfuggono? Nel terzo due errori resistono a qualunque prova. Toccali e cerca di capire perché.
:::

## Il formalismo {#formalismo}

Una **prova** è un ingresso insieme all'esito che ci si aspetta. L'esito atteso viene da ciò che il programma **deve** fare: copiarlo da ciò che fa vuol dire promuovere l'errore a regola.

::: definizione Classi di equivalenza, confini, copertura
Una **classe di equivalenza** è un insieme di ingressi che il programma dovrebbe trattare allo stesso modo. Un **confine** è una coppia di ingressi vicini in classi diverse. La **copertura** dice quale parte delle righe, o delle uscite di ogni scelta, è stata eseguita da almeno una prova.
:::

::: lettura Dove mettere le prove
{"w":466,"h":152,"items":[{"t":"line","p":[24,84,452,84],"c":"muted","w":1.6},{"t":"poly","pts":[[31.0,58],[57.2,58],[57.2,84],[31.0,84]],"close":true,"c":"force3","w":2,"parte":"z"},{"t":"text","p":[58.1,46],"s":"gratis","c":"force3","size":15,"parte":"z"},{"t":"poly","pts":[[59.2,58],[334.5,58],[334.5,84],[59.2,84]],"close":true,"c":"ax","w":2,"parte":"z"},{"t":"text","p":[196.85,46],"s":"intero, 10","c":"ax","size":15,"parte":"z"},{"t":"poly","pts":[[336.5,58],[447.3,58],[447.3,84],[336.5,84]],"close":true,"c":"force2","w":2,"parte":"z"},{"t":"text","p":[391.9,46],"s":"ridotto, 7","c":"force2","size":15,"parte":"z"},{"t":"arrow","p":[50.7,122,50.7,90],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[44.4,140],"s":"5","c":"force","size":16,"parte":"c"},{"t":"arrow","p":[61.800000000000004,122,61.800000000000004,90],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[69.9,140],"s":"6","c":"force","size":16,"parte":"c"},{"t":"arrow","p":[328.0,122,328.0,90],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[321.7,140],"s":"64","c":"force","size":16,"parte":"c"},{"t":"arrow","p":[339.1,122,339.1,90],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[347.2,140],"s":"65","c":"force","size":16,"parte":"c"},{"t":"text","p":[446,104],"s":"età","c":"muted","size":14,"a":"end"}]}
---
$$\parte{z}{[0,5]\;\cup\;[6,64]\;\cup\;[65,\infty)}\qquad\quad\parte{c}{5\,|\,6\qquad64\,|\,65}$$

[z] $[6,64]$ : dentro una **classe** un caso vale l'altro
[c] $5\,|\,6$ : a ogni **confine** due prove, una per lato
:::

La copertura dice quali righe sono rimaste al buio, ed è preziosa per questo. Una riga illuminata, però, è stata **eseguita**, e forse nessuno ha guardato il suo risultato. Per misurare quanto le prove guardano si introducono errori di proposito.

::: definizione Mutanti
Un **mutante** è il programma con una sola piccola modifica. Una serie di prove lo **scopre** se almeno una dà un esito diverso dal programma di partenza. Il punteggio è la quota di mutanti scoperti.
:::

Un mutante sfuggito dice una di due cose. O manca una prova, e il mutante suggerisce quale; o la modifica è **innocua**, perché il programma cambiato fa sempre la stessa cosa. Decidere in generale quale dei due sia è [impossibile](unit:indecidibilita-e-riduzioni-3), e di solito basta guardarlo.

**Piccole e grandi.** Le prove di una singola funzione sono svelte e dicono dove guardare. Quelle di più parti insieme trovano gli errori nati **fra** le parti, sono più lente, e quando falliscono indicano una zona larga. Servono molte delle prime e poche, scelte, delle seconde.

::: approfondimento Trentasette secondi
Il $4$ giugno $1996$ il primo Ariane $5$ decollò dalla Guyana francese, e dopo circa trentasette secondi deviò e si distrusse. Il sistema che misurava l'assetto era quello di Ariane $4$, provato in anni di voli. Convertiva la velocità orizzontale da un numero a $64$ bit in un intero a $16$, e sul vecchio razzo il valore era sempre abbastanza piccolo. Il nuovo accelerava di più. L'intero [traboccò](unit:rappresentazione-dellinformazione-2), il calcolatore si fermò, e quello di riserva, con lo stesso programma, si era fermato un istante prima. La commissione d'inchiesta notò che nessuna prova aveva usato la traiettoria del razzo nuovo. Il codice riusato era corretto nella regione in cui era nato, e il volo ne aveva superato il confine.
:::

## Le dimostrazioni {#dimostrazione}

**Due prove bastano per una soglia.** La richiesta è: `si` se $x<c$, `no` altrimenti, con $x$ intero. Qualcuno scrive una soglia, forse sbagliata: `x < k` per qualche intero $k$, oppure `x <= k`, che equivale a `x < k + 1`. Si provano $c-1$, atteso `si`, e $c$, atteso `no`. La prima è superata se $c-1<k$, cioè $k\ge c$. La seconda se $c\ge k$. Insieme danno $k=c$: chi supera le due prove è corretto per **ogni** $x$. $\square$

**L'ipotesi che regge tutto.** Si è supposto che l'errore fosse una soglia spostata. Un programma che risponde male soltanto a $x=1234567$ supera quelle due prove, e un miliardo di altre. Nessun numero finito di prove esclude ogni programma sbagliato: per ogni serie di prove si può scrivere un programma che le supera tutte ed è sbagliato altrove. Le prove trovano gli errori che si sanno immaginare; per l'assenza di errori serve una [dimostrazione](unit:lambda-calcolo-tipi-e-correttezza-4). $\square$

## Esempi svolti {#esempi}

::: esempio Quattro prove invece di otto
Una stampante ha tre opzioni: colore sì o no, fronte e retro sì o no, carta A$4$ o A$3$. Le combinazioni sono $2^3=8$. Con venti opzioni sarebbero $2^{20}$, più di un milione.

**Un'osservazione dai registri dei guasti.** La maggior parte degli errori dipende da una sola opzione o da una **coppia** di opzioni. Si può allora chiedere meno: che per ogni coppia di opzioni compaiano tutte e quattro le possibilità.

**Quattro prove.** $(0,0,0)$, $(0,1,1)$, $(1,0,1)$, $(1,1,0)$. Guarda due colonne qualunque: ci sono $00$, $01$, $10$, $11$, una volta ciascuna. Meno di quattro è impossibile, perché una coppia sola ne vuole già quattro.

**Che cosa sfugge.** Un errore che compare soltanto con tutte e tre le opzioni accese: $(1,1,1)$ manca. Si è scelto che cosa rischiare, e lo si sa.
:::

Il programma costruisce i mutanti della regola degli anni bisestili e conta quanti ne scoprono serie di prove sempre più lunghe.

```python Un cacciatore di mutanti
import re

regola = "a % 4 == 0 and (a % 100 != 0 or a % 400 == 0)"
scambi = [("==", "!="), ("!=", "=="), (" and ", " or "), (" or ", " and ")]

def mutanti(testo):
    for vecchio, nuovo in scambi:
        for m in re.finditer(vecchio, testo):
            yield testo[: m.start()] + nuovo + testo[m.end() :]
    for m in re.finditer(r"\b\d+\b", testo):
        yield testo[: m.start()] + str(int(m[0]) + 1) + testo[m.end() :]

def esito(testo, a):
    return eval(testo, {"a": a})

tutti = list(mutanti(regola))
attesi = {2024: True, 2023: False, 1900: False, 2000: True}
prove = []
for anno, atteso in attesi.items():
    assert esito(regola, anno) is atteso
    prove.append(anno)
    vivi = [m for m in tutti if all(esito(m, a) == attesi[a] for a in prove)]
    print(prove, f"scoperti {len(tutti) - len(vivi)} su {len(tutti)}")
    for m in vivi[:1]:
        print("   sfugge:", m)
>>> uscita
[2024] scoperti 5 su 11
   sfugge: a % 4 == 0 and (a % 100 != 0 or a % 400 != 0)
[2024, 2023] scoperti 6 su 11
   sfugge: a % 4 == 0 and (a % 100 != 0 or a % 400 != 0)
[2024, 2023, 1900] scoperti 9 su 11
   sfugge: a % 4 == 0 and (a % 100 != 0 or a % 401 == 0)
[2024, 2023, 1900, 2000] scoperti 11 su 11
```

La regola è una riga sola, e la prima prova la percorre tutta: copertura completa, cinque errori scoperti su undici. Ogni anno aggiunto è un confine della regola, e i mutanti superstiti dicono ogni volta quale manca. Con quattro anni ben scelti non ne resta nessuno.

## Gli errori tipici {#errori}

::: errore Inseguire il cento per cento di copertura
Se il numero diventa l'obiettivo, si scrivono prove che eseguono le righe senza controllare niente. La copertura è utile quando è bassa: indica dove nessuno ha guardato.
:::

::: errore Scrivere l'esito atteso copiandolo dal programma
Una prova nata così passa sempre, e difende l'errore da chi vorrà correggerlo. L'esito si calcola a mano, o con un secondo metodo, prima di eseguire.
:::

::: errore Provare soltanto i casi che dovrebbero andare bene
La lista vuota, il nome con un apostrofo, l'età di $-1$, il file che manca: sono ingressi anche loro, e il programma deve rispondere qualcosa di sensato. Ogni richiesta ha le sue classi di ingressi sbagliati.
:::

## Esercizi {#esercizi}

::: esercizio Trovare le classi [base]
Una password è accettata se ha da $8$ a $64$ caratteri. Elenca le classi, scegli il minor numero di prove che metta due sentinelle a ogni confine e una in ogni classe, e di' l'esito atteso.
>>> soluzione
**Le classi.** Troppo corta, da $0$ a $7$; giusta, da $8$ a $64$; troppo lunga, da $65$ in su.
---
**Le prove.** $7$ rifiutata, $8$ accettata, $64$ accettata, $65$ rifiutata: quattro, e ogni classe ne contiene almeno una. Conviene aggiungere la password vuota, che spesso segue un'altra strada nel codice.
:::

::: esercizio Quale prova manca [base]
La funzione restituisce il più grande fra `a` e `b`: `if a > b: return a`, poi `return b`. Le prove sono $(3,1)$ e $(1,3)$. (a) Sono coperte tutte le uscite? (b) Il mutante `if a >= b:` viene scoperto? (c) Quale prova lo scoprirebbe?
>>> soluzione
**(a)** Sì: la prima prova prende il ramo, la seconda lo salta.
---
**(b)** No: dà gli stessi due esiti.
---
**(c)** Nessuna. L'unico caso in cui i due programmi seguono strade diverse è $a=b$, e lì restituiscono lo stesso numero. Il mutante è innocuo.
:::

::: esercizio Il mutante che resiste [medio]
Nella funzione `sconto` del laboratorio `s` vale $0$, oppure $20$ se i pezzi sono almeno dieci; poi si aggiunge $5$ se `socio and s < 15`. Dimostra che cambiare $15$ in $16$, o `<` in `<=`, è innocuo. Quale messaggio dà questo al programmatore?
>>> soluzione
**I valori possibili.** In quel punto `s` è $0$ oppure $20$. Le tre condizioni $s<15$, $s<16$, $s\le15$ danno vero su $0$ e falso su $20$: sono uguali su tutto ciò che può arrivare.
---
**Il messaggio.** Il numero $15$ è arbitrario: qualunque soglia fra $1$ e $20$ farebbe lo stesso. Forse si voleva dire «se lo sconto grande manca», e scriverlo così sarebbe più chiaro. Un mutante resistente è spesso un pezzo di codice da semplificare.
:::

::: esercizio Coppie di opzioni [medio]
Un programma gira su $3$ sistemi, con $3$ browser e in $3$ lingue. (a) Quante combinazioni ci sono? (b) Dimostra che per coprire tutte le coppie servono almeno $9$ prove. (c) Costruiscine nove, prendendo la lingua $\ell=(s+b)\bmod 3$.
>>> soluzione
**(a)** $3^3=27$. **(b)** Le coppie (sistema, browser) sono $9$, e ogni prova ne contiene una sola.
---
**(c)** Le nove prove sono $(s,b,(s+b)\bmod3)$. Ogni coppia $(s,b)$ compare. Data una coppia $(s,\ell)$, c'è un solo $b=(\ell-s)\bmod3$ che la produce, quindi compare; lo stesso per $(b,\ell)$. Un terzo del lavoro, e nessuna coppia dimenticata. $\square$
:::

::: esercizio Quanti cammini? [avanzato]
Una funzione ha $n$ scelte `if` una dopo l'altra, ciascuna senza `else`. (a) Quante prove bastano per percorrere tutte le righe? E tutte le uscite? (b) Quanti cammini diversi ci sono? (c) Con $n=2$, costruisci un errore che due prove con tutte le uscite coperte lasciano passare. (d) Se una scelta sta dentro un ciclo ripetuto dieci volte, quanti cammini ha il ciclo?
>>> soluzione
**(a)** Se le condizioni si possono rendere tutte vere insieme, una prova percorre tutte le righe. Per le uscite ne servono due: tutte vere, tutte false.
---
**(b)** Ogni scelta raddoppia: $2^n$.
---
**(c)** `x = 0`; `if p: x = 1`; `if q: y = 10 / x`. Con $p$ e $q$ veri va tutto bene, con $p$ e $q$ falsi la divisione è saltata. Con $p$ falso e $q$ vero si divide per zero, e quel cammino è rimasto fuori.
---
**(d)** Due possibilità a giro: $2^{10}=1024$. Coprire tutti i cammini è fuori portata già per programmi piccoli: si scelgono i criteri più deboli sapendo che cosa lasciano fuori. $\square$
:::

## Hai capito? {#domande}

::: domanda Che cosa dice una prova superata
Mille prove diverse sono tutte superate. Che cosa si può concludere?
( ) Che gli errori rimasti sono rari. | Dipende da come sono state scelte le mille: le trecento della piscina erano quasi la stessa.
(x) Che su quei mille casi l'esito è quello atteso. | Quanto valga, dipende da che cosa quei casi avrebbero potuto scoprire.
( ) Che il programma è corretto. | Può sbagliare sul caso milleuno.
:::

::: domanda Righe eseguite e righe controllate
Una serie di prove copre tutte le righe e scopre il dieci per cento dei mutanti. Che cosa sta succedendo?
( ) I mutanti sono sbagliati. | Sono sbagliati apposta: il punto è accorgersene.
(x) Le prove passano dal codice, e guardano poco gli esiti. | Oppure stanno lontane dai confini.
( ) Il codice è perfetto. | I mutanti misurano le prove, e del codice dicono poco.
:::

::: domanda Dove mettere una prova in più
Una tariffa cambia a $100$ chilometri: «oltre i $100$ si paga di più». Hai già provato $50$ e $300$. Quali due prove aggiungi?
(x) $100$ e $101$. | «Oltre» esclude il $100$: una prova per lato del confine.
( ) $0$ e un milione. | Utili per altri motivi, e lontane dal confine.
( ) $75$ e $200$. | Stanno nelle stesse due classi di quelle già fatte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si dividono gli ingressi in classi, e si mettono due prove a ogni confine.
- La copertura mostra le righe al buio; una riga eseguita può restare senza controllo.
- I mutanti misurano le prove: chi sfugge indica una prova che manca, o codice da semplificare.
- Le prove trovano errori; la loro assenza chiede una dimostrazione.
:::

**Prima di questa lezione**: [Funzioni e scomposizione dei problemi](unit:fondamenti-di-programmazione-3), [Condizione più debole e verifica formale](unit:lambda-calcolo-tipi-e-correttezza-4).

**Dopo questa lezione**: [Test basati su proprietà](unit:test-versioni-e-progettazione-2).

**Per approfondire**: G. J. Myers, *The Art of Software Testing*, 1979; R. A. DeMillo, R. J. Lipton, F. G. Sayward, *Hints on Test Data Selection*, 1978.
