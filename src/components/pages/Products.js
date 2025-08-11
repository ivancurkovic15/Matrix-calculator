import React from 'react';
import './Products.css'; // Import the CSS file for styling

const Products = () => {
  return (
    <div className='products'>
      <div className='section' id='zbrajanje-matrica'>
        <h2>Zbrajanje matrica</h2>
        <img src="/images/matrix_addition.jpg" alt='Zbrajanje matrica' />
        <p>
        Zbrajanje matrica je osnovna operacija u linearnoj algebri koja omogućuje kombiniranje matrica jednake dimenzije. Kada zbrajamo dvije matrice, svaki element jedne matrice zbrajamo s odgovarajućim elementom druge matrice. Evo osnovnih koraka i svojstava zbrajanja matrica:

          Dimenzija matrica: Prvo, matrice moraju imati iste dimenzije, što znači da moraju imati isti broj redaka i isti broj stupaca.

          Zbrajanje elemenata: Da bismo zbrojili dvije matrice, jednostavno zbrojimo svaki element prve matrice s odgovarajućim elementom druge matrice. Na primjer, ako imamo matrice A i B, tada je rezultantna matrica C dobivena kao C = A + B, gdje su elementi matrice C jednak zbroju odgovarajućih elemenata matrica A i B.

          Komutativnost: Zbrajanje matrica je komutativno, što znači da redoslijed zbrajanja ne utječe na konačni rezultat. Drugim riječima, A + B daje isti rezultat kao i B + A.

          Asocijativnost: Zbrajanje matrica je asocijativno, što znači da redoslijed zbrajanja više od dvije matrice ne utječe na konačni rezultat. Na primjer, (A + B) + C daje isti rezultat kao i A + (B + C).
        </p>
      </div>

      <div className='section' id='oduzimanje-matrica'>
        <h2>Oduzimanje matrica</h2>
        <img src="/images/matrix_subtraction.png" alt='Oduzimanje matrica' />
        <p>
        Oduzimanje matrica je još jedna osnovna operacija u linearnoj algebri koja omogućuje kombiniranje matrica jednake dimenzije. Kada oduzimamo jednu matricu od druge, svaki element prve matrice se oduzima od odgovarajućeg elementa druge matrice. Evo osnovnih koraka i svojstava oduzimanja matrica:

        Dimenzija matrica: Kao i kod zbrajanja, matrice moraju imati iste dimenzije kako bi se mogle oduzimati. To znači da moraju imati isti broj redaka i isti broj stupaca.

        Oduzimanje elemenata: Da bismo oduzeli jednu matricu od druge, jednostavno oduzmemo svaki element prve matrice od odgovarajućeg elementa druge matrice. Na primjer, ako imamo matrice A i B, tada je rezultantna matrica C dobivena kao C = A - B, gdje su elementi matrice C jednaki razlici odgovarajućih elemenata matrica A i B.

        Ne-komutativnost: Oduzimanje matrica nije komutativno, što znači da općenito A - B nije isto što i B - A. Razlika između ove dvije operacije ovisi o elementima matrica.

        Asocijativnost: Kao i kod zbrajanja, oduzimanje matrica je asocijativno, što znači da redoslijed oduzimanja više od dvije matrice ne utječe na konačni rezultat. Na primjer, (A - B) - C daje isti rezultat kao i A - (B - C).

        </p>
      </div>

      <div className='section' id='mnozenje-matrica'>
        <h2>Množenje matrica</h2>
        <img src="/images/matrix_multiplication.png" alt='Množenje matrica' />
        <p>
        Množenje matrica je ključna operacija u linearnoj algebri koja omogućuje kombiniranje i transformiranje podataka predstavljenih u obliku matrica. Množenje matrica je složen proces koji uključuje kombiniranje elemenata matrica na specifičan način kako bi se dobila nova matrica. Evo osnovnih koraka i svojstava množenja matrica:

        Dimenzija matrica: Da bismo množili dvije matrice, dimenzija matrice A mora biti takva da broj stupaca matrice A odgovara broju redaka matrice B.

        Množenje elemenata: Za dobivanje elementa na poziciji (i, j) rezultantne matrice C, uzimamo i-ti redak matrice A i j-ti stupac matrice B, zatim množimo odgovarajuće elemente tih redaka i stupaca te sumiramo sve proizvode. Matematički, to je zbroj proizvoda a(i, k) * b(k, j) za sve indekse k od 1 do broja stupaca matrice A (ili redaka matrice B), gdje su a(i, k) i b(k, j) elementi matrica A i B na tim pozicijama.

        Ne-komutativnost: Množenje matrica općenito nije komutativno, što znači da općenito A * B nije isto što i B * A. Redoslijed množenja utječe na konačni rezultat, osim u posebnim slučajevima kada su matrice komutativne.

        Asocijativnost: Množenje matrica je asocijativno, što znači da redoslijed množenja više od dvije matrice ne utječe na konačni rezultat. Na primjer, (A * B) * C daje isti rezultat kao i A * (B * C).

          

        </p>
      </div>

      <div className='section' id='determinanta-matrice'>
        <h2>Determinanta matrice</h2>
        <img src="/images/matrix_determinant.png" alt='Determinanta matrice' />
        <p>
        Determinanta matrice je broj koji se izračunava iz elemenata matrice i koji pruža važne informacije o svojstvima te matrice. Ovdje su osnovni koncepti i svojstva determinante matrice:

        Izračunavanje determinante: Determinanta se obično označava simbolom det(A) ili |A|. Za kvadratnu matricu A dimenzije n x n, determinanta se izračunava na različite načine ovisno o veličini matrice. Za matricu dimenzije 1x1, determinanta je jednaka samom elementu matrice. Za matricu dimenzije 2x2, determinanta se izračunava prema formuli: det(A) = ad - bc. Za matrice veće dimenzije, postoji općenitiji postupak, poput razvoja po redu ili upotrebe Laplaceovog razvoja.

        Važnost determinante: Determinanta pruža važne informacije o svojstvima matrice. Na primjer, determinanta kvadratne matrice A je nula ako i samo ako matrica A nije obrativa. Također, determinanta je različita od nule ako i samo ako je matrica A obrativa. Također se koristi u rješavanju sustava linearnih jednadžbi, izračunavanju inverza matrice, itd.

        Svojstva determinante: Determinanta matrice posjeduje nekoliko svojstava koja olakšavaju njezino računanje i analiziranje svojstava matrice. Neka od tih svojstava uključuju:

        Ako zamijenimo dva retka ili stupca matrice, znak determinante se mijenja.
        Ako su svi elementi jednog retka ili stupca matrice jednaki nuli, tada je determinanta te matrice jednaka nuli.
        Ako matrica ima dva jednaka retka ili stupca, tada je njezina determinanta jednaka nuli.
        Determinanta transponirane matrice je jednaka determinanti originalne matrice.
        Determinanta umnožka dvije matrice je jednak umnošku njihovih determinanti: det(AB) = det(A) * det(B), pod uvjetom da su matrice A i B kvadratne i iste dimenzije.
        Primjeri determinante matrica:

        Za matricu A = [[2, 3], [1, 4]], det(A) = 24 - 31 = 8 - 3 = 5.
        Za matricu B = [[3, 2, 1], [4, 5, 6], [7, 8, 9]], det(B) može se izračunati primjenom Laplaceovog razvoja ili razvoja po redu.
        </p>
      </div>

      <div className='section' id='transponiranje-matrice'>
        <h2>Transponiranje matrica</h2>
        <img src="/images/matrix_transpose.png" alt='Transponiranje matrica' />
        <p>
        Transponiranje matrice je operacija koja rezultira matricom dobivenom zamjenom redaka i stupaca originalne matrice. Drugim riječima, redovi postaju stupci, a stupci postaju redovi. Transponiranje matrice se označava s A^T.

        Na primjer, ako imamo matricu A dimenzija m x n, njezina transponirana matrica A^T bit će matrica dimenzija n x m čiji su elementi definirani kao a_ij^T = a_ji, gdje a_ij je element originalne matrice A na poziciji (i, j).

        Primjer:
        A = [[1, 2, 3],
        [4, 5, 6]]

        Transponirana matrica A^T bit će:
        A^T = [[1, 4],
        [2, 5],
        [3, 6]]

        Svojstva transponiranja:

        Ako transponiramo matricu dvaput, dobivamo originalnu matricu: (A^T)^T = A
        Transponiranje zbrajanja matrica: (A + B)^T = A^T + B^T
        Transponiranje umnožka matrica: (AB)^T = B^T * A^T
        Transponiranje umnožka matrice s konstantom: (kA)^T = k * A^T, gdje je k konstanta
        Transponiranje potencirane matrice: (A^n)^T = (A^T)^n
        Transponiranje matrice koristi se u različitim područjima, uključujući linearnu algebru, računalnu grafiku, analizu podataka i mnoge druge primjene.

        </p>
      </div>

      <div className='section' id='kvadratna-matrica'>
        <h2>Kvadratna matrica</h2>
        <img src="/images/matrix_square.png" alt='Kvadratna matrica' />
        <p>
        Kvadratna matrica je matrica koja ima jednako mnogo redaka i stupaca. Dakle, dimenzija kvadratne matrice obično je n×n, gdje je 𝑛n broj redaka (ili broj stupaca).

        Neka od važnih svojstava kvadratnih matrica su:

        Diagonalna matrica: Matrica je dijagonalna ako su svi elementi izvan glavne dijagonale jednaki nuli. Glavna dijagonala je linija elemenata koji idu od gornjeg lijevog do donjeg desnog kuta matrice.

        Identitetna matrica: Identitetna matrica je posebna dijagonalna matrica gdje su svi elementi na glavnoj dijagonali jedinice, dok su svi ostali elementi nula. Obično se označava s I ili In ako je dimenzija matrice 
        n×n. Identitetna matrica djeluje kao neutralni element za množenje matrica.

        Obratna matrica: Za neke kvadratne matrice postoji obratna matrica koja, kada se pomnoži s originalnom matricom, daje identitetnu matricu. Obratna matrica postoji samo ako je determinanta matrice različita od nule.

        Determinanta: Determinanta je broj koji pruža važne informacije o matrici. Ako je determinanta nula, to znači da matrica nije obrativa. Ako je determinanta različita od nule, matrica ima obratnu matricu.

        Svojstva determinante: Determinanta posjeduje svojstva koja olakšavaju računanje i analizu svojstava matrice, kao što su svojstvo umnoška, zbrajanja, asocijativnosti, itd.

        Kvadratne matrice koriste se u raznim područjima, uključujući rješavanje sustava linearnih jednadžbi, linearnu transformaciju, analizu sustava, optimizaciju i mnoge druge primjene.

        </p>
      </div>

      <div className='section' id='inverzna-matrica'>
        <h2>Inverzna matrica</h2>
        <img src="/images/inverse_matrix.png" alt='Inverzna matrica' />
        <p>
        Inverzna matrica je posebna matrica koja se koristi za rješavanje sustava linearnih jednadžbi i transformacija matrica. Za kvadratnu matricu A dimenzija n x n, ako postoji matrica A^-1 takva da je A * A^-1 = A^-1 * A = I, gdje je I identitetna matrica istih dimenzija kao A, tada je matrica A^-1 inverzna matrica matrice A.

          Kako bismo dobili inverznu matricu, koristimo postupak inverzije matrice, koji uključuje računanje determinante matrice, adjunkte matrice i konačno dijeljenje adjunkte matrice s determinantom.

          Primjer:
          Neka je matrica A = [[2, 1], [1, 3]]. Njezin inverz A^-1 bit će:
          A^-1 = 1/5 * [[3, -1], [-1, 2]]

          Svojstva inverzne matrice:

          Kada je matrica pomnožena s njezinom inverznom matricom, rezultat je identitetna matrica: A * A^-1 = A^-1 * A = I
          Inverzna matrica je jedinstvena, što znači da za svaku matricu postoji samo jedna inverzna matrica.
          Inverzna matrica ima važnu ulogu u rješavanju sustava linearnih jednadžbi, transformaciji matrica i mnogim drugim područjima matematike i inženjerstva.







        </p>
      </div>

      <div className='section' id='jedinicna-matrica'>
        <h2>Jedinična matrica</h2>
        <img src="/images/matrix_identity.png" alt='Jedinična matrica' />
        <p>
        Jedinična matrica, također poznata kao identitetna matrica, je kvadratna matrica koja ima jedinice samo na glavnoj dijagonali, dok su svi ostali elementi nula. Drugim riječima, to je matrica koja ima dimenziju n x n i definirana je na sljedeći način:

        Jedinična matrica se označava s I ili I_n, gdje je n broj redaka i stupaca matrice. Ova matrica ima jedinice samo na glavnoj dijagonali, koja se proteže od gornjeg lijevog do donjeg desnog kuta matrice, dok su svi ostali elementi nula.

        Primjer jedinične matrice:
        Jedinična matrica I_3 dimenzija 3x3 je:
        I_3 = [[1, 0, 0],
        [0, 1, 0],
        [0, 0, 1]]

        Svojstva jedinične matrice:

        Jedinična matrica djeluje kao neutralni element za množenje matrica: A * I = I * A = A, gdje je A bilo koja kvadratna matrica.
        Jedinična matrica je jedinstvena, što znači da za svaku dimenziju kvadratne matrice postoji samo jedna jedinična matrica.
        Jedinična matrica ima važnu ulogu u mnogim područjima matematike, uključujući linearnu algebru, diferencijalne jednadžbe, teoriju grupa, računalnu grafiku i još mnogo toga.
        </p>
      </div>

      <div className='section' id='dijagonalna-matrica'>
        <h2>Dijagonalna matrica</h2>
        <img src="/images/diagonal_matrix.png" alt='Dijagonalna matrica' />
        <p>
        Dijagonalna matrica je posebna vrsta kvadratne matrice u kojoj su svi elementi izvan glavne dijagonale nula. Glavna dijagonala je linija elemenata koji idu od gornjeg lijevog do donjeg desnog kuta matrice, a elementi na toj dijagonali mogu biti bilo koje vrijednosti.

            Primjer dijagonalne matrice:
            Neka je D dijagonalna matrica dimenzija n x n:
            D =
            d1 0 0 ... 0
            0 d2 0 ... 0
            0 0 d3 ... 0
            ...
            0 0 0 ... dn

            Svojstva dijagonalne matrice:

            Svi elementi izvan glavne dijagonale su nula.
            Dijagonalna matrica je komutativna s množenjem, što znači da je A * D = D * A za bilo koju kvadratnu matricu A odgovarajuće dimenzije.
            Ako pomnožimo dijagonalnu matricu s vektorom, dobijemo vektor čiji su elementi proizvodi elemenata na dijagonali s odgovarajućim elementima vektora.
            Dijagonalne matrice koriste se u raznim područjima, uključujući računalnu grafiku (primjerice za transformacije), statistiku (kao u analizi varijance) te u matematičkim i inženjerskim problemima gdje je potrebno olakšati operacije množenja matrica.
        </p>
      </div>

      <div className='section' id='rank-matrice'>
        <h2>Rang matrice</h2>
        <img src="/images/matrix_rank.png" alt='Rank matrice' />
        <p>
        Evo nekoliko ključnih pojmova i svojstava vezanih uz rang matrice:

          Linearna nezavisnost: Redak ili stupac matrice je linearno nezavisan ako ga ne možemo izraziti kao linearnu kombinaciju drugih redaka ili stupaca. Na primjer, u matrici 3x3, redak (1, 0, 0) je linearo nezavisan jer se ne može izraziti kao linearna kombinacija drugih redaka.

          Rang redaka i stupaca: Rang matrice je jednak broju linearo nezavisnih redaka ili stupaca unutar matrice. Ovi brojevi su ekvivalentni jer je rang matrice jednak rangu njezine transponirane matrice.

          Svojstva ranga: Rang matrice ima nekoliko važnih svojstava, uključujući:

          Rang matrice je najveći broj linearo nezavisnih stupaca ili redaka.
          Rang matrice je uvijek manji ili jednak min(m, n), gdje su m i n redom broj redaka i stupaca matrice.
          Ako je rang matrice jednak n (broj stupaca), onda su svi njezini redci linearo nezavisni.
          Ako je rang matrice jednak m (broj redaka), onda su svi njezini stupci linearo nezavisni.
          Primjene ranga matrice: Rang matrice koristi se u mnogim područjima, uključujući analizu podataka, računalnu grafiku, inženjering, statistiku i još mnogo toga. U analizi podataka, rang matrice pomaže u redukciji dimenzionalnosti i identifikaciji važnih značajki podataka.

          Ukratko, rang matrice pruža informacije o dimenzijama prostora koji je zauzela matrica unutar prostora definiranog brojem stupaca ili redaka. To je korisna mjera koja se često koristi u analizi podataka i raznim matematičkim disciplinama.

        </p>
      </div>

      <div className='section' id='matrične-jednadžbe'>
        <h2>Matrične jednadžbe</h2>
        <img src="/images/matrix_equation.png" alt='Matrične jednadžbe' />
        <p>
        Matrične jednadžbe su sistematičan način izražavanja i rješavanja skupa linearnih jednadžbi koristeći matrice. Ova forma rješavanja sustava jednadžbi posebno je korisna kada imamo veći broj jednadžbi i nepoznanica.

        Općenito, matrični sustav linearnih jednadžbi može se zapisati kao AX = B, gdje su:

        A je matrica koeficijenata, koja sadrži koeficijente svih nepoznatih varijabli u sustavu jednadžbi,
        X je vektor nepoznatih varijabli,
        B je vektor slobodnih članova.
        Da bismo riješili ovakav sustav, prvo moramo pronaći inverz matrice A, ako postoji, pa onda množiti obje strane jednakosti sa inverzom matrice A, što rezultira:
        X = A^-1 * B

        Ako inverz matrice A ne postoji, sustav nema jedinstveno rješenje ili ga uopće nema. U tom slučaju, može postojati beskonačno mnogo rješenja ili nijedno.

        Primjer matričnog sustava linearnih jednadžbi:
        Neka imamo sustav od dvije jednadžbe s dvije nepoznanice:
        2x + 3y = 10
        4x - 5y = -6

        Ovaj sustav možemo izraziti u obliku matrice koeficijenata A i vektora slobodnih članova B:
        A = [[2, 3], [4, -5]]
        X = [x, y]
        B = [10, -6]

        Sada možemo riješiti sustav koristeći formulu X = A^-1 * B ako inverz matrice A postoji.
      </p>
      </div>
    </div>
  );
};

export default Products;
