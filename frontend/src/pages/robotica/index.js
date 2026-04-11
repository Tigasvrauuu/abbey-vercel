import React, { useMemo, useState } from 'react';
import styles from './Robotica.module.css';

const GRID_SIZE = 8;
const INITIAL_BATTERY = 16;

const DIRECTIONS = ['Norte', 'Leste', 'Sul', 'Oeste'];
const MOVES = {
    Norte: { row: -1, col: 0 },
    Leste: { row: 0, col: 1 },
    Sul: { row: 1, col: 0 },
    Oeste: { row: 0, col: -1 }
};

const randomCells = (count, blocked = []) => {
    const blockedSet = new Set(blocked.map(({ row, col }) => `${row}-${col}`));
    const cells = [];

    while (cells.length < count) {
        const row = Math.floor(Math.random() * GRID_SIZE);
        const col = Math.floor(Math.random() * GRID_SIZE);
        const key = `${row}-${col}`;
        if (blockedSet.has(key)) {
            continue;
        }
        blockedSet.add(key);
        cells.push({ row, col });
    }

    return cells;
};

const createScenario = () => {
    const robot = { row: 0, col: 0 };
    const obstacles = randomCells(8, [robot]);
    const goals = randomCells(5, [robot, ...obstacles]);

    return {
        robot,
        obstacles,
        goals,
        battery: INITIAL_BATTERY,
        direction: DIRECTIONS[1],
        score: 0,
        status: 'Em missão'
    };
};

export default function RoboticaPrototype() {
    const [game, setGame] = useState(createScenario);

    const obstacleMap = useMemo(
        () => new Set(game.obstacles.map(({ row, col }) => `${row}-${col}`)),
        [game.obstacles]
    );

    const goalMap = useMemo(
        () => new Set(game.goals.map(({ row, col }) => `${row}-${col}`)),
        [game.goals]
    );

    const isInside = ({ row, col }) => row >= 0 && row < GRID_SIZE && col >= 0 && col < GRID_SIZE;

    const rotate = (direction) => {
        if (game.status !== 'Em missão' && game.status !== 'Objetivo coletado') {
            return;
        }

        const currentIndex = DIRECTIONS.indexOf(game.direction);
        const nextIndex = direction === 'direita'
            ? (currentIndex + 1) % DIRECTIONS.length
            : (currentIndex - 1 + DIRECTIONS.length) % DIRECTIONS.length;

        setGame((old) => ({
            ...old,
            direction: DIRECTIONS[nextIndex]
        }));
    };

    const move = () => {
        if (game.status !== 'Em missão' && game.status !== 'Objetivo coletado') {
            return;
        }

        const delta = MOVES[game.direction];
        const nextRobot = {
            row: game.robot.row + delta.row,
            col: game.robot.col + delta.col
        };

        if (!isInside(nextRobot)) {
            setGame((old) => ({ ...old, status: 'Falha: saiu da arena' }));
            return;
        }

        if (obstacleMap.has(`${nextRobot.row}-${nextRobot.col}`)) {
            setGame((old) => ({ ...old, battery: Math.max(0, old.battery - 2), status: 'Falha: colisão' }));
            return;
        }

        setGame((old) => {
            const key = `${nextRobot.row}-${nextRobot.col}`;
            const collected = old.goals.some((goal) => goal.row === nextRobot.row && goal.col === nextRobot.col);
            const remainingGoals = collected
                ? old.goals.filter((goal) => !(goal.row === nextRobot.row && goal.col === nextRobot.col))
                : old.goals;

            const battery = Math.max(0, old.battery - 1);
            const score = collected ? old.score + 10 : old.score;

            let status = 'Em missão';
            if (remainingGoals.length === 0) {
                status = 'Vitória: objetivos concluídos';
            } else if (battery === 0) {
                status = 'Sem energia';
            } else if (goalMap.has(key)) {
                status = 'Objetivo coletado';
            }

            return {
                ...old,
                robot: nextRobot,
                goals: remainingGoals,
                battery,
                score,
                status
            };
        });
    };

    const recharge = () => {
        if (game.status === 'Vitória: objetivos concluídos') {
            return;
        }

        setGame((old) => ({
            ...old,
            battery: Math.min(INITIAL_BATTERY, old.battery + 4),
            status: 'Em missão'
        }));
    };

    return (
        <main className={styles.page}>
            <section className={styles.card}>
                <h1>Protótipo: Simulação de Robótica</h1>
                <p>
                    Controle um robô, desvie dos obstáculos e colete todos os objetivos antes da bateria acabar.
                </p>

                <div className={styles.stats}>
                    <span><strong>Direção:</strong> {game.direction}</span>
                    <span><strong>Bateria:</strong> {game.battery}/{INITIAL_BATTERY}</span>
                    <span><strong>Pontuação:</strong> {game.score}</span>
                    <span><strong>Status:</strong> {game.status}</span>
                </div>

                <div className={styles.arena}>
                    {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
                        const row = Math.floor(index / GRID_SIZE);
                        const col = index % GRID_SIZE;
                        const key = `${row}-${col}`;
                        const isRobot = game.robot.row === row && game.robot.col === col;
                        const isObstacle = obstacleMap.has(key);
                        const isGoal = goalMap.has(key);

                        return (
                            <div key={key} className={styles.cell}>
                                {isObstacle ? '⬛' : isGoal ? '🎯' : isRobot ? '🤖' : '·'}
                            </div>
                        );
                    })}
                </div>

                <div className={styles.actions}>
                    <button type="button" onClick={() => rotate('esquerda')}>↺ Girar esquerda</button>
                    <button type="button" onClick={move}>↑ Avançar</button>
                    <button type="button" onClick={() => rotate('direita')}>↻ Girar direita</button>
                    <button type="button" onClick={recharge}>⚡ Recarregar</button>
                    <button type="button" onClick={() => setGame(createScenario())}>🔁 Novo cenário</button>
                </div>
            </section>
        </main>
    );
}
