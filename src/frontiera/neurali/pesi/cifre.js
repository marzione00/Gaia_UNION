/** Una rete densa che legge le cifre: 64 toni, 32 neuroni, 10 uscite.
 * Scritto da tools/neurali/addestra.py: non si modifica a mano. */
export default {
    W1: {
        forma: [64, 32],
        grande: 1.239095,
        testo:
            'fDkgfjZikPhNeVgRh8keeth2bOhEengMgye5b3fsg5hCkkh+UwaFgbdffjhXqTbnfOpmfDkwc7YCgClZd8XZnYbPgFcNg4gkfnhI' +
            'iNcFgpYGm3cfqFdzWpg2kugDc3YzjxdElCm6USgXkqjbdRcjp7jrmESLeyfEiAm8X9b3gznCiXgVr8mGd5iPkOjbjgO6hXfbfPr0' +
            'hOjBewi1u8h8jfYqo7f8cQjDdRlue8i8fjlJbsnvuRe3U5hwpyiyZRk7fDdDcbtkdFgdeibGs4ZoroZ6WwivfClqhDiCdqd8aObz' +
            'jXg9qShcVVqhcDlxVkbtvAeNYKYelSjpn7q3eyKlqygClIN6X9o0T9bvh0tLsif/uxt/2NWJTs1Qe/YWd8nskqTmoLEhhRf/htdX' +
            'roT3oEhAiONwbMvIROYliPwJkqgc1KfnqvY/XB0YjXbYeLe0hseWdTjKakdfiQYQfrV6cdgweunHcNjVlQkIhnYzj6bSkxbtc0m2' +
            'j3aeluTphrYucbhEkvf/b6jdY/cGhLbNhCfNkAdAciicVjsKcicQhQfSYEktjaeTd1fsbZiVh2cknKe9f7vDj9irf5tJcPYrw8dg' +
            'QTXZencac1qimZVYbnbBsZbGrYgjTZcbdEewZueWadcanRobanarbSaxkgl2wvfWmFZviEgjjtrbU6hBUGrZYmhAqZq9XQYgcHu+' +
            'evVFmbhFlchLqicGhzhLs0jzfbe3cTm5iYa0fin+n9Z2g3lJZnbxqEp9hgiukIoLeqm0uMegfsrVladdiSsAiZS6dZXjaaZabfnJ' +
            'Uin4cmp8j9gytscaw/lpUDsOYyZVZ4k/xZcMfhrfbefgfzmshDd/fcc+dDi6lvkypBrLeBdczBmAbUdIoVoZfSzralhNdxo/q4op' +
            'pJXgU3dJb4VxlWtFfGktdYk3nwx+p2wUfQQaeGiebce5rPhPayniiRZli4ihkni9kFh6krgWjrdnlTWbbbfjjRebhenjkaeAgSex' +
            'Ydn0hNX6fqqlZlhOkRXwbbWTnyZrdmeNkjh2ijbhjMj+W4lXlyeug9kUZ8YgatcwexiLgAYehhp+l+iNhNiLcHjfkDkCi1i9efkl' +
            'aXppftaAsLk+VtelfDmFeRkrjvf8e8fub/simGSdZdq9izpTgNdhIlZ1fzctsMdwjffed/sWchS/fkoURzSWeEYMYRnLgnuxZXdT' +
            'c1l3zOgOln0YellwX5dAhOM/q/ZFf3tdUnj8WhhYvVnhd8WXcKgcdR6uxSmOg5p4NceA16jglyiohoqA5+hveKvbdBY+Xik1NsdM' +
            'b6dXd6WMdgucjTlfjUVfqUXbuOiiNedOowsggyYsVEvanlaTspw6MyjDbfgBWBzLMvlFet3tbrolwQgoaLjptgzIYtkhZZsQVJeO' +
            'QxoQQpeYfAgmmXdXOGoFb4fBgozKM/fRTMxMfSuRyyv6dJkXfDkkcjeBacwXuUXdd7dqbDk1htasg6bLftd/eYd1jkjYlSewdOhk' +
            'aEjKkpg2c7hIf3ZAnWdgbBfbloYQd+hSh3iseGYSf+kneGYue/ZzgiT6iKW8crjGd9jpbBeOZWhGf4j9ZoeJk+h6k9eIcdXFlZfE' +
            'N3epmwcGclgwfvbOwUtGoIe0cfjYfGo6epTlb3kkVSj6YUt5gyWEgShqj1vWfvUFNok0vFSYizbFeHaViaq+gZiaonp6kUYUf1HB' +
            'cp2qoh0ggTtCXvoZ0ojCumtwc9kvWwhZfLYPexl2lSXeVlmDf1gQoLdshDrLmViqfsprcK5AgR1ZWvlmp2nml7mTn9t0scV6qgY2' +
            'bvh3beopciTHnTYGipZhZQxpnTf9eXflUQlXiAyUgdS4fCmFiypTeDxNnOcdrTk1SxbjbzVChKgKaZWWfgi3Y7q9nYpTh0ucrRpk' +
            'oDXNg4tRlYmAZTocc5eKiwb2nNeJY/bjfYTcj1kGLKhgbznijFzKnBepopp1iZhc8ORvYSzYwDQsW/hjjwUGfiehjUhVUrgadkiR' +
            'gGgegQilasY5mwbxepfHbelralaRbEcpeadLeQd/mpgaehj/gicngifmi5jTeKdGoihvhKj+iBbGdHhcgxaGgbRThahkfBdklIbK' +
            'cGcpfwdkiBZyYHjLaCYEbTk5Z1f5u9pTeaicUTlDkZqDZ1UtfhtOgfOzztZxZsdzs1YlwWVInRSdZBi+rhU2mvhNXzY8u3dhi0cp' +
            'T1kQidltfrTFkTmgkLYyvZmtcXm6qdYplcd5i+azg/h8pfTqk0jNhSeMainSTpfuW6j5jCikszt/Xec8aDjviSjYlogVoJgL01Z1' +
            'eutajLYGi2PvuAbib+WmZNlsb+hnbNqWdMqApTpCXuciRdWJpxnpbAWMpyh34zO+ikbxfHa7ome7aeejcyV0p2hHk8hejcctb+wR' +
            'ffWvfSoSe7nLmUgacBkCpKe0fpfpZ4brnGnih7jhZti3hRZytVWKcsgmhtu4mmqdexRvXkuFi6aV7oeEULnvqybabib5eyUscea1' +
            'iEcng+kpfIiBo1fymymSe6eDblfZioj1gViNf2g+i8hvgBd3pQbXg9hGkTfmkka1bYkgYFU2kjh/ktfViDbXkzjmihZdjylYmojE' +
            'f9euhVkshZfNmKcHemfylUnIkwirdeuBZ/exfZbXrIpZbWUXXfslhktPksjqctgkKFQNonVFXqnbrKU4wGkDcmQ/TpilFSkVk/i/' +
            'YkY7qtwKNCl8ZBqckmaogi1ZiDbvkzgwUuUfnQymyhKlnIl0iNkmo9bdSoJtzyeVc8lxNXi2W8jzOnvrb7XZXtpAezeVaoU574J9' +
            'ccoW//KM6lObcPZBuRb3PHdrdReMfMgji3oLgMi9akl/anwkmllohCknfZdgeif8WnUBxoWgtqO2aBcbeHXhWhlijld3cvUH0uqq' +
            'oNXVmkorU0xZo0aShFjAhvV6RkxPcKaYfCmtkVkKfZlQY0ckesffmPg6cdNopMqUqZgWZWmJilnlblR7aOZuXtUhVdr9bzXXrxZB' +
            'lImroIs8g+aXceeAp4iNl9cej+j3ggkKiDd9lLj+hIfbd/dqePh2ccdmdkcZfMcFd5oMkDd9fncgodgaetmzdEiOgRg4iDgnjnes' +
            'cRj+juhImrcckqlle1kjlPddaDeupyjkama/dadYhpb4bHlcecdDomf2k2ZHflnhe4tnoAmZbrS6TaY4dbmdjUVbQMkLqed8gObl' +
            'ceiDWcmalAdQUliHqorMb+hNhzknVpdnZwsVoHZFj9hiR6iJxdtxeiZhhVv3ZewvlLgzlLr/wpbuYEi/lDZUj0fJhFgVg0Y9e3qs' +
            'f9o5iSPjk/OFgqpasaXLjbg3bmaQlUgVWmj4d5aXdF2dgiguoHgzelgBazcnf+kTiAl1vrZ9hWfcqMZRk2f1ikqff4aImwZlL+nj' +
            'soWMY9tyqZmWn7kGptiagNLAVMeRf0dUeBUjT7j+06f7fpjeoljmejwrr6ZjjUogtCkVk6lGbkYodhiTjOfreFSVh/fIcyXZfvVc' +
            'fKefldcDp4fCdviseOtFfvjidnnRnXb3aspbchf/c5qbikkOmjcncjmPfqbjnOlaibpvdvhnilmJjabGgMhzaucNhbb+ezjUhndk' +
            'iXfjnLeLfBfTe8eVeJlQeUjSnPkoa1e2jtiUZih7eCkVj/l5dIaPeSdNe2leimehfiZqkTfvfUc2iIfpcjiRgzXud+ZpiEWiuAlB' +
            'W1fqkyk5jbY9mxfcpPlHdmapjDrqnhWrsfbtnCTofwi/aao/Yhe8VGnlyyhOzunObXeZiRfzcoTFkifAcSqwlaeQaytLydYYv2iQ' +
            'fHeIluhriyYAb0l9mmfUeUjGk6isUDoDemjmhTabiKdxaipZvpdReOn8g9q0meZvkqsfbIc+mBoiahXEdJegStodpdbtlCuRkGwS' +
            'gCp2nlhuR4n13agKivm/alinhyd2nJaSfxPwjOmRdWXxqNaod4f0rSX9o9ltlolBc8pPyMh5iumRsngcmlvwQ9NZW0czsPXTiKWz' +
            'Y3mIbvforveqsjVmcoo4aldfj0m7krlzpasikpcLhWg1ievMSfVsTfhkyxgdctZniqjwfyqEp1bnt+a8bMiGnQhLbwe3fOkL'
    },
    b1: {
        forma: [32],
        grande: 0.302969,
        testo: 'rTc+njpfwzc8dKgv//vNpYb8ag1EdC5Sno1BanlTf6oZhlqrvfyc4IZfvmslafih'
    },
    W2: {
        forma: [32, 10],
        grande: 1.521331,
        testo:
            'QSrasjtkXtHlNysRbJbCdXiNi1bVhTf6d9hzfLdYGhP5AAN5gOW9W5j0Dt3BpvOFqNslQHQaOHZgZCrraQjanPcvcifyxPTQasSa' +
            'j7iKjniWf8gTcuYafwbiowlDjpddm2abbFcob/f6cAs2vSiyUPgGQ7MlZuZrtRIcO0mVYao2jSi/W7YRlAWcVWXwrGUAkeTdqYfR' +
            'YoN8ljqSWQx8e0W6Q/czl1i4eXf+dhd/ggfFfubTYGq8VRUQnpuzhKXTN5pNn/crbnZqtiP9lddwmMdGbcdUZ7gGgGhQb6cfk5gE' +
            'aYfxKZpdnQevHLs/eqjIV2YNTLePq5NoYbhhpPnNVSflsUdWdIOGcSoOvUZtXxcKgQfTaHegdyfCeoiYnKnDWSPIjMoSajhUXdi9' +
            'uhuugLVFMINeR5eXboeLeEcOSsMpgWl8Obdfo7wRKxq0kvTcixkxJdyVDbXPUDhUABsifBs/fRP2iypki2XXt6lgKKrlijkGmZcx' +
            'uAWbi/IecbSvb3n7gphEeslrYnP6rCZsnDb/dlVlXhpDeDowKCrIVDfpiQoIUviCfsbXn1nAm2fbj3TDlOT0fhbwaBjLdUJjdhnJ' +
            'cyeacmk/fwgTfrdKb3koS8n/ayijTsUnq3PAlqjp'
    },
    b2: {
        forma: [10],
        grande: 0.185755,
        testo: 'RSBrx6PQ4fq/qN//YPMY'
    }
};
