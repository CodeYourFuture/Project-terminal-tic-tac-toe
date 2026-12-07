import { checkIfNoMovesLeft } from "../board-printer";

test("checkIfNoMovesLeft should return true if there are no moves left", () => {
  const board = [];
  expect(checkIfNoMovesLeft(board)).toBe(true);
});

import { checkIfNoMovesLeft, printBoard } from "../board-printer";

describe("checkIfNoMovesLeft", () => {
  test("returns true if there are no moves left on an empty board array", () => {
    const board = [];
    expect(checkIfNoMovesLeft(board)).toBe(true);
  });

  test("returns true if the board is full with no '_' left", () => {
    const board = [
      ["X", "O", "X"],
      ["X", "O", "O"],
      ["O", "X", "X"],
    ];
    expect(checkIfNoMovesLeft(board)).toBe(true);
  });

  test("returns false if only the last cell is '_'", () => {
    const board = [
      ["X", "O", "X"],
      ["X", "O", "O"],
      ["O", "X", "_"],
    ];
    expect(checkIfNoMovesLeft(board)).toBe(false);
  });

  test("returns false if the first cell is '_'", () => {
    const board = [
      ["_", "O", "X"],
      ["X", "O", "O"],
      ["O", "X", "X"],
    ];
    expect(checkIfNoMovesLeft(board)).toBe(false);
  });

  test("returns false if all cells are '_'", () => {
    const board = [
      ["_", "_", "_"],
      ["_", "_", "_"],
      ["_", "_", "_"],
    ];
    expect(checkIfNoMovesLeft(board)).toBe(false);
  });
});
