---
id: m20
titolo: Problemi
sottotitolo: Esercizi su attività dell'acqua, dosi, limiti combinati e abitabilità
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: attività dell'acqua; punto eutettico; salamoia; dose dimezzante; crescita e sopravvivenza; quiescenza; limite di temperatura; limite di attività dell'acqua; psicrofilo; alofilo; radiotollerante; estremofilo
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §24.1-24.5, esercizi; Libro della galassia, capitolo «Estremofili», sezione Esercizi
c-gr: g/9.81
c-dayh: dayH
---

Il relitto del modulo di discesa, conservato a due chilometri da {{colonia}}, ospita la postazione pressurizzata in cui il programma fa svolgere gli esercizi di fine capitolo.

## I dati di riferimento {#dati}

| Grandezza | Valore |
|---|---|
| limite di temperatura per la crescita | −15 gradi |
| limite di attività dell'acqua | 0,605 |
| entalpia di fusione del ghiaccio | 6 008 joule per mole |
| costante dei gas | 8,314 joule per mole e kelvin |
| anno locale | {{year|0}} giorni terrestri |
| giorno locale | {{dayh|1}} ore |

La terza riga e la quarta compaiono nella formula dell'equilibrio con il ghiaccio, e il loro rapporto vale 722,6 kelvin.

| Formula | Espressione |
|---|---|
| attività dell'acqua | $a_w=p/p_0$ |
| equilibrio con il ghiaccio | $\ln a_w=-722{,}6\left(\dfrac1T-\dfrac1{273{,}15}\right)$ |
| sopravvivenza alla radiazione | $S=10^{-D/D_{10}}$ |
| crescita esponenziale | $N=N_0\,2^{t/t_g}$ |

L'ultima riga serve negli esercizi sul bilancio stagionale, dove il numero di generazioni si ricava dal rapporto fra la durata e il tempo di generazione.

## Le tabelle degli esercizi {#tabelle}

| Ceppo | Temperatura minima | Attività minima | Dose per il decimo |
|---|---|---|---|
| X-1 | −4 gradi | 0,88 | 250 gray |
| X-2 | −11 | 0,81 | 300 |
| X-3 | 1 | 0,74 | 1 800 |

I tre ceppi hanno profili complementari, e gli esercizi chiedono di stabilire quale sia adatto a quale sito.

| Sito | Temperatura | Contatto con il ghiaccio |
|---|---|---|
| S-1 | −8,3 gradi | sì |
| S-2 | −24,0 | sì |
| S-3 | −35,0 | sì |
| S-4 | −18,0 | assente, salamoia isolata |

Le prime tre righe consentono il calcolo dell'attività dalla sola temperatura, e la quarta soltanto un limite superiore.

| Dato di popolazione | Valore |
|---|---|
| densità a inizio estate | 1 500 cellule per millilitro |
| densità a fine estate | 48 000 |
| durata della finestra favorevole | 190 giorni terrestri |
| sopravvivenza invernale | 3 per cento |

I quattro valori servono agli esercizi sul bilancio annuale della popolazione.

## Avvertenze {#avvertenze}

| Avvertenza | Contenuto |
|---|---|
| dichiarare crescita o sopravvivenza | in ogni risposta |
| attività dell'acqua | tre cifre decimali |
| temperature | in gradi, con un decimale |
| dosi | in gray, con l'organismo di riferimento |

La prima riga è la regola che il programma applica anche negli esercizi, e una risposta che la trascuri vale come incompleta.

| Controllo finale | Domanda |
|---|---|
| coerenza con i limiti noti | il risultato li rispetta |
| applicabilità della formula | la salamoia tocca il ghiaccio |
| ordine di grandezza | il valore è plausibile |

La seconda riga è il controllo che gli esercizi fanno fallire più spesso, perché la formula dell'equilibrio si applica senza pensare al contatto con il ghiaccio.

## Problemi {#esercizi}

::: esercizio Attività del sito S-1 [base]
Calcola l'attività dell'acqua del sito S-1.
>>> soluzione
$\ln a_w=-722{,}6(1/264{,}85-1/273{,}15)=-0{,}0834$, quindi $a_w=0{,}920$.
:::

::: esercizio Attività del sito S-2 [base]
Calcola l'attività dell'acqua del sito S-2.
>>> soluzione
$\ln a_w=-722{,}6(1/249{,}15-1/273{,}15)=-0{,}2547$, quindi $a_w=0{,}775$.
:::

::: esercizio Attività del sito S-3 [medio]
Calcola l'attività del sito S-3 e indica quali ceppi vi potrebbero crescere.
>>> soluzione
$a_w=0{,}678$. Nessuno dei tre ceppi, perché anche X-3, che tollera 0,74, richiede temperature sopra 1 grado.
:::

::: esercizio Il sito isolato [medio]
Che cosa si può dire dell'attività del sito S-4?
>>> soluzione
Soltanto che è inferiore a 0,830, il valore dell'equilibrio con il ghiaccio a −18 gradi: senza contatto la salamoia può essere più concentrata, e serve una misura diretta.
:::

::: esercizio Abbinare ceppi e siti [medio]
Quale ceppo potrebbe crescere nel sito S-1?
>>> soluzione
X-1 e X-2: l'attività di 0,920 supera entrambe le soglie, e la temperatura di −8,3 gradi rientra nei limiti di entrambi. X-3 richiede temperature sopra 1 grado.
:::

::: esercizio Dose e sopravvivenza [base]
Quale frazione di X-1 sopravvive a 750 gray?
>>> soluzione
$S=10^{-750/250}=10^{-3}$, cioè un millesimo.
:::

::: esercizio Dose per il milionesimo [medio]
Quale dose riduce X-1 a una cellula su un milione?
>>> soluzione
Sei volte la dose per il decimo, cioè 1 500 gray.
:::

::: esercizio Confronto fra ceppi [medio]
Di quante volte X-3 è più resistente di X-1 alla radiazione?
>>> soluzione
Il rapporto fra le dosi per il decimo è 1 800 diviso 250, cioè 7,2: a parità di dose la frazione di sopravvissuti differisce molto di più, perché l'effetto è esponenziale.
:::

::: esercizio Generazioni in estate [medio]
Quante generazioni separano 1 500 da 48 000 cellule per millilitro?
>>> soluzione
Il fattore di crescita è 32, quindi cinque generazioni, dato che $2^5=32$.
:::

::: esercizio Tempo di generazione [medio]
Quale tempo di generazione implica quella crescita nella finestra di 190 giorni?
>>> soluzione
190 diviso 5, cioè 38 giorni terrestri per generazione.
:::

::: esercizio Il bilancio annuale [avanzato]
La popolazione si mantiene da un anno locale all'altro?
>>> soluzione
Il fattore di crescita estivo è 32 e la sopravvivenza invernale 0,03: il prodotto vale 0,96, quindi la popolazione cala di poco ogni anno locale e si mantiene soltanto con un apporto esterno o con una crescita leggermente maggiore.
:::

::: esercizio Crescita o sopravvivenza [base]
Un ceppo recuperato vitale da S-3 vi cresceva?
>>> soluzione
No. A 0,678 di attività e −35 gradi nessun ceppo noto cresce: la vitalità indica sopravvivenza in quiescenza, e il sito appartiene alla classe di conservazione.
:::

::: esercizio Prove combinate [avanzato]
X-2 tollera −11 gradi e 0,81 di attività. Crescerà in un sito a −11 gradi con attività 0,81?
>>> soluzione
Non si può dedurre. I due valori sono i limiti misurati separatamente, e le prove combinate mostrano che l'applicazione simultanea restringe l'intervallo: occorre una prova a due fattori per rispondere.
:::

::: esercizio Lo schermo di ghiaccio [avanzato]
Perché una nicchia a due millimetri di profondità può essere abitabile mentre la superficie non lo è?
>>> soluzione
Perché due millimetri di ghiaccio attenuano l'ultravioletto di un fattore quaranta, riportando la dose sotto la soglia che impedisce la crescita, mentre la temperatura e l'attività dell'acqua cambiano pochissimo su quella distanza. La profondità rimuove un fattore limitante senza peggiorare gli altri due.
:::
