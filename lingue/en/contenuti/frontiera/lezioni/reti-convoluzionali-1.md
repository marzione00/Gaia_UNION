---
unit: reti-convoluzionali-1
titolo: Discrete convolution
sottotitolo: Only nine weights, applied at every point of an image
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Edge detection
In a photograph you recognise the outline of a cup at once. For the computer the photograph is a table of tones, one per square. Which calculations, done on the tones, say where the cup ends and the table begins?
:::

An edge is a place where the tone **changes** in a short space. To notice it, it is enough to compare a square with its neighbours, and to repeat the same comparison everywhere.

## The idea in words {#idea}

::: idea The stencil
Cut a stencil of three squares by three and write a number in every hole. Lay it on a corner of the image, multiply each tone by the number in its hole, add everything up and note the result. Move it by one square and repeat. At the end the notes form a new image: it is bright where the stencil has found what it was looking for.
:::

The stencil is called a **filter**, its numbers are the weights, the new image is a **map**.

The analogy has two limits.

- A real stencil lets through or blocks. A filter has negative weights, and can say “here is the opposite of what I am looking for”.
- Here we choose the numbers. In a network they are learned from the data, together with everything else.

## The guided experiment {#esperimento}

::: previsione Response of a filter to a square
At the centre of the sheet there is an all-white square on a black background. The filter has a column of negative weights on the left, zeros in the middle, a column of positive weights on the right. Where is the map different from zero?
( ) On the whole square.
( ) Along the four sides.
(x) Along the left and right sides, with opposite signs.
( ) Only along the right side, where the weights are positive.
>>> esito
Inside the square the two columns see the same white and cancel out. At the left side the positive column sees white and the negative one sees black: the sum reaches $4$. At the right side the opposite happens, and we have $-4$. Along the horizontal sides, away from the corners, left and right are equal: zero.
:::

::: laboratorio filtri
{"vista":"scorri","scelte":[{"nome":"square","immagine":"quadrato","filtro":"verticali","posto":0},{"nome":"cross","immagine":"croce","filtro":"contorno","posto":0},{"nome":"handwritten digit","immagine":"cifra","filtro":"orizzontali","posto":0},{"nome":"slanting edge","immagine":"obliqua","filtro":"verticali","posto":0}]}
---
Press the play button and watch the window slide. Then change the filter on the same image: which one responds to the slanting edge?
:::

On the slanting edge both the filter for vertical edges and the one for horizontal edges respond, with strength $3$ instead of $4$: an intermediate direction is read in the comparison between the two.

## The formalism {#formalismo}

::: lettura The filter slides
{"w":424,"h":206,"items":[{"t":"rect","p":[18,34,140,140],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[79,55,18,18],"c":"force","r":1},{"t":"rect","p":[99,55,18,18],"c":"force","r":1},{"t":"rect","p":[119,55,18,18],"c":"force","r":1},{"t":"rect","p":[139,55,18,18],"c":"force","r":1},{"t":"rect","p":[79,75,18,18],"c":"force","r":1},{"t":"rect","p":[99,75,18,18],"c":"force","r":1},{"t":"rect","p":[119,75,18,18],"c":"force","r":1},{"t":"rect","p":[139,75,18,18],"c":"force","r":1},{"t":"rect","p":[79,95,18,18],"c":"force","r":1},{"t":"rect","p":[99,95,18,18],"c":"force","r":1},{"t":"rect","p":[119,95,18,18],"c":"force","r":1},{"t":"rect","p":[139,95,18,18],"c":"force","r":1},{"t":"rect","p":[79,115,18,18],"c":"force","r":1},{"t":"rect","p":[99,115,18,18],"c":"force","r":1},{"t":"rect","p":[119,115,18,18],"c":"force","r":1},{"t":"rect","p":[139,115,18,18],"c":"force","r":1},{"t":"rect","p":[79,135,18,18],"c":"force","r":1},{"t":"rect","p":[99,135,18,18],"c":"force","r":1},{"t":"rect","p":[119,135,18,18],"c":"force","r":1},{"t":"rect","p":[139,135,18,18],"c":"force","r":1},{"t":"line","p":[38,74,98,74],"c":"accent","w":3,"parte":"f"},{"t":"line","p":[98,74,98,134],"c":"accent","w":3,"parte":"f"},{"t":"line","p":[98,134,38,134],"c":"accent","w":3,"parte":"f"},{"t":"line","p":[38,134,38,74],"c":"accent","w":3,"parte":"f"},{"t":"text","p":[88,24],"s":"image","size":14.5,"c":"ax"},{"t":"rect","vuoto":true,"p":[188,58,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[201.5,77],"s":"−1","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[216,58,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[229.5,77],"s":"0","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[244,58,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[257.5,77],"s":"1","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[188,86,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[201.5,105],"s":"−2","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[216,86,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[229.5,105],"s":"0","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[244,86,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[257.5,105],"s":"2","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[188,114,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[201.5,133],"s":"−1","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[216,114,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[229.5,133],"s":"0","size":14.5,"c":"force3","parte":"w"},{"t":"rect","vuoto":true,"p":[244,114,27,27],"c":"force3","r":2,"parte":"w"},{"t":"text","p":[257.5,133],"s":"1","size":14.5,"c":"force3","parte":"w"},{"t":"text","p":[230,48],"s":"filter","size":14.5,"c":"force3","parte":"w"},{"t":"arrow","p":[160,104,184,104],"c":"ax","w":2.2},{"t":"arrow","p":[276,104,300,104],"c":"ax","w":2.2},{"t":"rect","p":[306,54,100,100],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[327,55,18,18],"c":"force","r":1},{"t":"rect","p":[347,55,18,18],"c":"force","r":1},{"t":"rect","p":[327,75,18,18],"c":"force","r":1},{"t":"rect","p":[347,75,18,18],"c":"force","r":1},{"t":"rect","p":[327,95,18,18],"c":"force","r":1},{"t":"rect","p":[347,95,18,18],"c":"force","r":1},{"t":"rect","p":[327,115,18,18],"c":"force","r":1},{"t":"rect","p":[347,115,18,18],"c":"force","r":1},{"t":"rect","p":[327,135,18,18],"c":"force","r":1},{"t":"rect","p":[347,135,18,18],"c":"force","r":1},{"t":"line","p":[326,94,346,94],"c":"accent","w":3,"parte":"m"},{"t":"line","p":[346,94,346,114],"c":"accent","w":3,"parte":"m"},{"t":"line","p":[346,114,326,114],"c":"accent","w":3,"parte":"m"},{"t":"line","p":[326,114,326,94],"c":"accent","w":3,"parte":"m"},{"t":"text","p":[356,44],"s":"map","size":14.5,"c":"accent","parte":"m"},{"t":"text","p":[88,196],"s":"7 × 7","size":14,"c":"muted"},{"t":"text","p":[230,196],"s":"3 × 3","size":14,"c":"muted"},{"t":"text","p":[356,196],"s":"5 × 5","size":14,"c":"muted"}]}
---
A filter of side $k$ is laid with its corner at $(r,c)$. The weights $F$ multiply the tones $I$ that lie below, and the sum goes into the map.

$$\parte{m}{M_{r,c}}=b+\sum_{i=0}^{k-1}\sum_{j=0}^{k-1}\parte{w}{F_{i,j}}\;\parte{f}{I_{r+i,\,c+j}}$$

[f] window : the tones covered by the filter; when it moves by one, the window slides by one square
[w] weights : always the same, at every place in the image
[m] map : one value for every possible place, plus a threshold $b$ shared by all
:::

As in every neuron, after the sum comes the activation. With the ramp only the positive responses remain.

**The size of the map.** Along a side of length $n$ a filter of side $k$ has $n-k+1$ places. We can add a **frame** of $p$ zeros on each side, and advance with a **stride** $s$ greater than one:

$$\text{side of the map}=\Big\lfloor\frac{n+2p-k}{s}\Big\rfloor+1.$$

With $k$ odd, $p=\tfrac{k-1}2$ and $s=1$ the map has the same size as the image.

**More channels.** A colour image has three sheets on top of each other: red, green, blue. A filter then has $3$ layers of weights, one per sheet, and sums over all of them: $k\cdot k\cdot3$ weights and a single map. One layer of the network uses many filters together and produces as many maps, which become the channels of the next layer.

::: legge Translation equivariance
Away from the margins, if the image shifts by some squares the map shifts by the same squares and its values stay the same.
:::

This property is called **equivariance** under translations: what a filter learns to recognise in one corner, it recognises everywhere.

**Famous filters.** Nine weights equal to $\tfrac19$ average the neighbours and blur the image. The filter with $8$ in the centre and $-1$ around it responds to every change, in any direction. The one in the experiment is named after Irwin Sobel. In both edge finders the sum of the weights is zero: on a uniform tone they are silent.

::: approfondimento Convolution and cross-correlation
In mathematics the convolution of two functions slides one of them **reversed**: $(f*g)(t)=\sum_sf(s)\,g(t-s)$. It is the sum that gives the distribution of two dice, or the sound of a voice in a room with an echo. Networks skip the reversal, which would be useless: the weights are learned, and a reversed filter is just another filter. Strictly speaking their calculation is called cross-correlation. The more beautiful name has stuck.
:::

## The proofs {#dimostrazione}

**The size.** With the frame the side is $n+2p$. The left edge of the filter can be at $0,s,2s,\dots$ as long as the right edge stays inside, that is as long as $qs+k\le n+2p$. The admissible values of $q$ go from $0$ to $\lfloor\tfrac{n+2p-k}s\rfloor$, and are one more than this number. $\square$

**Equivariance.** Let $I'_{r,c}=I_{r-u,c-v}$ be the shifted image. Then

$$M'_{r,c}=b+\sum_{i,j}F_{i,j}\,I_{r-u+i,\,c-v+j}=M_{r-u,\,c-v}.\qquad\square$$

**A filter that splits.** The filter for vertical edges is the product of a column and a row:

$$\begin{pmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{pmatrix}=\begin{pmatrix}1\\2\\1\end{pmatrix}\begin{pmatrix}-1&0&1\end{pmatrix}.$$

So it is equivalent to two passes: first the difference between right and left, then a mean along the vertical, which damps the noise. For a $k\times k$ filter of this kind the multiplications per place fall from $k^2$ to $2k$. $\square$

**The mean damps the noise.** If every tone has an independent error of variance $\sigma^2$, the mean of nine has variance $9\cdot\tfrac{\sigma^2}{81}=\tfrac{\sigma^2}9$: the typical error is divided by three. In exchange the edges get blurred. $\square$

## Worked examples {#esempi}

::: esempio Computation at a single position
The window covers the tones $(0,1,1)$, $(0,1,1)$, $(0,0,1)$, row by row. How strongly does the filter for vertical edges respond?

**The products.** The right column counts: $1\cdot1+2\cdot1+1\cdot1=4$. The left column gives zero and the middle one has null weights.

**The reading.** It is the largest possible response with tones between $0$ and $1$. The different square at the bottom centre is invisible to this filter.
:::

::: esempio Dimensions of the output map
An image has side $28$. How wide is the map with $k=5$ without a frame? With $k=5$ and $p=2$? With $k=3$, $p=1$ and $s=2$? With $k=28$?

**The calculations.** $28-5+1=24$; $28+4-5+1=28$; $\lfloor\tfrac{28+2-3}2\rfloor+1=13+1=14$; $28-28+1=1$.

**The reading.** The last case is an ordinary neuron: it looks at the whole image just once. A dense layer is a filter as large as the sheet.
:::

::: esempio Weights of a layer with three channels
The first layer of a network reads $64\times64$ images with three channels using $32$ filters $5\times5$ and frame $2$. How many weights does it have? How many multiplications does it do?

**The weights.** Every filter has $5\cdot5\cdot3+1=76$; in all $32\cdot76=2432$.

**The multiplications.** The map stays $64\times64$: $75\cdot32\cdot4096\approx 9.8$ million.

**The reading.** Few weights to learn and many calculations to do: it is the mark of a layer that reuses the same numbers everywhere.
:::

```python Edges in a letter
letter = [
    ".........",
    ".........",
    "..####...",
    "..#......",
    "..###....",
    "..#......",
    "..#......",
    ".........",
    ".........",
]
I = [[int(c == "#") for c in row] for row in letter]
vertical = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]
horizontal = [list(column) for column in zip(*vertical)]

def slide(I, F):
    k = len(F)
    return [[sum(F[i][j] * I[r + i][c + j] for i in range(k) for j in range(k))
             for c in range(len(I[0]) - k + 1)] for r in range(len(I) - k + 1)]

for name, F in (("vertical", vertical), ("horizontal", horizontal)):
    print(name)
    for row in slide(I, F):
        print("".join(f"{v:3}" for v in row))
>>> uscita
vertical
  1  1  0  0 -1 -1  0
  3  2 -1  0 -2 -2  0
  4  2 -2 -1 -2 -1  0
  4  2 -2 -2 -2  0  0
  4  1 -3 -1 -1  0  0
  3  0 -3  0  0  0  0
  1  0 -1  0  0  0  0
horizontal
  1  3  4  4  3  1  0
  1  2  1  0  0  0  0
  0  0  0 -1 -2 -1  0
  0  0  0  0  0  0  0
  0 -1 -3 -3 -1  0  0
 -1 -2 -1  0  0  0  0
 -1 -2 -1  0  0  0  0
```

The stem of the letter F lights up the first column of the map of vertical edges. The upper arm lights up the first row of the other: positive where the white begins, negative two rows below, where it ends.

## Common mistakes {#errori}

::: errore Side of the maps and number of maps
The side of the map depends on filter, frame and stride. How many maps come out depends on how many filters we have put in. The number of weights depends on filters and channels, and the side of the image has nothing to do with it.
:::

::: errore Neglected input channels
A “$3\times3$” filter on the second layer, after a layer of $64$ maps, has $3\cdot3\cdot64$ weights. The depth of the filter is always that of what it receives.
:::

::: errore Edge effects of padding
The frame of zeros invents a black background around the image. Near the margins the filter sees an edge that the scene lacks, and the map lies along a strip as wide as the frame.
:::

## Exercises {#esercizi}

::: esercizio Map of a rectangular image [base]
An image is $100\times60$. Find the size of the map with a $7\times7$ filter without a frame, and with the same filter, frame $3$ and stride $2$.
>>> soluzione
**Without a frame.** $94\times54$.
---
**With frame and stride.** $\lfloor\tfrac{100+6-7}2\rfloor+1=49+1=50$ and $\lfloor\tfrac{60+6-7}2\rfloor+1=29+1=30$: $50\times30$.
:::

::: esercizio Filter for isolated points [base]
Write a $3\times3$ filter that gives its largest response on an isolated white dot and zero on every uniform tone. How strongly does it respond at the centre of a horizontal white line one square wide?
>>> soluzione
**The filter.** $8$ in the centre and $-1$ in the other eight holes: the sum is zero.
---
**On the line.** The centre and the two side neighbours are white: $8-1-1=6$. On the isolated dot it responds $8$.
:::

::: esercizio Composition of two filters [medio]
You apply the filter $(1,1)$, two wide, and then $(1,1)$ again to a row of tones. Which single filter does the same job? And three times? What happens if we repeat many times?
>>> soluzione
**Twice.** $(x_c+x_{c+1})+(x_{c+1}+x_{c+2})$: the filter is $(1,2,1)$.
---
**Three times.** $(1,3,3,1)$: the rows of Pascal's triangle.
---
**Many times.** The binomial coefficients, divided by their sum, approach a bell: blurring many times is equivalent to blurring with a Gaussian.
:::

::: esercizio Convolution as a Toeplitz matrix [medio]
On a row of five tones the filter $(a,b,c)$ without a frame gives three outputs. Write the $3\times5$ matrix that does the same calculation. How many different weights does it contain, and how many would a dense layer have?
>>> soluzione
**The matrix.** The rows are $(a,b,c,0,0)$, $(0,a,b,c,0)$, $(0,0,a,b,c)$.
---
**The weights.** Three different ones. A dense layer would have $15$, all free.
---
**The reading.** A filter is a dense layer with two more rules: many weights are fixed at zero, and the others are forced to be equal.
:::

::: esercizio Direction of the brightness gradient [avanzato]
A tone grows slowly: $I(x,y)=\alpha x+\beta y$, with $x$ to the right and $y$ downwards. How strongly do the filters for vertical and horizontal edges respond? How do you recover the direction and the rate of growth from the two numbers?
>>> soluzione
**The first filter.** On every row the difference between right and left is $2\alpha$; with the weights $1,2,1$ we get $8\alpha$, and the part in $y$ cancels.
---
**The second**, by symmetry, gives $8\beta$.
---
**The direction.** The vector of the two results is $8(\alpha,\beta)$, that is eight times the gradient: the angle is that of steepest growth and the length, divided by eight, is the rate. The edge runs perpendicular to that direction.
:::

## Did you get it? {#domande}

::: domanda Zero response on a uniform region
A filter gives zero at every point of a wall painted in uniform grey. What can we conclude?
(x) The sum of its weights is zero. | On a constant tone the response is the tone times the sum of the weights.
( ) All its weights are null. | It is enough that they cancel out, as in edge finders.
( ) The wall is too large for the filter. | The filter looks only at its window, whatever the wall.
:::

::: domanda Parameters and image size
The same layer of filters is used on images with twice the side. What changes?
( ) The number of weights, which becomes four times larger. | It would happen with a dense layer.
( ) Nothing. | The maps double their side, and the calculations become about four times as many.
(x) The number of calculations and the size of the maps. | The weights stay the same: they slide over more places.
:::

::: domanda Function of the negative weights
Why does an edge finder need negative weights?
( ) To make the image darker. | What counts is the difference between two areas, the mean tone of the map is a consequence.
(x) To compare: adding on one side and subtracting on the other. | With all positive weights it would also respond to a bright uniform area.
( ) To reduce the noise. | For that we need a mean, with all positive weights.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A filter multiplies and adds the tones of a small window, and repeats the same calculation at every place.
- The resulting map is bright where the image resembles the pattern of the weights.
- Side of the map: $\lfloor\tfrac{n+2p-k}s\rfloor+1$.
- If the image shifts, the map shifts with it.
:::

**Before this lesson**: [The artificial neuron and universal approximation](unit:gradiente-e-retropropagazione-1).

**After this lesson**: [Weight sharing](unit:reti-convoluzionali-2).

**Further reading**: V. Dumoulin, F. Visin, “A guide to convolution arithmetic for deep learning”, 2016; R. Gonzalez, R. Woods, *Digital Image Processing*; I. Goodfellow, Y. Bengio, A. Courville, *Deep Learning*, chapter 9.
