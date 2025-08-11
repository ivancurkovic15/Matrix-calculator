import React, { useState, useEffect } from 'react';
import { matrix, clone, add, subtract, multiply, det, inv, transpose } from 'mathjs';
import './Services.css'; 

export default function Services() {
  const [matrix1Rows, setMatrix1Rows] = useState(3);
  const [matrix1Cols, setMatrix1Cols] = useState(3);
  const [matrix2Rows, setMatrix2Rows] = useState(3);
  const [matrix2Cols, setMatrix2Cols] = useState(3);

  const [matrix1, setMatrix1] = useState(createMatrix(matrix1Rows, matrix1Cols));
  const [matrix2, setMatrix2] = useState(createMatrix(matrix2Rows, matrix2Cols));

  const [result, setResult] = useState(matrix());
  const [operation, setOperation] = useState('');

  const [matrixInputError, setMatrixInputError] = useState(false); 
  
  function createMatrix(rows, cols) {
    return matrix(Array.from({ length: rows }, () => Array(cols).fill(undefined)));
  }

 
function handleMatrixChange(event, setMatrix, row, col) {
  const value = event.target.value;

  if (value === '') {
    setMatrix((prevMatrix) => {
      const newMatrix = clone(prevMatrix);
      newMatrix.set([row, col], undefined); 
      return newMatrix;
    });
  } else {
    const numericValue = parseFloat(value);
    if (!isNaN(numericValue)) {
      setMatrixInputError(false); 
      setMatrix((prevMatrix) => {
        const newMatrix = clone(prevMatrix);
        newMatrix.set([row, col], numericValue);
        return newMatrix;
      });
    } else {
      setMatrixInputError(true); 
    }
  }
}


  
  function handleMatrixSizeUpdate(setRows, setCols, setMatrix, rows, cols) {
    setRows(rows);
    setCols(cols);
    setMatrix(createMatrix(rows, cols));
  }

  
  useEffect(() => {
    setMatrix1(createMatrix(matrix1Rows, matrix1Cols));
    setMatrix2(createMatrix(matrix2Rows, matrix2Cols));
  }, [matrix1Rows, matrix1Cols, matrix2Rows, matrix2Cols]);

  
  function handleOperationChange(event) {
    setOperation(event.target.value);
  }

  
  function performOperation() {
    try {
      switch (operation) {
        case 'add':
          setResult(add(matrix1, matrix2));
          break;
        case 'subtract':
          setResult(subtract(matrix1, matrix2));
          break;
        case 'multiply':
          setResult(multiply(matrix1, matrix2));
          break;
        default:
          break;
      }
    } catch (error) {
      console.error("Error performing operation:", error);
    }
  }

  
  function calculateDeterminant(mat) {
    try {
      if (mat && mat._data) {
        const determinant = det(mat);
        setResult(matrix([[determinant]]));
      } else {
        console.error("Invalid matrix for determinant calculation");
      }
    } catch (error) {
      console.error("Error calculating determinant:", error);
    }
  }

  
  function calculateInverse(matrix) {
    try {
      if (matrix && matrix._data) {
        const inverseMatrix = inv(matrix);
        setResult(inverseMatrix);
      } else {
        console.error("Invalid matrix for inverse calculation");
      }
    } catch (error) {
      console.error("Error calculating inverse:", error);
    }
  }

  
  function calculateTranspose(matrix) {
    try {
      if (matrix && matrix._data) {
        const transposedMatrix = transpose(matrix);
        setResult(transposedMatrix);
      } else {
        console.error("Invalid matrix for transpose calculation");
      }
    } catch (error) {
      console.error("Error calculating transpose:", error);
    }
  }

  
  const matrixToArray = (mat) => {
    const array = [];

    if (mat && typeof mat.size === 'function') {
      const numRows = mat.size()[0];
      const numCols = mat.size()[1];

      for (let i = 0; i < numRows; i++) {
        const row = [];
        for (let j = 0; j < numCols; j++) {
       
          const roundedValue = mat.get([i, j]).toFixed(3);
          row.push(roundedValue);
        }
        array.push(row);
      }
    }

    return array;
  };

  
  return (
    <div className="services-container">
     
<div className="matrices-container">
 
  <div className="matrix-input">
    <h2>Unesi prvu matricu</h2>
    <div className="matrix-row">
      <label>Redovi:</label>
      <input
        type="number"
        value={matrix1Rows}
        onChange={(e) => {
          const value = parseInt(e.target.value);
          if (value > 0) {
            setMatrix1Rows(value);
          }
        }}
      />
      <label>Stupci:</label>
      <input
        type="number"
        value={matrix1Cols}
        onChange={(e) => {
          const value = parseInt(e.target.value);
          if (value > 0) {
            setMatrix1Cols(value);
          }
        }}
      />
    </div>
    {matrix1.toArray().map((row, i) => (
      <div key={`row-${i}`} className="matrix-row">
        {row.map((cell, j) => (
          <input
            key={`cell-${i}-${j}`}
            type="text"
            value={cell !== undefined ? cell : ''}
            onChange={(e) => handleMatrixChange(e, setMatrix1, i, j)}
            onKeyDown={(e) => {
              
              if (
                !(
                  (e.keyCode >= 48 && e.keyCode <= 57) || 
                  (e.keyCode >= 96 && e.keyCode <= 105) || 
                  e.keyCode === 8 || 
                  e.keyCode === 46 
                )
              ) {
                e.preventDefault();
              }
            }}
          />
        ))}
      </div>
    ))}
    {matrixInputError && (
      <div className="error-message">Možete unositi samo brojeve.</div>
    )}
  </div>

 
  <div className="matrix-input">
    <h2>Unesi drugu matricu</h2>
    <div className="matrix-row">
      <label>Redovi:</label>
      <input
        type="number"
        value={matrix2Rows}
        onChange={(e) => {
          const value = parseInt(e.target.value);
          if (value > 0) {
            setMatrix2Rows(value);
          }
        }}
      />
      <label>Stupci:</label>
      <input
        type="number"
        value={matrix2Cols}
        onChange={(e) => {
          const value = parseInt(e.target.value);
          if (value > 0) {
            setMatrix2Cols(value);
          }
        }}
      />
    </div>
    {matrix2.toArray().map((row, i) => (
      <div key={`row-${i}`} className="matrix-row">
        {row.map((cell, j) => (
          <input
            key={`cell-${i}-${j}`}
            type="text"
            value={cell !== undefined ? cell : ''}
            onChange={(e) => handleMatrixChange(e, setMatrix2, i, j)}
            onKeyDown={(e) => {
              // Allow only numeric values, backspace, and delete
              if (
                !(
                  (e.keyCode >= 48 && e.keyCode <= 57) || // numeric keys
                  (e.keyCode >= 96 && e.keyCode <= 105) || // numpad keys
                  e.keyCode === 8 || // backspace
                  e.keyCode === 46 // delete
                )
              ) {
                e.preventDefault();
              }
            }}
          />
        ))}
      </div>
    ))}
    {matrixInputError && (
      <div className="error-message">Možete unositi samo brojeve.</div>
    )}
  </div>
</div>


    
<div className="operation-selection">
  <h2>Odaberi operaciju nad matricama</h2>
  <div className="dropdown">
    <button className="dropbtn">Odaberi operaciju</button>
    <div className="dropdown-content">
      <a onClick={() => { setOperation('add'); }}>
        Zbroj {operation === 'add' && <span>&#10003;</span>}
      </a>
      <a onClick={() => { setOperation('subtract'); }}>
        Oduzimanje {operation === 'subtract' && <span>&#10003;</span>}
      </a>
      <a onClick={() => { setOperation('multiply'); }}>
        Množenje {operation === 'multiply' && <span>&#10003;</span>}
      </a>
    </div>
  </div>
  <button className="button perform-operation" onClick={performOperation}>
    Izvrši operaciju
  </button>
</div>



      
      <div className="additional-operations">
        <h2>Dodatne operacije</h2>
        <button className="button" onClick={() => calculateDeterminant(matrix1)}>
          Determinanta prve matrice
        </button>
        <button className="button" onClick={() => calculateDeterminant(matrix2)}>
          Determinanta druge matrice
        </button>
        <button className="button" onClick={() => calculateInverse(matrix1)}>
          Inverz prve matrice
        </button>
        <button className="button" onClick={() => calculateInverse(matrix2)}>
          Inverz druge matrice
        </button>
        <button className="button" onClick={() => calculateTranspose(matrix1)}>
          Transponirana prva matrica
        </button>
        <button className="button" onClick={() => calculateTranspose(matrix2)}>
          Transponirana druga matrica
        </button>
      </div>

      
      <div className="result">
        <h2>Rezultat</h2>
        {matrixToArray(result).map((row, i) => (
          <div key={`result-row-${i}`} className="result-row">
            {row.map((cell, j) => (
              <span key={`result-cell-${i}-${j}`}>{cell} </span>
            ))}
            <br />
          </div>
        ))}
      </div>
    </div>
  );
}