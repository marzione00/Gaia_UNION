---
unit: p-np-e-np-completezza-1
titolo: Le classi P e NP
sottotitolo: Certi problemi hanno soluzioni che si verificano in un attimo e che nessuno sa trovare in fretta
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Somma di un sottoinsieme
Hai in tasca otto scontrini: $14$, $23$, $31$, $45$, $52$, $68$, $77$, $90$ euro. Ne devi scegliere alcuni che facciano **esattamente** $150$. Provaci: ci vuole un po'. Ora qualcuno ti dice «$14+23+45+68$». Fai la somma: $150$. Due secondi. Con otto scontrini anche la ricerca finisce presto. Con sessanta, controllare una risposta richiede sempre pochi secondi. E trovarla?
:::

Le lezioni precedenti separavano ciò che si può [decidere](unit:macchine-di-turing-2) da ciò che è impossibile. Qui tutto è decidibile: basta provare ogni scelta. Il problema degli scontrini si chiama **somma di sottoinsieme**. La domanda diventa **quanto tempo** ci vuole.

## L'idea in parole {#idea}

::: idea La serratura e la chiave
Davanti a una serratura e a un mazzo di un miliardo di chiavi, trovare quella buona vuol dire provarle una dopo l'altra. Se un amico te ne porge una, in un secondo sai se ha ragione: la infili e giri. Trovare e controllare sono due lavori diversi. Per alcuni problemi, come ordinare un elenco, sono facili entrambi. Per altri conosciamo un controllo rapido, e per trovare la soluzione niente di molto meglio del mazzo intero.
:::

Ciò che permette il controllo rapido si chiama **certificato**: la chiave, gli scontrini scelti, il percorso già tracciato.

L'analogia ha due limiti.

- Le chiavi del mazzo sono senza legami fra loro. In un problema vero le soluzioni hanno una struttura, e forse la struttura nasconde una scorciatoia che nessuno ha ancora visto.
- Se la porta è murata, nessuna chiave te lo dimostra. Un certificato convince quando la risposta è **sì**; per il no può mancare qualunque prova breve.

## L'esperimento guidato {#esperimento}

::: previsione Crescita del numero di scelte
Con $8$ numeri le scelte possibili sono $256$. Un calcolatore ne prova un miliardo al secondo. Quanto impiega a provarle tutte con $60$ numeri?
( ) Un minuto.
( ) Un giorno.
(x) Più di trent'anni.
( ) Più dell'età dell'universo.
>>> esito
$2^{60}\approx1{,}15\cdot10^{18}$ scelte, divise per un miliardo: $1{,}15$ miliardi di secondi, circa $37$ anni. Ogni numero in più **raddoppia** il tempo: con $90$ si supera davvero l'età dell'universo. Controllare una scelta costa al più sessanta addizioni.
:::

::: laboratorio certificati
{"vista":"somma","scelte":[{"nome":"otto scontrini, fare 150","numeri":[14,23,31,45,52,68,77,90],"totale":150},{"nome":"dieci numeri, fare 200","numeri":[17,28,39,41,56,63,74,85,92,98],"totale":200},{"nome":"nessuna scelta riesce","numeri":[12,18,30,42,54,66,72,84],"totale":100}]}
---
Cerca prima a mano, poi fai provare tutte le scelte. Nel terzo caso nessuna somma fa $100$: sai trovare tu un motivo breve, che la macchina ignora?
:::

Nel terzo caso tutti i numeri sono multipli di $6$, a differenza di $100$. È una prova di una riga. È un colpo di fortuna. In generale, chi vuole convincere qualcuno che **nessuna** scelta riesce ha a disposizione l'elenco completo, o poco di più corto.

## Il formalismo {#formalismo}

Un problema è una domanda con risposta sì o no, su ingressi di qualunque lunghezza $n$. «In fretta» vuol dire in tempo **polinomiale**: al più $c\,n^k$ passi, con $c$ e $k$ fissati.

::: definizione Classe P
La classe dei problemi che un algoritmo **decide** in tempo polinomiale.
:::

::: definizione Classe NP
La classe dei problemi per cui esiste un **verificatore** $V$, che lavora in tempo polinomiale, tale che

- se la risposta su $x$ è sì, esiste un certificato $c$, lungo al più un polinomio in $\lvert x\rvert$, con $V(x,c)=\text{sì}$;
- se la risposta è no, $V(x,c)=\text{no}$ per **ogni** $c$.
:::

::: lettura Un verificatore al lavoro
{"w":474,"h":156,"items":[{"t":"poly","pts":[[14,18],[170,18],[170,62],[14,62]],"close":true,"c":"force2","w":2.2,"parte":"x"},{"t":"text","p":[92,37],"s":"14 23 31 45","c":"force2","size":14,"parte":"x"},{"t":"text","p":[92,54],"s":"52 68 77 90 → 150","c":"force2","size":14,"parte":"x"},{"t":"poly","pts":[[14,98],[170,98],[170,142],[14,142]],"close":true,"c":"force","w":2.2,"parte":"c"},{"t":"text","p":[92,126],"s":"14, 23, 45, 68","c":"force","size":16,"parte":"c"},{"t":"text","p":[92,86],"s":"certificato","c":"force","size":13,"parte":"c"},{"t":"arrow","p":[174,44,232,68],"c":"force2","w":2.4,"parte":"x"},{"t":"arrow","p":[174,116,232,92],"c":"force","w":2.4,"parte":"c"},{"t":"poly","pts":[[238,48],[370,48],[370,112],[238,112]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[304,76],"s":"V","c":"ax","size":20},{"t":"text","p":[304,98],"s":"somma e confronta","c":"muted","size":12},{"t":"arrow","p":[374,80,420,80],"c":"force3","w":2.6,"parte":"s"},{"t":"text","p":[430,87],"s":"sì","c":"force3","size":20,"a":"start","parte":"s"}]}
---
$$V(\parte{x}{x},\parte{c}{c})=\parte{s}{\text{sì}}\quad\text{per qualche }\parte{c}{c}\qquad\Longleftrightarrow\qquad\text{la risposta su }\parte{x}{x}\text{ è sì}$$

[x] $x$ : la domanda: gli scontrini e il totale
[c] $c$ : il certificato: quali scontrini. Chi lo ha trovato, e come, è indifferente
[s] $\text{sì}$ : il verdetto, dopo pochi passi: qui, una somma e un confronto
:::

La sigla NP abbrevia «tempo polinomiale non deterministico». Una [macchina capace di indovinare](unit:macchine-di-turing-2) propone il certificato e poi lo controlla. Vuol dire «si controlla in fretta», e tace sulla difficoltà del problema.

| Problema | Certificato | In P? |
|---|---|---|
| C'è una strada da $A$ a $B$ lunga al più $k$? | la strada | sì |
| $n$ è composto? | un divisore | sì, dal $2002$ |
| Alcuni numeri fanno un certo totale? | quali numeri | nessuno lo sa |
| Una mappa si colora con tre colori? | la colorazione | nessuno lo sa |
| Un [giro](unit:progettazione-di-algoritmi-4) fra $n$ città è lungo al più $k$? | il giro | nessuno lo sa |
| Una formula può essere vera? | i valori | nessuno lo sa |

::: legge Inclusioni note
$$P\subseteq NP\subseteq EXP,$$

dove $EXP$ raccoglie i problemi che si decidono in tempo $2^{p(n)}$, con $p$ un polinomio. Se la prima inclusione sia un'uguaglianza è ignoto.
:::

::: approfondimento Lettera di Gödel a von Neumann
Il $20$ marzo $1956$ Kurt Gödel scrisse a John von Neumann, gravemente malato, una lettera di auguri con una domanda. Supponiamo che una macchina cerchi una dimostrazione lunga al più $n$ righe: di quanto si può migliorare la ricerca alla cieca? Se bastassero $n$, o $n^2$ passi, scriveva, il lavoro mentale di un matematico davanti a una domanda da sì o no potrebbe essere sostituito del tutto da una macchina. È il problema P e NP, con quindici anni di anticipo. La lettera restò fra le carte e fu riscoperta alla fine degli anni Ottanta. Nel frattempo Stephen Cook, nel $1971$, e Leonid Levin, a Mosca, avevano posto la stessa domanda. Dal $2000$ la fondazione Clay offre un milione di dollari a chi risponde, in un senso o nell'altro.
:::

## Le dimostrazioni {#dimostrazione}

**$P\subseteq NP$.** Se un problema si decide in tempo polinomiale, il verificatore ignora il certificato e risolve il problema da sé. $\square$

**$NP\subseteq EXP$.** Sia $V$ un verificatore con certificati lunghi al più $q(n)$ bit, e tempo $r(n)$. I certificati possibili sono meno di $2^{q(n)+1}$. Si provano tutti: se per uno $V$ dice sì, la risposta è sì, altrimenti no. Il tempo è al più $2^{q(n)+1}r(n)$. $\square$

**Perché proprio i polinomi.** Se un algoritmo polinomiale ne chiama un altro un numero polinomiale di volte, il risultato è ancora polinomiale: $n^a$ passi su dati lunghi $n^b$ sono $n^{ab}$. E [passando](unit:macchine-di-turing-2) da un tipo di calcolatore a un altro il tempo cambia al più di una potenza. La classe P resta la stessa qualunque macchina si scelga: è una proprietà del problema.

## Esempi svolti {#esempi}

::: esempio Verificatore per la colorazione di un grafo
**Il problema.** Dato un grafo, si possono colorare i nodi con tre colori in modo che i vicini siano diversi?

**Il certificato.** Un colore per nodo: $n$ simboli.

**Il controllo.** I colori usati sono al più tre; per ogni arco si confrontano i due estremi. Con $m$ archi, $n+m$ operazioni.

**Il no.** Se la colorazione manca, ogni elenco di colori fallisce su qualche arco, e $V$ risponde no a tutti. Il problema sta in NP.
:::

Il programma conta le operazioni dei due lavori al crescere del numero di scontrini. La ricerca si ferma appena trova.

```python Trovare e controllare
import random
from itertools import combinations

def controlla(numeri, totale, scelta):
    return sum(numeri[k] for k in scelta) == totale, len(scelta)

def trova(numeri, totale):
    lavoro = 0
    for quanti in range(1, len(numeri) + 1):
        for scelta in combinations(range(len(numeri)), quanti):
            giusta, costo = controlla(numeri, totale, scelta)
            lavoro += costo
            if giusta:
                return scelta, lavoro
    return None, lavoro

random.seed(1956)
print("  n  controllare     trovare")
for n in range(6, 21, 2):
    numeri = [random.randrange(10**8, 10**9) for _ in range(n)]
    segreto = sorted(random.sample(range(n), n // 2))
    totale = sum(numeri[k] for k in segreto)
    _, breve = controlla(numeri, totale, segreto)
    scelta, lungo = trova(numeri, totale)
    assert scelta == tuple(segreto)
    print(f"{n:3}{breve:12}{lungo:12}")
>>> uscita
  n  controllare     trovare
  6           3          63
  8           4         256
 10           5        1920
 12           6       10542
 14           7       53501
 16           8      176400
 18           9      794322
 20          10     3728790
```

A ogni riga ci sono due scontrini in più: controllare costa un'addizione in più, trovare costa, in media, quasi **cinque volte** tanto.

## Gli errori tipici {#errori}

::: errore Significato errato della sigla NP
Vuol dire non deterministico polinomiale. Tutti i problemi di P stanno in NP. Se esistano problemi in NP fuori da P è proprio la domanda aperta.
:::

::: errore Certificato per una risposta negativa
«Questi numeri **non** fanno $100$» ha la stessa forma della domanda, e nessun esempio basta a dimostrarlo. I problemi con un certificato breve per il no formano un'altra classe, **coNP**. Se le due coincidano è ignoto.
:::

::: errore Valore di un numero e lunghezza dell'ingresso
La lunghezza di un numero $N$ è il numero delle sue cifre, circa $\log_2N$ bit. Un algoritmo che fa $N$ passi è **esponenziale** nella lunghezza dell'ingresso.
:::

## Esercizi {#esercizi}

::: esercizio Certificati per quattro problemi [base]
Per ciascun problema proponi un certificato e il controllo: (a) $n$ è il prodotto di due numeri maggiori di $1$; (b) in una classe ci sono cinque persone che si conoscono tutte; (c) un testo contiene la parola `gaia`.
>>> soluzione
**(a)** Un divisore $d$ con $1<d<n$: una divisione.
---
**(b)** I cinque nomi: si controllano le $\binom52=10$ coppie.
---
**(c)** La posizione. Qui il certificato è superfluo: cercare la parola è già veloce, e il problema sta in P.
:::

::: esercizio Effetto di una macchina più veloce [base]
Con un algoritmo da $2^n$ passi, in un'ora si risolvono problemi con $n=50$. Con un calcolatore $1000$ volte più veloce, a quale $n$ si arriva? E con un algoritmo da $n^2$ passi, partendo da $n=50\,000$?
>>> soluzione
**Esponenziale.** $2^{n}=1000\cdot2^{50}$: $n=50+\log_2 1000\approx60$. Dieci in più.
---
**Quadratico.** $n^2=1000\cdot50\,000^2$: $n=50\,000\sqrt{1000}\approx1{,}58$ milioni. Trentadue volte tanto.
:::

::: esercizio Ricerca ricondotta alla decisione [medio]
Una funzione magica $S(\text{numeri},T)$ risponde soltanto sì o no: esiste una scelta che fa $T$? Usala per **trovare** la scelta con al più $n+1$ domande.
>>> soluzione
**Prima domanda.** Su tutti i numeri: se è no, si finisce.
---
**Uno alla volta.** Si toglie il primo numero $a$ e si chiede se i restanti fanno ancora $T$. Se sì, $a$ si scarta. Se no, $a$ è indispensabile: lo si prende e si continua con $T-a$.
---
**La morale.** Decidere e trovare hanno, qui, la stessa difficoltà a meno di un fattore $n$. È per questo che si può studiare la sola domanda da sì o no.
:::

::: esercizio Divisori limitati in NP e coNP [medio]
Mostra che «il numero $N$ ha un divisore $d$ con $1<d\le k$» sta sia in NP sia in coNP. Suggerimento: per il no serve la scomposizione in fattori primi, e dal $2002$ sappiamo controllare in tempo polinomiale che un numero è primo.
>>> soluzione
**Il sì.** Il divisore $d$: si controlla con una divisione e un confronto.
---
**Il no.** La scomposizione $N=p_1p_2\cdots p_r$. Si controlla che ogni fattore sia primo, che il prodotto sia $N$, e che il più piccolo superi $k$. La scomposizione è unica, quindi nessun divisore maggiore di $1$ è più piccolo.
---
**Che cosa se ne ricava.** Scomporre in fattori è difficile per quanto si sa, e ha certificati brevi per entrambe le risposte: è un indizio che stia in una zona intermedia, fuori dai problemi più difficili di NP.
:::

::: esercizio Conseguenze di $P=NP$ [avanzato]
Supponi $P=NP$. Dimostra che allora anche questo problema sarebbe in P: «esistono valori di $x_1,\dots,x_n$ tali che **per ogni** valore di $y_1,\dots,y_n$ la formula $\varphi(x,y)$ è vera?».
>>> soluzione
**La parte interna.** Fissati i valori di $x$, «esiste $y$ che rende falsa $\varphi$» sta in NP, con certificato $y$. Se $P=NP$ si decide in tempo polinomiale, e scambiando sì e no si decide «per ogni $y$ è vera».
---
**La parte esterna.** Allora la domanda completa ha un verificatore polinomiale: il certificato è $x$, e il controllo è l'algoritmo appena trovato. Quindi sta in NP, cioè in P.
---
**La conseguenza.** Lo stesso vale per qualunque numero fissato di «esiste» e «per ogni» alternati: una scala infinita di classi crollerebbe su P. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato dell'appartenenza a NP
Un problema sta in NP. Che cosa sappiamo con certezza?
( ) Che ogni no ha una prova breve. | Questo riguarda coNP.
(x) Che ogni sì ha una prova breve, controllabile in fretta. | È la definizione, con il verificatore.
( ) Che nessun algoritmo veloce lo risolve. | Anche i problemi di P stanno in NP.
:::

::: domanda Certificato non valido
Il verificatore riceve gli scontrini, il totale e una scelta che **non** fa il totale. Risponde no. Che cosa si conclude?
( ) Che nessuna scelta funziona. | Quella non funziona; altre potrebbero.
( ) Che il problema è fuori da NP. | L'appartenenza dipende dal verificatore, che ha fatto il suo dovere.
(x) Soltanto che quel certificato è sbagliato. | Per il sì ne basta uno buono, per il no servirebbe escluderli tutti.
:::

::: domanda Motivazione del tempo polinomiale
Perché si sceglie il tempo polinomiale come confine di «trattabile»?
(x) Perché regge quando si combinano algoritmi e quando si cambia macchina. | Polinomi composti con polinomi danno polinomi.
( ) Perché gli esponenziali sono incalcolabili. | Si calcolano, e il tempo diventa presto enorme.
( ) Perché ogni algoritmo polinomiale è veloce in pratica. | $n^{50}$ sarebbe inutilizzabile: il confine è una buona approssimazione.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- P raccoglie i problemi che si risolvono in tempo polinomiale, NP quelli in cui un sì si controlla in tempo polinomiale.
- Il certificato è la soluzione stessa, o qualcosa che la testimonia.
- Provare tutti i certificati costa un tempo esponenziale, e per molti problemi non si conosce niente di molto migliore.
- Se trovare sia sempre facile quanto controllare è la domanda aperta $P=NP$.
:::

**Prima di questa lezione**: [O, Omega, Theta](unit:costo-degli-algoritmi-2), [Decidibilità e riconoscibilità](unit:macchine-di-turing-2).

**Dopo questa lezione**: [Riduzioni polinomiali](unit:p-np-e-np-completezza-2).

**Per approfondire**: L. Fortnow, *The Golden Ticket: P, NP, and the Search for the Impossible*, 2013; M. Sipser, *The History and Status of the P versus NP Question*, 1992.
