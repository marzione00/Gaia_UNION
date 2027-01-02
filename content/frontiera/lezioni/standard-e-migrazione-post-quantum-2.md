---
unit: standard-e-migrazione-post-quantum-2
titolo: Livelli di sicurezza e costo degli attacchi
sottotitolo: Come si misura una protezione che nessuno ha mai infranto, contro macchine ordinarie e quantistiche
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Confronto fra cifrari diversi
ML-KEM esiste in tre taglie, $512$, $768$ e $1024$. AES in tre, $128$, $192$ e $256$. RSA ne ha una da $2048$, che vale quanto AES con $112$. I numeri misurano cose diverse: incognite, bit di chiave, cifre di un prodotto. Un amministratore deve sceglierne uno per ciascun sistema, e deve giustificarlo. Con quale metro si confrontano?
:::

Serve una sola grandezza: il **lavoro** dell'attacco migliore che si conosca. E poiché esistono due tipi di macchine, servono due conti, di cui il secondo nasconde una sorpresa. Una macchina quantistica che debba finire in tempo utile perde gran parte del suo vantaggio.

## L'idea in parole {#idea}

::: idea Casseforti classificate per confronto
Le casseforti si vendono con una classe di resistenza. Nessun fabbricante scrive «inviolabile»: scrive che un ladro esperto, con attrezzi di un certo tipo, impiegherebbe almeno un certo tempo. La classe si assegna confrontando la cassaforte nuova con una **campione**, che tutti conoscono e che generazioni di scassinatori hanno provato ad aprire. Se l'attacco migliore costa almeno quanto quello sulla campione, le due stanno nella stessa classe.
:::

In crittografia le campioni sono AES e le funzioni d'impronta. Hanno decenni di attacchi falliti alle spalle, e contro di esse resta soltanto la forza bruta.

L'analogia ha due limiti.

- Le casseforti si collaudano aprendole davvero. Qui nessuno ha mai completato l'attacco: il costo si calcola su esemplari piccoli e si prolunga la curva.
- Una cassaforte invecchia da sola, lentamente. Un cifrario può perdere la classe in un pomeriggio, se qualcuno trova un'idea.

## L'esperimento guidato {#esperimento}

Per tre categorie di sicurezza il laboratorio mostra il lavoro di un attacco ordinario ad AES, quello di un attacco quantistico allo stesso AES, e quello ordinario contro la taglia corrispondente di ML-KEM. Il primo cursore dice quante porte la macchina quantistica può eseguire **in fila**, prima della scadenza.

::: previsione Durata di un attacco quantistico ad AES-128
Con $2^{64}$ porte in fila per macchina, un attacco quantistico ad AES-128 chiede $2^{93}$ porte in tutto, contro le $2^{143}$ di uno ordinario. Sembra un crollo. Se una porta dura un microsecondo, quanto deve lavorare ogni macchina?
( ) Circa un mese.
( ) Circa dieci anni.
( ) Circa mille anni.
(x) Circa seicentomila anni.
>>> esito
$2^{64}$ microsecondi sono $585\,000$ anni, e di macchine ne servono $2^{29}$, mezzo miliardo. Chi vuole finire in dieci anni ha spazio per $2^{48}$ porte in fila, e il conto delle macchine sale a $2^{61}$.
:::

::: laboratorio migrazione
{"vista":"livelli","scelte":[{"nome":"porte da un microsecondo","profondita":64,"nanosecondi":1000},{"nome":"porte da un nanosecondo","profondita":58,"nanosecondi":1}]}
---
Abbassa le porte in fila finché ogni macchina lavora circa dieci anni. Quante macchine servono? Che cosa succede alla barra gialla della categoria $1$ quando le porte in fila superano $2^{78}$? Infine confronta le barre grigie con quelle azzurre.
:::

Oltre $2^{78}$ porte in fila una macchina sola basta a finire la ricerca, e altro tempo non abbassa più il costo. Le barre grigie superano di poco le azzurre: ML-KEM è stato dimensionato per questo.

## Il formalismo {#formalismo}

::: definizione Bit di sicurezza
Un sistema ha $\lambda$ **bit di sicurezza** contro un tipo di macchina se il miglior attacco noto richiede circa $2^\lambda$ operazioni elementari di quella macchina.
:::

La definizione contiene la parola «noto»: un numero di bit è una fotografia, con una data.

Per un attacco ordinario il lavoro si divide fra molte macchine senza perdite, e contare le operazioni basta. Per la ricerca quantistica vale una [regola diversa](unit:algoritmo-di-grover-4): $p$ macchine accelerano di $\sqrt p$ soltanto. Chi ha fretta paga di più. Il NIST ne tiene conto con un limite alla profondità.

::: definizione Profondità massima
La **profondità massima** $D$ è il numero di porte che una macchina quantistica può eseguire una dopo l'altra prima della scadenza. Il NIST considera tre valori: $2^{40}$, circa un anno di lavoro delle macchine immaginate oggi; $2^{64}$, ciò che un calcolatore ordinario esegue in fila in un decennio; $2^{96}$, il limite estremo di atomi che si scambiano segnali alla velocità della luce per un millennio.
:::

::: legge Costo di una ricerca con scadenza
Se la ricerca intera su una macchina sola richiederebbe $G$ porte e profondità $D_0$, con una profondità massima $D<D_0$ il lavoro totale diventa

$$\frac{G\,D_0}D.$$

Il prodotto fra lavoro e durata resta costante.
:::

::: lettura Lavoro e profondità per AES-128
{"w":424,"h":246,"items":[{"t":"line","p":[64,196,408,196],"c":"muted","w":1.4},{"t":"line","p":[64,196,64,22],"c":"muted","w":1.4},{"t":"line","p":[64.0,48.4,404.0,48.4],"c":"force","w":2.6,"parte":"o"},{"t":"poly","pts":[[64.0,76.9],[299.6,163.1],[404.0,163.1]],"c":"accent","w":3,"parte":"g"},{"t":"circle","p":[299.6,163.1,6],"c":"accent","parte":"u"},{"t":"line","p":[112.6,192,112.6,200],"c":"muted","w":1.4},{"t":"text","p":[112.6,215],"s":"2⁴⁰","size":15,"c":"muted"},{"t":"line","p":[229.1,192,229.1,200],"c":"muted","w":1.4},{"t":"text","p":[229.1,215],"s":"2⁶⁴","size":15,"c":"muted"},{"t":"line","p":[384.6,192,384.6,200],"c":"muted","w":1.4},{"t":"text","p":[384.6,215],"s":"2⁹⁶","size":15,"c":"muted"},{"t":"text","p":[56,165.4],"s":"2⁸⁰","size":15,"c":"muted","a":"end"},{"t":"text","p":[56,112.1],"s":"2¹¹⁰","size":15,"c":"muted","a":"end"},{"t":"text","p":[56,53.4],"s":"2¹⁴³","size":15,"c":"muted","a":"end"},{"t":"text","p":[400,39.4],"s":"attacco ordinario","size":15,"c":"force","a":"end","parte":"o"},{"t":"text","p":[168,96],"s":"ricerca di Grover","size":15,"c":"accent","a":"start","parte":"g"},{"t":"text","p":[404,236],"s":"porte in fila","size":14,"c":"muted","a":"end"},{"t":"text","p":[70,18],"s":"porte in tutto","size":14,"c":"muted","a":"start"}]}
---
$$\parte{o}{2^{143}}\qquad\text{contro}\qquad\parte{g}{\frac{2^{157}}D},\quad\parte{u}{D\le2^{78}}$$

[o] $2^{143}$ : porte di un attacco ordinario, comunque diviso fra le macchine
[g] $2^{157}/D$ : porte di un attacco con Grover: cala soltanto se ogni macchina può lavorare più a lungo
[u] $2^{78}$ : da qui in poi una macchina finisce da sola
:::

::: definizione Categorie di sicurezza del NIST
Un sistema appartiene a una **categoria** se ogni attacco noto costa almeno quanto quello sul campione corrispondente, sia per le macchine ordinarie sia per quelle quantistiche.

| Categoria | Campione | Porte ordinarie | Porte quantistiche | Sistemi |
|---|---|---|---|---|
| 1 | AES-128 | $2^{143}$ | $2^{157}/D$ | ML-KEM-512, SLH-DSA-128 |
| 2 | SHA-256 | $2^{146}$ |  | ML-DSA-44 |
| 3 | AES-192 | $2^{207}$ | $2^{221}/D$ | ML-KEM-768, ML-DSA-65 |
| 5 | AES-256 | $2^{272}$ | $2^{285}/D$ | ML-KEM-1024, ML-DSA-87 |
:::

I numeri quantistici sono quelli di un'analisi del $2020$; il bando originale del NIST, del $2016$, ne dava di più alti, $2^{170}$, $2^{233}$ e $2^{298}$. Si usano qui i più favorevoli a chi attacca. La seconda categoria ha come campione la ricerca di due messaggi con la stessa impronta, per la quale le macchine quantistiche non offrono un vantaggio pratico noto.

**Il conto per i reticoli.** Gli attacchi a ML-KEM cercano un [vettore corto](unit:crittografia-su-reticoli-1) in un reticolo con centinaia di dimensioni. Chi lo ha progettato stima $2^{151}$, $2^{215}$ e $2^{287}$ porte ordinarie per le tre taglie, e un guadagno quantistico modesto. Sono stime: gli stessi autori indicano un'incertezza di alcune decine di bit, in su e in giù, e per questo la scelta prudente è salire di una categoria.

::: metodo Scelta di un livello
1. Si stabilisce per quanti anni la protezione deve reggere.
2. Per i cifrari a chiave segreta basta AES-128; AES-256 costa poco di più, e toglie ogni discussione.
3. Per i sistemi giovani, come quelli su reticoli, si sceglie una categoria più del necessario: di solito la $3$, la $5$ per i segreti di Stato.
4. Tutti gli anelli della catena devono avere categoria simile: vale quella del più debole.
:::

::: approfondimento Costo di una porta quantistica
Contare allo stesso modo porte ordinarie e quantistiche è un regalo a chi attacca. Un processore ordinario esegue miliardi di porte al secondo per ciascuna delle sue unità, con una spesa di energia minuscola per ciascuna. Una porta Toffoli protetta da un [codice correttore](unit:correzione-degli-errori-4) occupa migliaia di qubit per qualche microsecondo, dentro un impianto che li raffredda e li sorveglia. Il divario è di molti ordini di grandezza, e si traduce in decine di bit che le tabelle lasciano fuori. Il silenzio è voluto: se un giorno le porte quantistiche diventassero economiche, i livelli resterebbero validi.
:::

## Le dimostrazioni {#dimostrazione}

**Il prodotto costante.** Una ricerca fra $N$ chiavi dura $T_0=\tfrac\pi4\sqrt N$ giri. Si dividono le chiavi fra $p$ macchine: ciascuna cerca fra $\tfrac Np$ chiavi e impiega $T=\tfrac{T_0}{\sqrt p}$ giri. Per rispettare una scadenza di $T$ giri servono dunque $p=\bigl(\tfrac{T_0}T\bigr)^2$ macchine, e i giri in tutto sono $pT=\tfrac{T_0^2}T$. Se un giro costa $g$ porte e ha profondità $d$, allora $G=gT_0$, $D_0=dT_0$, $D=dT$, e il lavoro totale è

$$g\,\frac{T_0^2}T=\frac{(gT_0)(dT_0)}{dT}=\frac{G\,D_0}D.\qquad\square$$

**Dividere è il meglio.** Il [teorema di ottimalità](unit:algoritmo-di-grover-4) dice che una macchina con $T$ giri ha probabilità di successo al più proporzionale a $\tfrac{T^2}N$. Con $p$ macchine la probabilità è al più $p$ volte tanto: per arrivare vicino a uno serve $pT^2\approx N$, qualunque collaborazione si immagini. $\square$

## Esempi svolti {#esempi}

::: esempio AES-128 con scadenza di dieci anni
Porte da un microsecondo, dieci anni di tempo. Quante macchine quantistiche servono, e quante porte in tutto?

**La profondità.** Dieci anni sono $3{,}16\cdot10^{14}$ microsecondi: $D=2^{48{,}2}$.

**Il lavoro.** $2^{157-48{,}2}=2^{108{,}8}$ porte.

**Le macchine.** $2^{157-2\cdot48{,}16}=2^{60{,}7}$, circa $1{,}8$ miliardi di miliardi, ciascuna con migliaia di qubit logici.
:::

::: esempio Stessa scadenza con porte mille volte più veloci
Se una porta durasse un nanosecondo, come cambierebbe il conto?

**La profondità.** Mille volte di più, circa $2^{10}$: $D=2^{58{,}1}$.

**Le macchine.** $2^{157-2\cdot58{,}13}=2^{40{,}7}$: quasi duemila miliardi. La velocità entra al quadrato, e il numero resta fuori portata.
:::

::: esempio Sicurezza dell'anello più debole
Un servizio usa ML-KEM-1024 per scambiare la chiave, AES-128 per cifrare e firma con ECDSA a $256$ bit. Qual è il suo livello?

**Contro macchine ordinarie.** $128$ bit, per AES e per la firma: la categoria $5$ dello scambio è sprecata.

**Contro quelle quantistiche.** La riservatezza ha categoria $1$. L'autenticità cade con [Shor](unit:algoritmo-di-shor-4), da quando la macchina esisterà.
:::

```python Macchine e porte per ogni scadenza
from math import log2

ANNO = 365.25 * 86400
campioni = (("AES-128", 143, 157), ("AES-192", 207, 221), ("AES-256", 272, 285))

def attacco(prodotto, D):
    """Porte in tutto e macchine, in potenze di due, per una profondità 2^D."""
    D = min(D, prodotto / 2)                       # oltre, una macchina finisce da sola
    return prodotto - D, prodotto - 2 * D

for nome_porta, porta in (("1 us", 1e-6), ("1 ns", 1e-9)):
    print(f"una porta dura {nome_porta}")
    for anni in (1, 10, 100):
        D = log2(anni * ANNO / porta)
        riga = []
        for nome, ordinario, prodotto in campioni:
            porte, macchine = attacco(prodotto, D)
            riga.append(f"{nome}: 2^{porte:.0f} porte, 2^{macchine:.0f} macchine")
        print(f"  {anni:3} anni   " + "    ".join(riga))
>>> uscita
una porta dura 1 us
    1 anni   AES-128: 2^112 porte, 2^67 macchine    AES-192: 2^176 porte, 2^131 macchine    AES-256: 2^240 porte, 2^195 macchine
   10 anni   AES-128: 2^109 porte, 2^61 macchine    AES-192: 2^173 porte, 2^125 macchine    AES-256: 2^237 porte, 2^189 macchine
  100 anni   AES-128: 2^106 porte, 2^54 macchine    AES-192: 2^170 porte, 2^118 macchine    AES-256: 2^234 porte, 2^182 macchine
una porta dura 1 ns
    1 anni   AES-128: 2^102 porte, 2^47 macchine    AES-192: 2^166 porte, 2^111 macchine    AES-256: 2^230 porte, 2^175 macchine
   10 anni   AES-128: 2^99 porte, 2^41 macchine    AES-192: 2^163 porte, 2^105 macchine    AES-256: 2^227 porte, 2^169 macchine
  100 anni   AES-128: 2^96 porte, 2^34 macchine    AES-192: 2^160 porte, 2^98 macchine    AES-256: 2^224 porte, 2^162 macchine
```

Ogni decuplicare del tempo toglie al conto delle macchine un fattore cento. Anche con un secolo e porte da un nanosecondo ne restano decine di miliardi, per la chiave più corta.

## Gli errori tipici {#errori}

::: errore Dimezzamento dei bit
«Con Grover AES-128 vale $64$ bit.» Il dimezzamento conta i giri di una macchina sola senza scadenza: $2^{64}$ giri in fila, ciascuno di migliaia di porte. Nessuno può aspettarli, e dividerli costa.
:::

::: errore Bit sommati fra anelli diversi
Cifrare con un sistema da $128$ bit una chiave protetta da un altro da $192$ lascia $128$. Le protezioni in fila valgono la più debole, e il livello del sistema più forte serve soltanto a consumare batteria.
:::

::: errore Precisione all'unità
Dire che un sistema ha $151$ bit contro i $143$ del campione suggerisce una bilancia. Per i reticoli la stima dipende da come si conta la memoria, che l'attacco occupa in quantità enormi. La differenza di otto bit sta dentro l'incertezza.
:::

## Esercizi {#esercizi}

::: esercizio Lavoro alle tre profondità [base]
Calcola le porte quantistiche per AES-192 alle profondità $2^{40}$, $2^{64}$ e $2^{96}$. In quale caso il costo è minore di quello ordinario per AES-128?
>>> soluzione
**I valori.** $2^{181}$, $2^{157}$ e $2^{125}$.
---
**Il confronto.** Soltanto a $2^{96}$ si scende sotto $2^{143}$: un millennio di lavoro di una macchina al limite della fisica.
:::

::: esercizio Profondità del pareggio [base]
A quale profondità l'attacco quantistico ad AES-128 costa quanto quello ordinario, contando alla pari i due tipi di porte? E se una porta quantistica costa quanto $2^{20}$ porte ordinarie?
>>> soluzione
**Alla pari.** $157-D=143$: $D=2^{14}$, sedicimila porte in fila.
---
**Con il divario.** $157-D+20=143$: $D=2^{34}$, diciassette miliardi. Al di sotto conviene la macchina ordinaria.
:::

::: esercizio Crescita dei calcolatori ordinari [medio]
Supponiamo che oggi un grande centro di calcolo esegua $2^{95}$ porte in un anno. Se la potenza a parità di spesa raddoppiasse ogni due anni e mezzo, quando $2^{143}$ porte diventerebbero il lavoro di un anno?
>>> soluzione
**I raddoppi.** $143-95=48$.
---
**Il tempo.** $48\cdot2{,}5=120$ anni, supponendo che il ritmo regga. I limiti fisici del consumo di energia lo fermerebbero molto prima.
:::

::: esercizio Attacco che cede venti bit [medio]
Un'idea nuova riduce di $2^{20}$ volte il costo degli attacchi ai reticoli. Con le stime $2^{151}$, $2^{215}$, $2^{287}$, quali taglie di ML-KEM perdono la propria categoria? Quali restano comunque sopra la categoria $1$?
>>> soluzione
**I costi nuovi.** $2^{131}$, $2^{195}$, $2^{267}$, contro i campioni $2^{143}$, $2^{207}$, $2^{272}$: tutte e tre scendono sotto la propria.
---
**La categoria 1.** ML-KEM-768 e 1024 restano ben oltre $2^{143}$. Chi aveva scelto una taglia in più continua a dormire.
:::

::: esercizio Molti bersagli insieme [avanzato]
Una spia possiede $2^{40}$ messaggi cifrati con AES-128, tutti con la stessa prima riga nota e chiavi diverse, e le basta aprirne uno. Quanto lavoro ordinario serve? Come si neutralizza questo vantaggio senza allungare la chiave?
>>> soluzione
**L'attacco.** Per ogni chiave provata si cifra la riga nota e si cerca il risultato nell'elenco dei $2^{40}$. Ogni prova vale per tutti i bersagli: bastano in media $\tfrac{2^{128}}{2^{40}}=2^{88}$ chiavi.
---
**Il rimedio.** Un numero diverso e casuale in testa a ogni messaggio: la riga cifrata cambia da uno all'altro, e ogni prova vale per un bersaglio solo.
---
**In alternativa.** AES-256 porta il conto a $2^{216}$. La misura della sicurezza deve contare anche quanti bersagli ha davanti chi attacca. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato di una categoria
ML-KEM-768 appartiene alla categoria $3$. Che cosa si afferma?
( ) Che nessuno potrà mai romperlo. | La categoria riguarda gli attacchi noti.
(x) Che i migliori attacchi noti costano almeno quanto provare le chiavi di AES-192. | È un confronto con un campione.
( ) Che la sua chiave segreta ha $192$ bit. | È lunga $2400$ byte.
:::

::: domanda Effetto di una scadenza
Chi attacca AES-128 con macchine quantistiche dimezza il tempo a disposizione. Che cosa succede al numero delle macchine e al lavoro totale?
(x) Le macchine quadruplicano, il lavoro raddoppia. | $p$ macchine accelerano di $\sqrt p$.
( ) Le macchine raddoppiano, il lavoro quadruplica. | I due ruoli sono scambiati.
( ) Le macchine raddoppiano, il lavoro resta uguale. | Vale per le macchine ordinarie.
:::

::: domanda Scelta per un archivio ventennale
Un archivio deve restare segreto per vent'anni. Quale scelta è la più ragionevole?
( ) ML-KEM-512 con AES-256. | Il sistema più giovane è anche al livello più basso.
( ) RSA a $15\,360$ bit con AES-256. | Cade con Shor, qualunque sia la lunghezza ragionevole.
(x) ML-KEM-1024 con AES-256. | Un margine in più dove le stime sono meno sicure.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La sicurezza si misura con il lavoro del miglior attacco noto, in potenze di due.
- Le categorie del NIST confrontano ogni sistema con AES o con una funzione d'impronta.
- In una ricerca quantistica con scadenza il prodotto fra lavoro e durata è costante: chi ha fretta paga.
- AES-128 resta fuori portata, e AES-256 costa poco di più.
- Per i sistemi giovani si sale di una categoria, perché le stime hanno decine di bit di incertezza.
:::

**Prima di questa lezione**: [Minaccia quantistica e tempi di migrazione](unit:standard-e-migrazione-post-quantum-1); [Ottimalità e punto di pareggio](unit:algoritmo-di-grover-4).

**Dopo questa lezione**: [Firme basate su impronte](unit:standard-e-migrazione-post-quantum-3).

**Per approfondire**: NIST, *Submission Requirements and Evaluation Criteria for the Post-Quantum Cryptography Standardization Process*, 2016; S. Jaques, M. Naehrig, M. Roetteler, F. Virdia, «Implementing Grover oracles for quantum key search on AES and LowMC», *Eurocrypt*, 2020.
