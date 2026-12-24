# Varietà del programma dei moduli didattici

Questo file è generato da `node scripts/documenti/varieta-moduli.mjs`; `tests/didattica/collaudo-moduli.test.mjs` controlla che corrisponda al codice.

Il programma dei moduli chiede venti moduli per pianeta scritti per quel pianeta, con i suoi numeri, i suoi luoghi e le sue voci. La struttura è la stessa dappertutto, perché la guida editoriale la fissa e `tests/didattica/moduli.test.mjs` la controlla: da qui si misura quanto differisca il contenuto. Il testo di ogni pianeta è ridotto a parole minuscole senza punteggiatura, formule e marcatori, e descritto dall'insieme delle sue sequenze di 3 parole; la somiglianza di due pianeti è la quota di sequenze che hanno in comune (indice di Jaccard). I concetti delle carte editoriali si confrontano allo stesso modo.

## Quanto è grande il programma

I 125 pianeti con moduli portano 2365 moduli e 2.871.720 parole, di cui 427.707 nell'autovalutazione (15%), con 8539 esercizi e domande di controllo, 19.004 sezioni e 102.890 minuti di lavoro dichiarati. Le 30 aree della galassia hanno tutte almeno un pianeta con moduli.

| Disciplina | Pianeti | Moduli | Parole | Autovalutazione | Esercizi | Concetti distinti |
|---|---:|---:|---:|---:|---:|---:|
| Matematica | 25 | 450 | 559.260 | 14% | 1702 | 466 |
| Fisica | 40 | 720 | 895.564 | 14% | 2658 | 597 |
| Chimica | 25 | 497 | 571.890 | 15% | 1639 | 437 |
| Biologia | 35 | 698 | 845.006 | 17% | 2540 | 711 |

## Nessun pianeta scritto come un altro

Le 7750 coppie di pianeti condividono in mediana 0,6% delle loro sequenze di 3 parole; la coppia più vicina, «La zona abitabile» (pianeta 97) e «Atmosfere, effetto serra e clima» (pianeta 98), ne condivide 3,3%. Nessuna coppia supera la quota di 20% oltre la quale due testi si leggono come varianti dello stesso. La quota non scende a zero perché le quattro discipline condividono il lessico della scienza e ogni pianeta nomina la propria colonia e i propri luoghi.

Le carte editoriali elencano 2167 concetti distinti, da 12 a 30 per pianeta; 2049 compaiono su un solo pianeta. La coppia di pianeti con più concetti in comune, «La zona abitabile» (pianeta 97) e «Atmosfere, effetto serra e clima» (pianeta 98), ne condivide 21%.

Le voci che parlano nei moduli sono 547 persone distinte, da 4 a 5 per pianeta.

## Dove stanno i moduli

Ogni modulo è collocato in un luogo della zona del pianeta. I moduli dei 125 pianeti occupano in mediana 17 luoghi distinti per pianeta, fra insediamenti, siti costruiti, luoghi rari e luoghi minori.

| Genere di luogo | Mediana per pianeta | Minimo | Massimo |
|---|---:|---:|---:|
| Insediamenti | 1 | 1 | 2 |
| Siti costruiti | 10 | 7 | 13 |
| Luoghi rari | 4 | 2 | 7 |
| Luoghi minori | 2 | 0 | 7 |

## Quanto sono lunghi i moduli

I moduli vanno da 507 a 3013 parole. Per pianeta la somma va da 22.014 a 30.105 parole, in mediana 22.388, e l'autovalutazione resta fra 12% e 18% delle parole.

## Pianeti

Parole del modulo più corto e del più lungo nell'ultima colonna.

| Pianeta | Disciplina | Moduli | Tipi | Parole | Autovalutazione | Esercizi | Concetti | Luoghi | Corto / lungo |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1. Linguaggio e ragionamento matematico | Matematica | 18 | 16 | 22.148 | 15% | 59 | 21 | 17 | 774 / 1624 |
| 2. Algebra | Matematica | 18 | 16 | 22.150 | 15% | 62 | 20 | 17 | 677 / 1714 |
| 3. Radicali | Matematica | 18 | 16 | 22.164 | 17% | 65 | 19 | 17 | 1011 / 1526 |
| 4. Equazioni e sistemi | Matematica | 18 | 16 | 22.157 | 15% | 65 | 19 | 17 | 757 / 1694 |
| 5. Disequazioni | Matematica | 18 | 16 | 22.157 | 14% | 65 | 19 | 17 | 776 / 1616 |
| 6. Esponenziali e logaritmi | Matematica | 18 | 16 | 22.200 | 14% | 58 | 20 | 17 | 759 / 1987 |
| 7. Geometria analitica | Matematica | 18 | 16 | 22.218 | 14% | 69 | 19 | 17 | 927 / 1729 |
| 8. Funzioni | Matematica | 18 | 16 | 22.190 | 13% | 69 | 19 | 17 | 964 / 1726 |
| 9. Trigonometria | Matematica | 18 | 16 | 22.154 | 12% | 83 | 19 | 17 | 646 / 1700 |
| 10. Combinatoria, probabilità e statistica | Matematica | 18 | 16 | 22.193 | 14% | 68 | 19 | 17 | 980 / 1543 |
| 11. Geometria elementare | Matematica | 18 | 16 | 22.229 | 13% | 69 | 19 | 17 | 842 / 1636 |
| 12. Dagli zeri alla struttura di un polinomio | Matematica | 18 | 16 | 22.152 | 12% | 81 | 19 | 17 | 576 / 1532 |
| 13. Esistenza, unicità e approssimazione | Matematica | 18 | 16 | 22.131 | 13% | 66 | 19 | 17 | 880 / 1534 |
| 14. Ragionamento, conteggio e infinito | Matematica | 18 | 16 | 22.171 | 12% | 65 | 19 | 17 | 866 / 1639 |
| 15. Vettori, matrici, dati e vincoli | Matematica | 18 | 16 | 22.180 | 13% | 65 | 19 | 17 | 711 / 1544 |
| 16. Complessi, aritmetica e polinomi | Matematica | 18 | 16 | 22.176 | 13% | 68 | 20 | 17 | 903 / 1629 |
| 17. Limiti, variazione e accumulazione | Matematica | 18 | 16 | 22.191 | 13% | 73 | 18 | 17 | 715 / 1591 |
| 18. Radici, campi e nuovi sistemi numerici | Matematica | 18 | 16 | 22.759 | 14% | 69 | 18 | 17 | 1014 / 1637 |
| 19. Geometrie, trasformazioni e simmetrie | Matematica | 18 | 16 | 22.165 | 14% | 69 | 18 | 17 | 995 / 1572 |
| 20. Probabilità, informazione e fenomeni collettivi | Matematica | 18 | 16 | 22.165 | 14% | 68 | 18 | 17 | 1064 / 1677 |
| 21. Iterazioni, stabilità e precisione numerica | Matematica | 18 | 16 | 22.249 | 13% | 76 | 18 | 17 | 950 / 1639 |
| 22. Onde, frequenze e ricostruzione | Matematica | 18 | 16 | 22.119 | 14% | 68 | 18 | 17 | 959 / 1613 |
| 23. Reti, conservazione e strategie | Matematica | 18 | 16 | 26.069 | 17% | 68 | 18 | 17 | 1073 / 2290 |
| 24. Scala, energia, equilibrio e trasformazioni | Matematica | 18 | 16 | 22.458 | 17% | 68 | 18 | 17 | 963 / 1878 |
| 25. Oscillazioni, molecole e quantizzazione | Matematica | 18 | 16 | 22.315 | 15% | 66 | 18 | 17 | 1052 / 1750 |
| 26. Misure, unità e incertezza | Fisica | 18 | 16 | 22.444 | 16% | 55 | 18 | 17 | 866 / 1788 |
| 27. Vettori e sistemi di riferimento | Fisica | 18 | 16 | 22.729 | 14% | 56 | 20 | 18 | 839 / 1988 |
| 28. Moto rettilineo uniforme | Fisica | 18 | 16 | 22.075 | 13% | 51 | 18 | 17 | 818 / 1652 |
| 29. Moto uniformemente accelerato | Fisica | 18 | 16 | 22.018 | 14% | 53 | 18 | 18 | 806 / 1560 |
| 30. Traiettorie e lanci | Fisica | 18 | 16 | 22.014 | 13% | 56 | 18 | 17 | 623 / 1631 |
| 31. Forze e leggi di Newton | Fisica | 18 | 16 | 22.322 | 15% | 55 | 19 | 17 | 967 / 1894 |
| 32. Attrito e vincoli | Fisica | 18 | 16 | 22.234 | 14% | 53 | 19 | 17 | 806 / 2085 |
| 33. Lavoro ed energia | Fisica | 18 | 16 | 22.218 | 14% | 56 | 17 | 17 | 761 / 1840 |
| 34. Quantità di moto e urti | Fisica | 18 | 16 | 22.208 | 14% | 56 | 18 | 17 | 821 / 1927 |
| 35. Rotazione e momento d’inerzia | Fisica | 18 | 16 | 22.313 | 14% | 65 | 16 | 17 | 824 / 2015 |
| 36. Momenti, leve ed equilibrio | Fisica | 18 | 16 | 22.328 | 13% | 57 | 16 | 17 | 974 / 1795 |
| 37. Gravitazione | Fisica | 18 | 16 | 22.343 | 14% | 67 | 16 | 17 | 883 / 1788 |
| 38. Orbite circolari | Fisica | 18 | 16 | 22.385 | 15% | 65 | 16 | 17 | 926 / 1614 |
| 39. Fluidi e pressione | Fisica | 18 | 16 | 22.362 | 13% | 58 | 16 | 17 | 838 / 2266 |
| 40. Galleggiamento e Archimede | Fisica | 18 | 16 | 22.131 | 14% | 55 | 16 | 17 | 727 / 1816 |
| 41. Oscillazioni armoniche | Fisica | 18 | 16 | 24.524 | 14% | 51 | 20 | 17 | 507 / 3013 |
| 42. Onde e sovrapposizione | Fisica | 18 | 16 | 22.148 | 14% | 66 | 16 | 17 | 734 / 1756 |
| 43. Gas ideali | Fisica | 18 | 16 | 22.755 | 15% | 71 | 16 | 17 | 707 / 1904 |
| 44. Calore e capacità termica | Fisica | 18 | 16 | 22.226 | 14% | 69 | 16 | 17 | 750 / 1599 |
| 45. Termodinamica e rendimento | Fisica | 18 | 16 | 22.206 | 13% | 69 | 16 | 17 | 659 / 1578 |
| 46. Cariche e campo elettrico | Fisica | 18 | 16 | 22.120 | 14% | 68 | 16 | 17 | 608 / 1533 |
| 47. Potenziale ed energia elettrica | Fisica | 18 | 16 | 22.344 | 14% | 73 | 16 | 17 | 762 / 1699 |
| 48. Circuiti e legge di Ohm | Fisica | 18 | 16 | 22.266 | 14% | 81 | 16 | 17 | 737 / 1596 |
| 49. Induzione elettromagnetica | Fisica | 18 | 16 | 22.148 | 13% | 82 | 16 | 17 | 659 / 1718 |
| 50. Fotoni ed energia quantizzata | Fisica | 18 | 16 | 22.133 | 14% | 86 | 16 | 17 | 754 / 1548 |
| 51. Materia, proprietà e densità | Chimica | 19 | 17 | 22.441 | 16% | 48 | 20 | 18 | 932 / 1899 |
| 52. Atomi, isotopi e massa media | Chimica | 20 | 18 | 22.797 | 14% | 48 | 20 | 19 | 736 / 1708 |
| 53. Mole e quantità di sostanza | Chimica | 20 | 18 | 22.446 | 13% | 50 | 18 | 19 | 850 / 1638 |
| 54. Livelli atomici e spettri | Chimica | 20 | 18 | 23.626 | 13% | 58 | 23 | 19 | 717 / 2022 |
| 55. Periodicità e carica efficace | Chimica | 20 | 18 | 22.543 | 13% | 56 | 21 | 19 | 824 / 1677 |
| 56. Legame ionico e interazioni elettrostatiche | Chimica | 20 | 18 | 22.366 | 13% | 56 | 18 | 19 | 750 / 1609 |
| 57. Legame covalente ed energia di legame | Chimica | 20 | 18 | 22.571 | 14% | 57 | 16 | 19 | 965 / 1592 |
| 58. Geometria molecolare e VSEPR | Chimica | 20 | 18 | 22.703 | 13% | 58 | 17 | 19 | 945 / 1673 |
| 59. Forze intermolecolari | Chimica | 20 | 18 | 22.465 | 14% | 55 | 15 | 19 | 943 / 1616 |
| 60. Gas e stato aeriforme | Chimica | 20 | 18 | 22.388 | 13% | 57 | 16 | 19 | 881 / 1596 |
| 61. Stati della materia e transizioni | Chimica | 20 | 18 | 22.345 | 13% | 55 | 16 | 19 | 922 / 1660 |
| 62. Soluzioni e concentrazione | Chimica | 20 | 18 | 22.276 | 14% | 66 | 15 | 19 | 873 / 1596 |
| 63. Solubilità ed equilibrio eterogeneo | Chimica | 20 | 18 | 22.407 | 12% | 65 | 14 | 19 | 876 / 1665 |
| 64. Stechiometria e reagente limitante | Chimica | 20 | 18 | 22.267 | 15% | 68 | 13 | 19 | 921 / 1605 |
| 65. Resa e bilanci di materia | Chimica | 20 | 18 | 22.280 | 13% | 59 | 13 | 19 | 947 / 1638 |
| 66. Termochimica e calorimetria | Chimica | 20 | 18 | 22.856 | 12% | 63 | 15 | 19 | 806 / 1794 |
| 67. Velocità di reazione | Chimica | 20 | 18 | 22.021 | 12% | 65 | 16 | 19 | 808 / 1595 |
| 68. Temperatura e attivazione | Chimica | 20 | 18 | 22.228 | 12% | 67 | 16 | 19 | 708 / 1669 |
| 69. Equilibrio chimico | Chimica | 20 | 18 | 22.794 | 18% | 86 | 23 | 19 | 789 / 1748 |
| 70. Perturbazioni dell’equilibrio | Chimica | 20 | 18 | 24.574 | 18% | 87 | 23 | 19 | 998 / 1834 |
| 71. Acidi, basi e pH | Chimica | 18 | 16 | 22.799 | 17% | 61 | 20 | 17 | 605 / 2168 |
| 72. Soluzioni tampone | Chimica | 20 | 18 | 25.794 | 18% | 89 | 22 | 19 | 939 / 1803 |
| 73. Ossidazione, riduzione ed elettrochimica | Chimica | 20 | 18 | 24.080 | 18% | 89 | 25 | 19 | 831 / 1909 |
| 74. Chimica organica e scheletri carboniosi | Chimica | 20 | 18 | 24.364 | 17% | 90 | 25 | 19 | 833 / 1693 |
| 75. Polimeri e materiali | Chimica | 20 | 18 | 22.459 | 18% | 86 | 23 | 19 | 723 / 1797 |
| 76. Che cos'è la vita | Biologia | 20 | 18 | 22.963 | 18% | 87 | 25 | 19 | 771 / 2116 |
| 77. Cellule, scala e superficie | Biologia | 20 | 18 | 22.745 | 17% | 87 | 20 | 19 | 672 / 2031 |
| 78. Membrane e protocellule | Biologia | 20 | 18 | 22.532 | 16% | 87 | 20 | 19 | 668 / 1897 |
| 79. Elementi e molecole della vita nello spazio | Biologia | 20 | 18 | 22.467 | 16% | 87 | 20 | 19 | 605 / 1862 |
| 80. Meteoriti, comete e campioni di asteroidi | Biologia | 20 | 18 | 22.624 | 16% | 87 | 20 | 19 | 564 / 1750 |
| 81. Chiralità e omochiralità | Biologia | 20 | 18 | 24.889 | 17% | 71 | 24 | 19 | 740 / 2299 |
| 82. Miller-Urey e la sintesi prebiotica | Biologia | 20 | 18 | 22.612 | 16% | 71 | 24 | 19 | 783 / 1690 |
| 83. Energia, enzimi e catalisi | Biologia | 20 | 18 | 23.046 | 17% | 71 | 30 | 19 | 867 / 1981 |
| 84. Sorgenti idrotermali e metabolismo primordiale | Biologia | 20 | 18 | 22.492 | 17% | 71 | 26 | 19 | 637 / 1876 |
| 85. Il mondo a RNA | Biologia | 20 | 18 | 22.771 | 15% | 71 | 25 | 19 | 711 / 1933 |
| 86. DNA, codice genetico ed espressione | Biologia | 20 | 18 | 22.459 | 15% | 71 | 25 | 19 | 912 / 1698 |
| 87. Mutazioni e soglia d'errore | Biologia | 20 | 18 | 22.412 | 15% | 71 | 25 | 19 | 915 / 1718 |
| 88. Ereditarietà e selezione naturale | Biologia | 20 | 18 | 22.262 | 15% | 71 | 25 | 19 | 899 / 1651 |
| 89. Deriva genetica | Biologia | 20 | 18 | 22.279 | 15% | 71 | 25 | 19 | 839 / 1867 |
| 90. L'albero universale e LUCA | Biologia | 20 | 18 | 22.865 | 17% | 71 | 25 | 19 | 924 / 1659 |
| 91. Le prime tracce della vita e il tempo geologico | Biologia | 20 | 18 | 22.373 | 15% | 71 | 20 | 19 | 925 / 1613 |
| 92. Ossigeno, endosimbiosi e cellule complesse | Biologia | 20 | 18 | 22.102 | 16% | 71 | 21 | 19 | 906 / 1580 |
| 93. Estremofili | Biologia | 20 | 18 | 22.126 | 17% | 71 | 20 | 19 | 859 / 1670 |
| 94. Respirazione, fermentazione e chemiosintesi | Biologia | 20 | 18 | 22.257 | 17% | 71 | 20 | 19 | 931 / 1821 |
| 95. Fotosintesi e luce di altre stelle | Biologia | 20 | 18 | 22.673 | 18% | 71 | 20 | 19 | 929 / 1758 |
| 96. Crescita delle popolazioni microbiche | Biologia | 20 | 18 | 23.353 | 18% | 71 | 23 | 19 | 972 / 1888 |
| 97. La zona abitabile | Biologia | 20 | 18 | 24.605 | 18% | 71 | 20 | 19 | 997 / 2070 |
| 98. Atmosfere, effetto serra e clima | Biologia | 20 | 18 | 25.215 | 18% | 71 | 21 | 19 | 984 / 2182 |
| 99. Abitabilità attorno alle nane rosse | Biologia | 20 | 18 | 24.617 | 18% | 71 | 22 | 19 | 951 / 1956 |
| 100. Biosfera, albedo e Daisyworld | Biologia | 20 | 18 | 24.692 | 18% | 71 | 25 | 19 | 1028 / 1714 |
| 101. Marte: acqua e abitabilità passata | Biologia | 18 | 16 | 22.687 | 16% | 53 | 19 | 17 | 817 / 2059 |
| 102. Cercare la vita su Marte | Biologia | 20 | 18 | 27.418 | 18% | 71 | 25 | 19 | 1141 / 1925 |
| 103. Europa e gli oceani sotto il ghiaccio | Biologia | 20 | 18 | 27.151 | 18% | 71 | 23 | 19 | 1077 / 1917 |
| 104. Encelado e i suoi pennacchi | Biologia | 20 | 18 | 26.401 | 18% | 70 | 25 | 19 | 1072 / 1988 |
| 105. Titano, la chimica senza acqua | Biologia | 20 | 18 | 26.081 | 18% | 70 | 25 | 19 | 685 / 1781 |
| 106. Scoprire gli esopianeti | Biologia | 20 | 18 | 26.604 | 18% | 70 | 24 | 19 | 1036 / 1753 |
| 107. Atmosfere degli esopianeti e JWST | Biologia | 20 | 18 | 27.803 | 18% | 70 | 22 | 19 | 1104 / 2029 |
| 108. Biofirme e falsi positivi | Biologia | 20 | 18 | 26.877 | 17% | 70 | 23 | 19 | 976 / 1925 |
| 109. Panspermia e protezione planetaria | Biologia | 20 | 18 | 28.448 | 18% | 70 | 23 | 19 | 995 / 1907 |
| 110. Tecnofirme, SETI ed equazione di Drake | Biologia | 20 | 18 | 30.105 | 18% | 70 | 23 | 19 | 1046 / 2450 |
| 111. Onde elettromagnetiche e pressione della luce | Fisica | 18 | 16 | 22.329 | 14% | 91 | 14 | 17 | 689 / 1758 |
| 112. Specchi, lenti e telescopi | Fisica | 18 | 16 | 22.385 | 14% | 89 | 12 | 17 | 633 / 1795 |
| 113. Interferenza e interferometri | Fisica | 18 | 16 | 22.508 | 13% | 72 | 12 | 17 | 993 / 1664 |
| 114. Diffrazione e potere risolutivo | Fisica | 18 | 16 | 22.365 | 13% | 73 | 12 | 17 | 944 / 1628 |
| 115. Radiazione termica e luce delle stelle | Fisica | 18 | 16 | 22.393 | 13% | 74 | 12 | 17 | 778 / 1643 |
| 116. Legge di Gauss: gusci, pianeti e condensatori | Fisica | 18 | 16 | 22.562 | 13% | 68 | 12 | 17 | 772 / 1756 |
| 117. Particelle cariche nei campi magnetici | Fisica | 18 | 16 | 22.537 | 14% | 66 | 12 | 17 | 1076 / 1770 |
| 118. Correnti, dipoli e dinamo dei pianeti | Fisica | 18 | 16 | 22.559 | 13% | 65 | 12 | 17 | 979 / 1655 |
| 119. Induzione, circuiti oscillanti e radio | Fisica | 18 | 16 | 22.353 | 13% | 65 | 12 | 17 | 979 / 1654 |
| 120. Equazioni di Maxwell e magnetismo della materia | Fisica | 18 | 16 | 22.370 | 13% | 66 | 12 | 17 | 869 / 1686 |
| 121. Relatività ristretta | Fisica | 18 | 16 | 22.358 | 13% | 78 | 12 | 17 | 853 / 1639 |
| 122. Onde di materia, atomi e righe spettrali | Fisica | 18 | 16 | 22.439 | 14% | 69 | 12 | 17 | 1034 / 1620 |
| 123. Nuclei, decadimenti e datazioni | Fisica | 18 | 16 | 22.405 | 15% | 68 | 12 | 17 | 960 / 1875 |
| 124. Energia dal nucleo: fusione nelle stelle | Fisica | 18 | 16 | 22.547 | 13% | 72 | 12 | 17 | 884 / 1740 |
| 125. Particelle, espansione e Big Bang | Fisica | 18 | 16 | 22.460 | 15% | 68 | 12 | 17 | 874 / 1734 |
