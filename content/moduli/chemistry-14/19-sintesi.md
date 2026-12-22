---
id: m19
titolo: Sintesi della stechiometria
sottotitolo: Le equazioni bilanciate, il percorso dalle masse alle moli e ritorno, i gas e le soluzioni, il reagente limitante, le rese e le reazioni in più passaggi, con i collegamenti fra i moduli di {{pianeta}}, dal reattore di Sabatier al carburo del relitto, e gli errori che ritornano più spesso
tipo: sintesi
livello: base
minuti: 25
luogo: minore:affioramento, minore:cippo
concetti: conservazione della massa; equazioni chimiche e bilanciamento; rapporti stechiometrici fra moli; calcoli fra masse; stechiometria con gas e soluzioni; reagente limitante e reagente in eccesso; resa teorica e resa percentuale; avanzamento di reazione; reazioni in più passaggi; formula empirica dall'analisi elementare
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, capitoli 3 e 4; N. J. Tro, Chemistry: A Molecular Approach, 5ª edizione, Pearson, 2020, capitolo 4; Libro della galassia, capitolo «Stechiometria e reagente limitante», sintesi
---
## Che cosa riunisce {#riunisce}

I moduli di {{pianeta}} hanno seguito una sola idea in molti luoghi: in una reazione gli atomi si conservano, e un'equazione bilanciata fissa in quale proporzione di moli le sostanze si consumano e si formano. Da qui discendono tutti i calcoli, dal metano del reattore di Sabatier all'ossigeno dei tappeti di stromatoliti, dal rame depositato sul ferro nella miniera abbandonata alla calce ottenuta dai fusti del relitto. Su un cippo all'ingresso della colonia qualcuno ha inciso la frase di Lavoisier che la tradizione riassume in poche parole: nulla si crea, nulla si distrugge.

## L'equazione {#equazione}

Un'equazione si bilancia scegliendo i coefficienti, senza mai toccare i pedici, finché ogni elemento compare lo stesso numero di volte ai due lati della freccia e la carica totale coincide. Conviene cominciare dall'elemento che compare in meno formule e lasciare per ultimi l'idrogeno e l'ossigeno, se compaiono ovunque. Alla fine si controlla atomo per atomo, e si riducono i coefficienti ai numeri interi più piccoli.

## Il percorso fra masse e moli {#percorso}

Ogni calcolo stechiometrico segue lo stesso percorso in tre passi. Si convertono le quantità date in moli: una massa con la massa molare, un volume di gas con il volume molare o con l'equazione dei gas, un volume di soluzione con la concentrazione. Si passa dalle moli della sostanza data a quelle della sostanza cercata con il rapporto fra i coefficienti. Si riconvertono le moli nella grandezza richiesta. Il passo centrale, l'unico che contiene chimica, è sempre un rapporto fra numeri interi.

| Dato | Verso le moli | Esempio di {{pianeta}} |
|---|---|---|
| massa | dividere per la massa molare | il carburo dei fusti |
| volume di gas | $n = pV/RT$ | l'acetilene del campione |
| volume di soluzione | moltiplicare per la concentrazione | il solfato di rame del laboratorio |

::: figura libro-mappa
{"w":652,"h":246,"items":[{"t":"rect","p":[14,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[14,40],[134,40],[134,92],[14,92]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[74.0,63.0],"s":"massa di A","c":"ax","size":12},{"t":"text","p":[74.0,80.0],"s":"g","c":"muted","size":10},{"t":"rect","p":[182,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[182,40],[302,40],[302,92],[182,92]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[242.0,63.0],"s":"moli di A","c":"ax","size":12},{"t":"text","p":[242.0,80.0],"s":"mol","c":"muted","size":10},{"t":"rect","p":[350,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[350,40],[470,40],[470,92],[350,92]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[410.0,63.0],"s":"moli di B","c":"ax","size":12},{"t":"text","p":[410.0,80.0],"s":"mol","c":"muted","size":10},{"t":"rect","p":[518,40,120,52],"c":"body","r":6},{"t":"poly","pts":[[518,40],[638,40],[638,92],[518,92]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[578.0,63.0],"s":"massa di B","c":"ax","size":12},{"t":"text","p":[578.0,80.0],"s":"g","c":"muted","size":10},{"t":"arrow","p":[138,66,178,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[158.0,30],"s":"/ M(A)","c":"force","size":12},{"t":"arrow","p":[306,66,346,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[326.0,30],"s":"× b/a","c":"force","size":12},{"t":"arrow","p":[474,66,514,66],"c":"force","w":2.2,"head":8},{"t":"text","p":[494.0,30],"s":"× M(B)","c":"force","size":12},{"t":"rect","p":[92,150,150,52],"c":"body","r":6},{"t":"poly","pts":[[92,150],[242,150],[242,202],[92,202]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[167.0,173.0],"s":"soluzione di A","c":"ax","size":12},{"t":"text","p":[167.0,190.0],"s":"volume e concentrazione","c":"muted","size":10},{"t":"rect","p":[272,150,150,52],"c":"body","r":6},{"t":"poly","pts":[[272,150],[422,150],[422,202],[272,202]],"close":true,"c":"muted","w":1.6},{"t":"text","p":[347.0,173.0],"s":"gas A","c":"ax","size":12},{"t":"text","p":[347.0,190.0],"s":"volume, T e P","c":"muted","size":10},{"t":"arrow","p":[172,148,212,96],"c":"force","w":2,"head":8},{"t":"text","p":[158,124],"s":"n = cV","c":"force","size":11,"a":"end"},{"t":"arrow","p":[342,148,278,96],"c":"force","w":2,"head":8},{"t":"text","p":[348,124],"s":"n = PV/RT","c":"force","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"a e b: coefficienti di A e di B nell'equazione bilanciata","c":"muted","size":11}]}
---
Il percorso dei calcoli stechiometrici. Le masse si convertono in moli con le masse molari, i volumi di soluzioni con la molarità, i volumi di gas con l'equazione di stato; il passaggio da una sostanza all'altra avviene sempre in moli, con il rapporto dei coefficienti.
:::

## Il reagente limitante e le rese {#rese}

Quando i reagenti non sono nel rapporto dell'equazione, uno finisce per primo. Per trovarlo si dividono le moli disponibili di ogni reagente per il suo coefficiente: il valore più piccolo indica il limitante, e coincide con l'avanzamento massimo della reazione. La resa teorica si calcola dal limitante; la resa percentuale confronta il prodotto ottenuto con quello teorico. Nelle reazioni in più passaggi le rese dei singoli passaggi si moltiplicano, e tre passaggi al novanta per cento danno insieme meno del settantatré per cento.

## Gli errori che ritornano {#errori}

Gli errori più frequenti dei moduli sono sei. Bilanciare cambiando un pedice. Usare un rapporto fra masse al posto del rapporto fra moli. Scegliere come limitante il reagente presente in massa minore. Dimenticare l'acqua di un idrato o le impurezze di un campione. Usare il volume molare di 22,4 litri fuori dalle condizioni standard, mentre nell'aria di {{pianeta}}, a più di due bar e mezzo e a venti gradi, una mole di gas occupa poco più di nove litri. Dimenticare un prodotto gassoso nel bilancio delle masse.

## Collegamenti {#collegamenti}

Il primo capitolo ha introdotto le equazioni e il loro bilanciamento, il secondo i rapporti fra moli e i calcoli con masse, gas e soluzioni, il terzo il reagente limitante e le rese. L'esperimento dell'aceto e del bicarbonato e la relazione sul rame hanno applicato queste idee in laboratorio; la sonda, il faro, il rover e la miniera le hanno portate nei luoghi del pianeta; la stima delle stromatoliti e il ponte del travertino le hanno estese al ciclo del carbonio; il modulo sui limiti ne ha mostrato i confini. I collegamenti con altre unità sono due: l'equilibrio chimico spiega perché le reazioni si fermano prima della fine, e la termochimica aggiunge il calore a ogni mole che reagisce.

## Un esempio guidato {#esempio}

Il reattore riceve in un'ora 2,00 chilogrammi d'anidride carbonica e 0,400 chilogrammi d'idrogeno. Le moli sono 45,4 e 198: divise per i coefficienti dell'equazione di Sabatier, uno e quattro, danno 45,4 e 49,6. Il limitante è l'anidride carbonica, l'avanzamento massimo è 45,4 moli, e la resa teorica di metano è $45{,}4 \times 16{,}04 \approx 729$ grammi. Avanzano $198 - 4 \times 45{,}4 \approx 16$ moli d'idrogeno, circa 33 grammi. Se il reattore ne produce 690 grammi, la resa è del 95 per cento.

## I numeri da ricordare {#numeri}

Il numero di Avogadro, $6{,}022 \times 10^{23}$; le masse molari di idrogeno, carbonio, azoto e ossigeno, circa 1, 12, 14 e 16 grammi per mole; il volume molare dei gas, 22,4 litri a zero gradi e un'atmosfera, nove litri nell'aria di {{pianeta}}; il rapporto quattro a uno fra idrogeno e anidride carbonica nella reazione di Sabatier.

## Come controllare un risultato {#controllo}

Prima di accettare un risultato conviene sottoporlo a tre controlli rapidi. Il primo è il bilancio delle masse: la somma delle masse dei prodotti, compresi i gas e l'acqua, deve uguagliare quella dei reagenti consumati. Il secondo è l'ordine di grandezza: un chilogrammo di reagente dà, in genere, una quantità di prodotto dello stesso ordine, e un risultato mille volte più grande o più piccolo indica quasi sempre un'unità sbagliata o un passaggio fra grammi e chilogrammi dimenticato. Il terzo è il senso fisico: una resa sopra il cento per cento, un reagente in eccesso negativo o un volume di gas più grande del recipiente segnalano un errore. Nell'esempio del reattore, 2,00 chilogrammi d'anidride carbonica e 0,367 d'idrogeno consumati danno 0,729 chilogrammi di metano e 1,64 d'acqua: la somma, 2,37 chilogrammi, coincide con i reagenti consumati.

## Domande {#esercizi}

::: esercizio Il percorso [base]
Quante moli d'ossigeno servono per bruciare completamente 32,0 grammi di metano, secondo $\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}$?
>>> soluzione
Trentadue grammi di metano sono 2,00 moli; servono 4,00 moli d'ossigeno, 128 grammi.
:::

::: esercizio La resa composta [base]
Una sintesi ha tre passaggi con rese dell'80, del 90 e del 75 per cento. Qual è la resa complessiva?
>>> soluzione
$0{,}80 \times 0{,}90 \times 0{,}75 = 0{,}54$: il 54 per cento.
:::

::: esercizio Il controllo delle masse [base]
Uno studente calcola che 100 grammi di carbonato di calcio, scaldati, danno 56,0 grammi d'ossido di calcio e 54,0 grammi d'anidride carbonica. Quale controllo rivela l'errore, e qual è il valore corretto del gas?
>>> soluzione
Il bilancio delle masse: 56,0 più 54,0 fa 110 grammi, più dei 100 di partenza. Il gas è $100 - 56{,}0 = 44{,}0$ grammi, cioè una mole.
:::
