---
id: m03
titolo: La soglia d'errore e la catastrofe
sottotitolo: Dal numero di mutazioni per genoma al limite di lunghezza
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: soglia d'errore; catastrofe d'errore; tasso di mutazione; regolarità di Drake; mutazione vantaggiosa
fonti: M. Eigen, Naturwissenschaften 58, 465 (1971); J. J. Bull et al., PLoS Computational Biology 3, e225 (2007); Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezioni La soglia d'errore e Il paradosso di Eigen
c-gr: g/9.81
---

La stessa stanza di analisi ospita la seconda tavola, quella che Siv Hovland chiama la tavola del limite, e questo modulo ne ricava le righe una per una.

## Il bilancio {#bilancio}

Si consideri una popolazione in cui una sequenza funzionale si moltiplica $\sigma$ volte più delle varianti difettose.

La frazione di copie prive di mutazioni, con tasso $\mu$ per nucleotide e lunghezza $L$, vale

$$Q = (1-\mu)^L \simeq \mathrm e^{-\mu L}$$

La sequenza funzionale si mantiene nella popolazione quando il prodotto fra vantaggio e frazione esatta supera uno.

$$\sigma Q > 1 \quad \Longrightarrow \quad \sigma\,\mathrm e^{-\mu L} > 1$$

Prendendo il logaritmo:

::: legge Soglia d'errore
$$\mu L < \ln\sigma \qquad \text{cioè} \qquad L < \frac{\ln\sigma}{\mu}$$
La lunghezza massima conservabile cresce come il logaritmo del vantaggio selettivo e come l'inverso del tasso di mutazione.
:::

::: figura libro-quasispecie
{"w":800,"h":285,"items":[{"t":"axes","o":[80,250],"x":[690,"errori medi per copia μL"],"y":[240,"frazione di sequenze maestre"],"sx":160,"sy":220,"xt":[[0,"0"],[0.5,"0,5"],[1,"1"],[1.5,"1,5"],[2,"2"],[2.5,"2,5"],[3,"3"]],"yt":[[0,"0"],[0.2,"0,2"],[0.4,"0,4"],[0.6,"0,6"],[0.8,"0,8"],[1.0,"1,0"]]},{"t":"plot","o":[80,250],"sx":160,"sy":220,"pts":[[0.0,1.0],[0.01,0.9889443],[0.02,0.9779985],[0.03,0.9671617],[0.04,0.9564327],[0.05,0.9458105],[0.06,0.9352939],[0.07,0.924882],[0.08,0.9145737],[0.09,0.904368],[0.1,0.8942638],[0.11,0.8842602],[0.12,0.874356],[0.13,0.8645505],[0.14,0.8548425],[0.15,0.8452311],[0.16,0.8357153],[0.17,0.8262942],[0.18,0.8169669],[0.19,0.8077324],[0.2,0.7985897],[0.21,0.7895381],[0.22,0.7805764],[0.23,0.771704],[0.24,0.7629198],[0.25,0.7542231],[0.26,0.7456129],[0.27,0.7370883],[0.28,0.7286486],[0.29,0.7202929],[0.3,0.7120202],[0.31,0.70383],[0.32,0.6957212],[0.33,0.687693],[0.34,0.6797448],[0.35,0.6718757],[0.36,0.6640848],[0.37,0.6563715],[0.38,0.6487349],[0.39,0.6411743],[0.4,0.6336889],[0.41,0.6262781],[0.42,0.6189409],[0.43,0.6116768],[0.44,0.6044849],[0.45,0.5973646],[0.46,0.5903152],[0.47,0.5833359],[0.48,0.576426],[0.49,0.5695849],[0.5,0.5628118],[0.51,0.5561062],[0.52,0.5494673],[0.53,0.5428944],[0.54,0.5363869],[0.55,0.5299442],[0.56,0.5235656],[0.57,0.5172505],[0.58,0.5109982],[0.59,0.5048081],[0.6,0.4986796],[0.61,0.4926121],[0.62,0.4866049],[0.63,0.4806576],[0.64,0.4747694],[0.65,0.4689398],[0.66,0.4631681],[0.67,0.457454],[0.68,0.4517967],[0.69,0.4461956],[0.7,0.4406503],[0.71,0.4351602],[0.72,0.4297247],[0.73,0.4243433],[0.74,0.4190155],[0.75,0.4137406],[0.76,0.4085183],[0.77,0.4033479],[0.78,0.3982289],[0.79,0.3931609],[0.8,0.3881433],[0.81,0.3831756],[0.82,0.3782574],[0.83,0.3733881],[0.84,0.3685672],[0.85,0.3637944],[0.86,0.359069],[0.87,0.3543906],[0.88,0.3497588],[0.89,0.3451731],[0.9,0.340633],[0.91,0.336138],[0.92,0.3316878],[0.93,0.3272819],[0.94,0.3229198],[0.95,0.3186011],[0.96,0.3143254],[0.97,0.3100923],[0.98,0.3059012],[0.99,0.3017519],[1.0,0.2976438],[1.01,0.2935766],[1.02,0.2895499],[1.03,0.2855633],[1.04,0.2816163],[1.05,0.2777086],[1.06,0.2738398],[1.07,0.2700095],[1.08,0.2662173],[1.09,0.2624628],[1.1,0.2587456],[1.11,0.2550655],[1.12,0.251422],[1.13,0.2478147],[1.14,0.2442434],[1.15,0.2407075],[1.16,0.2372069],[1.17,0.233741],[1.18,0.2303097],[1.19,0.2269125],[1.2,0.2235491],[1.21,0.2202192],[1.22,0.2169224],[1.23,0.2136584],[1.24,0.2104269],[1.25,0.2072276],[1.26,0.20406],[1.27,0.200924],[1.28,0.1978192],[1.29,0.1947453],[1.3,0.191702],[1.31,0.188689],[1.32,0.1857059],[1.33,0.1827525],[1.34,0.1798285],[1.35,0.1769336],[1.36,0.1740675],[1.37,0.17123],[1.38,0.1684206],[1.39,0.1656392],[1.4,0.1628855],[1.41,0.1601592],[1.42,0.15746],[1.43,0.1547877],[1.44,0.152142],[1.45,0.1495225],[1.46,0.1469292],[1.47,0.1443617],[1.48,0.1418197],[1.49,0.139303],[1.5,0.1368113],[1.51,0.1343444],[1.52,0.1319021],[1.53,0.1294841],[1.54,0.1270901],[1.55,0.12472],[1.56,0.1223734],[1.57,0.1200502],[1.58,0.1177501],[1.59,0.1154729],[1.6,0.1132184],[1.61,0.1109862],[1.62,0.1087763],[1.63,0.1065884],[1.64,0.1044223],[1.65,0.1022777],[1.66,0.1001544],[1.67,0.0980523],[1.68,0.0959711],[1.69,0.0939106],[1.7,0.0918706],[1.71,0.0898509],[1.72,0.0878513],[1.73,0.0858716],[1.74,0.0839116],[1.75,0.081971],[1.76,0.0800498],[1.77,0.0781478],[1.78,0.0762646],[1.79,0.0744002],[1.8,0.0725543],[1.81,0.0707268],[1.82,0.0689175],[1.83,0.0671262],[1.84,0.0653527],[1.85,0.0635969],[1.86,0.0618585],[1.87,0.0601374],[1.88,0.0584335],[1.89,0.0567465],[1.9,0.0550762],[1.91,0.0534227],[1.92,0.0517855],[1.93,0.0501647],[1.94,0.0485599],[1.95,0.0469712],[1.96,0.0453982],[1.97,0.043841],[1.98,0.0422992],[1.99,0.0407727],[2.0,0.0392614],[2.01,0.0377652],[2.02,0.0362839],[2.03,0.0348172],[2.04,0.0333652],[2.05,0.0319277],[2.06,0.0305044],[2.07,0.0290953],[2.08,0.0277002],[2.09,0.026319],[2.1,0.0249516],[2.11,0.0235977],[2.12,0.0222574],[2.13,0.0209303],[2.14,0.0196165],[2.15,0.0183157],[2.16,0.0170279],[2.17,0.0157529],[2.18,0.0144906],[2.19,0.0132408],[2.2,0.0120035],[2.21,0.0107785],[2.22,0.0095657],[2.23,0.0083649],[2.24,0.0071761],[2.25,0.0059991],[2.26,0.0048339],[2.27,0.0036802],[2.28,0.002538],[2.29,0.0014072],[2.3,0.0002876],[2.31,0],[2.32,0],[2.33,0],[2.34,0],[2.35,0],[2.36,0],[2.37,0],[2.38,0],[2.39,0],[2.4,0],[2.41,0],[2.42,0],[2.43,0],[2.44,0],[2.45,0],[2.46,0],[2.47,0],[2.48,0],[2.49,0],[2.5,0],[2.51,0],[2.52,0],[2.53,0],[2.54,0],[2.55,0],[2.56,0],[2.57,0],[2.58,0],[2.59,0],[2.6,0],[2.61,0],[2.62,0],[2.63,0],[2.64,0],[2.65,0],[2.66,0],[2.67,0],[2.68,0],[2.69,0],[2.7,0],[2.71,0],[2.72,0],[2.73,0],[2.74,0],[2.75,0],[2.76,0],[2.77,0],[2.78,0],[2.79,0],[2.8,0],[2.81,0],[2.82,0],[2.83,0],[2.84,0],[2.85,0],[2.86,0],[2.87,0],[2.88,0],[2.89,0],[2.9,0],[2.91,0],[2.92,0],[2.93,0],[2.94,0],[2.95,0],[2.96,0],[2.97,0],[2.98,0],[2.99,0],[3.0,0]],"c":"force2","w":2.6},{"t":"circle","p":[448.4,250,5],"c":"force2"},{"t":"text","p":[454.4,240],"s":"σ = 10","c":"force2","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":160,"sy":220,"pts":[[0.0,1.0],[0.01,0.9850748],[0.02,0.970298],[0.03,0.9556683],[0.04,0.9411842],[0.05,0.9268441],[0.06,0.9126468],[0.07,0.8985907],[0.08,0.8846745],[0.09,0.8708968],[0.1,0.8572561],[0.11,0.8437512],[0.12,0.8303807],[0.13,0.8171431],[0.14,0.8040374],[0.15,0.791062],[0.16,0.7782157],[0.17,0.7654972],[0.18,0.7529053],[0.19,0.7404387],[0.2,0.7280961],[0.21,0.7158764],[0.22,0.7037782],[0.23,0.6918004],[0.24,0.6799418],[0.25,0.6682012],[0.26,0.6565774],[0.27,0.6450692],[0.28,0.6336756],[0.29,0.6223954],[0.3,0.6112273],[0.31,0.6001704],[0.32,0.5892236],[0.33,0.5783856],[0.34,0.5676555],[0.35,0.5570321],[0.36,0.5465145],[0.37,0.5361015],[0.38,0.5257921],[0.39,0.5155853],[0.4,0.5054801],[0.41,0.4954754],[0.42,0.4855702],[0.43,0.4757636],[0.44,0.4660546],[0.45,0.4564422],[0.46,0.4469255],[0.47,0.4375034],[0.48,0.4281751],[0.49,0.4189396],[0.5,0.409796],[0.51,0.4007434],[0.52,0.3917808],[0.53,0.3829075],[0.54,0.3741224],[0.55,0.3654247],[0.56,0.3568136],[0.57,0.3482882],[0.58,0.3398475],[0.59,0.3314909],[0.6,0.3232175],[0.61,0.3150263],[0.62,0.3069167],[0.63,0.2988877],[0.64,0.2909386],[0.65,0.2830687],[0.66,0.275277],[0.67,0.2675629],[0.68,0.2599255],[0.69,0.2523641],[0.7,0.244878],[0.71,0.2374663],[0.72,0.2301284],[0.73,0.2228635],[0.74,0.2156709],[0.75,0.2085498],[0.76,0.2014996],[0.77,0.1945196],[0.78,0.187609],[0.79,0.1807672],[0.8,0.1739934],[0.81,0.1672871],[0.82,0.1606475],[0.83,0.1540739],[0.84,0.1475658],[0.85,0.1411224],[0.86,0.1347431],[0.87,0.1284273],[0.88,0.1221744],[0.89,0.1159836],[0.9,0.1098545],[0.91,0.1037863],[0.92,0.0977786],[0.93,0.0918306],[0.94,0.0859418],[0.95,0.0801115],[0.96,0.0743393],[0.97,0.0686246],[0.98,0.0629666],[0.99,0.057365],[1.0,0.0518192],[1.01,0.0463285],[1.02,0.0408924],[1.03,0.0355104],[1.04,0.030182],[1.05,0.0249066],[1.06,0.0196837],[1.07,0.0145128],[1.08,0.0093933],[1.09,0.0043247],[1.1,0],[1.11,0],[1.12,0],[1.13,0],[1.14,0],[1.15,0],[1.16,0],[1.17,0],[1.18,0],[1.19,0],[1.2,0],[1.21,0],[1.22,0],[1.23,0],[1.24,0],[1.25,0],[1.26,0],[1.27,0],[1.28,0],[1.29,0],[1.3,0],[1.31,0],[1.32,0],[1.33,0],[1.34,0],[1.35,0],[1.36,0],[1.37,0],[1.38,0],[1.39,0],[1.4,0],[1.41,0],[1.42,0],[1.43,0],[1.44,0],[1.45,0],[1.46,0],[1.47,0],[1.48,0],[1.49,0],[1.5,0],[1.51,0],[1.52,0],[1.53,0],[1.54,0],[1.55,0],[1.56,0],[1.57,0],[1.58,0],[1.59,0],[1.6,0],[1.61,0],[1.62,0],[1.63,0],[1.64,0],[1.65,0],[1.66,0],[1.67,0],[1.68,0],[1.69,0],[1.7,0],[1.71,0],[1.72,0],[1.73,0],[1.74,0],[1.75,0],[1.76,0],[1.77,0],[1.78,0],[1.79,0],[1.8,0],[1.81,0],[1.82,0],[1.83,0],[1.84,0],[1.85,0],[1.86,0],[1.87,0],[1.88,0],[1.89,0],[1.9,0],[1.91,0],[1.92,0],[1.93,0],[1.94,0],[1.95,0],[1.96,0],[1.97,0],[1.98,0],[1.99,0],[2.0,0],[2.01,0],[2.02,0],[2.03,0],[2.04,0],[2.05,0],[2.06,0],[2.07,0],[2.08,0],[2.09,0],[2.1,0],[2.11,0],[2.12,0],[2.13,0],[2.14,0],[2.15,0],[2.16,0],[2.17,0],[2.18,0],[2.19,0],[2.2,0],[2.21,0],[2.22,0],[2.23,0],[2.24,0],[2.25,0],[2.26,0],[2.27,0],[2.28,0],[2.29,0],[2.3,0],[2.31,0],[2.32,0],[2.33,0],[2.34,0],[2.35,0],[2.36,0],[2.37,0],[2.38,0],[2.39,0],[2.4,0],[2.41,0],[2.42,0],[2.43,0],[2.44,0],[2.45,0],[2.46,0],[2.47,0],[2.48,0],[2.49,0],[2.5,0],[2.51,0],[2.52,0],[2.53,0],[2.54,0],[2.55,0],[2.56,0],[2.57,0],[2.58,0],[2.59,0],[2.6,0],[2.61,0],[2.62,0],[2.63,0],[2.64,0],[2.65,0],[2.66,0],[2.67,0],[2.68,0],[2.69,0],[2.7,0],[2.71,0],[2.72,0],[2.73,0],[2.74,0],[2.75,0],[2.76,0],[2.77,0],[2.78,0],[2.79,0],[2.8,0],[2.81,0],[2.82,0],[2.83,0],[2.84,0],[2.85,0],[2.86,0],[2.87,0],[2.88,0],[2.89,0],[2.9,0],[2.91,0],[2.92,0],[2.93,0],[2.94,0],[2.95,0],[2.96,0],[2.97,0],[2.98,0],[2.99,0],[3.0,0]],"c":"force","w":2.6},{"t":"circle","p":[255.8,250,5],"c":"force"},{"t":"text","p":[261.8,240],"s":"σ = 3","c":"force","size":11,"a":"start"}]}
---
Frazione di sequenze maestre in una quasispecie all'equilibrio, in funzione del numero medio di errori per copia, per due valori del vantaggio selettivo. La frazione cala al crescere degli errori e si annulla alla soglia $\mu L=\ln\sigma$: per $\sigma=10$ a $2{,}3$ errori per copia, per $\sigma=3$ a $1{,}1$.
:::

## La frazione conservata {#frazione}

Finché la soglia non è raggiunta, la sequenza funzionale si stabilizza a una frazione data da

$$x = \frac{\sigma Q - 1}{\sigma - 1}$$

| σ | μL | Q | x |
|---|---|---|---|
| 10 | 1,0 | 0,368 | 0,298 |
| 10 | 2,0 | 0,135 | 0,039 |
| 10 | 2,30 | 0,100 | 0 |
| 100 | 2,0 | 0,135 | 0,127 |
| 100 | 4,61 | 0,010 | 0 |

Le righe con zero nell'ultima colonna segnano la soglia, dove $\mu L$ raggiunge il logaritmo di $\sigma$.

La seconda riga mostra il comportamento vicino alla soglia: la frazione funzionale crolla rapidamente prima di annullarsi, quindi una popolazione vicina al limite conserva pochissima informazione.

## Che cosa dicono i numeri {#numeri}

| Organismo | μL misurato | ln σ necessario | σ corrispondente |
|---|---|---|---|
| Escherichia coli | 0,0025 | oltre 0,0025 | 1,003 |
| lievito | 0,0027 | oltre 0,0027 | 1,003 |
| virus a RNA | 0,1-1 | oltre 0,1-1 | 1,1-2,7 |
| virus a RNA irraggiato | 2-3 | oltre 2-3 | 7-20 |

Le prime due righe mostrano che i microrganismi a DNA stanno molto lontano dalla soglia, perché un vantaggio selettivo dello zero tre per cento basterebbe a mantenerli.

La terza riga mostra che i virus a RNA vi stanno vicini, e la quarta indica come si supera il limite di proposito.

## La catastrofe d'errore come terapia {#catastrofe}

Aumentare il tasso di mutazione di un virus a RNA oltre la soglia ne distrugge la popolazione, e il principio è alla base di alcuni antivirali.

| Grandezza | Virus a RNA tipico | Con mutageno |
|---|---|---|
| tasso per nucleotide | 10⁻⁴ | 3×10⁻⁴ |
| lunghezza del genoma | 10⁴ | 10⁴ |
| μL | 1,0 | 3,0 |
| frazione funzionale con σ = 10 | 0,30 | 0 |
| esito della popolazione | stabile | estinzione |

L'ultima riga è l'effetto terapeutico cercato, e richiede che il mutageno agisca sulla polimerasi virale senza toccare quelle della cellula ospite.

Il margine è stretto. Triplicare il tasso basta a estinguere la popolazione, mentre un aumento insufficiente la lascia vitale e più variabile, quindi più capace di sviluppare resistenza.

## Il paradosso di Eigen {#paradosso}

La soglia pone un problema circolare per l'origine della vita.

| Requisito | Richiede |
|---|---|
| genoma lungo | tasso di mutazione basso |
| tasso basso | enzimi di correzione |
| enzimi di correzione | genoma lungo per codificarli |

Il cerchio si chiude, e la via d'uscita proposta da Eigen e Schuster è l'iperciclo: un insieme di molecole corte, ciascuna sotto la propria soglia, che si catalizzano a vicenda.

| Soluzione | Difficoltà residua |
|---|---|
| iperciclo | vulnerabile ai parassiti |
| compartimenti | richiede vescicole |
| ricombinazione fra molecole corte | richiede un meccanismo |

La prima riga è il problema noto: una molecola che riceve catalisi senza fornirla cresce più in fretta delle altre e distrugge il sistema.

Il capitolo sul mondo a RNA tratta la questione per esteso, e questo modulo la riprende perché la soglia è la stessa.

## Le mutazioni utili {#utili}

Il quadro sarebbe parziale senza l'altro lato: le mutazioni sono anche l'unica sorgente di variazione su cui la selezione agisce.

| Categoria | Frazione stimata nei batteri |
|---|---|
| letali | 1-3 % |
| dannose | 20-30 % |
| neutre o quasi | 60-70 % |
| vantaggiose | 0,01-1 % |

L'ultima riga è piccola e diversa da zero, e in una popolazione numerosa produce comunque molti eventi utili.

| Grandezza | Valore |
|---|---|
| popolazione in una coltura | 10⁹ cellule |
| mutazioni nuove per generazione | 0,003 per cellula |
| mutazioni nuove per generazione nella coltura | 3×10⁶ |
| vantaggiose fra esse, allo 0,1 % | 3×10³ |

L'ultima riga spiega perché la resistenza a un antibiotico compaia in fretta: tremila eventi utili per generazione lasciano poco al caso.

Ivana Prelec annota nel quaderno delle sostituzioni che la soglia e le mutazioni utili sono lo stesso fenomeno letto da due lati, e che il compito di una popolazione è restare abbastanza variabile da adattarsi e abbastanza fedele da non disfarsi.

## Dove stanno gli organismi {#dove}

La soglia si visualizza come una retta sul piano che ha il tasso di mutazione su un asse e la lunghezza del genoma sull'altro, in scala logaritmica.

| Organismo | Tasso per nucleotide | Lunghezza | Posizione rispetto alla soglia |
|---|---|---|---|
| virus a RNA | 10⁻⁴ | 10⁴ | al limite |
| retrovirus | 2×10⁻⁵ | 10⁴ | sotto di un fattore 5 |
| batteriofago con DNA | 7×10⁻⁸ | 4×10⁴ | sotto di tre ordini |
| batterio | 5×10⁻¹⁰ | 5×10⁶ | sotto di tre ordini |
| eucariote unicellulare | 2×10⁻¹⁰ | 10⁷ | sotto di tre ordini |
| mammifero | 10⁻¹⁰ per divisione | 3×10⁹ | sotto di due ordini |

La prima riga è l'unica in cui il prodotto fra tasso e lunghezza raggiunge l'unità, e la coincidenza ha una causa: i virus a RNA sono spinti verso il limite dalla selezione, perché un tasso alto accelera l'adattamento all'ospite.

| Vantaggio di un tasso alto | Svantaggio |
|---|---|
| adattamento rapido a un ospite nuovo | perdita di informazione |
| evasione rapida delle difese | accumulo di varianti difettose |
| esplorazione ampia dello spazio delle sequenze | rischio di estinzione |

Il compromesso spiega perché i virus a RNA abbiano genomi corti: con un tasso di $10^{-4}$ un genoma di centomila nucleotidi starebbe oltre la soglia per qualunque vantaggio ragionevole.

| Tasso | Lunghezza massima con σ = 10 | Esempi reali |
|---|---|---|
| 10⁻⁴ | 2,3×10⁴ | virus a RNA, 10⁴ |
| 10⁻⁶ | 2,3×10⁶ | nessuno |
| 10⁻⁸ | 2,3×10⁸ | insetti, 10⁸ |
| 10⁻¹⁰ | 2,3×10¹⁰ | mammiferi, 3×10⁹ |

La seconda riga segnala un intervallo di tassi che nessun organismo occupa, e il quaderno delle sostituzioni annota che la lacuna corrisponde al passaggio fra polimerasi senza correzione e polimerasi con correzione, cioè a una differenza discreta di meccanismo invece che a un continuo.

I coronavirus occupano una posizione intermedia interessante, con genomi di trentamila nucleotidi e un enzima di correzione che nessun altro virus a RNA possiede, e la loro esistenza conferma che la lunghezza oltre i ventimila nucleotidi richiede una correzione.

::: figura libro-soglia
{"w":800,"h":295,"items":[{"t":"axes","o":[90,260],"x":[660,"errori per sito μ"],"y":[245,"lunghezza massima (nucleotidi)"],"sx":58,"sy":24,"xt":[[1,"10⁻¹⁰"],[3,"10⁻⁸"],[5,"10⁻⁶"],[7,"10⁻⁴"],[9,"10⁻²"]],"yt":[[1,"10²"],[3,"10⁴"],[5,"10⁶"],[7,"10⁸"],[9,"10¹⁰"]]},{"t":"plot","o":[90,260],"sx":58,"sy":24,"pts":[[1.4,8.9622157],[1.5,8.8622157],[1.6,8.7622157],[1.7,8.6622157],[1.8,8.5622157],[1.9,8.4622157],[2.0,8.3622157],[2.1,8.2622157],[2.2,8.1622157],[2.3,8.0622157],[2.4,7.9622157],[2.5,7.8622157],[2.6,7.7622157],[2.7,7.6622157],[2.8,7.5622157],[2.9,7.4622157],[3.0,7.3622157],[3.1,7.2622157],[3.2,7.1622157],[3.3,7.0622157],[3.4,6.9622157],[3.5,6.8622157],[3.6,6.7622157],[3.7,6.6622157],[3.8,6.5622157],[3.9,6.4622157],[4.0,6.3622157],[4.1,6.2622157],[4.2,6.1622157],[4.3,6.0622157],[4.4,5.9622157],[4.5,5.8622157],[4.6,5.7622157],[4.7,5.6622157],[4.8,5.5622157],[4.9,5.4622157],[5.0,5.3622157],[5.1,5.2622157],[5.2,5.1622157],[5.3,5.0622157],[5.4,4.9622157],[5.5,4.8622157],[5.6,4.7622157],[5.7,4.6622157],[5.8,4.5622157],[5.9,4.4622157],[6.0,4.3622157],[6.1,4.2622157],[6.2,4.1622157],[6.3,4.0622157],[6.4,3.9622157],[6.5,3.8622157],[6.6,3.7622157],[6.7,3.6622157],[6.8,3.5622157],[6.9,3.4622157],[7.0,3.3622157],[7.1,3.2622157],[7.2,3.1622157],[7.3,3.0622157],[7.4,2.9622157],[7.5,2.8622157],[7.6,2.7622157],[7.7,2.6622157],[7.8,2.5622157],[7.9,2.4622157],[8.0,2.3622157],[8.1,2.2622157],[8.2,2.1622157],[8.3,2.0622157],[8.4,1.9622157],[8.5,1.8622157],[8.6,1.7622157],[8.7,1.6622157],[8.8,1.5622157],[8.9,1.4622157],[9.0,1.3622157],[9.1,1.2622157],[9.2,1.1622157],[9.3,1.0622157],[9.4,0.9622157],[9.5,0.8622157]],"c":"force2","w":2.4},{"t":"text","p":[274.0,77.3],"s":"L = ln σ / μ, σ = 10","c":"force2","size":11,"a":"start"},{"t":"circle","p":[577.1,221.6,5],"c":"force"},{"t":"text","p":[585.1,225.6],"s":"viroide","c":"force","size":11,"a":"start"},{"t":"circle","p":[496.0,188.0,5],"c":"force4"},{"t":"text","p":[504.0,192.0],"s":"virus a RNA","c":"force4","size":11,"a":"start"},{"t":"circle","p":[167.9,124.1,5],"c":"force3"},{"t":"text","p":[175.9,128.1],"s":"E. coli","c":"force3","size":11,"a":"start"}]}
---
Lunghezza massima di un genoma in funzione della probabilità di errore per sito, secondo la soglia di Eigen con $\sigma=10$, in scala logaritmica su entrambi gli assi. I punti indicano un viroide, un virus a RNA tipico e il batterio *E. coli*: i primi due vivono vicino alla soglia, il batterio molto al di sotto.
:::

## Il cliquet di Muller {#cliquet}

La soglia descrive una popolazione grande, dove ogni variante esiste in molte copie. In una popolazione piccola interviene un secondo meccanismo.

Se la classe di individui priva di mutazioni dannose si perde per caso, nessuna mutazione inversa la ricrea con probabilità apprezzabile, quindi il numero minimo di mutazioni per individuo cresce di uno e non torna indietro.

| Nome del meccanismo | Condizione | Esito |
|---|---|---|
| cliquet di Muller | popolazione piccola, assenza di ricombinazione | accumulo irreversibile |
| soglia d'errore | popolazione grande, tasso alto | perdita della sequenza funzionale |

Le due righe descrivono modi diversi di perdere informazione, e distinguerli richiede di guardare la dimensione della popolazione.

| Dimensione della popolazione | Classe senza mutazioni | Rischio dominante |
|---|---|---|
| 10⁹ | milioni di individui | soglia d'errore |
| 10⁶ | migliaia | entrambi |
| 10³ | pochi | cliquet |
| 10² | spesso nessuno | cliquet |

La ricombinazione ferma il cliquet, perché permette di ricostruire un individuo privo di mutazioni combinando parti di individui che ne hanno in punti diversi.

| Organismo o struttura | Ricombinazione | Esposto al cliquet |
|---|---|---|
| batteri con scambio genico | sì | poco |
| virus a RNA segmentati | sì | poco |
| mitocondri animali | assente | sì |
| cromosoma Y umano | quasi assente | sì |

Le ultime due righe sono i casi citati più spesso, e il quaderno delle sostituzioni annota che entrambi mostrano una perdita progressiva di geni compatibile con il meccanismo.

| Struttura | Geni originari stimati | Geni attuali |
|---|---|---|
| mitocondrio, dal genoma batterico ancestrale | oltre 1 500 | 13 nell'uomo |
| cromosoma Y, dall'autosoma ancestrale | circa 600 | 45 nell'uomo |

La riduzione è spiegata in parte dal trasferimento dei geni al nucleo e in parte dal cliquet, e distinguere i due contributi resta una questione aperta.

Il quaderno delle sostituzioni chiude la tavola del limite con una nota di prudenza: le due colonne sui geni originari e attuali sono stime ricavate da confronti fra specie, quindi dipendono dalla ricostruzione dell'antenato e cambiano con essa. La riduzione complessiva è comunque di due ordini di grandezza in entrambi i casi, e nessuna ricostruzione la mette in discussione.

Resta infine una distinzione terminologica che il quaderno richiede nelle relazioni. La soglia d'errore riguarda la perdita di una sequenza determinata in una popolazione all'equilibrio, mentre la catastrofe d'errore indica il crollo che segue il superamento della soglia. Usare il secondo termine per indicare un semplice aumento del tasso di mutazione, come talvolta accade nella divulgazione, svuota il concetto del suo contenuto quantitativo, che sta tutto nel confronto fra il prodotto del tasso per la lunghezza e il logaritmo del vantaggio selettivo.

## Domande {#esercizi}

::: esercizio La soglia [base]
Con tasso 0,6 per cento per nucleotide e vantaggio 10, quale lunghezza massima?
>>> soluzione
$L < \ln 10/(0{,}6\times10^{-2}) = 2{,}303/0{,}006 = 384$ nucleotidi.
:::

::: esercizio La frazione funzionale [medio]
Con σ = 10 e μL = 1, quale frazione della popolazione resta funzionale?
>>> soluzione
$Q = \mathrm e^{-1} = 0{,}368$, quindi $x = (10 \times 0{,}368 - 1)/9 = 0{,}30$, cioè il trenta per cento.
:::

::: esercizio Il margine terapeutico [avanzato]
Perché un mutageno che aumenta il tasso senza raggiungere la soglia è peggio che inutile?
>>> soluzione
Perché lascia la popolazione vitale e più variabile, quindi aumenta la probabilità che compaia una variante resistente al farmaco stesso. La terapia funziona soltanto se il tasso supera la soglia e la popolazione si estingue.
:::
