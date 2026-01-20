import { useState, useEffect, useCallback } from "react";
import "../styles/minesweeper.css";

export default function Minesweeper() {
    const ROWS = 9;
    const COLS = 9;
    const MINES = 10;

    const [grid, setGrid] = useState([]);
    const [gameOver, setGameOver] = useState(false);
    const [win, setWin] = useState(false);
    const [timer, setTimer] = useState(0);
    const [mineCount, setMineCount] = useState(MINES);

    const initGrid = useCallback(() => {
        let newGrid = Array(ROWS).fill().map(() => Array(COLS).fill().map(() => ({
            isMine: false,
            revealed: false,
            count: 0,
            flagged: false
        })));

        let minesPlaced = 0;
        while (minesPlaced < MINES) {
            let r = Math.floor(Math.random() * ROWS);
            let c = Math.floor(Math.random() * COLS);
            if (!newGrid[r][c].isMine) {
                newGrid[r][c].isMine = true;
                minesPlaced++;
            }
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (!newGrid[r][c].isMine) {
                    let count = 0;
                    for (let i = -1; i <= 1; i++) {
                        for (let j = -1; j <= 1; j++) {
                            if (newGrid[r + i]?.[c + j]?.isMine) count++;
                        }
                    }
                    newGrid[r][c].count = count;
                }
            }
        }
        setGrid(newGrid);
        setGameOver(false);
        setWin(false);
        setTimer(0);
        setMineCount(MINES);
    }, []);

    useEffect(() => {
        initGrid();
    }, [initGrid]);

    useEffect(() => {
        let interval;
        if (!gameOver && !win && grid.some(r => r.some(c => c.revealed))) {
            interval = setInterval(() => setTimer(t => Math.min(999, t + 1)), 1000);
        }
        return () => clearInterval(interval);
    }, [gameOver, win, grid]);

    const reveal = (r, c) => {
        if (gameOver || win || grid[r][c].revealed || grid[r][c].flagged) return;

        let newGrid = [...grid.map(row => [...row])];
        if (newGrid[r][c].isMine) {
            setGameOver(true);
            newGrid.forEach(row => row.forEach(cell => cell.isMine && (cell.revealed = true)));
        } else {
            const flood = (row, col) => {
                if (row < 0 || row >= ROWS || col < 0 || col >= COLS || newGrid[row][col].revealed || newGrid[row][col].flagged) return;
                newGrid[row][col].revealed = true;
                if (newGrid[row][col].count === 0) {
                    for (let i = -1; i <= 1; i++) {
                        for (let j = -1; j <= 1; j++) flood(row + i, col + j);
                    }
                }
            };
            flood(r, c);
        }

        setGrid(newGrid);
        checkWin(newGrid);
    };

    const toggleFlag = (e, r, c) => {
        e.preventDefault();
        if (gameOver || win || grid[r][c].revealed) return;
        let newGrid = [...grid.map(row => [...row])];
        newGrid[r][c].flagged = !newGrid[r][c].flagged;
        setGrid(newGrid);
        setMineCount(MINES - newGrid.flat().filter(c => c.flagged).length);
    };

    const checkWin = (g) => {
        const revealedCount = g.flat().filter(c => c.revealed).length;
        if (revealedCount === ROWS * COLS - MINES) setWin(true);
    };

    const Digit = ({ num }) => {
        const digits = String(Math.abs(num)).padStart(3, '0').split('');
        return (
            <div className="digit-container border-sunken-dark">
                {digits.map((d, i) => <div key={i} className={`digit d-${d}`} />)}
            </div>
        );
    };

    return (
        <div className="minesweeper-container border-raised">
            <div className="minesweeper-header border-sunken">
                <Digit num={mineCount} />
                <button onClick={initGrid} className="minesweeper-reset border-raised">
                    {gameOver ? "☹️" : win ? "😎" : "🙂"}
                </button>
                <Digit num={timer} />
            </div>
            <div className="minesweeper-grid-border border-sunken">
                <div className="minesweeper-grid">
                    {grid.map((row, r) => (
                        <div key={r} className="minesweeper-row">
                            {row.map((cell, c) => (
                                <div
                                    key={`${r}-${c}`}
                                    onClick={() => reveal(r, c)}
                                    onContextMenu={(e) => toggleFlag(e, r, c)}
                                    className={`mine-cell ${cell.revealed ? 'revealed' : 'border-raised'} ${cell.isMine && cell.revealed ? 'mine' : ''} ${cell.flagged && !cell.revealed ? 'flagged' : ''}`}
                                    style={{
                                        color: cell.revealed && !cell.isMine ? [
                                            'transparent', '#0000ff', '#008000', '#ff0000', '#000080', '#800000', '#008080', '#000000', '#808080'
                                        ][cell.count] : 'inherit'
                                    }}
                                >
                                    {cell.revealed ? (cell.isMine ? "💣" : cell.count || "") : ""}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
