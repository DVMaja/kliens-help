import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "./store";

// típus
interface MasterMindType {
  solution: number[];
  guesses: number[];
  feedbacks: number[];
  currentGuess: Array<number | null>;
  isGameStarted: boolean;
  isSolved: boolean;
  fastestGuess: number | null;
}

// initial state
const initialState: MasterMindType = {
  solution: [],
  guesses: [],
  feedbacks: [],
  currentGuess: [null, null, null, null],
  isGameStarted: false,
  isSolved: false,
  fastestGuess: null,
};

// slice létrehozása
const masterMindSlice = createSlice({
  name: "masterMind",
  initialState,
  reducers: {
    start: (state) => {
      state.guesses = [];
      state.feedbacks = [];
      state.currentGuess = [null, null, null, null];
      state.isSolved = false;
      state.isGameStarted = true;
      state.solution = Array.from({ length: 4 }, () =>
        Math.floor(Math.random() * 6),
      );
    },
    changeGuessColor: (state, { payload }) => {
      if (state.currentGuess[payload] === null) {
        state.currentGuess[payload] = 0;
      }
      {
        state.currentGuess[payload] = (state.currentGuess[payload] + 1) % 6;
      }
    },
  },
});

// actions
export const { start, changeGuessColor } = masterMindSlice.actions;

// selectors
export const selectSolution = (state: RootState) => state.masterMind.solution;
export const selectGuess = (state: RootState) => state.masterMind.currentGuess;
export const selectGuessAndSoluton = (state: RootState) => ({
  guess: state.masterMind.currentGuess,
  solution: state.masterMind.solution,
});
export const selectGuessAndSolutonB = (state: RootState) => {
  const notNullGuesses = state.masterMind.currentGuess.filter(
    (guess) => guess !== null,
  );

  return notNullGuesses;
};

// reducer export
export default masterMindSlice.reducer;
