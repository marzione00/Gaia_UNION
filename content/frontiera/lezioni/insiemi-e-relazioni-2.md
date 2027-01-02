---
unit: insiemi-e-relazioni-2
titolo: Relazioni, funzioni, classi
sottotitolo: Dire chi è legato a chi, e riconoscere quando un legame divide tutti in gruppi
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Schede duplicate e transitività
Un ospedale ha cinque schede. La $1$ e la $2$ hanno lo stesso indirizzo di posta, la $2$ e la $3$ lo stesso telefono, la $4$ e la $5$ lo stesso codice cliente. Quante persone ci sono?
:::

Se condividere un dato vuol dire essere la stessa persona, le schede $1$ e $3$ vanno unite, anche se di comune hanno soltanto un'intermediaria. Il legame «hanno un dato in comune» unisce due schede alla volta. «Sono la stessa persona» divide tutte le schede in gruppi. Il primo è facile da controllare, il secondo è quello che serve, e passare dall'uno all'altro è un'operazione matematica precisa. Relazioni di questi due tipi compaiono ovunque: frazioni uguali scritte in modo diverso, ore che si ripetono, triangoli simili.

## L'idea in parole {#idea}

::: idea Una relazione è una tabella di sì e no
Dare una relazione significa dire, per ogni coppia, se il legame c'è. Tutto ciò che si può chiedere sta nella tabella: se ognuno è legato a se stesso, se il legame è reciproco, se passa attraverso gli intermediari. Quando valgono tutte e tre le cose, l'insieme si divide in **classi**. Una **funzione** è un altro caso speciale: ogni elemento ha una freccia, e una sola.
:::

Smistare la posta è costruire una funzione: ogni lettera va in una casella, e una sola. Le lettere finite nella stessa casella formano una classe. Funzione e classi sono le due facce dello stesso gesto.

L'analogia ha due limiti.

- Lo smistamento parte da caselle già etichettate. Spesso si conosce soltanto il legame fra le lettere, e le caselle vanno scoperte.
- Un postino può sbagliare o esitare. Una funzione assegna la stessa casella ogni volta che la si interroga.

## L'esperimento guidato {#esperimento}

::: previsione Relazioni che generano una partizione
Quale di queste relazioni fra persone divide tutti in gruppi separati, senza sovrapposizioni?
( ) «È amico di»
( ) «È più alto di»
(x) «È nato nello stesso anno di»
( ) «Abita a meno di un chilometro da»
>>> esito
Con lo stesso anno di nascita i gruppi sono le annate. L'amicizia e la vicinanza sono reciproche, e si perdono passando per un intermediario: l'amico del mio amico può essermi sconosciuto, e in fila lungo una strada ciascuno è vicino al prossimo, mentre il primo e l'ultimo sono lontani. «Più alto» passa per gli intermediari, e manca di reciprocità: invece di dividere, mette in fila.
:::

::: laboratorio relazioni
{"vista":"proprieta","scelte":[{"nome":"le cinque schede","righe":["11000","11100","01100","00011","00011"],"nomi":["1","2","3","4","5"]},{"nome":"stesso resto per 3","righe":["100100","010010","001001","100100","010010","001001"],"nomi":["1","2","3","4","5","6"]},{"nome":"minore o uguale","righe":["1111","0111","0011","0001"],"nomi":["1","2","3","4"]}]}
---
Una casella accesa in riga $a$ e colonna $b$ è una freccia da $a$ a $b$. Nel primo esempio la relazione è riflessiva e simmetrica: che cosa le manca? Premi «transitiva» e guarda i colori. Poi prendi il secondo esempio e spegni una casella sola: quante proprietà si rompono?
:::

Aggiungendo le frecce mancanti, le cinque schede si dividono in $\{1,2,3\}$ e $\{4,5\}$: due persone. L'operazione si chiama **chiusura transitiva**, e aggiunge soltanto ciò che è obbligatorio. Il secondo esempio ha già i suoi tre gruppi, i numeri con lo stesso resto. Il terzo è di un'altra specie, un ordine.

## Il formalismo {#formalismo}

Una **relazione** fra $A$ e $B$ è un sottoinsieme $R$ di $A\times B$. Si scrive $a\,R\,b$ quando $(a,b)\in R$. Se $A=B$ si parla di relazione **su** $A$, e le proprietà da controllare sono quattro.

| Proprietà | Richiesta | Nella tabella |
|---|---|---|
| riflessiva | $\forall a\;\;a\,R\,a$ | la diagonale è tutta accesa |
| simmetrica | $a\,R\,b\to b\,R\,a$ | la tabella è uguale alla sua specchiata |
| antisimmetrica | $a\,R\,b\land b\,R\,a\to a=b$ | fuori dalla diagonale, mai una casella e la sua specchiata |
| transitiva | $a\,R\,b\land b\,R\,c\to a\,R\,c$ | ogni percorso di due frecce ha la sua scorciatoia |

::: definizione Equivalenza e classi
Una relazione riflessiva, simmetrica e transitiva è una **relazione di equivalenza**, e si scrive $a\sim b$. La **classe** di $a$ è $[a]=\{x\in A : x\sim a\}$. L'insieme delle classi è il **quoziente** $A/{\sim}$.
:::

::: legge Equivalenze e partizioni
Le classi di un'equivalenza coprono $A$, e due classi diverse sono prive di elementi in comune: formano una **partizione**. Viceversa, da ogni partizione nasce un'equivalenza, «stare nella stessa parte».
:::

::: lettura Dai numeri ai resti
{"w":420,"h":230,"items":[{"t":"arrow","p":[34,58,54,142],"c":"force","w":2,"parte":"f"},{"t":"circle","p":[34,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[51.0,40.0],[50.9,38.5],[50.7,37.0],[50.4,35.6],[50.0,34.2],[49.4,32.8],[48.7,31.5],[47.9,30.2],[47.0,29.1],[46.0,28.0],[44.9,27.0],[43.8,26.1],[42.5,25.3],[41.2,24.6],[39.8,24.0],[38.4,23.6],[37.0,23.3],[35.5,23.1],[34.0,23.0],[32.5,23.1],[31.0,23.3],[29.6,23.6],[28.2,24.0],[26.8,24.6],[25.5,25.3],[24.2,26.1],[23.1,27.0],[22.0,28.0],[21.0,29.1],[20.1,30.2],[19.3,31.5],[18.6,32.8],[18.0,34.2],[17.6,35.6],[17.3,37.0],[17.1,38.5],[17.0,40.0],[17.1,41.5],[17.3,43.0],[17.6,44.4],[18.0,45.8],[18.6,47.2],[19.3,48.5],[20.1,49.8],[21.0,50.9],[22.0,52.0],[23.1,53.0],[24.2,53.9],[25.5,54.7],[26.8,55.4],[28.2,56.0],[29.6,56.4],[31.0,56.7],[32.5,56.9],[34.0,57.0],[35.5,56.9],[37.0,56.7],[38.4,56.4],[39.8,56.0],[41.2,55.4],[42.5,54.7],[43.8,53.9],[44.9,53.0],[46.0,52.0],[47.0,50.9],[47.9,49.8],[48.7,48.5],[49.4,47.2],[50.0,45.8],[50.4,44.4],[50.7,43.0],[50.9,41.5],[51.0,40.0]],"close":true,"c":"force","w":2.2,"parte":"a"},{"t":"text","p":[34,45.5],"s":"0","c":"force","size":16,"parte":"a"},{"t":"arrow","p":[78,58,184,142],"c":"force2","w":2,"parte":"f"},{"t":"circle","p":[78,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[95.0,40.0],[94.9,38.5],[94.7,37.0],[94.4,35.6],[94.0,34.2],[93.4,32.8],[92.7,31.5],[91.9,30.2],[91.0,29.1],[90.0,28.0],[88.9,27.0],[87.8,26.1],[86.5,25.3],[85.2,24.6],[83.8,24.0],[82.4,23.6],[81.0,23.3],[79.5,23.1],[78.0,23.0],[76.5,23.1],[75.0,23.3],[73.6,23.6],[72.2,24.0],[70.8,24.6],[69.5,25.3],[68.2,26.1],[67.1,27.0],[66.0,28.0],[65.0,29.1],[64.1,30.2],[63.3,31.5],[62.6,32.8],[62.0,34.2],[61.6,35.6],[61.3,37.0],[61.1,38.5],[61.0,40.0],[61.1,41.5],[61.3,43.0],[61.6,44.4],[62.0,45.8],[62.6,47.2],[63.3,48.5],[64.1,49.8],[65.0,50.9],[66.0,52.0],[67.1,53.0],[68.2,53.9],[69.5,54.7],[70.8,55.4],[72.2,56.0],[73.6,56.4],[75.0,56.7],[76.5,56.9],[78.0,57.0],[79.5,56.9],[81.0,56.7],[82.4,56.4],[83.8,56.0],[85.2,55.4],[86.5,54.7],[87.8,53.9],[88.9,53.0],[90.0,52.0],[91.0,50.9],[91.9,49.8],[92.7,48.5],[93.4,47.2],[94.0,45.8],[94.4,44.4],[94.7,43.0],[94.9,41.5],[95.0,40.0]],"close":true,"c":"force2","w":2.2,"parte":"a"},{"t":"text","p":[78,45.5],"s":"1","c":"force2","size":16,"parte":"a"},{"t":"arrow","p":[122,58,314,142],"c":"force3","w":2,"parte":"f"},{"t":"circle","p":[122,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[139.0,40.0],[138.9,38.5],[138.7,37.0],[138.4,35.6],[138.0,34.2],[137.4,32.8],[136.7,31.5],[135.9,30.2],[135.0,29.1],[134.0,28.0],[132.9,27.0],[131.8,26.1],[130.5,25.3],[129.2,24.6],[127.8,24.0],[126.4,23.6],[125.0,23.3],[123.5,23.1],[122.0,23.0],[120.5,23.1],[119.0,23.3],[117.6,23.6],[116.2,24.0],[114.8,24.6],[113.5,25.3],[112.2,26.1],[111.1,27.0],[110.0,28.0],[109.0,29.1],[108.1,30.2],[107.3,31.5],[106.6,32.8],[106.0,34.2],[105.6,35.6],[105.3,37.0],[105.1,38.5],[105.0,40.0],[105.1,41.5],[105.3,43.0],[105.6,44.4],[106.0,45.8],[106.6,47.2],[107.3,48.5],[108.1,49.8],[109.0,50.9],[110.0,52.0],[111.1,53.0],[112.2,53.9],[113.5,54.7],[114.8,55.4],[116.2,56.0],[117.6,56.4],[119.0,56.7],[120.5,56.9],[122.0,57.0],[123.5,56.9],[125.0,56.7],[126.4,56.4],[127.8,56.0],[129.2,55.4],[130.5,54.7],[131.8,53.9],[132.9,53.0],[134.0,52.0],[135.0,50.9],[135.9,49.8],[136.7,48.5],[137.4,47.2],[138.0,45.8],[138.4,44.4],[138.7,43.0],[138.9,41.5],[139.0,40.0]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[122,45.5],"s":"2","c":"force3","size":16,"parte":"a"},{"t":"arrow","p":[166,58,80,142],"c":"force","w":2,"parte":"f"},{"t":"circle","p":[166,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[183.0,40.0],[182.9,38.5],[182.7,37.0],[182.4,35.6],[182.0,34.2],[181.4,32.8],[180.7,31.5],[179.9,30.2],[179.0,29.1],[178.0,28.0],[176.9,27.0],[175.8,26.1],[174.5,25.3],[173.2,24.6],[171.8,24.0],[170.4,23.6],[169.0,23.3],[167.5,23.1],[166.0,23.0],[164.5,23.1],[163.0,23.3],[161.6,23.6],[160.2,24.0],[158.8,24.6],[157.5,25.3],[156.2,26.1],[155.1,27.0],[154.0,28.0],[153.0,29.1],[152.1,30.2],[151.3,31.5],[150.6,32.8],[150.0,34.2],[149.6,35.6],[149.3,37.0],[149.1,38.5],[149.0,40.0],[149.1,41.5],[149.3,43.0],[149.6,44.4],[150.0,45.8],[150.6,47.2],[151.3,48.5],[152.1,49.8],[153.0,50.9],[154.0,52.0],[155.1,53.0],[156.2,53.9],[157.5,54.7],[158.8,55.4],[160.2,56.0],[161.6,56.4],[163.0,56.7],[164.5,56.9],[166.0,57.0],[167.5,56.9],[169.0,56.7],[170.4,56.4],[171.8,56.0],[173.2,55.4],[174.5,54.7],[175.8,53.9],[176.9,53.0],[178.0,52.0],[179.0,50.9],[179.9,49.8],[180.7,48.5],[181.4,47.2],[182.0,45.8],[182.4,44.4],[182.7,43.0],[182.9,41.5],[183.0,40.0]],"close":true,"c":"force","w":2.2,"parte":"a"},{"t":"text","p":[166,45.5],"s":"3","c":"force","size":16,"parte":"a"},{"t":"arrow","p":[210,58,210,142],"c":"force2","w":2,"parte":"f"},{"t":"circle","p":[210,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[227.0,40.0],[226.9,38.5],[226.7,37.0],[226.4,35.6],[226.0,34.2],[225.4,32.8],[224.7,31.5],[223.9,30.2],[223.0,29.1],[222.0,28.0],[220.9,27.0],[219.8,26.1],[218.5,25.3],[217.2,24.6],[215.8,24.0],[214.4,23.6],[213.0,23.3],[211.5,23.1],[210.0,23.0],[208.5,23.1],[207.0,23.3],[205.6,23.6],[204.2,24.0],[202.8,24.6],[201.5,25.3],[200.2,26.1],[199.1,27.0],[198.0,28.0],[197.0,29.1],[196.1,30.2],[195.3,31.5],[194.6,32.8],[194.0,34.2],[193.6,35.6],[193.3,37.0],[193.1,38.5],[193.0,40.0],[193.1,41.5],[193.3,43.0],[193.6,44.4],[194.0,45.8],[194.6,47.2],[195.3,48.5],[196.1,49.8],[197.0,50.9],[198.0,52.0],[199.1,53.0],[200.2,53.9],[201.5,54.7],[202.8,55.4],[204.2,56.0],[205.6,56.4],[207.0,56.7],[208.5,56.9],[210.0,57.0],[211.5,56.9],[213.0,56.7],[214.4,56.4],[215.8,56.0],[217.2,55.4],[218.5,54.7],[219.8,53.9],[220.9,53.0],[222.0,52.0],[223.0,50.9],[223.9,49.8],[224.7,48.5],[225.4,47.2],[226.0,45.8],[226.4,44.4],[226.7,43.0],[226.9,41.5],[227.0,40.0]],"close":true,"c":"force2","w":2.2,"parte":"a"},{"t":"text","p":[210,45.5],"s":"4","c":"force2","size":16,"parte":"a"},{"t":"arrow","p":[254,58,340,142],"c":"force3","w":2,"parte":"f"},{"t":"circle","p":[254,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[271.0,40.0],[270.9,38.5],[270.7,37.0],[270.4,35.6],[270.0,34.2],[269.4,32.8],[268.7,31.5],[267.9,30.2],[267.0,29.1],[266.0,28.0],[264.9,27.0],[263.8,26.1],[262.5,25.3],[261.2,24.6],[259.8,24.0],[258.4,23.6],[257.0,23.3],[255.5,23.1],[254.0,23.0],[252.5,23.1],[251.0,23.3],[249.6,23.6],[248.2,24.0],[246.8,24.6],[245.5,25.3],[244.2,26.1],[243.1,27.0],[242.0,28.0],[241.0,29.1],[240.1,30.2],[239.3,31.5],[238.6,32.8],[238.0,34.2],[237.6,35.6],[237.3,37.0],[237.1,38.5],[237.0,40.0],[237.1,41.5],[237.3,43.0],[237.6,44.4],[238.0,45.8],[238.6,47.2],[239.3,48.5],[240.1,49.8],[241.0,50.9],[242.0,52.0],[243.1,53.0],[244.2,53.9],[245.5,54.7],[246.8,55.4],[248.2,56.0],[249.6,56.4],[251.0,56.7],[252.5,56.9],[254.0,57.0],[255.5,56.9],[257.0,56.7],[258.4,56.4],[259.8,56.0],[261.2,55.4],[262.5,54.7],[263.8,53.9],[264.9,53.0],[266.0,52.0],[267.0,50.9],[267.9,49.8],[268.7,48.5],[269.4,47.2],[270.0,45.8],[270.4,44.4],[270.7,43.0],[270.9,41.5],[271.0,40.0]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[254,45.5],"s":"5","c":"force3","size":16,"parte":"a"},{"t":"arrow","p":[298,58,106,142],"c":"force","w":2,"parte":"f"},{"t":"circle","p":[298,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[315.0,40.0],[314.9,38.5],[314.7,37.0],[314.4,35.6],[314.0,34.2],[313.4,32.8],[312.7,31.5],[311.9,30.2],[311.0,29.1],[310.0,28.0],[308.9,27.0],[307.8,26.1],[306.5,25.3],[305.2,24.6],[303.8,24.0],[302.4,23.6],[301.0,23.3],[299.5,23.1],[298.0,23.0],[296.5,23.1],[295.0,23.3],[293.6,23.6],[292.2,24.0],[290.8,24.6],[289.5,25.3],[288.2,26.1],[287.1,27.0],[286.0,28.0],[285.0,29.1],[284.1,30.2],[283.3,31.5],[282.6,32.8],[282.0,34.2],[281.6,35.6],[281.3,37.0],[281.1,38.5],[281.0,40.0],[281.1,41.5],[281.3,43.0],[281.6,44.4],[282.0,45.8],[282.6,47.2],[283.3,48.5],[284.1,49.8],[285.0,50.9],[286.0,52.0],[287.1,53.0],[288.2,53.9],[289.5,54.7],[290.8,55.4],[292.2,56.0],[293.6,56.4],[295.0,56.7],[296.5,56.9],[298.0,57.0],[299.5,56.9],[301.0,56.7],[302.4,56.4],[303.8,56.0],[305.2,55.4],[306.5,54.7],[307.8,53.9],[308.9,53.0],[310.0,52.0],[311.0,50.9],[311.9,49.8],[312.7,48.5],[313.4,47.2],[314.0,45.8],[314.4,44.4],[314.7,43.0],[314.9,41.5],[315.0,40.0]],"close":true,"c":"force","w":2.2,"parte":"a"},{"t":"text","p":[298,45.5],"s":"6","c":"force","size":16,"parte":"a"},{"t":"arrow","p":[342,58,236,142],"c":"force2","w":2,"parte":"f"},{"t":"circle","p":[342,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[359.0,40.0],[358.9,38.5],[358.7,37.0],[358.4,35.6],[358.0,34.2],[357.4,32.8],[356.7,31.5],[355.9,30.2],[355.0,29.1],[354.0,28.0],[352.9,27.0],[351.8,26.1],[350.5,25.3],[349.2,24.6],[347.8,24.0],[346.4,23.6],[345.0,23.3],[343.5,23.1],[342.0,23.0],[340.5,23.1],[339.0,23.3],[337.6,23.6],[336.2,24.0],[334.8,24.6],[333.5,25.3],[332.2,26.1],[331.1,27.0],[330.0,28.0],[329.0,29.1],[328.1,30.2],[327.3,31.5],[326.6,32.8],[326.0,34.2],[325.6,35.6],[325.3,37.0],[325.1,38.5],[325.0,40.0],[325.1,41.5],[325.3,43.0],[325.6,44.4],[326.0,45.8],[326.6,47.2],[327.3,48.5],[328.1,49.8],[329.0,50.9],[330.0,52.0],[331.1,53.0],[332.2,53.9],[333.5,54.7],[334.8,55.4],[336.2,56.0],[337.6,56.4],[339.0,56.7],[340.5,56.9],[342.0,57.0],[343.5,56.9],[345.0,56.7],[346.4,56.4],[347.8,56.0],[349.2,55.4],[350.5,54.7],[351.8,53.9],[352.9,53.0],[354.0,52.0],[355.0,50.9],[355.9,49.8],[356.7,48.5],[357.4,47.2],[358.0,45.8],[358.4,44.4],[358.7,43.0],[358.9,41.5],[359.0,40.0]],"close":true,"c":"force2","w":2.2,"parte":"a"},{"t":"text","p":[342,45.5],"s":"7","c":"force2","size":16,"parte":"a"},{"t":"arrow","p":[386,58,366,142],"c":"force3","w":2,"parte":"f"},{"t":"circle","p":[386,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[403.0,40.0],[402.9,38.5],[402.7,37.0],[402.4,35.6],[402.0,34.2],[401.4,32.8],[400.7,31.5],[399.9,30.2],[399.0,29.1],[398.0,28.0],[396.9,27.0],[395.8,26.1],[394.5,25.3],[393.2,24.6],[391.8,24.0],[390.4,23.6],[389.0,23.3],[387.5,23.1],[386.0,23.0],[384.5,23.1],[383.0,23.3],[381.6,23.6],[380.2,24.0],[378.8,24.6],[377.5,25.3],[376.2,26.1],[375.1,27.0],[374.0,28.0],[373.0,29.1],[372.1,30.2],[371.3,31.5],[370.6,32.8],[370.0,34.2],[369.6,35.6],[369.3,37.0],[369.1,38.5],[369.0,40.0],[369.1,41.5],[369.3,43.0],[369.6,44.4],[370.0,45.8],[370.6,47.2],[371.3,48.5],[372.1,49.8],[373.0,50.9],[374.0,52.0],[375.1,53.0],[376.2,53.9],[377.5,54.7],[378.8,55.4],[380.2,56.0],[381.6,56.4],[383.0,56.7],[384.5,56.9],[386.0,57.0],[387.5,56.9],[389.0,56.7],[390.4,56.4],[391.8,56.0],[393.2,55.4],[394.5,54.7],[395.8,53.9],[396.9,53.0],[398.0,52.0],[399.0,50.9],[399.9,49.8],[400.7,48.5],[401.4,47.2],[402.0,45.8],[402.4,44.4],[402.7,43.0],[402.9,41.5],[403.0,40.0]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[386,45.5],"s":"8","c":"force3","size":16,"parte":"a"},{"t":"poly","pts":[[28,146],[132,146],[132,192],[28,192]],"close":true,"c":"force","w":2.6,"parte":"q"},{"t":"text","p":[80,175],"s":"0  3  6","c":"force","size":18,"parte":"q"},{"t":"text","p":[80,216],"s":"resto 0","c":"force","size":15,"parte":"q"},{"t":"poly","pts":[[158,146],[262,146],[262,192],[158,192]],"close":true,"c":"force2","w":2.6,"parte":"q"},{"t":"text","p":[210,175],"s":"1  4  7","c":"force2","size":18,"parte":"q"},{"t":"text","p":[210,216],"s":"resto 1","c":"force2","size":15,"parte":"q"},{"t":"poly","pts":[[288,146],[392,146],[392,192],[288,192]],"close":true,"c":"force3","w":2.6,"parte":"q"},{"t":"text","p":[340,175],"s":"2  5  8","c":"force3","size":18,"parte":"q"},{"t":"text","p":[340,216],"s":"resto 2","c":"force3","size":15,"parte":"q"}]}
---
$$\parte{a}{A}\;\xrightarrow{\;\parte{f}{f}\;}\;\parte{q}{A/{\sim}}\qquad a\sim b\iff f(a)=f(b)$$

[a] $A$ : i numeri da $0$ a $8$, ciascuno con la sua freccia
[f] $f$ : la funzione che prende il resto nella divisione per $3$
[q] $A/{\sim}$ : le tre classi: chi finisce nella stessa casella è equivalente
:::

Una **funzione** $f:A\to B$ è una relazione in cui ogni $a\in A$ ha **un solo** $b\in B$, che si scrive $f(a)$. Conviene guardare la stessa cosa dal lato dell'arrivo.

::: definizione Iniettiva, suriettiva, biunivoca
$f$ è **iniettiva** se su ogni $b$ arriva al più una freccia: $f(a)=f(a')\to a=a'$. È **suriettiva** se su ogni $b$ ne arriva almeno una. È **biunivoca** se ne arriva esattamente una; allora esiste l'**inversa** $f^{-1}:B\to A$, che percorre le frecce al contrario.
:::

::: laboratorio relazioni
{"vista":"funzione","scelte":[{"nome":"due frecce si incontrano","righe":["100","001","001"],"x":["a","b","c"],"y":["1","2","3"]},{"nome":"biunivoca","righe":["010","001","100"],"x":["a","b","c"],"y":["1","2","3"]},{"nome":"quattro in tre caselle","righe":["100","010","001","010"],"x":["a","b","c","d"],"y":["1","2","3"]},{"nome":"tre in quattro caselle","righe":["1000","0100","0001"],"x":["a","b","c"],"y":["1","2","3","4"]}]}
---
Nel terzo esempio prova a rendere la funzione iniettiva; nel quarto prova a renderla suriettiva. Perché è impossibile? Nel primo, sposta una freccia sola per ottenere una corrispondenza biunivoca.
:::

Fra insiemi finiti le frecce contano gli elementi. Una funzione iniettiva da $A$ a $B$ esiste soltanto se $|A|\le|B|$; una suriettiva, con $A$ non vuoto, soltanto se $|A|\ge|B|$. La prima osservazione, letta al contrario, è il **principio dei cassetti**: se gli oggetti sono più dei cassetti, in uno ce ne sono almeno due. Se $|A|=|B|$, iniettiva e suriettiva sono la stessa cosa. Nel mondo infinito questa coincidenza si rompe, ed è il tema della prossima lezione.

::: approfondimento Frazioni come classi di equivalenza
Che cos'è un mezzo? $\tfrac12$, $\tfrac24$ e $\tfrac{50}{100}$ sono scritture diverse, e nessuna ha diritto al titolo più delle altre. La matematica risponde così: si prendono tutte le coppie $(a,b)$ di interi con $b\neq0$, si dichiara $(a,b)\sim(c,d)$ quando $ad=bc$, e si chiama **numero razionale** una classe intera. Un mezzo è l'insieme di tutte le sue scritture. Per sommare due classi si sceglie una scrittura di ciascuna, si fa il conto, e si prende la classe del risultato. A questo punto c'è un controllo da fare, il più importante: cambiando le scritture scelte, il risultato deve cadere nella stessa classe. Si dice che l'operazione è **ben definita**. Un esempio che fallisce: «sommare sopra e sotto», cioè $\tfrac ab\star\tfrac cd=\tfrac{a+c}{b+d}$, dà $\tfrac12\star\tfrac13=\tfrac25$ e $\tfrac24\star\tfrac13=\tfrac37$. Stessi numeri in entrata, uscite diverse: è un'operazione sulle scritture, e i numeri le sfuggono.
:::

## Le dimostrazioni {#dimostrazione}

**Le classi formano una partizione.** Per la riflessività $a\in[a]$, quindi le classi coprono $A$. Supponiamo che $[a]$ e $[b]$ abbiano un elemento comune $x$: $x\sim a$ e $x\sim b$. Per simmetria $a\sim x$, e per transitività $a\sim b$. Allora ogni $y\sim a$ soddisfa anche $y\sim b$, e viceversa: $[a]=[b]$. Due classi o sono disgiunte o coincidono. $\square$

**Il ritorno.** Data una partizione, sia $a\sim b$ quando stanno nella stessa parte. Ogni elemento sta con se stesso; se $a$ sta con $b$, $b$ sta con $a$; se $a$ sta con $b$ e $b$ con $c$, i tre sono nella stessa parte, perché $b$ ne ha una sola. $\square$

**Finiti e con lo stesso numero.** Sia $|A|=|B|=n$ e $f$ iniettiva. Le immagini sono $n$ elementi distinti di $B$, che ne ha $n$: sono tutti, e $f$ è suriettiva. Viceversa, se $f$ è suriettiva e due elementi avessero la stessa immagine, le immagini sarebbero al più $n-1$. Assurdo. $\square$

## Esempi svolti {#esempi}

::: esempio Proprietà di quattro relazioni
Sugli interi: $a\le b$; $a-b$ è pari; $a\cdot b>0$; $|a-b|\le1$.

**$a\le b$.** Riflessiva, transitiva, antisimmetrica: un ordine.

**$a-b$ pari.** Equivalenza con due classi, pari e dispari. Transitiva perché $(a-b)+(b-c)=a-c$.

**$a\cdot b>0$.** Simmetrica e transitiva; cade la riflessività, per colpa dello $0$ soltanto. Tolto lo $0$, è un'equivalenza: positivi e negativi.

**$|a-b|\le1$.** Riflessiva e simmetrica. $1$ è legato a $2$, $2$ a $3$, e $1$ dista $2$ da $3$: manca la transitività.
:::

::: esempio Dipendenza da dominio e codominio
$f(x)=x^2$, considerata su insiemi diversi.

**Da $\mathbb R$ a $\mathbb R$.** Né iniettiva, $f(2)=f(-2)$, né suriettiva: i negativi restano scoperti.

**Da $[0,\infty)$ a $[0,\infty)$.** Biunivoca, con inversa $\sqrt y$.

**La morale.** Partenza e arrivo fanno parte della funzione. Cambiarli cambia le risposte, con la stessa formula.
:::

::: esempio Collisioni di una funzione di impronta
Un programma calcola per ogni file un'impronta di $256$ bit. Può essere iniettiva?

**Contare.** Le impronte sono $2^{256}$, i file possibili senza limite. Per il principio dei cassetti esistono file diversi con la stessa impronta.

**Perché funziona lo stesso.** Trovarne due richiede, per una buona funzione, un numero di tentativi dell'ordine di $2^{128}$: nessuno ci è mai riuscito.

**La lezione.** La logica dice che la collisione esiste. La sicurezza sta nel costo di trovarla, che è un'altra questione.
:::

Il programma prende i legami fra le schede e unisce i gruppi un legame alla volta, invece di calcolare tutta la chiusura.

```python Dai legami alle classi
def classi(elementi, legami):
    capo = {x: x for x in elementi}

    def trova(x):
        while capo[x] != x:
            x = capo[x]
        return x

    for a, b in legami:
        capo[trova(a)] = trova(b)
    gruppi = {}
    for x in elementi:
        gruppi.setdefault(trova(x), []).append(x)
    return sorted(gruppi.values())

print(classi(range(1, 6), [(1, 2), (2, 3), (4, 5)]))
print(classi(range(12), [(n, (n + 4) % 12) for n in range(12)]))
>>> uscita
[[1, 2, 3], [4, 5]]
[[0, 4, 8], [1, 5, 9], [2, 6, 10], [3, 7, 11]]
```

Ogni gruppo ha un capo, e unire due gruppi significa far puntare un capo all'altro. Nella seconda riga ogni ora è legata a quella che viene quattro ore dopo: le dodici ore si dividono in quattro classi da tre.

## Gli errori tipici {#errori}

::: errore Riflessività dedotta da simmetria e transitività
«Se $a\,R\,b$, per simmetria $b\,R\,a$, per transitività $a\,R\,a$.» Il passaggio richiede che un $b$ legato ad $a$ esista. Un elemento isolato può restare fuori anche da se stesso, come lo $0$ in $a\cdot b>0$.
:::

::: errore Antisimmetria scambiata per assenza di simmetria
L'uguaglianza ha tutte e due le proprietà. Una relazione con una coppia reciproca e una a senso unico le ha perse entrambe.
:::

::: errore Funzione confusa con iniettività
«Ogni $x$ ha un solo $y$» è la definizione di funzione; «ogni $y$ ha al più un $x$» è l'iniettività. L'inversa esiste quando la relazione rovesciata è a sua volta una funzione.
:::

## Esercizi {#esercizi}

::: esercizio Proprietà lette da una tabella [base]
Su $\{1,2,3\}$ sia $R=\{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3)\}$. Quali proprietà ha? Quali coppie aggiungere per farne un'equivalenza?
>>> soluzione
**Le proprietà.** Riflessiva. Per la simmetria manca $(3,2)$. Per la transitività, da $(1,2)$ e $(2,3)$, manca $(1,3)$. L'antisimmetria cade su $(1,2)$ e $(2,1)$.
---
**La chiusura.** Si aggiungono $(3,2)$, $(1,3)$ e $(3,1)$: sono tutte le coppie, e la classe è una sola.
:::

::: esercizio Classificazione di funzioni fra interi [base]
Di' se sono iniettive, suriettive o biunivoche da $\mathbb Z$ a $\mathbb Z$: $n\mapsto n+3$; $n\mapsto 2n$; $n\mapsto\lfloor n/2\rfloor$ (la parte intera).
>>> soluzione
**$n+3$.** Biunivoca, con inversa $n-3$.
---
**$2n$.** Iniettiva; i dispari restano scoperti.
---
**$\lfloor n/2\rfloor$.** Suriettiva, perché $k$ è raggiunto da $2k$; anche $2k+1$ ci arriva, quindi l'iniettività manca.
:::

::: esercizio Direzione come classe di rette parallele [medio]
Fra le rette del piano, «avere la stessa direzione» è un'equivalenza? E «essere perpendicolari»? Descrivi le classi.
>>> soluzione
**La stessa direzione.** Sì. Una classe è un fascio di rette parallele, e corrisponde a un angolo in $[0,\pi)$: il quoziente si può pensare come l'insieme delle direzioni.
---
**Perpendicolari.** Soltanto simmetrica. Nessuna retta è perpendicolare a se stessa, e due perpendicolari a una terza sono parallele.
:::

::: esercizio Numero di relazioni di equivalenza [medio]
Quante relazioni di equivalenza esistono su un insieme di $3$ elementi? E su uno di $4$?
>>> soluzione
**Si contano le partizioni.** Con $3$: una parte sola, $1$ modo; una coppia e un singolo, $3$ modi; tre singoli, $1$. In tutto $5$.
---
**Con $4$.** Tutti insieme $1$; tre e uno $4$; due coppie $3$; una coppia e due singoli $6$; quattro singoli $1$. In tutto $15$.
---
**Il confronto.** Le relazioni su $4$ elementi sono $2^{16}=65\,536$: le equivalenze sono rarissime.
:::

::: esercizio Principio dei cassetti e divisibilità [avanzato]
Dimostra che fra $n+1$ numeri interi qualsiasi ce ne sono sempre due la cui differenza è divisibile per $n$.
>>> soluzione
**I cassetti.** La funzione $f(a)=$ resto di $a$ diviso $n$ ha $n$ valori possibili, da $0$ a $n-1$.
---
**Gli oggetti.** I numeri sono $n+1$, più dei cassetti: $f$ manca di iniettività su di essi, e due numeri $a,b$ hanno lo stesso resto $r$.
---
**La conclusione.** $a=nh+r$ e $b=nk+r$, quindi $a-b=n(h-k)$. $\square$
:::

## Hai capito? {#domande}

::: domanda Proprietà mancante di una relazione
«$x$ e $y$ hanno almeno un genitore in comune.» Fra le persone, perché manca di essere un'equivalenza?
( ) Manca la riflessività. | Ognuno ha i propri genitori in comune con se stesso.
( ) Manca la simmetria. | Avere qualcosa in comune è reciproco.
(x) Manca la transitività. | Un fratellastro per parte di madre e uno per parte di padre possono essere estranei fra loro.
:::

::: domanda Funzioni fra insiemi finiti equipotenti
Una funzione da un insieme di $5$ elementi a uno di $5$ è suriettiva. Allora:
(x) È anche iniettiva. | Con lo stesso numero finito di elementi le due cose coincidono.
( ) Può raggiungere uno stesso elemento due volte. | Le frecce sono cinque: una sprecata lascerebbe scoperto qualcuno.
( ) Serve la formula per saperlo. | Basta contare.
:::

::: domanda Cardinalità delle classi
Su un insieme con $12$ elementi c'è un'equivalenza, e una classe ha $5$ elementi. Che cosa è certo?
( ) Tutte le classi hanno $5$ elementi. | Le classi possono avere grandezze diverse, e $12$ è privo del fattore $5$.
( ) Le classi sono almeno tre. | Potrebbero essere due, da $5$ e da $7$.
(x) Le altre classi contengono in tutto $7$ elementi. | Le classi sono disgiunte e coprono l'insieme.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una relazione è un insieme di coppie, cioè una tabella di sì e no.
- Riflessiva, simmetrica, transitiva: è un'equivalenza, e divide in classi.
- Funzione: una freccia per ciascuno. Iniettiva, suriettiva, biunivoca si leggono all'arrivo.
- Più oggetti che cassetti: in uno ce ne sono almeno due.
:::

**Prima di questa lezione**: [Insiemi e operazioni](unit:insiemi-e-relazioni-1).

**Dopo questa lezione**: [Cardinalità degli insiemi infiniti](unit:insiemi-e-relazioni-3), [Aritmetica delle classi di resto](unit:aritmetica-modulare-1).

**Per approfondire**: P. Halmos, *Teoria elementare degli insiemi*, i capitoli da 6 a 8; K. Rosen, *Discrete Mathematics and Its Applications*.
