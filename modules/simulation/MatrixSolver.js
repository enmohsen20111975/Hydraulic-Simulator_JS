/**
 * Matrix Solver for Circuit Analysis
 * Implements linear algebra operations for Modified Nodal Analysis (MNA)
 * Professional SPICE-level solver
 */

export class MatrixSolver {
    /**
     * Solve linear system Ax = b using Gaussian elimination with partial pivoting
     * @param {Array<Array<number>>} A - Coefficient matrix
     * @param {Array<number>} b - Right-hand side vector
     * @returns {Array<number>} Solution vector x
     */
    static solveLinear(A, b) {
        const n = A.length;
        
        // Create augmented matrix [A|b]
        const augmented = A.map((row, i) => [...row, b[i]]);
        
        // Forward elimination with partial pivoting
        for (let col = 0; col < n; col++) {
            // Find pivot (maximum element in column)
            let maxRow = col;
            let maxVal = Math.abs(augmented[col][col]);
            
            for (let row = col + 1; row < n; row++) {
                const val = Math.abs(augmented[row][col]);
                if (val > maxVal) {
                    maxVal = val;
                    maxRow = row;
                }
            }
            
            // Check for singular matrix
            if (maxVal < 1e-12) {
                console.warn(`Matrix is singular at column ${col}`);
                continue;
            }
            
            // Swap rows
            if (maxRow !== col) {
                [augmented[col], augmented[maxRow]] = [augmented[maxRow], augmented[col]];
            }
            
            // Eliminate column entries below pivot
            for (let row = col + 1; row < n; row++) {
                const factor = augmented[row][col] / augmented[col][col];
                
                for (let k = col; k <= n; k++) {
                    augmented[row][k] -= factor * augmented[col][k];
                }
            }
        }
        
        // Back substitution
        const x = new Array(n).fill(0);
        
        for (let i = n - 1; i >= 0; i--) {
            let sum = augmented[i][n];
            
            for (let j = i + 1; j < n; j++) {
                sum -= augmented[i][j] * x[j];
            }
            
            if (Math.abs(augmented[i][i]) < 1e-12) {
                x[i] = 0; // Singular row
            } else {
                x[i] = sum / augmented[i][i];
            }
        }
        
        return x;
    }
    
    /**
     * LU Decomposition with partial pivoting
     * Decomposes A into PA = LU
     * @param {Array<Array<number>>} A - Input matrix
     * @returns {Object} {L, U, P} - Lower, Upper, Permutation matrices
     */
    static luDecomposition(A) {
        const n = A.length;
        const L = Array(n).fill(0).map(() => Array(n).fill(0));
        const U = A.map(row => [...row]);
        const P = Array(n).fill(0).map((_, i) => i); // Permutation vector
        
        for (let i = 0; i < n; i++) {
            L[i][i] = 1; // Diagonal of L is 1
        }
        
        for (let col = 0; col < n; col++) {
            // Find pivot
            let maxRow = col;
            let maxVal = Math.abs(U[col][col]);
            
            for (let row = col + 1; row < n; row++) {
                const val = Math.abs(U[row][col]);
                if (val > maxVal) {
                    maxVal = val;
                    maxRow = row;
                }
            }
            
            // Swap rows in U and P
            if (maxRow !== col) {
                [U[col], U[maxRow]] = [U[maxRow], U[col]];
                [P[col], P[maxRow]] = [P[maxRow], P[col]];
                
                // Swap already computed parts of L
                for (let k = 0; k < col; k++) {
                    [L[col][k], L[maxRow][k]] = [L[maxRow][k], L[col][k]];
                }
            }
            
            // Eliminate
            for (let row = col + 1; row < n; row++) {
                if (Math.abs(U[col][col]) > 1e-12) {
                    const factor = U[row][col] / U[col][col];
                    L[row][col] = factor;
                    
                    for (let k = col; k < n; k++) {
                        U[row][k] -= factor * U[col][k];
                    }
                }
            }
        }
        
        return { L, U, P };
    }
    
    /**
     * Solve Ax = b using LU decomposition
     * @param {Object} LU - Result from luDecomposition
     * @param {Array<number>} b - Right-hand side
     * @returns {Array<number>} Solution x
     */
    static solveLU(LU, b) {
        const { L, U, P } = LU;
        const n = L.length;
        
        // Permute b according to P
        const pb = P.map(i => b[i]);
        
        // Forward substitution: Ly = Pb
        const y = new Array(n).fill(0);
        for (let i = 0; i < n; i++) {
            let sum = pb[i];
            for (let j = 0; j < i; j++) {
                sum -= L[i][j] * y[j];
            }
            y[i] = sum / L[i][i];
        }
        
        // Back substitution: Ux = y
        const x = new Array(n).fill(0);
        for (let i = n - 1; i >= 0; i--) {
            let sum = y[i];
            for (let j = i + 1; j < n; j++) {
                sum -= U[i][j] * x[j];
            }
            if (Math.abs(U[i][i]) > 1e-12) {
                x[i] = sum / U[i][i];
            } else {
                x[i] = 0;
            }
        }
        
        return x;
    }
    
    /**
     * Calculate matrix determinant
     * @param {Array<Array<number>>} A - Input matrix
     * @returns {number} Determinant
     */
    static determinant(A) {
        const n = A.length;
        if (n === 1) return A[0][0];
        if (n === 2) return A[0][0] * A[1][1] - A[0][1] * A[1][0];
        
        const { L, U, P } = this.luDecomposition(A);
        
        // det(A) = det(P)^(-1) * det(L) * det(U)
        // det(L) = 1 (unit diagonal)
        // det(U) = product of diagonal
        // det(P) = (-1)^(number of swaps)
        
        let detU = 1;
        for (let i = 0; i < n; i++) {
            detU *= U[i][i];
        }
        
        // Count swaps in permutation
        let swaps = 0;
        const visited = new Array(n).fill(false);
        for (let i = 0; i < n; i++) {
            if (!visited[i]) {
                let j = i;
                let cycleLen = 0;
                while (!visited[j]) {
                    visited[j] = true;
                    j = P[j];
                    cycleLen++;
                }
                swaps += cycleLen - 1;
            }
        }
        
        return detU * (swaps % 2 === 0 ? 1 : -1);
    }
    
    /**
     * Matrix multiplication: C = A × B
     * @param {Array<Array<number>>} A - First matrix
     * @param {Array<Array<number>>} B - Second matrix
     * @returns {Array<Array<number>>} Product matrix
     */
    static multiply(A, B) {
        const rowsA = A.length;
        const colsA = A[0].length;
        const colsB = B[0].length;
        
        const C = Array(rowsA).fill(0).map(() => Array(colsB).fill(0));
        
        for (let i = 0; i < rowsA; i++) {
            for (let j = 0; j < colsB; j++) {
                let sum = 0;
                for (let k = 0; k < colsA; k++) {
                    sum += A[i][k] * B[k][j];
                }
                C[i][j] = sum;
            }
        }
        
        return C;
    }
    
    /**
     * Matrix transpose
     * @param {Array<Array<number>>} A - Input matrix
     * @returns {Array<Array<number>>} Transposed matrix
     */
    static transpose(A) {
        const rows = A.length;
        const cols = A[0].length;
        const AT = Array(cols).fill(0).map(() => Array(rows).fill(0));
        
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                AT[j][i] = A[i][j];
            }
        }
        
        return AT;
    }
    
    /**
     * Create identity matrix
     * @param {number} n - Size
     * @returns {Array<Array<number>>} Identity matrix
     */
    static identity(n) {
        return Array(n).fill(0).map((_, i) => 
            Array(n).fill(0).map((_, j) => i === j ? 1 : 0)
        );
    }
    
    /**
     * Matrix inversion using Gauss-Jordan elimination
     * @param {Array<Array<number>>} A - Input matrix
     * @returns {Array<Array<number>>} Inverse matrix
     */
    static invert(A) {
        const n = A.length;
        const augmented = A.map((row, i) => [...row, ...this.identity(n)[i]]);
        
        // Forward elimination
        for (let col = 0; col < n; col++) {
            // Find pivot
            let maxRow = col;
            for (let row = col + 1; row < n; row++) {
                if (Math.abs(augmented[row][col]) > Math.abs(augmented[maxRow][col])) {
                    maxRow = row;
                }
            }
            
            [augmented[col], augmented[maxRow]] = [augmented[maxRow], augmented[col]];
            
            // Scale pivot row
            const pivot = augmented[col][col];
            if (Math.abs(pivot) < 1e-12) {
                throw new Error('Matrix is singular');
            }
            
            for (let k = 0; k < 2 * n; k++) {
                augmented[col][k] /= pivot;
            }
            
            // Eliminate column
            for (let row = 0; row < n; row++) {
                if (row !== col) {
                    const factor = augmented[row][col];
                    for (let k = 0; k < 2 * n; k++) {
                        augmented[row][k] -= factor * augmented[col][k];
                    }
                }
            }
        }
        
        // Extract inverse (right half of augmented matrix)
        return augmented.map(row => row.slice(n));
    }
}
