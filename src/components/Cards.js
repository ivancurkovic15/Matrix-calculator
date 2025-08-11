import React from 'react';
import './Cards.css';
import CardItem from './CardItem';

function Cards() {
  return (
    <div className='cards'>
      <h1>Upoznavanje s osnovnim matričnim operacijama</h1>
      <div className='cards__container'>
        <div className='cards__wrapper'>
          <ul className='cards__items'>
            <CardItem
              src='/images/matrix_addition.jpg'
              text='Sve što trebate znati o zbrajanju'
              label='Zbrajanje matrica'
              path='/products'
              anchor='zbrajanje-matrica'
            />
            <CardItem
              src='/images/matrix_subtraction.png'
              text='Sve što trebate znati o oduzimanju'
              label='Oduzimanje matrica'
              path='/products'
              anchor='oduzimanje-matrica'
            />
            <CardItem
              src='/images/matrix_multiplication.png'
              text='Sve što trebate znati o množenju matrica'
              label='Množenje matrica'
              path='/products'
              anchor='mnozenje-matrica'
            />
          </ul>

          <ul className='cards__items'>
            <CardItem
              src='/images/matrix_determinant.png'
              text='Sve što trebate znati o determinantma'
              label='Determinanta matrice'
              path='/products'
              anchor='determinanta-matrice'
            />
            <CardItem
              src='/images/matrix_transpose.png'
              text='Sve što trebate znati o transponiranim matricama'
              label='Transponiranje matrica'
              path='/products'
              anchor='transponiranje-matrice'
            />
            <CardItem
              src='/images/matrix_square.png'
              text='Sve što trebate znati o kvadratnoj matrici'
              label='Kvadratna matrica'
              path='/products'
              anchor='kvadratna-matrica'
            />
          </ul>

          <ul className='cards__items'>
            <CardItem
              src='/images/inverse_matrix.png'
              text='Sve što trebate znati o inverznoj matrici'
              label='Inverzna matrica'
              path='/products'
              anchor='inverzna-matrica'
            />
            <CardItem
              src='/images/matrix_identity.png'
              text='Sve što trebate znati o  jediničnoj matrici'
              label='Jedinična matrica'
              path='/products'
              anchor='jedinicna-matrica'
            />
            <CardItem
              src='/images/diagonal_matrix.png'
              text='Sve što trebate znati o dijagonalnoj matrici'
              label='Dijagonalna matrica'
              path='/products'
              anchor='dijagonalna-matrica'
            />
          </ul>

          <ul className='cards__items'>
            <CardItem
              src='/images/matrix_rank.png'
              text='Sve što trebate znati o rangu matrice'
              label='Rang matrice'
              path='/products'
              anchor='rank-matrice'
            />
            <CardItem
              src='/images/matrix_equation.png'
              text='Sve što trebate znati o matričnim jednadžbama'
              label='Matrične jednadžbe'
              path='/products'
              anchor='matrične-jednadžbe'
            />
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Cards;
