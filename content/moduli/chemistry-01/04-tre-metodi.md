---
id: m04
titolo: Tre metodi per un sasso
sottotitolo: La densità di un campione dell'affioramento misurata con il calibro, con il cilindro graduato e con la pesata idrostatica, e le incertezze di ciascun metodo
tipo: laboratorio
livello: applica
minuti: 40
luogo: minore:affioramento, sito:campo
concetti: misura della densità di solidi e liquidi; incertezza e cifre significative; propagazione dell'incertezza in un rapporto; principio di Archimede
fonti: JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement (GUM), BIPM, 2008; J. R. Taylor, An Introduction to Error Analysis, 2ª edizione, University Science Books, 1997, capitoli 2 e 3; Libro della galassia, capitolo «Materia, proprietà e densità», paragrafi «Misurare la densità» e «Quanto è affidabile una densità»
c-m: 73.6
c-a1: 3.02
c-a2: 2.98
c-a3: 3.05
c-v1: a1*a2*a3
c-r1: m/v1
c-u1: r1*sqrt(3*(0.02/3)^2+(0.1/m)^2)
c-v2: 77.5-50.0
c-uv2: sqrt(2)*0.5
c-r2: m/v2
c-u2: r2*sqrt((uv2/v2)^2+(0.1/m)^2)
c-ma: 46.1
c-loss: m-ma
c-v3: loss/0.9972
c-r3: m/loss*0.9972
c-u3: r3*sqrt((0.1/m)^2+(sqrt(2)*0.1/loss)^2)
c-p1: u1/r1*100
c-p2: u2/r2*100
c-p3: u3/r3*100
---
## La domanda {#domanda}

Pietro Lanzi ha portato in laboratorio un frammento grigio staccato dall'affioramento più vicino a {{colonia}}. Sostiene che si tratta della stessa roccia del filone che la colonia sfrutta più a valle, e vuole saperlo senza aspettare l'analisi chimica. Tomás Echeverría gli propone una prova rapida: misurare la densità del frammento con tre metodi diversi e vedere se i risultati concordano fra loro e con la densità della roccia del filone, che il registro della miniera fissa a 2,67 grammi per centimetro cubo con un'incertezza di 0,02.

La domanda precisa del laboratorio è quindi questa: con gli strumenti della colonia, quale metodo misura la densità del frammento con l'incertezza più piccola, e il risultato è compatibile con il valore del filone?

## Il materiale {#materiale}

Il frammento è stato squadrato con una sega da pietra in un parallelepipedo quasi cubico, con facce un po' irregolari. Il laboratorio dispone di:

- una bilancia con risoluzione di un decimo di grammo, tarata a {{colonia}} con masse campione;
- un calibro con risoluzione di cinque centesimi di millimetro, che sulle facce irregolari consente però misure ripetibili soltanto entro due decimi di millimetro;
- un cilindro graduato da 100 millilitri con tacche ogni millilitro;
- un filo sottile, un sostegno che permette di appendere il campione sotto il piatto della bilancia, e acqua distillata a {{Tc|0}} gradi, con densità 0,9972 grammi per millilitro.

La massa del campione in aria è di {{m|1}} grammi, con un'incertezza di un decimo di grammo.

## Primo metodo: il calibro {#calibro}

Le tre dimensioni misurate sono {{a1|2}}, {{a2|2}} e {{a3|2}} centimetri, ciascuna con un'incertezza di due centesimi di centimetro. Il volume è il prodotto, {{v1|2}} centimetri cubi, e la densità vale {{r1|3}} grammi per centimetro cubo.

Per stimare l'incertezza si usa la regola per i prodotti e i quozienti di grandezze indipendenti: le incertezze relative si sommano in quadratura,

$$\frac{u_\rho}{\rho} = \sqrt{\left(\frac{u_m}{m}\right)^2 + \left(\frac{u_{a_1}}{a_1}\right)^2 + \left(\frac{u_{a_2}}{a_2}\right)^2 + \left(\frac{u_{a_3}}{a_3}\right)^2} .$$

Ogni lato contribuisce con circa lo 0,67%, la massa con lo 0,14%. L'incertezza relativa sulla densità è di circa l'{{p1|1}}%, cioè {{u1|3}} grammi per centimetro cubo. Il contributo della massa è trascurabile: in questo metodo conta la geometria. C'è poi un errore sistematico che la formula non vede, perché le facce irregolari rendono il campione diverso da un parallelepipedo perfetto; il volume vero è di solito un po' minore di quello calcolato dai lati massimi, e la densità vera un po' maggiore.

## Secondo metodo: il cilindro graduato {#cilindro}

Il cilindro contiene 50,0 millilitri d'acqua. Immerso il campione, il livello sale a 77,5 millilitri. Il volume del campione è di {{v2|1}} millilitri e la densità vale {{r2|3}} grammi per centimetro cubo.

Ogni lettura del menisco ha un'incertezza di circa mezzo millilitro, metà della distanza fra due tacche. Il volume è la differenza di due letture, e per una differenza si sommano in quadratura le incertezze assolute: $u_V = \sqrt{0{,}5^2 + 0{,}5^2} \approx {{uv2|2}}$ millilitri. L'incertezza relativa sulla densità sale a circa il {{p2|1}}%, cioè {{u2|3}} grammi per centimetro cubo. Il metodo è rapido e funziona con qualunque forma, ma le tacche del cilindro sono troppo distanti per un campione così piccolo: lo stesso errore di lettura pesa di meno su un campione grande, che sposta molta più acqua.

## Terzo metodo: la pesata idrostatica {#idrostatica}

Il campione viene appeso con il filo sotto il piatto della bilancia e immerso in un bicchiere d'acqua, senza toccare il fondo né le pareti. La bilancia indica {{ma|1}} grammi: la differenza rispetto alla pesata in aria, {{loss|1}} grammi, è la massa dell'acqua spostata. Il volume del campione è quindi {{v3|2}} centimetri cubi, e la densità

$$\rho = \frac{m}{m - m_{\mathrm{imm}}}\,\rho_{\mathrm{acqua}} \approx {{r3|3}}\un{g/cm^3} .$$

Le due pesate hanno ciascuna un'incertezza di un decimo di grammo. La perdita di peso, differenza di due pesate, ha un'incertezza di circa 0,14 grammi, e l'incertezza relativa sulla densità risulta di circa lo {{p3|1}}%, cioè {{u3|3}} grammi per centimetro cubo. È il metodo più preciso dei tre, perché la bilancia misura le masse con un'incertezza relativa molto più piccola di quella con cui il calibro misura i lati o il cilindro i volumi.

Tre precauzioni rendono la pesata affidabile. Il filo deve essere sottile, perché anche il suo volume immerso riceve una spinta. Le bolle d'aria che restano attaccate alla superficie del sasso vanno staccate con un pennello, perché aumentano il volume apparente. Le rocce porose assorbono acqua per qualche minuto dopo l'immersione: la lettura va presa quando si è stabilizzata.

::: figura libro-archimede
{"w":640,"h":290,"items":[{"t":"line","p":[150,20,150,40],"c":"ax","w":2},{"t":"rect","p":[130,40,40,70],"c":"muted","r":4},{"t":"line","p":[150,110,150,150],"c":"ax","w":1.6},{"t":"text","p":[180,80],"s":"152,4 g","c":"force","size":13,"a":"start"},{"t":"rect","p":[128,150,44,36],"c":"force","r":3},{"t":"text","p":[150,250],"s":"in aria","c":"ax","size":13},{"t":"line","p":[450,20,450,40],"c":"ax","w":2},{"t":"rect","p":[430,40,40,70],"c":"muted","r":4},{"t":"line","p":[450,110,450,150],"c":"ax","w":1.6},{"t":"text","p":[480,80],"s":"122,0 g","c":"force","size":13,"a":"start"},{"t":"rect","p":[428,150,44,36],"c":"force","r":3},{"t":"text","p":[450,250],"s":"immerso in acqua","c":"ax","size":13},{"t":"poly","pts":[[370,130],[370,232],[530,232],[530,130]],"c":"ax","w":2},{"t":"rect","p":[372,140,156,90],"c":"body","r":0},{"t":"rect","p":[428,150,44,36],"c":"force","r":3},{"t":"arrow","p":[495,205,495,165],"c":"force3","w":2,"head":8},{"t":"text","p":[502,190],"s":"spinta","c":"force3","size":12,"a":"start"},{"t":"text","p":[320,276],"s":"perdita apparente di massa: 30,4 g, cioè il volume del campione in cm³ (per ρ dell'acqua ≈ 1)","c":"muted","size":11}]}
---
La pesata idrostatica del campione di roccia del laboratorio. Immerso in acqua, il campione riceve una spinta verso l'alto, e la bilancia indica una massa apparente minore; la differenza fra le due letture è la massa dell'acqua spostata.
:::

## Il confronto {#confronto}

| Metodo | Densità (g/cm³) | Incertezza (g/cm³) | Incertezza relativa |
|---|---:|---:|---:|
| Calibro | {{r1|3}} | {{u1|3}} | {{p1|1}}% |
| Cilindro | {{r2|3}} | {{u2|3}} | {{p2|1}}% |
| Pesata idrostatica | {{r3|3}} | {{u3|3}} | {{p3|1}}% |

I tre risultati concordano entro le rispettive incertezze: gli intervalli si sovrappongono tutti. La pesata idrostatica dà il valore più preciso, e il suo intervallo, da {{r3|3}} meno {{u3|3}} a {{r3|3}} più {{u3|3}}, si sovrappone a quello della roccia del filone, da 2,65 a 2,69. La misura è quindi compatibile con l'ipotesi di Pietro. Una misura compatibile resta lontana da una dimostrazione, perché molte rocce diverse hanno densità fra 2,6 e 2,7, dal granito al calcare compatto. La densità esclude alcune ipotesi, per esempio una roccia ricca di minerali di ferro, ma per identificare la roccia servono altre prove.

Il risultato si scrive con un numero di cifre adeguato all'incertezza. Con un'incertezza di circa un centesimo, la densità della pesata idrostatica si scrive con tre cifre significative, cioè con due decimali; scriverne quattro darebbe un'impressione di precisione che la misura non ha.

## Domande di controllo {#controllo}

::: esercizio Un campione più grande [medio]
Con un campione dieci volte più voluminoso, il metodo del cilindro diventerebbe più preciso del calibro? Ragiona sulle incertezze relative.
>>> soluzione
L'incertezza assoluta sul volume misurato con il cilindro resta di circa 0,7 millilitri, mentre il volume diventa dieci volte maggiore: l'incertezza relativa scende da circa il 2,6% a circa lo 0,26%, purché il campione entri in un cilindro con tacche dello stesso passo. Con il calibro l'incertezza relativa di ogni lato scende soltanto di un fattore pari alla crescita del lato, cioè circa 2,15. Con un campione grande il cilindro diventa quindi competitivo. Chi risponde che l'incertezza resta uguale perché lo strumento è lo stesso confonde l'incertezza assoluta con quella relativa.
:::

::: esercizio Una bolla dimenticata [base]
Durante la pesata idrostatica una bolla d'aria di 0,2 centimetri cubi resta attaccata al sasso. Il valore della densità risulta più grande o più piccolo di quello vero? Di quanto, circa?
>>> soluzione
La bolla aumenta il volume immerso, quindi la spinta e la perdita di peso apparente crescono di circa 0,2 grammi. Il volume calcolato cresce di circa lo 0,7% e la densità risulta più piccola di circa lo 0,7%, cioè di circa 0,02 grammi per centimetro cubo, più dell'incertezza stimata. È un errore sistematico, che la ripetizione della misura non rivela.
:::
