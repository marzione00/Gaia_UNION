---
unit: chemistry-19
titolo: Chemical equilibrium
sottotitolo: Reversible reactions, dynamic equilibrium, equilibrium constant, reaction quotient and Gibbs energy
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §15-1–15-5, 15-7 and 13-5
---

## Before you start {#apertura}

In a bottle of sparkling water that is still closed no bubbles can be seen. The liquid seems motionless, and yet carbon dioxide continues to pass from the solution to the gas space under the cap and from the gas to the solution; the two passages take place at the same rate and compensate each other. When the cap is unscrewed the gas escapes, the pressure above the liquid collapses and the compensation is broken: the carbon dioxide leaves the solution as bubbles, until the water goes flat.

Many chemical reactions behave in the same way. The stoichiometry exercises of the chapter [Stoichiometry and limiting reactant](unit:chemistry-14) assumed that the reactants were transformed completely into the products, until the limiting reactant ran out. Often the reaction stops earlier: what remains is a mixture of reactants and products whose composition, at constant temperature, no longer changes. This state is **chemical equilibrium**. The chapter describes its dynamic nature, introduces the equilibrium constant, which sums up the final composition in a single number, and shows how to predict in which direction a reaction proceeds and how to calculate the amounts present at equilibrium. The last part links the equilibrium constant to the Gibbs energy introduced in the chapter [Thermochemistry and calorimetry](unit:chemistry-16).

::: obiettivi
- recognise a reversible reaction and describe equilibrium as a dynamic state;
- write the expression of the equilibrium constant for homogeneous and heterogeneous reactions;
- combine the constants of linked reactions and pass from $K_c$ to $K_p$;
- interpret the numerical value of an equilibrium constant;
- use the reaction quotient to predict the direction of a transformation;
- calculate the composition at equilibrium with a table of amounts, also with justified approximations;
- link the equilibrium constant to the standard Gibbs energy of reaction.
:::

The chapter uses the molar concentrations of the chapter [Solutions and concentration](unit:chemistry-12), the partial pressures of the chapter [Gases and the gaseous state](unit:chemistry-10), the solubility product of the chapter [Solubility and heterogeneous equilibrium](unit:chemistry-13) and the rate law of the chapter [Reaction rate](unit:chemistry-17). The next chapter, [Disturbing the equilibrium](unit:chemistry-20), will study how equilibrium responds to changes in concentration, pressure and temperature.

## Reactions that stop early {#reversibili}

Let us mix one mole of acetic acid and one mole of ethanol, with a few drops of sulfuric acid as a catalyst. The two compounds react and form ethyl acetate, the fruity-smelling solvent of many nail varnishes, and water:

$$\mathrm{CH_3COOH}+\mathrm{C_2H_5OH}\rightleftharpoons\mathrm{CH_3COOC_2H_5}+\mathrm{H_2O}.$$

The reaction, an **esterification**, proceeds fairly quickly at the beginning, then slows down and stops when about two thirds of a mole of ester have formed. From that moment on the composition of the mixture stays constant, however long we wait. One third of a mole of acid and one third of a mole of alcohol are left that no longer react, even though neither of the two reactants has run out.

::: figura avvicinamento
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":90,"sy":200,"xt":[],"yt":[[0.5,"0.5"],[1,"1.0"]]},{"t":"text","p":[40,30],"s":"amount (mol)","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"time","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":90,"sy":200,"pts":[[0,1],[0.05,0.9523905],[0.1,0.9091599],[0.15,0.8697778],[0.2,0.8337951],[0.25,0.8008294],[0.3,0.7705529],[0.35,0.742683],[0.4,0.7169745],[0.45,0.693214],[0.5,0.6712147],[0.55,0.6508123],[0.6,0.631862],[0.65,0.6142353],[0.7,0.597818],[0.75,0.5825084],[0.8,0.5682152],[0.85,0.5548567],[0.9,0.5423592],[0.95,0.5306562],[1,0.5196876],[1.05,0.5093989],[1.1,0.4997404],[1.15,0.490667],[1.2,0.4821374],[1.25,0.4741138],[1.3,0.4665619],[1.35,0.4594496],[1.4,0.452748],[1.45,0.4464301],[1.5,0.4404711],[1.55,0.4348481],[1.6,0.4295399],[1.65,0.424527],[1.7,0.419791],[1.75,0.4153152],[1.8,0.4110837],[1.85,0.4070821],[1.9,0.4032966],[1.95,0.3997145],[2,0.3963241],[2.05,0.3931143],[2.1,0.3900747],[2.15,0.3871956],[2.2,0.384468],[2.25,0.3818833],[2.3,0.3794336],[2.35,0.3771115],[2.4,0.3749098],[2.45,0.372822],[2.5,0.370842],[2.55,0.3689638],[2.6,0.3671819],[2.65,0.3654913],[2.7,0.363887],[2.75,0.3623644],[2.8,0.3609193],[2.85,0.3595475],[2.9,0.3582451],[2.95,0.3570086],[3,0.3558344],[3.05,0.3547194],[3.1,0.3536605],[3.15,0.3526548],[3.2,0.3516995],[3.25,0.350792],[3.3,0.34993],[3.35,0.349111],[3.4,0.3483328],[3.45,0.3475935],[3.5,0.3468909],[3.55,0.3462233],[3.6,0.3455889],[3.65,0.3449859],[3.7,0.3444129],[3.75,0.3438683],[3.8,0.3433506],[3.85,0.3428586],[3.9,0.3423909],[3.95,0.3419463],[4,0.3415237],[4.05,0.3411219],[4.1,0.3407399],[4.15,0.3403768],[4.2,0.3400315],[4.25,0.3397033],[4.3,0.3393912],[4.35,0.3390945],[4.4,0.3388124],[4.45,0.3385441],[4.5,0.338289],[4.55,0.3380465],[4.6,0.3378159],[4.65,0.3375965],[4.7,0.337388],[4.75,0.3371897],[4.8,0.3370011],[4.85,0.3368217],[4.9,0.3366512],[4.95,0.336489],[5,0.3363347],[5.05,0.336188],[5.1,0.3360485],[5.15,0.3359159],[5.2,0.3357897],[5.25,0.3356697],[5.3,0.3355555],[5.35,0.335447],[5.4,0.3353437],[5.45,0.3352456],[5.5,0.3351522],[5.55,0.3350633],[5.6,0.3349789],[5.65,0.3348985],[5.7,0.3348221],[5.75,0.3347494],[5.8,0.3346803],[5.85,0.3346145],[5.9,0.334552],[5.95,0.3344925],[6,0.3344359]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":90,"sy":200,"pts":[[0,0],[0.05,0.0476095],[0.1,0.0908401],[0.15,0.1302222],[0.2,0.1662049],[0.25,0.1991706],[0.3,0.2294471],[0.35,0.257317],[0.4,0.2830255],[0.45,0.306786],[0.5,0.3287853],[0.55,0.3491877],[0.6,0.368138],[0.65,0.3857647],[0.7,0.402182],[0.75,0.4174916],[0.8,0.4317848],[0.85,0.4451433],[0.9,0.4576408],[0.95,0.4693438],[1,0.4803124],[1.05,0.4906011],[1.1,0.5002596],[1.15,0.509333],[1.2,0.5178626],[1.25,0.5258862],[1.3,0.5334381],[1.35,0.5405504],[1.4,0.547252],[1.45,0.5535699],[1.5,0.5595289],[1.55,0.5651519],[1.6,0.5704601],[1.65,0.575473],[1.7,0.580209],[1.75,0.5846848],[1.8,0.5889163],[1.85,0.5929179],[1.9,0.5967034],[1.95,0.6002855],[2,0.6036759],[2.05,0.6068857],[2.1,0.6099253],[2.15,0.6128044],[2.2,0.615532],[2.25,0.6181167],[2.3,0.6205664],[2.35,0.6228885],[2.4,0.6250902],[2.45,0.627178],[2.5,0.629158],[2.55,0.6310362],[2.6,0.6328181],[2.65,0.6345087],[2.7,0.636113],[2.75,0.6376356],[2.8,0.6390807],[2.85,0.6404525],[2.9,0.6417549],[2.95,0.6429914],[3,0.6441656],[3.05,0.6452806],[3.1,0.6463395],[3.15,0.6473452],[3.2,0.6483005],[3.25,0.649208],[3.3,0.65007],[3.35,0.650889],[3.4,0.6516672],[3.45,0.6524065],[3.5,0.6531091],[3.55,0.6537767],[3.6,0.6544111],[3.65,0.6550141],[3.7,0.6555871],[3.75,0.6561317],[3.8,0.6566494],[3.85,0.6571414],[3.9,0.6576091],[3.95,0.6580537],[4,0.6584763],[4.05,0.6588781],[4.1,0.6592601],[4.15,0.6596232],[4.2,0.6599685],[4.25,0.6602967],[4.3,0.6606088],[4.35,0.6609055],[4.4,0.6611876],[4.45,0.6614559],[4.5,0.661711],[4.55,0.6619535],[4.6,0.6621841],[4.65,0.6624035],[4.7,0.662612],[4.75,0.6628103],[4.8,0.6629989],[4.85,0.6631783],[4.9,0.6633488],[4.95,0.663511],[5,0.6636653],[5.05,0.663812],[5.1,0.6639515],[5.15,0.6640841],[5.2,0.6642103],[5.25,0.6643303],[5.3,0.6644445],[5.35,0.664553],[5.4,0.6646563],[5.45,0.6647544],[5.5,0.6648478],[5.55,0.6649367],[5.6,0.6650211],[5.65,0.6651015],[5.7,0.6651779],[5.75,0.6652506],[5.8,0.6653197],[5.85,0.6653855],[5.9,0.665448],[5.95,0.6655075],[6,0.6655641]],"c":"force2","w":2.4},{"t":"plot","o":[80,250],"sx":90,"sy":200,"pts":[[0,0.6666667],[6,0.6666667]],"c":"muted","w":1,"dash":true},{"t":"plot","o":[80,250],"sx":90,"sy":200,"pts":[[0,0.3333333],[6,0.3333333]],"c":"muted","w":1,"dash":true},{"t":"text","p":[111,74],"s":"acetic acid (and ethanol)","c":"force4","size":12,"a":"start"},{"t":"text","p":[215,98],"s":"ethyl acetate (and water)","c":"force2","size":12,"a":"start"},{"t":"text","p":[626,120.7],"s":"2/3","c":"ax","size":12,"a":"start"},{"t":"text","p":[626,187.3],"s":"1/3","c":"ax","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":90,"sy":200,"pts":[[4,0],[4,1.02]],"c":"force3","w":1.2,"dash":true},{"t":"text","p":[446,50],"s":"from here on the amounts stay constant","c":"force3","size":11,"a":"start"}]}
---
Trend of the amounts in the esterification of one mole of acetic acid with one mole of ethanol. The acid decreases and the ester increases until the amounts reach constant values, one third and two thirds of a mole. The time scale is arbitrary: it depends on the temperature and on the catalyst, while the final values depend only on the temperature.
:::

The experiment can also be done in reverse: on mixing one mole of ethyl acetate with one mole of water, again with the catalyst, the ester is partly hydrolysed and the mixture arrives at the same final composition, two thirds of a mole of ester and one third of a mole of acid. The reaction therefore proceeds in both directions: it is a **reversible reaction**, and the double arrow $\rightleftharpoons$ indicates this. The final state, which can be reached from one side or the other, is the state of **equilibrium**.

Reactions that seem to go to completion, such as the combustion of methane or the neutralisation of a strong acid with a strong base, are also reversible in principle. Their inverse reaction is, however, so unfavourable that at equilibrium the amounts of reactants left are too small to be measured. The value of the equilibrium constant, introduced further on, distinguishes these cases quantitatively.

## Dynamic equilibrium {#dinamico}

At equilibrium the reaction continues to take place in both directions. The chapter [Reaction rate](unit:chemistry-17) shows that the rate of a reaction depends on the concentrations of the reactants. At the beginning of the esterification only acid and alcohol are present: the forward reaction is fast and the reverse one is absent, because there is no ester or water. As the reactants are consumed the forward reaction slows down; as the products accumulate the reverse reaction speeds up. When the two rates become equal, each molecule of ester that forms is compensated by one that is hydrolysed, and the amounts stop changing.

::: figura velocita
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":90,"sy":200,"xt":[],"yt":[[0.5,"0.5"],[1,"1.0"]]},{"t":"text","p":[40,30],"s":"rate (arbitrary units)","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"time","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":90,"sy":200,"pts":[[0,1],[0.05,0.9070477],[0.1,0.8265718],[0.15,0.7565133],[0.2,0.6952142],[0.25,0.6413277],[0.3,0.5937518],[0.35,0.551578],[0.4,0.5140524],[0.45,0.4805456],[0.5,0.4505291],[0.55,0.4235567],[0.6,0.3992496],[0.65,0.377285],[0.7,0.3573864],[0.75,0.339316],[0.8,0.3228685],[0.85,0.3078659],[0.9,0.2941535],[0.95,0.281596],[1,0.2700752],[1.05,0.2594872],[1.1,0.2497404],[1.15,0.2407541],[1.2,0.2324564],[1.25,0.2247839],[1.3,0.21768],[1.35,0.211094],[1.4,0.2049808],[1.45,0.1992998],[1.5,0.1940148],[1.55,0.1890929],[1.6,0.1845046],[1.65,0.1802232],[1.7,0.1762245],[1.75,0.1724867],[1.8,0.1689898],[1.85,0.1657158],[1.9,0.1626481],[1.95,0.1597717],[2,0.1570728],[2.05,0.1545389],[2.1,0.1521583],[2.15,0.1499204],[2.2,0.1478156],[2.25,0.1458348],[2.3,0.1439699],[2.35,0.142213],[2.4,0.1405574],[2.45,0.1389963],[2.5,0.1375238],[2.55,0.1361343],[2.6,0.1348226],[2.65,0.1335839],[2.7,0.1324138],[2.75,0.131308],[2.8,0.1302627],[2.85,0.1292744],[2.9,0.1283395],[2.95,0.1274551],[3,0.1266181],[3.05,0.1258259],[3.1,0.1250758],[3.15,0.1243654],[3.2,0.1236925],[3.25,0.123055],[3.3,0.122451],[3.35,0.1218785],[3.4,0.1213357],[3.45,0.1208212],[3.5,0.1203333],[3.55,0.1198706],[3.6,0.1194317],[3.65,0.1190153],[3.7,0.1186203],[3.75,0.1182454],[3.8,0.1178897],[3.85,0.117552],[3.9,0.1172315],[3.95,0.1169273],[4,0.1166384],[4.05,0.1163641],[4.1,0.1161037],[4.15,0.1158564],[4.2,0.1156215],[4.25,0.1153983],[4.3,0.1151864],[4.35,0.1149851],[4.4,0.1147938],[4.45,0.1146121],[4.5,0.1144395],[4.55,0.1142754],[4.6,0.1141196],[4.65,0.1139714],[4.7,0.1138307],[4.75,0.1136969],[4.8,0.1135697],[4.85,0.1134489],[4.9,0.113334],[4.95,0.1132248],[5,0.1131211],[5.05,0.1130224],[5.1,0.1129286],[5.15,0.1128395],[5.2,0.1127547],[5.25,0.1126741],[5.3,0.1125975],[5.35,0.1125247],[5.4,0.1124554],[5.45,0.1123896],[5.5,0.112327],[5.55,0.1122674],[5.6,0.1122108],[5.65,0.112157],[5.7,0.1121058],[5.75,0.1120572],[5.8,0.1120109],[5.85,0.1119669],[5.9,0.111925],[5.95,0.1118852],[6,0.1118474]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":90,"sy":200,"pts":[[0,0],[0.05,0.0005667],[0.1,0.002063],[0.15,0.0042395],[0.2,0.006906],[0.25,0.0099172],[0.3,0.0131615],[0.35,0.016553],[0.4,0.0200259],[0.45,0.0235294],[0.5,0.0270249],[0.55,0.030483],[0.6,0.0338814],[0.65,0.0372036],[0.7,0.0404376],[0.75,0.0435748],[0.8,0.0466095],[0.85,0.0495381],[0.9,0.0523588],[0.95,0.0550709],[1,0.057675],[1.05,0.0601724],[1.1,0.0625649],[1.15,0.064855],[1.2,0.0670454],[1.25,0.0691391],[1.3,0.0711391],[1.35,0.0730487],[1.4,0.0748712],[1.45,0.0766099],[1.5,0.0782681],[1.55,0.0798492],[1.6,0.0813562],[1.65,0.0827923],[1.7,0.0841606],[1.75,0.0854641],[1.8,0.0867056],[1.85,0.0878879],[1.9,0.0890137],[1.95,0.0900857],[2,0.0911061],[2.05,0.0920776],[2.1,0.0930022],[2.15,0.0938823],[2.2,0.0947199],[2.25,0.0955171],[2.3,0.0962757],[2.35,0.0969975],[2.4,0.0976844],[2.45,0.0983381],[2.5,0.09896],[2.55,0.0995517],[2.6,0.1001147],[2.65,0.1006503],[2.7,0.1011599],[2.75,0.1016448],[2.8,0.102106],[2.85,0.1025449],[2.9,0.1029623],[2.95,0.1033595],[3,0.1037373],[3.05,0.1040968],[3.1,0.1044387],[3.15,0.104764],[3.2,0.1050734],[3.25,0.1053677],[3.3,0.1056478],[3.35,0.1059141],[3.4,0.1061675],[3.45,0.1064086],[3.5,0.1066379],[3.55,0.106856],[3.6,0.1070635],[3.65,0.1072609],[3.7,0.1074486],[3.75,0.1076272],[3.8,0.1077971],[3.85,0.1079587],[3.9,0.1081124],[3.95,0.1082587],[4,0.1083978],[4.05,0.1085301],[4.1,0.108656],[4.15,0.1087757],[4.2,0.1088896],[4.25,0.1089979],[4.3,0.109101],[4.35,0.109199],[4.4,0.1092923],[4.45,0.109381],[4.5,0.1094653],[4.55,0.1095456],[4.6,0.109622],[4.65,0.1096946],[4.7,0.1097637],[4.75,0.1098294],[4.8,0.1098919],[4.85,0.1099514],[4.9,0.1100079],[4.95,0.1100617],[5,0.1101129],[5.05,0.1101616],[5.1,0.1102079],[5.15,0.1102519],[5.2,0.1102938],[5.25,0.1103337],[5.3,0.1103716],[5.35,0.1104077],[5.4,0.110442],[5.45,0.1104746],[5.5,0.1105057],[5.55,0.1105352],[5.6,0.1105633],[5.65,0.11059],[5.7,0.1106154],[5.75,0.1106396],[5.8,0.1106626],[5.85,0.1106845],[5.9,0.1107053],[5.95,0.1107251],[6,0.1107439]],"c":"force2","w":2.4},{"t":"text","p":[117.5,126],"s":"forward reaction","c":"force4","size":12,"a":"start"},{"t":"text","p":[278,246],"s":"reverse reaction","c":"force2","size":12,"a":"start"},{"t":"text","p":[368,213.8],"s":"equal rates: dynamic equilibrium","c":"force3","size":12,"a":"start"}]}
---
Rates of the forward reaction and of the reverse reaction during the esterification of the previous figure. The first decreases, the second grows; when they become equal the amounts stay constant, even though the two reactions continue to take place.
:::

The dynamic nature of equilibrium is verified with isotopes. If to an esterification mixture already at equilibrium we add a small amount of water in which some of the oxygen atoms are the heavy isotope oxygen-$18$, after some time the isotope is also found in the molecules of acetic acid, while the overall amounts of the four substances stay unchanged. The molecules continue to react in both directions; only the net balance is zero.

A system at equilibrium has four characteristics:

1. the macroscopic properties, such as concentrations, pressure and colour, stay constant in time;
2. at the molecular level the forward and reverse reactions continue, at equal rates;
3. the same state is reached starting from the reactants, from the products or from any intermediate mixture with the same overall elemental composition;
4. the system must be closed: if a gaseous product can escape, like the carbon dioxide of the open bottle, equilibrium is not established.

The term “equilibrium” calls to mind the image of a motionless balance. The more faithful analogy is that of a wide staircase climbed and descended at the same time by different people: if the number of people going up each minute is equal to that of the people going down, the number of people on the upper floor stays constant, even though none of them stands still.

## The law of mass action {#azione-massa}

In 1864 the Norwegians Cato Guldberg, a mathematician, and Peter Waage, a chemist, proposed a general relation between the concentrations at equilibrium, which they called the **law of mass action**. For a generic reaction

$$a\,\mathrm A+b\,\mathrm B\rightleftharpoons c\,\mathrm C+d\,\mathrm D$$

the ratio between the product of the concentrations of the products and that of the concentrations of the reactants, each raised to its own stoichiometric coefficient, takes at equilibrium a constant value, which depends only on the reaction and on the temperature.

::: legge Equilibrium constant
For the reaction $a\,\mathrm A+b\,\mathrm B\rightleftharpoons c\,\mathrm C+d\,\mathrm D$, at equilibrium and at a fixed temperature,
$$K_c=\frac{[\mathrm C]^c\,[\mathrm D]^d}{[\mathrm A]^a\,[\mathrm B]^b},$$
where the square brackets indicate the molar concentrations at equilibrium.
:::

For the esterification, with the amounts of the figure and a volume $V$ of the mixture,

$$K_c=\frac{[\text{ester}][\text{water}]}{[\text{acid}][\text{alcohol}]}=\frac{(2/3)^2/V^2}{(1/3)^2/V^2}=4.$$

The volume cancels, because the reaction has the same number of molecules on both sides, and the constant can be calculated directly with the amounts in moles. The value is the same whatever the starting mixture, as is shown by the equilibrium compositions of different mixtures, calculated with $K_c=4$ by the method of the section on equilibrium calculations.

| initial mixture (mol) | ester at equilibrium (mol) | acid converted |
|---|---|---|
| $1$ acid, $1$ alcohol | $0.667$ | $66.7\%$ |
| $1$ ester, $1$ water | $0.667$ | (from the right) |
| $1$ acid, $3$ alcohol | $0.903$ | $90.3\%$ |
| $1$ acid, $1$ alcohol, $1$ water | $0.543$ | $54.3\%$ |

The amounts at equilibrium change a lot from one row to another; the ratio of the law of mass action stays the same. The third row anticipates an important practical result: an excess of one of the reactants increases the conversion of the other, and this is the way in which esters are prepared in the laboratory.

For reactions that take place in a single elementary step the law is derived from kinetics. If the forward reaction $\mathrm A\to\mathrm B$ has rate $k_\mathrm d[\mathrm A]$ and the reverse reaction $\mathrm B\to\mathrm A$ has rate $k_\mathrm i[\mathrm B]$, at equilibrium the two rates are equal, $k_\mathrm d[\mathrm A]=k_\mathrm i[\mathrm B]$, and so

$$K_c=\frac{[\mathrm B]}{[\mathrm A]}=\frac{k_\mathrm d}{k_\mathrm i}.$$

With $k_\mathrm d=0.30\un{s^{-1}}$ and $k_\mathrm i=0.10\un{s^{-1}}$ the constant is $3$, and a solution that initially contains $0.40\un{M}$ of A reaches equilibrium with $[\mathrm B]=0.30\un{M}$ and $[\mathrm A]=0.10\un{M}$. For a reaction in several steps the overall result is the same, because at equilibrium each step is itself at equilibrium; the constant is independent of the mechanism, and its general justification comes from thermodynamics, as we shall see at the end of the chapter.

## Writing the constant {#espressione}

The expression of the constant is written from the balanced chemical equation, with a few rules.

- **The products go in the numerator, the reactants in the denominator**, each raised to its own coefficient.
- **Pure solids and pure liquids do not appear.** Their “concentration” is fixed by their density and does not change during the reaction; it is included in the constant. The chapter [Solubility and heterogeneous equilibrium](unit:chemistry-13) applied this rule to the solubility product, from which the solid salt is absent.
- **The solvent does not appear** in dilute solutions, because its concentration stays practically that of the pure solvent. In water, $[\mathrm{H_2O}]$ is about $55.5\un{M}$ and changes negligibly.
- **The constant refers to the equation as written.** If the equation changes, the constant changes too, according to the rules of the next section.

Some examples:

$$\begin{aligned}
\mathrm{N_2O_4(g)}\rightleftharpoons2\,\mathrm{NO_2(g)}&:\quad K_c=\frac{[\mathrm{NO_2}]^2}{[\mathrm{N_2O_4}]},\\
\mathrm{CaCO_3(s)}\rightleftharpoons\mathrm{CaO(s)}+\mathrm{CO_2(g)}&:\quad K_c=[\mathrm{CO_2}],\\
\mathrm{NH_3(aq)}+\mathrm{H_2O(l)}\rightleftharpoons\mathrm{NH_4^+(aq)}+\mathrm{OH^-(aq)}&:\quad K_c=\frac{[\mathrm{NH_4^+}][\mathrm{OH^-}]}{[\mathrm{NH_3}]}.
\end{aligned}$$

In the esterification water appears in the expression, because it is a product in a mixture of organic liquids and its concentration changes during the reaction; in a dilute aqueous solution, where water is the solvent, it is omitted.

::: approfondimento Activities and constants without units
Expressions written with concentrations generally have units of measurement, which depend on the coefficients: the $K_c$ of the dissociation of dinitrogen tetroxide has the units of a concentration. Thermodynamics defines instead a dimensionless constant, written with **activities**: for an ideal solute the activity is the ratio between the concentration and the standard concentration, $c^\circ=1\un{mol/L}$; for an ideal gas it is the ratio between the partial pressure and the standard pressure, $p^\circ=1\un{bar}$; for a pure solid or liquid it is $1$. With these conventions the numerical values coincide with those calculated with concentrations in $\mathrm{mol/L}$ and pressures in bars, and the rule that excludes pure solids and liquids becomes a consequence of the definition. In concentrated solutions, where the interactions between ions are important, the activity differs from the concentration and the constants written with concentrations vary with the composition.
:::

## Combining constants {#relazioni}

Since the constant refers to a precise equation, operations on equations translate into operations on constants.

- **Reversing the equation** the constant becomes the reciprocal: $K'=1/K$.
- **Multiplying the coefficients by a number $n$** the constant is raised to the power $n$: $K'=K^n$. Halving the coefficients we take the square root.
- **Adding two equations** the constants multiply: $K_3=K_1K_2$.

The three rules follow from the structure of the expression. For the third, the product of the two expressions contains the concentrations of the substances that appear in both reactions once in the numerator and once in the denominator, and these cancel.

::: esempio Nitrogen oxides at room temperature
At $25\,^\circ\mathrm C$ the reaction $\mathrm{N_2(g)}+\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{NO(g)}$ has the constant $K_1\simeq4.7\times10^{-31}$, and the reaction $2\,\mathrm{NO(g)}+\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{NO_2(g)}$ has the constant $K_2\simeq2.2\times10^{12}$, both in terms of partial pressures in bars. Adding the two equations the nitrogen monoxide cancels and we obtain
$$\mathrm{N_2(g)}+2\,\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{NO_2(g)},$$
with constant $K_3=K_1K_2\simeq1.1\times10^{-18}$. The constant of the inverse reaction, the decomposition of nitrogen dioxide into the elements, is $1/K_3\simeq10^{18}$; that of the formation of a single mole of dioxide, with halved coefficients, is $\sqrt{K_3}\simeq1.0\times10^{-9}$.
:::

## Constants in pressure {#kp}

For reactions between gases it is often more convenient to use partial pressures, measured in bars, in place of concentrations. We obtain the constant $K_p$:

$$K_p=\frac{p_\mathrm C^{\,c}\,p_\mathrm D^{\,d}}{p_\mathrm A^{\,a}\,p_\mathrm B^{\,b}}.$$

For an ideal gas the partial pressure and the concentration are proportional, $p_i=(n_i/V)RT=[i]\,RT$. Substituting into the expression of $K_p$ we find

$$K_p=K_c\,(RT)^{\Delta n},$$

where $\Delta n$ is the difference between the sum of the coefficients of the gaseous products and that of the gaseous reactants, and $R=0.08314\un{L\,bar/(mol\,K)}$ when the concentrations are in $\mathrm{mol/L}$ and the pressures in bars. When the number of moles of gas stays the same, $\Delta n=0$ and the two constants coincide.

For the dissociation of dinitrogen tetroxide, $\mathrm{N_2O_4(g)}\rightleftharpoons2\,\mathrm{NO_2(g)}$, at $25\,^\circ\mathrm C$ we have $K_p\simeq0.148$. Here $\Delta n=2-1=1$ and the product $RT$ is $0.08314\times298.15=24.79\un{L\,bar/mol}$, so

$$K_c=\frac{K_p}{RT}=\frac{0.148}{24.79}\simeq5.99\times10^{-3}.$$

The two constants describe the same equilibrium with different units of measurement; their numerical values differ because a gas at $1\un{bar}$ and $25\,^\circ\mathrm C$ has a concentration of about $0.040\un{mol/L}$.

## How large a constant is {#grandezza}

The numerical value of the constant says how far a reaction proceeds. A very large constant means that at equilibrium the products prevail by far, and the reaction can be considered complete; a very small constant means that only traces of products form; intermediate values, between about $10^{-3}$ and $10^3$, correspond to mixtures in which reactants and products are present in comparable amounts. The list collects some constants at $25\,^\circ\mathrm C$, calculated from the standard Gibbs energies of formation with the method of the section on Gibbs energy.

- formation of liquid water, $2\,\mathrm{H_2(g)}+\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{H_2O(l)}$: $K\sim10^{83}$, only products at equilibrium;
- dissociation of dinitrogen tetroxide, $\mathrm{N_2O_4(g)}\rightleftharpoons2\,\mathrm{NO_2(g)}$: $K=0.148$, a mixture;
- decomposition of limestone, $\mathrm{CaCO_3(s)}\rightleftharpoons\mathrm{CaO(s)}+\mathrm{CO_2(g)}$: $K=1.3\times10^{-23}$, only reactants;
- formation of nitrogen monoxide, $\mathrm{N_2(g)}+\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{NO(g)}$: $K=4.7\times10^{-31}$, only reactants.

The constant says how far a reaction goes, and is silent on the time needed to get there. A mixture of hydrogen and oxygen, with an equilibrium constant of $10^{83}$, stays unchanged for years at room temperature, because the activation barrier is high; a spark is enough to make it explode. The nitrogen and oxygen of the air, conversely, coexist without forming nitrogen monoxide because at room temperature equilibrium itself forbids it. Kinetics and equilibrium answer different questions, as the chapter [Temperature and activation](unit:chemistry-18) showed for catalysts, which speed up the attainment of equilibrium without shifting it.

## The reaction quotient {#quoziente}

To know whether a mixture is at equilibrium, and if not in which direction it will evolve, we calculate the same expression as for the constant with the concentrations of the moment. The result is called the **reaction quotient** and is denoted by $Q$:

$$Q_c=\frac{[\mathrm C]^c\,[\mathrm D]^d}{[\mathrm A]^a\,[\mathrm B]^b}\quad\text{with any concentrations}.$$

At equilibrium, and only at equilibrium, $Q=K$. Comparing the two numbers shows the direction of the net transformation.

::: legge Direction of a reaction
- If $Q<K$ the products are too few with respect to equilibrium: the reaction proceeds to the right, forming products, until $Q$ grows to $K$.
- If $Q>K$ the products are too many: the reaction proceeds to the left, until $Q$ falls to $K$.
- If $Q=K$ the system is at equilibrium and the composition does not change.
:::

::: figura quoziente
{"w":660,"h":290,"items":[{"t":"arrow","p":[60,120,620,120],"c":"ax","w":1.6,"head":9},{"t":"text","p":[620,146],"s":"Q","c":"ax","size":14,"a":"end"},{"t":"line","p":[110,114,110,126],"c":"ax","w":1.4},{"t":"text","p":[110,146],"s":"10⁻⁴","c":"muted","size":12},{"t":"line","p":[220,114,220,126],"c":"ax","w":1.4},{"t":"text","p":[220,146],"s":"10⁻²","c":"muted","size":12},{"t":"line","p":[330,114,330,126],"c":"ax","w":1.4},{"t":"text","p":[330,146],"s":"1","c":"muted","size":12},{"t":"line","p":[440,114,440,126],"c":"ax","w":1.4},{"t":"text","p":[440,146],"s":"10²","c":"muted","size":12},{"t":"line","p":[550,114,550,126],"c":"ax","w":1.4},{"t":"text","p":[550,146],"s":"10⁴","c":"muted","size":12},{"t":"line","p":[385,80,385,160],"c":"force3","w":2.4},{"t":"text","p":[385,70],"s":"K","c":"force3","size":15},{"t":"arrow","p":[365,200,235,200],"c":"force2","w":2.2,"head":9},{"t":"text","p":[295,190],"s":"Q < K","c":"force2","size":13},{"t":"text","p":[295,226],"s":"the reaction proceeds","c":"ax","size":12},{"t":"text","p":[295,244],"s":"towards the products","c":"ax","size":12},{"t":"arrow","p":[405,200,535,200],"c":"force4","w":2.2,"head":9},{"t":"text","p":[475,190],"s":"Q > K","c":"force4","size":13},{"t":"text","p":[475,226],"s":"the reaction proceeds","c":"ax","size":12},{"t":"text","p":[475,244],"s":"towards the reactants","c":"ax","size":12},{"t":"text","p":[385,276],"s":"Q = K: equilibrium, no net change","c":"force3","size":12}]}
---
The reaction quotient $Q$ on a logarithmic scale, compared with the constant $K$. To the left of $K$ the reaction forms products, to the right it consumes them; in both cases $Q$ moves towards $K$.
:::

A mixture for the esterification contains $1.0\un{mol}$ of acid, $1.0\un{mol}$ of alcohol, $1.5\un{mol}$ of ester and $1.5\un{mol}$ of water. The quotient is $1.5^2/1.0^2=2.25$, smaller than $4$: more ester will form. A mixture with $0.2\un{mol}$ of acid and of alcohol and $1.0\un{mol}$ of ester and of water has instead $Q=25$, greater than $4$: part of the ester will be hydrolysed.

The quotient also explains the open bottle. As long as it is closed, the gas above the liquid and the dissolved carbon dioxide are in equilibrium. When it is opened, the pressure of the carbon dioxide above the liquid falls to that of the air, the quotient of the solubility equilibrium becomes much larger than the constant, and the gas leaves the solution.

## Equilibrium calculations {#calcoli}

The typical problem asks for the composition at equilibrium starting from a known initial mixture and from the constant. The tidiest method uses a table with three rows, which carry the **initial** concentrations (or amounts, or pressures), their **change** and the values **at equilibrium**. The changes are all linked by stoichiometry to a single unknown, denoted by $x$.

::: metodo Table of amounts
1. Write the balanced equation and the expression of the constant.
2. If it is not evident, calculate $Q$ to establish the direction of the reaction.
3. Fill in the table: initial row, row of the changes expressed with $x$ and the coefficients, equilibrium row as the sum of the two.
4. Substitute the equilibrium values into the expression of the constant and solve for $x$.
5. Calculate the equilibrium concentrations and check that, substituted into the expression, they give back the constant.
:::

::: esempio The dissociation of dinitrogen tetroxide
Into a $1.00\un{L}$ container at $25\,^\circ\mathrm C$ we introduce $0.0400\un{mol}$ of dinitrogen tetroxide. Calculate the concentrations at equilibrium, with $K_c=5.99\times10^{-3}$.

The table is

| | $[\mathrm{N_2O_4}]$ (M) | $[\mathrm{NO_2}]$ (M) |
|---|---|---|
| initial | $0.0400$ | $0$ |
| change | $-x$ | $+2x$ |
| equilibrium | $0.0400-x$ | $2x$ |

and the equation to be solved is
$$\frac{(2x)^2}{0.0400-x}=5.99\times10^{-3}.$$
Rearranging we obtain the quadratic equation
$$4x^2+5.99\times10^{-3}\,x-2.40\times10^{-4}=0,$$
whose only positive solution is $x=7.02\times10^{-3}$. At equilibrium $[\mathrm{NO_2}]=0.0140\un{M}$ and $[\mathrm{N_2O_4}]=0.0330\un{M}$: the fraction of the tetroxide that has dissociated is $17.6\%$. The check, $0.0140^2/0.0330=5.9\times10^{-3}$, gives back the constant to within rounding.
:::

When the constant is very small the reaction proceeds only a little, and the change $x$ is negligible with respect to the initial concentrations of the reactants. The approximation avoids the quadratic equation; it must always be checked at the end, and it is accepted when $x$ turns out to be less than about $5\%$ of the concentration from which it was subtracted.

::: esempio Nitrogen monoxide in an engine
At $2000\un{K}$, a temperature reached in the cylinders of an engine and in lightning, the reaction $\mathrm{N_2}+\mathrm{O_2}\rightleftharpoons2\,\mathrm{NO}$ has an estimated constant $K_p\simeq3.9\times10^{-4}$. What fraction of nitrogen monoxide forms in air, with $p_{\mathrm{N_2}}=0.78\un{bar}$ and $p_{\mathrm{O_2}}=0.21\un{bar}$?

If the pressures of the reactants decrease by $x$, that of nitrogen monoxide grows by $2x$, and
$$\frac{(2x)^2}{(0.78-x)(0.21-x)}=3.9\times10^{-4}.$$
Assuming $x$ to be small with respect to $0.21$, the denominator is about $0.78\times0.21=0.164$, and
$$4x^2\simeq3.9\times10^{-4}\times0.164,\qquad x\simeq4.0\times10^{-3}\un{bar}.$$
The pressure of nitrogen monoxide is $2x\simeq8\times10^{-3}\un{bar}$, that is, about $0.8\%$ of the mixture; $x$ is $1.9\%$ of $0.21$, and the approximation is acceptable. At room temperature, with the constant of the previous list, the same air would contain at equilibrium a pressure of nitrogen monoxide of about $3\times10^{-16}\un{bar}$. The exhaust gases cool too quickly for the monoxide formed in the cylinders to decompose again, and this is one of the tasks of the catalytic converter.
:::

## Gibbs energy and equilibrium {#gibbs}

The chapter [Thermochemistry and calorimetry](unit:chemistry-16) introduced the Gibbs energy and the criterion of spontaneity: at constant temperature and pressure a transformation takes place spontaneously if $\Delta G<0$. The value of $\Delta G$ for a reaction depends, however, on the composition of the mixture. The standard Gibbs energy $\Delta G^\circ$ refers to the complete transformation of the reactants in their standard states into the products in their standard states; in any mixture the Gibbs energy of reaction is

$$\Delta G=\Delta G^\circ+RT\ln Q,$$

where $Q$ is the reaction quotient written with activities, that is, with concentrations in $\mathrm{mol/L}$ and pressures in bars. As the reaction proceeds, $Q$ changes, and $\Delta G$ with it. The reaction stops when $\Delta G=0$: at that moment $Q=K$, and so

::: legge Standard Gibbs energy and equilibrium constant
$$\Delta G^\circ=-RT\ln K,\qquad K=e^{-\Delta G^\circ/(RT)}.$$
:::

The relation links a tabulated quantity, which can be calculated from the standard Gibbs energies of formation, to the number that describes the composition at equilibrium. For the dissociation of dinitrogen tetroxide the tables give $\Delta_\mathrm fG^\circ=51.31\un{kJ/mol}$ for the dioxide and $97.89\un{kJ/mol}$ for the tetroxide, so

$$\Delta G^\circ=2\times51.31-97.89=4.73\un{kJ},$$

$$K=\exp\!\left(-\frac{4730}{8.314\times298.15}\right)=e^{-1.908}\simeq0.148.$$

This is the value of $K_p$ used in the previous sections. The constant is smaller than $1$ because $\Delta G^\circ$ is positive; the dissociation takes place in part all the same, because in a mixture of almost pure tetroxide the term $RT\ln Q$ is very negative and makes $\Delta G$ negative.

::: figura gibbs
{"w":680,"h":306,"items":[{"t":"axes","o":[70,250],"x":[510,""],"y":[224,""],"sx":480,"sy":26,"xt":[[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"],[1,"1.0"]],"yt":[[1,"−2"],[3,"0"],[5,"2"],[7,"4"]]},{"t":"text","p":[86,26],"s":"G − G°(N₂O₄) (kJ)","c":"ax","size":12,"a":"start"},{"t":"text","p":[600,292],"s":"extent ξ (mol)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[70,250],"sx":480,"sy":26,"pts":[[0,3],[0.0025,2.9337587],[0.005,2.8847003],[0.0075,2.8421277],[0.01,2.8037669],[0.0125,2.7685383],[0.015,2.7358059],[0.0175,2.7051494],[0.02,2.6762701],[0.0225,2.6489449],[0.025,2.6230005],[0.0275,2.5982984],[0.03,2.5747254],[0.0325,2.5521875],[0.035,2.5306051],[0.0375,2.5099097],[0.04,2.4900425],[0.0425,2.4709517],[0.045,2.4525918],[0.0475,2.4349222],[0.05,2.4179067],[0.0525,2.4015128],[0.055,2.385711],[0.0575,2.3704744],[0.06,2.3557788],[0.0625,2.3416016],[0.065,2.3279222],[0.0675,2.3147218],[0.07,2.3019826],[0.0725,2.2896883],[0.075,2.2778238],[0.0775,2.2663749],[0.08,2.2553283],[0.0825,2.2446715],[0.085,2.234393],[0.0875,2.2244818],[0.09,2.2149275],[0.0925,2.2057203],[0.095,2.1968511],[0.0975,2.1883111],[0.1,2.1800919],[0.1025,2.1721858],[0.105,2.1645852],[0.1075,2.1572831],[0.11,2.1502726],[0.1125,2.1435473],[0.115,2.137101],[0.1175,2.1309278],[0.12,2.125022],[0.1225,2.1193782],[0.125,2.1139912],[0.1275,2.1088561],[0.13,2.1039681],[0.1325,2.0993225],[0.135,2.094915],[0.1375,2.0907413],[0.14,2.0867973],[0.1425,2.0830791],[0.145,2.0795828],[0.1475,2.0763049],[0.15,2.0732417],[0.1525,2.0703899],[0.155,2.0677461],[0.1575,2.0653071],[0.16,2.0630699],[0.1625,2.0610315],[0.165,2.0591889],[0.1675,2.0575394],[0.17,2.0560803],[0.1725,2.0548088],[0.175,2.0537225],[0.1775,2.0528189],[0.18,2.0520955],[0.1825,2.0515501],[0.185,2.0511802],[0.1875,2.0509839],[0.19,2.0509588],[0.1925,2.0511029],[0.195,2.0514142],[0.1975,2.0518907],[0.2,2.0525305],[0.2025,2.0533316],[0.205,2.0542923],[0.2075,2.0554109],[0.21,2.0566854],[0.2125,2.0581144],[0.215,2.059696],[0.2175,2.0614288],[0.22,2.0633111],[0.2225,2.0653414],[0.225,2.0675183],[0.2275,2.0698402],[0.23,2.0723058],[0.2325,2.0749136],[0.235,2.0776623],[0.2375,2.0805506],[0.24,2.0835772],[0.2425,2.0867408],[0.245,2.0900401],[0.2475,2.093474],[0.25,2.0970412],[0.2525,2.1007407],[0.255,2.1045713],[0.2575,2.1085318],[0.26,2.1126212],[0.2625,2.1168385],[0.265,2.1211825],[0.2675,2.1256523],[0.27,2.1302468],[0.2725,2.1349651],[0.275,2.1398063],[0.2775,2.1447694],[0.28,2.1498535],[0.2825,2.1550576],[0.285,2.160381],[0.2875,2.1658227],[0.29,2.1713818],[0.2925,2.1770577],[0.295,2.1828494],[0.2975,2.1887562],[0.3,2.1947772],[0.3025,2.2009117],[0.305,2.207159],[0.3075,2.2135183],[0.31,2.2199889],[0.3125,2.2265701],[0.315,2.2332612],[0.3175,2.2400615],[0.32,2.2469703],[0.3225,2.253987],[0.325,2.2611109],[0.3275,2.2683415],[0.33,2.275678],[0.3325,2.2831199],[0.335,2.2906666],[0.3375,2.2983175],[0.34,2.306072],[0.3425,2.3139296],[0.345,2.3218896],[0.3475,2.3299516],[0.35,2.3381151],[0.3525,2.3463794],[0.355,2.3547441],[0.3575,2.3632086],[0.36,2.3717726],[0.3625,2.3804354],[0.365,2.3891967],[0.3675,2.3980559],[0.37,2.4070126],[0.3725,2.4160663],[0.375,2.4252166],[0.3775,2.4344631],[0.38,2.4438052],[0.3825,2.4532427],[0.385,2.4627751],[0.3875,2.472402],[0.39,2.482123],[0.3925,2.4919377],[0.395,2.5018457],[0.3975,2.5118467],[0.4,2.5219402],[0.4025,2.532126],[0.405,2.5424036],[0.4075,2.5527728],[0.41,2.5632331],[0.4125,2.5737843],[0.415,2.5844261],[0.4175,2.595158],[0.42,2.6059798],[0.4225,2.6168912],[0.425,2.6278919],[0.4275,2.6389815],[0.43,2.6501599],[0.4325,2.6614267],[0.435,2.6727816],[0.4375,2.6842243],[0.44,2.6957547],[0.4425,2.7073723],[0.445,2.7190771],[0.4475,2.7308687],[0.45,2.7427469],[0.4525,2.7547114],[0.455,2.766762],[0.4575,2.7788985],[0.46,2.7911207],[0.4625,2.8034283],[0.465,2.8158212],[0.4675,2.828299],[0.47,2.8408617],[0.4725,2.853509],[0.475,2.8662408],[0.4775,2.8790568],[0.48,2.8919568],[0.4825,2.9049408],[0.485,2.9180084],[0.4875,2.9311596],[0.49,2.9443942],[0.4925,2.9577119],[0.495,2.9711128],[0.4975,2.9845966],[0.5,2.9981631],[0.5025,3.0118123],[0.505,3.0255439],[0.5075,3.039358],[0.51,3.0532542],[0.5125,3.0672326],[0.515,3.081293],[0.5175,3.0954353],[0.52,3.1096594],[0.5225,3.1239651],[0.525,3.1383524],[0.5275,3.1528212],[0.53,3.1673714],[0.5325,3.1820029],[0.535,3.1967156],[0.5375,3.2115095],[0.54,3.2263844],[0.5425,3.2413403],[0.545,3.2563772],[0.5475,3.271495],[0.55,3.2866935],[0.5525,3.3019729],[0.555,3.317333],[0.5575,3.3327737],[0.56,3.3482952],[0.5625,3.3638972],[0.565,3.3795798],[0.5675,3.395343],[0.57,3.4111867],[0.5725,3.427111],[0.575,3.4431157],[0.5775,3.459201],[0.58,3.4753668],[0.5825,3.4916131],[0.585,3.5079399],[0.5875,3.5243472],[0.59,3.5408351],[0.5925,3.5574035],[0.595,3.5740526],[0.5975,3.5907822],[0.6,3.6075925],[0.6025,3.6244836],[0.605,3.6414553],[0.6075,3.6585078],[0.61,3.6756412],[0.6125,3.6928555],[0.615,3.7101507],[0.6175,3.727527],[0.62,3.7449844],[0.6225,3.762523],[0.625,3.7801429],[0.6275,3.7978441],[0.63,3.8156267],[0.6325,3.833491],[0.635,3.8514369],[0.6375,3.8694645],[0.64,3.887574],[0.6425,3.9057656],[0.645,3.9240393],[0.6475,3.9423952],[0.65,3.9608336],[0.6525,3.9793545],[0.655,3.9979581],[0.6575,4.0166446],[0.66,4.035414],[0.6625,4.0542667],[0.665,4.0732027],[0.6675,4.0922223],[0.67,4.1113256],[0.6725,4.1305128],[0.675,4.1497842],[0.6775,4.1691398],[0.68,4.1885801],[0.6825,4.208105],[0.685,4.227715],[0.6875,4.2474102],[0.69,4.2671909],[0.6925,4.2870573],[0.695,4.3070096],[0.6975,4.3270482],[0.7,4.3471734],[0.7025,4.3673853],[0.705,4.3876843],[0.7075,4.4080707],[0.71,4.4285448],[0.7125,4.4491069],[0.715,4.4697574],[0.7175,4.4904965],[0.72,4.5113246],[0.7225,4.5322421],[0.725,4.5532493],[0.7275,4.5743466],[0.73,4.5955344],[0.7325,4.6168131],[0.735,4.638183],[0.7375,4.6596447],[0.74,4.6811985],[0.7425,4.7028448],[0.745,4.7245841],[0.7475,4.746417],[0.75,4.7683437],[0.7525,4.7903649],[0.755,4.8124811],[0.7575,4.8346927],[0.76,4.8570003],[0.7625,4.8794044],[0.765,4.9019056],[0.7675,4.9245044],[0.77,4.9472015],[0.7725,4.9699975],[0.775,4.9928929],[0.7775,5.0158884],[0.78,5.0389848],[0.7825,5.0621825],[0.785,5.0854824],[0.7875,5.1088852],[0.79,5.1323916],[0.7925,5.1560023],[0.795,5.1797181],[0.7975,5.2035399],[0.8,5.2274684],[0.8025,5.2515045],[0.805,5.2756491],[0.8075,5.299903],[0.81,5.3242673],[0.8125,5.3487427],[0.815,5.3733304],[0.8175,5.3980314],[0.82,5.4228466],[0.8225,5.4477772],[0.825,5.4728242],[0.8275,5.4979888],[0.83,5.5232722],[0.8325,5.5486757],[0.835,5.5742004],[0.8375,5.5998477],[0.84,5.6256188],[0.8425,5.6515153],[0.845,5.6775386],[0.8475,5.7036901],[0.85,5.7299713],[0.8525,5.756384],[0.855,5.7829296],[0.8575,5.80961],[0.86,5.836427],[0.8625,5.8633823],[0.865,5.8904779],[0.8675,5.9177158],[0.87,5.945098],[0.8725,5.9726268],[0.875,6.0003044],[0.8775,6.028133],[0.88,6.0561152],[0.8825,6.0842535],[0.885,6.1125505],[0.8875,6.1410091],[0.89,6.1696321],[0.8925,6.1984226],[0.895,6.2273838],[0.8975,6.2565189],[0.9,6.2858317],[0.9025,6.3153256],[0.905,6.3450046],[0.9075,6.3748729],[0.91,6.4049347],[0.9125,6.4351946],[0.915,6.4656575],[0.9175,6.4963285],[0.92,6.5272129],[0.9225,6.5583167],[0.925,6.589646],[0.9275,6.6212073],[0.93,6.6530078],[0.9325,6.6850549],[0.935,6.7173568],[0.9375,6.7499223],[0.94,6.7827608],[0.9425,6.8158825],[0.945,6.8492988],[0.9475,6.8830216],[0.95,6.9170644],[0.9525,6.9514419],[0.955,6.9861703],[0.9575,7.0212677],[0.96,7.0567543],[0.9625,7.0926529],[0.965,7.1289892],[0.9675,7.1657928],[0.97,7.2030978],[0.9725,7.2409439],[0.975,7.2793781],[0.9775,7.3184571],[0.98,7.35825],[0.9825,7.3988434],[0.985,7.4403489],[0.9875,7.4829157],[0.99,7.5267541],[0.9925,7.5721818],[0.995,7.6197389],[0.9975,7.6705621],[1,7.73]],"c":"force2","w":2.6},{"t":"circle","p":[161.2,196.7,5],"c":"force4"},{"t":"text","p":[171.2,214.7],"s":"equilibrium: ξ ≈ 0.19","c":"force4","size":12,"a":"start"},{"t":"circle","p":[70,172,4],"c":"force3"},{"t":"circle","p":[550,49,4],"c":"force3"},{"t":"text","p":[542,39],"s":"2 NO₂ pure","c":"ax","size":11,"a":"end"},{"t":"text","p":[78,162],"s":"N₂O₄ pure","c":"ax","size":11,"a":"start"},{"t":"plot","o":[70,250],"sx":480,"sy":26,"pts":[[1.04,3],[1.04,7.73]],"c":"force","w":1.6},{"t":"text","p":[575.2,113.6],"s":"ΔG° = 4.73","c":"force","size":12,"a":"start"},{"t":"plot","o":[70,250],"sx":480,"sy":26,"pts":[[0,3],[1.04,3]],"c":"muted","w":1,"dash":true}]}
---
Gibbs energy of a mixture of nitrogen tetroxide and dioxide at $25\,^\circ\mathrm C$ and a total pressure of $1\un{bar}$, as a function of the extent $\xi$ of the dissociation of one mole of tetroxide. The ends are the pure substances, which differ by $\Delta G^\circ=4.73\un{kJ}$; mixing lowers the Gibbs energy, and the minimum, at $\xi\simeq0.19$, is the equilibrium composition.
:::

The figure clarifies the meaning of equilibrium. The Gibbs energy of the mixture has a minimum at an intermediate composition: starting from pure tetroxide the reaction descends towards the minimum, starting from pure dioxide the reverse reaction also descends towards the minimum. The slope of the curve at a point is precisely the $\Delta G$ of the reaction for that composition: negative to the left of the minimum, positive to the right, zero at the minimum. The equilibrium mixture, with $18.9\%$ of the tetroxide dissociated, has a Gibbs energy about $0.95\un{kJ}$ lower than that of pure tetroxide.

::: esempio Which way a mixture goes
A mixture of nitrogen tetroxide and dioxide at $25\,^\circ\mathrm C$ has $p_{\mathrm{NO_2}}=0.10\un{bar}$ and $p_{\mathrm{N_2O_4}}=0.90\un{bar}$. The quotient is $Q=0.10^2/0.90=0.0111$, and
$$\Delta G=4.73\un{kJ}+(2.479\un{kJ})\ln0.0111=4.73-11.15\simeq-6.42\un{kJ}.$$
$\Delta G$ is negative: the tetroxide will continue to dissociate. The same result follows from the comparison $Q=0.0111<K=0.148$.
:::

The relation between $\Delta G^\circ$ and $K$ is logarithmic. At $25\,^\circ\mathrm C$ the product $RT\ln10$ is $5.71\un{kJ/mol}$: every $5.71\un{kJ/mol}$ of $\Delta G^\circ$ correspond to a factor of ten in the constant. A reaction with $\Delta G^\circ=-20\un{kJ/mol}$ has $K\simeq3.2\times10^3$; with $-40\un{kJ/mol}$, $K\simeq1\times10^7$; with $+40\un{kJ/mol}$, $K\simeq1\times10^{-7}$. A few tens of kilojoules are enough to go from a reaction that is practically complete to one that does not take place.

::: figura logk
{"w":660,"h":300,"items":[{"t":"line","p":[66,150,620,150],"c":"ax","w":1.4},{"t":"arrow","p":[330,282,330,20],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,28],"s":"log₁₀ K","c":"ax","size":12,"a":"start"},{"t":"text","p":[618,138],"s":"ΔG° (kJ/mol)","c":"ax","size":12,"a":"end"},{"t":"line","p":[66,146,66,154],"c":"ax","w":1.2},{"t":"text","p":[66,170],"s":"−60","c":"muted","size":11},{"t":"line","p":[154,146,154,154],"c":"ax","w":1.2},{"t":"text","p":[154,170],"s":"−40","c":"muted","size":11},{"t":"line","p":[242,146,242,154],"c":"ax","w":1.2},{"t":"text","p":[242,170],"s":"−20","c":"muted","size":11},{"t":"line","p":[418,146,418,154],"c":"ax","w":1.2},{"t":"text","p":[418,170],"s":"20","c":"muted","size":11},{"t":"line","p":[506,146,506,154],"c":"ax","w":1.2},{"t":"text","p":[506,170],"s":"40","c":"muted","size":11},{"t":"line","p":[594,146,594,154],"c":"ax","w":1.2},{"t":"text","p":[594,170],"s":"60","c":"muted","size":11},{"t":"line","p":[326,215,334,215],"c":"ax","w":1.2},{"t":"text","p":[320,219],"s":"−10","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,182.5,334,182.5],"c":"ax","w":1.2},{"t":"text","p":[320,186.5],"s":"−5","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,117.5,334,117.5],"c":"ax","w":1.2},{"t":"text","p":[320,121.5],"s":"5","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,85,334,85],"c":"ax","w":1.2},{"t":"text","p":[320,89],"s":"10","c":"muted","size":11,"a":"end"},{"t":"plot","o":[330,150],"sx":4.4,"sy":6.5,"pts":[[-60,10.5115452],[60,-10.5115452]],"c":"force2","w":2.6},{"t":"text","p":[164,98.4],"s":"products favoured","c":"force3","size":12,"a":"start"},{"t":"text","p":[462,229.9],"s":"reactants favoured","c":"force4","size":12,"a":"start"},{"t":"text","p":[79.2,189],"s":"every 5.71 kJ/mol: a factor of 10 in K","c":"muted","size":11,"a":"start"}]}
---
Decimal logarithm of the equilibrium constant as a function of the standard Gibbs energy of reaction, at $25\,^\circ\mathrm C$. The line has slope $-1/(RT\ln10)$: a negative standard Gibbs energy corresponds to $K>1$, a positive one to $K<1$.
:::

## Heterogeneous equilibria {#eterogenei}

An equilibrium is **heterogeneous** when it involves substances in different phases. Since pure solids and liquids do not appear in the expression of the constant, many heterogeneous equilibria have very simple constants. The decomposition of calcium carbonate, which in lime kilns produces the calcium oxide used in mortars and in industry,

$$\mathrm{CaCO_3(s)}\rightleftharpoons\mathrm{CaO(s)}+\mathrm{CO_2(g)},\qquad K_p=p_{\mathrm{CO_2}},$$

has as its constant the pressure of carbon dioxide alone. At a fixed temperature, in a closed container that holds both solids, the pressure of the gas takes a precise value, whatever the amount of carbonate and oxide present. The behaviour recalls that of the vapour pressure of a liquid, studied in the chapter [States of matter and transitions](unit:chemistry-11): $\mathrm{H_2O(l)}\rightleftharpoons\mathrm{H_2O(g)}$ too is a heterogeneous equilibrium, with constant $K_p=p_{\mathrm{H_2O}}$.

At $25\,^\circ\mathrm C$ the tables give for the decomposition of the carbonate $\Delta G^\circ=130.6\un{kJ}$, and so $p_{\mathrm{CO_2}}=1.3\times10^{-23}\un{bar}$. The partial pressure of carbon dioxide in air, about $4\times10^{-4}\un{bar}$, is enormously greater: the quotient exceeds the constant, and limestone in contact with air is stable. To decompose it we must heat it until the equilibrium pressure exceeds that of the surrounding gas. With the standard enthalpies and entropies, $\Delta H^\circ=178.4\un{kJ}$ and $\Delta S^\circ=160.6\un{J/K}$, assumed constant, $\Delta G^\circ$ vanishes, and $p_{\mathrm{CO_2}}$ reaches $1\un{bar}$, at

$$T=\frac{\Delta H^\circ}{\Delta S^\circ}=\frac{178{,}400\un{J}}{160.6\un{J/K}}\simeq1110\un{K},$$

about $840\,^\circ\mathrm C$. The measured temperature is around $900\,^\circ\mathrm C$; the difference comes from the approximation of constant $\Delta H^\circ$ and $\Delta S^\circ$. Lime kilns work above this temperature and continually remove the carbon dioxide, which would otherwise accumulate up to the equilibrium pressure. The effect of temperature on the constants will be studied in the chapter [Disturbing the equilibrium](unit:chemistry-20).

::: quotidiano Sparkling water in numbers
The chapter [Solutions and concentration](unit:chemistry-12) described the fizzy drink that goes flat with Henry’s law. That law is a heterogeneous equilibrium, $\mathrm{CO_2(g)}\rightleftharpoons\mathrm{CO_2(aq)}$, with constant $K=[\mathrm{CO_2(aq)}]/p_{\mathrm{CO_2}}$, which for carbon dioxide in water at $25\,^\circ\mathrm C$ is about $0.034\un{mol/(L\,bar)}$, that is, $3.4\times10^{-4}\un{mol/(m^3\,Pa)}$. With a pressure of $3\un{bar}$ under the cap, the equilibrium concentration is about $0.10\un{mol/L}$, almost $4.5\un{g/L}$. In contact with air, where the partial pressure of the gas is about $4\times10^{-4}\un{bar}$, the equilibrium concentration falls to a little more than $10^{-5}\un{mol/L}$, seven thousand times less. The constant fixes the point of arrival; the time needed to get there, which for an open bottle in the refrigerator is many hours, depends on the rate at which the gas reaches the surface or forms bubbles.
:::

::: storia Berthollet, Guldberg and Waage
In 1798 the French chemist Claude Louis Berthollet accompanied Napoleon on the expedition to Egypt. On the shores of the salt lakes of Wadi Natrun he observed deposits of sodium carbonate that formed from the sodium chloride of the waters and the limestone of the ground, that is, the inverse of the reaction that in the laboratory proceeds spontaneously between sodium carbonate and calcium chloride. In his *Essai de statique chimique* of 1803 he concluded that reactions can proceed in both directions and that the abundance of the reactants influences the result. The idea remained qualitative for sixty years. In 1862 Marcellin Berthelot and Léon Péan de Saint-Gilles carefully measured the esterification of acetic acid, showing that it stops at about two thirds whatever the working temperature, and that an excess of alcohol increases the yield. In 1864 Guldberg and Waage, brothers-in-law and colleagues at the University of Christiania, today’s Oslo, formulated the law of mass action; they published it in Norwegian, then in French in 1867, and only the German version of 1879 made it widely known. In the meantime van ’t Hoff had rediscovered it independently.
:::

## Common mistakes {#errori}

::: errore At equilibrium the concentrations are equal
At equilibrium the rates of the forward and reverse reactions are equal. The concentrations are constant, and their values can be very different from one another: in the esterification the ester is twice the acid, in the decomposition of limestone at room temperature the gaseous product is almost absent.
:::

::: errore At equilibrium the reaction stops
The composition stays constant because the two reactions proceed at the same rate. Experiments with isotopes show that the molecules continue to be transformed in both directions.
:::

::: errore The constant changes with the concentrations
At a fixed temperature there is a single constant. When the initial amounts change the equilibrium concentrations change, in such a way that the ratio of the law of mass action stays the same. Only temperature changes the constant.
:::

::: errore Solids go in the expression
Pure solids and liquids have unit activity and stay out of the expression of the constant. Their amount has no influence on the equilibrium, provided that some of them is left.
:::

::: errore A large constant means a fast reaction
The constant concerns the final composition; the rate depends on the activation energy. Hydrogen and oxygen, with an enormous constant, can stay mixed for years without reacting.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- A reversible reaction reaches a state of dynamic equilibrium, in which the forward and reverse reactions have the same rate and the composition stays constant.
- For $a\,\mathrm A+b\,\mathrm B\rightleftharpoons c\,\mathrm C+d\,\mathrm D$ the constant is $K_c=[\mathrm C]^c[\mathrm D]^d/([\mathrm A]^a[\mathrm B]^b)$; solids, pure liquids and the solvent do not appear.
- Reversing the equation the constant becomes the reciprocal; multiplying the coefficients by $n$ it is raised to the power $n$; adding equations the constants multiply.
- For gases $K_p=K_c(RT)^{\Delta n}$.
- If $Q<K$ the reaction proceeds towards the products, if $Q>K$ towards the reactants.
- The equilibrium composition is calculated with a table of amounts; for small constants the changes can be neglected, checking the approximation afterwards.
- $\Delta G=\Delta G^\circ+RT\ln Q$ and, at equilibrium, $\Delta G^\circ=-RT\ln K$; at $25\,^\circ\mathrm C$ a factor of ten in $K$ corresponds to $5.71\un{kJ/mol}$.
:::

## Glossary {#glossario}

- **Reversible reaction**: reaction that can proceed in both directions, indicated by the double arrow.
- **Chemical equilibrium**: state in which the forward and reverse reactions have the same rate and the composition of the system stays constant.
- **Law of mass action**: relation that fixes, at constant temperature, the value of the ratio between the equilibrium concentrations of the products and of the reactants, raised to the stoichiometric coefficients.
- **Equilibrium constant**: value of that ratio; it is denoted by $K_c$ if written with concentrations, by $K_p$ if written with partial pressures.
- **Reaction quotient**: the same expression as the constant, calculated with the concentrations or pressures of any instant.
- **Activity**: concentration or pressure divided by the standard value; it is $1$ for pure solids and liquids.
- **Homogeneous equilibrium**: equilibrium in which all the species are in the same phase.
- **Heterogeneous equilibrium**: equilibrium that involves substances in different phases.
- **Table of amounts**: scheme with initial values, changes and equilibrium values used in equilibrium calculations.
- **Standard Gibbs energy of reaction**: change in Gibbs energy for the transformation of the reactants into the products, all in their standard states; it is linked to the constant by $\Delta G^\circ=-RT\ln K$.
- **Extent of reaction**: quantity that measures how far a reaction has progressed, in moles.
- **Esterification**: reaction between a carboxylic acid and an alcohol that forms an ester and water.

## Exercises {#esercizi}

The exercises are divided into three levels. Where needed use $R=8.314\un{J/(mol\,K)}$, or $R=0.08314\un{L\,bar/(mol\,K)}$, a temperature of $25\,^\circ\mathrm C$ ($298.15\un{K}$) and the thermodynamic data given in the text.

::: esercizio Writing the constants [base]
Write the expression of the equilibrium constant for the reactions
$$\begin{aligned}
&2\,\mathrm{SO_2(g)}+\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{SO_3(g)},\\
&\mathrm{C(s)}+\mathrm{H_2O(g)}\rightleftharpoons\mathrm{CO(g)}+\mathrm{H_2(g)},\\
&\mathrm{PbI_2(s)}\rightleftharpoons\mathrm{Pb^{2+}(aq)}+2\,\mathrm{I^-(aq)}.
\end{aligned}$$
>>> soluzione
In order, $K_c=[\mathrm{SO_3}]^2/([\mathrm{SO_2}]^2[\mathrm{O_2}])$; $K_c=[\mathrm{CO}][\mathrm{H_2}]/[\mathrm{H_2O}]$, without the solid carbon; $K_c=[\mathrm{Pb^{2+}}][\mathrm{I^-}]^2$, the solubility product, without the solid salt.
:::

::: esercizio Linked equations [base]
At $25\,^\circ\mathrm C$ the reaction $\mathrm{N_2O_4(g)}\rightleftharpoons2\,\mathrm{NO_2(g)}$ has $K_p=0.148$. Calculate the constant of the reactions $2\,\mathrm{NO_2}\rightleftharpoons\mathrm{N_2O_4}$, $\tfrac12\,\mathrm{N_2O_4}\rightleftharpoons\mathrm{NO_2}$ and $\mathrm{NO_2}\rightleftharpoons\tfrac12\,\mathrm{N_2O_4}$.
>>> soluzione
The inverse reaction has the constant $1/0.148\simeq6.76$. Halving the coefficients we take the square root, $\sqrt{0.148}\simeq0.385$; the inverse reaction of the latter has the constant $1/0.385\simeq2.60$.
:::

::: esercizio Which way it goes [base]
For the esterification of acetic acid, with $K_c=4$, establish whether each mixture is at equilibrium or in which direction it evolves: (a) $0.50\un{mol}$ of acid, $0.50$ of alcohol, $1.0$ of ester, $1.0$ of water; (b) $2.0$ of acid, $1.0$ of alcohol, $2.0$ of ester, $2.0$ of water; (c) $0.50$ of acid, $0.50$ of alcohol, $1.5$ of ester, $1.0$ of water.
>>> soluzione
(a) $Q=1.0/0.25=4$: at equilibrium. (b) $Q=4.0/2.0=2$, smaller than $K$: more ester forms. (c) $Q=1.5/0.25=6$, greater than $K$: part of the ester is hydrolysed.
:::

::: esercizio The meaning of a constant [base]
For three reactions of the type $\mathrm A\rightleftharpoons\mathrm B$ the constants are $1\times10^{10}$, $1$ and $1\times10^{-10}$. What, in each case, is the ratio $[\mathrm B]/[\mathrm A]$ at equilibrium? Which reaction can be considered complete, which practically absent?
>>> soluzione
For this type of reaction the ratio is equal to the constant. With $K=10^{10}$ one molecule of A is left for every ten billion molecules of B: the reaction is complete. With $K=1$ the two species are in equal amounts. With $K=10^{-10}$ one molecule of B forms for every ten billion of A: the reaction is practically absent.
:::

::: esercizio Limestone in a closed container [base]
At a certain temperature the decomposition $\mathrm{CaCO_3(s)}\rightleftharpoons\mathrm{CaO(s)}+\mathrm{CO_2(g)}$ has $K_p=0.20$. Into a closed container we introduce $10\un{g}$ of calcium carbonate. What pressure of carbon dioxide is established? What would change starting from $20\un{g}$?
>>> soluzione
Since $K_p=p_{\mathrm{CO_2}}$, the pressure at equilibrium is $0.20\un{bar}$. Starting from $20\un{g}$ the pressure is the same, provided that both solids remain in the container: the same amount of carbonate decomposes, that needed to bring the gas to $0.20\un{bar}$ in the volume available.
:::

::: esercizio Water added to the esterification [medio]
Verify the value in the last row of the table of the esterification mixtures: we start from $1\un{mol}$ of acid, $1\un{mol}$ of alcohol and $1\un{mol}$ of water, with $K_c=4$. Why is the conversion smaller than without water?
>>> soluzione
With $x$ moles of ester formed, at equilibrium there are $1-x$ moles of acid and of alcohol, $x$ of ester and $1+x$ of water:
$$\frac{x(1+x)}{(1-x)^2}=4,\qquad3x^2-9x+4=0.$$
The acceptable solution, smaller than $1$, is $x=(9-\sqrt{33})/6\simeq0.543$. The water added is a product: at the beginning the quotient is not zero, and to reach $K$ it is enough to form less ester.
:::

::: esercizio More dilute tetroxide [medio]
Into a $1.00\un{L}$ container at $25\,^\circ\mathrm C$ we introduce $0.0200\un{mol}$ of dinitrogen tetroxide. With $K_c=5.99\times10^{-3}$, calculate the concentrations at equilibrium and the fraction dissociated, and compare it with that of the example in the text.
>>> soluzione
The equation is $(2x)^2/(0.0200-x)=5.99\times10^{-3}$, that is, $4x^2+5.99\times10^{-3}x-1.20\times10^{-4}=0$, with positive solution $x\simeq4.77\times10^{-3}$. At equilibrium $[\mathrm{NO_2}]\simeq9.55\times10^{-3}\un{M}$ and $[\mathrm{N_2O_4}]\simeq0.0152\un{M}$; the fraction dissociated is $23.9\%$, greater than the $17.6\%$ of the example. On dilution the dissociation increases: a result that the next chapter will link to Le Chatelier’s principle.
:::

::: esercizio From thermodynamic data [medio]
With the standard Gibbs energies of formation $\Delta_\mathrm fG^\circ(\mathrm{SO_2})=-300.2\un{kJ/mol}$ and $\Delta_\mathrm fG^\circ(\mathrm{SO_3})=-371.1\un{kJ/mol}$, calculate $\Delta G^\circ$, $K_p$ and $K_c$ at $25\,^\circ\mathrm C$ for the reaction $2\,\mathrm{SO_2(g)}+\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{SO_3(g)}$.
>>> soluzione
$\Delta G^\circ=2(-371.1)-2(-300.2)$, that is, $-141.8\un{kJ}$. The exponent is $141{,}800/(8.314\times298.15)=57.2$, and $K_p=e^{57.2}\simeq7\times10^{24}$. With $\Delta n=2-3=-1$, $K_c=K_p(RT)$, that is, $K_p\times24.79\simeq1.7\times10^{26}$. At room temperature the oxidation of sulfur dioxide is practically complete at equilibrium; in industry it is nevertheless carried out hot and with a catalyst, because at room temperature it is extremely slow.
:::

::: esercizio The sign of ΔG [medio]
A mixture at $25\,^\circ\mathrm C$ contains nitrogen dioxide and tetroxide, both with a partial pressure of $0.50\un{bar}$. Calculate $\Delta G$ for the dissociation of the tetroxide, knowing that $\Delta G^\circ=4.73\un{kJ}$, and say in which direction the mixture evolves.
>>> soluzione
$Q=0.50^2/0.50=0.50$ and
$$\Delta G=4.73+2.479\ln0.50\simeq4.73-1.72=+3.01\un{kJ}.$$
The positive value indicates that the reverse reaction proceeds: part of the dioxide dimerises. Consistently, $Q=0.50$ is greater than $K=0.148$.
:::

::: esercizio Combining two equilibria [medio]
With the constants of the example on nitrogen oxides, $K_1=4.7\times10^{-31}$ and $K_2=2.2\times10^{12}$, calculate $\Delta G^\circ$ of the reaction $\mathrm{N_2(g)}+2\,\mathrm{O_2(g)}\rightleftharpoons2\,\mathrm{NO_2(g)}$ and compare it with twice the standard Gibbs energy of formation of nitrogen dioxide, $51.31\un{kJ/mol}$.
>>> soluzione
$K_3=K_1K_2\simeq1.03\times10^{-18}$ and
$$\Delta G^\circ=-RT\ln K_3=-2.479\un{kJ}\times\ln(1.03\times10^{-18})\simeq102.7\un{kJ},$$
equal, to within the rounding of the two constants, to $2\times51.31=102.62\un{kJ}$. Multiplying the constants is equivalent to adding the Gibbs energies, as required by Hess’s law applied to $\Delta G^\circ$.
:::

::: esercizio Nitrogen monoxide without approximations [avanzato]
Solve exactly the equation of the example on nitrogen monoxide at $2000\un{K}$ and compare with the approximate result. Then estimate the pressure of nitrogen monoxide at equilibrium at $25\,^\circ\mathrm C$, with $K=4.7\times10^{-31}$.
>>> soluzione
Expanding we obtain a quadratic equation with solution $x\simeq3.95\times10^{-3}\un{bar}$, and $p_\mathrm{NO}\simeq7.9\times10^{-3}\un{bar}$; the approximate value, $4.0\times10^{-3}$, differs by about $1\%$. At $25\,^\circ\mathrm C$, $4x^2\simeq4.7\times10^{-31}\times0.164$, so $2x\simeq2.8\times10^{-16}\un{bar}$: the air is, in fact, free of nitrogen monoxide at equilibrium.
:::

::: esercizio Dissociation and total pressure [avanzato]
One mole of dinitrogen tetroxide dissociates by a fraction $\alpha$ at $25\,^\circ\mathrm C$ and total pressure $P$. Show that $K_p=4\alpha^2P/(1-\alpha^2)$ and calculate $\alpha$ for $P=1.0\un{bar}$ and for $P=0.10\un{bar}$, with $K_p=0.148$.
>>> soluzione
At equilibrium there are $1-\alpha$ moles of tetroxide and $2\alpha$ of dioxide, in all $1+\alpha$; the partial pressures are $P(1-\alpha)/(1+\alpha)$ and $2\alpha P/(1+\alpha)$. Substituting,
$$K_p=\frac{4\alpha^2P^2/(1+\alpha)^2}{P(1-\alpha)/(1+\alpha)}=\frac{4\alpha^2P}{1-\alpha^2}.$$
Solving, $\alpha=\sqrt{K_p/(K_p+4P)}$: at $1.0\un{bar}$, $\alpha\simeq0.189$, the minimum of the figure on Gibbs energy; at $0.10\un{bar}$, $\alpha\simeq0.520$.
:::

::: esercizio When limestone decomposes in air [avanzato]
With $\Delta H^\circ=178.4\un{kJ}$ and $\Delta S^\circ=160.6\un{J/K}$, assumed constant, estimate the temperature at which the equilibrium pressure of carbon dioxide above calcium carbonate equals that of the air, $4.2\times10^{-4}\un{bar}$.
>>> soluzione
The condition is $\Delta H^\circ-T\Delta S^\circ=-RT\ln p$, that is,
$$T=\frac{\Delta H^\circ}{\Delta S^\circ-R\ln p}=\frac{178{,}400}{160.6+64.6}\un{K}\simeq792\un{K},$$
about $520\,^\circ\mathrm C$. Above this temperature limestone in contact with air starts to lose carbon dioxide, slowly; for rapid decomposition the kilns work at much higher temperatures, where the equilibrium pressure exceeds $1\un{bar}$.
:::

::: esercizio The Gibbs energy of the esterification [avanzato]
Calculate $\Delta G^\circ$ for the esterification of acetic acid, with $K=4$ at $25\,^\circ\mathrm C$. A mixture has quotient $Q=40$: what is $\Delta G$ and in which direction does it evolve?
>>> soluzione
$\Delta G^\circ=-RT\ln4$, that is, $-2.479\times1.386\simeq-3.44\un{kJ/mol}$. With $Q=40$,
$$\Delta G=-3.44+2.479\ln40\simeq-3.44+9.14=+5.71\un{kJ/mol},$$
and the hydrolysis of the ester proceeds. The value $5.71\un{kJ/mol}$ has a precise reason: $Q$ is ten times $K$.
:::

::: esercizio The gas of a bottle [avanzato]
One litre of sparkling water is in equilibrium with carbon dioxide at $3.0\un{bar}$ and $25\,^\circ\mathrm C$, with Henry’s constant $0.034\un{mol/(L\,bar)}$. Calculate the dissolved concentration in moles and in grams per litre, and the volume of gas, at $25\,^\circ\mathrm C$ and $1\un{bar}$, released when the water reaches equilibrium with the air ($p_{\mathrm{CO_2}}=4.2\times10^{-4}\un{bar}$).
>>> soluzione
The initial concentration is $0.034\times3.0=0.102\un{mol/L}$, that is, $0.102\times44.01\simeq4.5\un{g/L}$. In equilibrium with the air $0.034\times4.2\times10^{-4}\simeq1.4\times10^{-5}\un{mol/L}$ is left, which is negligible. The gas released is therefore about $0.102\un{mol}$, which at $25\,^\circ\mathrm C$ and $1\un{bar}$ occupies $0.102\times24.79\simeq2.5\un{L}$: two and a half times the volume of the water.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original; the rate constants of the reaction $\mathrm A\rightleftharpoons\mathrm B$ and the compositions of the mixtures in the exercises are illustrative, and the trend in time of the esterification in the figures is schematic. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 15-1–15-5 and 15-7 and section 13-5. The numerical data come from the following sources.

1. Gas constant: CODATA 2022 recommended value.
2. Standard enthalpies, Gibbs energies of formation and entropies of $\mathrm{NO}$, $\mathrm{NO_2}$, $\mathrm{N_2O_4}$, $\mathrm{N_2}$, $\mathrm{O_2}$, $\mathrm{H_2O}$, $\mathrm{SO_2}$, $\mathrm{SO_3}$, $\mathrm{CaCO_3}$, $\mathrm{CaO}$ and $\mathrm{CO_2}$: tables of thermodynamic data in appendix D of the textbook by Petrucci et al., consistent with the NBS tables (D. D. Wagman et al., J. Phys. Chem. Ref. Data 11, 1982, supplement 2). The constants at $2000\un{K}$ and the decomposition temperature of limestone are estimates with constant $\Delta H^\circ$ and $\Delta S^\circ$.
3. Equilibrium constant of the esterification of acetic acid with ethanol: M. Berthelot and L. Péan de Saint-Gilles, Ann. Chim. Phys. 65 (1862) 385, 66 (1862) 5 and 68 (1863) 225.
4. Henry’s law constant for carbon dioxide: R. Sander, Atmos. Chem. Phys. 23 (2023) 10901. Fraction of carbon dioxide in air: NOAA Global Monitoring Laboratory.
5. For the history: C. L. Berthollet, *Essai de statique chimique*, Paris, 1803; C. M. Guldberg and P. Waage, *Études sur les affinités chimiques*, Christiania, 1867, and J. Prakt. Chem. 19 (1879) 69; J. H. van ’t Hoff, Ber. Dtsch. Chem. Ges. 10 (1877) 669.
