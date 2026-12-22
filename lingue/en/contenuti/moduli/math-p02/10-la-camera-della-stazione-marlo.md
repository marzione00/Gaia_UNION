---
id: m10
titolo: The camera of the Marlo station
sottotitolo: The sky camera of a weather station mixes the colours a little, and a matrix with two rows and two columns separates them again; the columns measured with lamps of pure colour, the inverse calculated from the determinant, the noise that grows when the determinant is small and the calibration with several lamps that requires least squares
tipo: strumento
livello: applica
minuti: 35
luogo: sito:stazione
concetti: linear transformations of the plane; determinant as an area factor; vectors and linear combinations; least squares and orthogonal projection; quantities, units and scales
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Le colonne indicano dove vanno i vettori”, “L’area spiega il determinante” and “Tre misure, due parametri e una proiezione”; the camera and its coefficients are invented
---
## A camera for the auroras {#camera}

The Statio tempestatum Marlo works on its own and the technicians of the colony {{colonia}} visit it once a month. Besides the sensors for temperature, pressure and wind, on the roof there is a camera that photographs the sky every night, to record the auroras. To distinguish the colours the camera has two channels, one that should respond only to red light and one only to green. Lamberto Lucchesini, who looks after the instruments, knows that the filters are imperfect and also let through a little of the wrong colour, and the images of the auroras come out with their colours mixed. He brings the problem to school, together with the numbers of the calibration.

## The columns of the matrix {#colonne}

Lamberto lit the camera, in the laboratory, with two lamps of pure colour and intensity equal to 1. With the red lamp the red channel read 0.9 and the green one 0.1; with the green lamp the red channel read 0.2 and the green one 0.8. Romilda Ferracuti points out that these two measurements are enough to describe the camera for any light, provided that the camera is linear: if the light contains an intensity $R$ of red and $G$ of green, the readings are $R$ times the first response plus $G$ times the second.

In a formula, the readings $(r,g)$ and the true intensities $(R,G)$ are linked by
$$\begin{pmatrix}r\\g\end{pmatrix}=\begin{pmatrix}0.9&0.2\\0.1&0.8\end{pmatrix}\begin{pmatrix}R\\G\end{pmatrix}.$$
The columns of the matrix are precisely the responses to the two pure lamps: the first column says where the vector $(1,0)$, pure red light, goes, the second where $(0,1)$ goes. Fosca Benvenuti asks in which units the numbers are. Lamberto answers that the intensities are measured in relation to that of the calibration lamps, and the readings on the scale of the sensor: this is why the matrix has pure numbers.

## Going back to the true colours {#inversa}

One night the camera reads $r=0.30$ and $g=0.66$ at one point of an aurora. To obtain the true colours the system has to be solved, that is the transformation inverted. The determinant of the matrix is $0.9\cdot0.8-0.2\cdot0.1=0.70$, different from zero, and the matrix is invertible. For a matrix with rows $(a,b)$ and $(c,d)$ and determinant $D$ different from zero, the inverse has rows $(d,-b)$ and $(-c,a)$, all divided by $D$. Here:
$$\begin{pmatrix}R\\G\end{pmatrix}=\frac{1}{0.70}\begin{pmatrix}0.8&-0.2\\-0.1&0.9\end{pmatrix}\begin{pmatrix}0.30\\0.66\end{pmatrix}\approx\begin{pmatrix}0.154\\0.806\end{pmatrix}.$$
The aurora at that point is almost entirely green: the red channel read 0.30 mostly because its filter lets through a fifth of the green light. The check is made by multiplying by the matrix again: $0.9\cdot0.154+0.2\cdot0.806\approx0.300$ and $0.1\cdot0.154+0.8\cdot0.806\approx0.660$.

The station’s program applies the same inverse to every pixel of every image. Fosca notes that the negative coefficients of the inverse serve to remove the part of the colour that came in from the wrong channel.

## Noise and the determinant {#rumore}

Every reading has a small error, about 0.01 in each channel. Romilda asks how much it weighs on the result. The inverse multiplies the errors by its coefficients: in the worst case, with errors of opposite sign in the two channels, the error on the red is $(0.8+0.2)\cdot0.01/0.70\approx0.014$, and the same on the green. The error grows by about 40%, an acceptable price.

Lamberto tells that the Dulo station has a cheaper camera, with less selective filters: its matrix has rows $(0.6;\,0.4)$ and $(0.4;\,0.6)$. The determinant is $0.36-0.16=0.20$, and the inverse has its coefficients divided by 0.20. With the same error of 0.01 in the readings, the error on the reconstructed colours reaches $(0.6+0.4)\cdot0.01/0.20=0.05$, five times that of the readings.

Romilda explains the phenomenon with geometry. The determinant is the area of the parallelogram built on the two columns, that is on the responses to the two pure colours. When the two responses resemble each other, the columns are almost parallel and the parallelogram is flattened: the camera can hardly tell red from green, and inverting the transformation means amplifying small differences, noise included. With identical filters, the columns would be equal, the determinant zero, and the two colours impossible to separate.

## Three channels {#tre}

The colony’s camera, more modern, has three channels: red, green and blue. Its matrix has three rows and three columns, and each column is the response to a lamp of pure colour. The determinant of a three by three matrix has a similar meaning: its absolute value is the volume of the parallelepiped built on the three columns. If two pure colours give almost equal responses, or if one response is almost a combination of the other two, the parallelepiped is flattened and the volume approaches zero. Lamberto tells that precisely this happens with cheap filters: the blue channel also responds to green, and the reconstructed colours near the boundary between green and blue are the noisiest.

## Calibration with several lamps {#taratura}

Two lamps are enough to determine the matrix, but each measurement has its error. For a more reliable calibration Lamberto uses five lamps, with known mixtures of red and green, and records the readings of each channel. For the red channel there are two unknowns, the coefficients $m_{11}$ and $m_{12}$, and five equations, one per lamp: a system with more equations than unknowns, which with real measurements has no exact solution.

Fosca recognises the situation of the outpost’s meteorites. We choose the pair of coefficients that minimises the sum of the squares of the deviations between readings measured and predicted, and the solution is found by requiring the vector of the deviations to be perpendicular to the columns of the intensities of the lamps. The same is done for the green channel. Lamberto repeats the calibration every year, because the filters age in the cold and the matrix changes slowly.

## What remains {#bilancio}

A linear instrument with several inputs and several outputs is described by a matrix, whose columns are the responses to the pure inputs. To reconstruct the inputs from the outputs the matrix is inverted, which is possible when the determinant is different from zero. A small determinant indicates almost parallel columns and amplifies the errors of measurement, in proportion to its inverse. A calibration with more measurements than unknowns is solved with least squares. The images of the Marlo station, corrected by the inverse matrix, show auroras that are almost entirely green, with red upper edges.

## Check questions {#controllo}

::: esercizio Another reading [medio]
With the matrix of the Marlo station, which true intensities correspond to the readings $r=0.50$ and $g=0.20$?
>>> soluzione
$R=(0.8\cdot0.50-0.2\cdot0.20)/0.70=0.36/0.70\approx0.514$, $G=(-0.1\cdot0.50+0.9\cdot0.20)/0.70=0.13/0.70\approx0.186$.
:::

::: esercizio The determinant of the cheap camera [medio]
For the camera of the Dulo station, work out the inverse and check that, multiplied by the matrix, it gives the identity matrix.
>>> soluzione
The inverse has rows $(3;-2)$ and $(-2;3)$, that is $(0.6;-0.4)$ and $(-0.4;0.6)$ divided by 0.20. The product with the matrix gives $0.6\cdot3+0.4\cdot(-2)=1$ and $0.6\cdot(-2)+0.4\cdot3=0$ in the first row, and so on.
:::

::: esercizio Identical filters [medio]
If the two channels both had response $(0.5;0.5)$ to every pure colour, what would the determinant be? What could be obtained from the readings?
>>> soluzione
The determinant would be $0.25-0.25=0$. The two readings would be equal, $0.5\,(R+G)$, and only the sum $R+G$ could be obtained, never the two separate colours.
:::
