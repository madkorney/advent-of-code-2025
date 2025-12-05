import { getInputDataForDay, getTestADataForDay, getTestBDataForDay } from '../util/index.js';

const DAY_NUMBER = 4;
const DAY_NUMBER_FORMATTED = DAY_NUMBER.toString(10).padStart(2, '0');
const TEST_ANSWER_A = 13;
const TEST_ANSWER_B = 43;

// ======= Day 04 ======

const transformInputData = (inputData: string[]) => {
  const output = inputData.map((line) => line.split(''));
  return output;
};

const isRollAccessible = (data: string[][], y: number, x: number) => {
  if (data[y][x] !== '@') return false;
  const ly = data.length;
  const lx = data[0].length;
  let rollsAround = 0;
  for (let i = -1; i <= 1; i++) {
    for (let k = -1; k <= 1; k++) {
      if (!(i === 0 && k === 0) && y + i >= 0 && x + k >= 0 && y + i < ly && x + k < lx) {
        (data[y + i][x + k] === '@' || data[y + i][x + k] === 'X') && rollsAround++;
      }
    }
  }
  return rollsAround < 4;
};

const taskA = (inputData: string[], option?: string): number => {
  const data = transformInputData(inputData);
  const timer = option ? `TaskA ${option}` : 'TaskA';
  let accessibleRolls = 0;
  console.time(timer);
  for (let i = 0; i < data.length; i++) {
    for (let k = 0; k < data[i].length; k++) {
      isRollAccessible(data, i, k) && accessibleRolls++;
    }
  }

  const answer = accessibleRolls;
  console.timeEnd(timer);
  return answer;
};

const taskB = (inputData: string[], option?: string): number => {
  const data = transformInputData(inputData);
  const timer = option ? `TaskB ${option}` : 'TaskB';
  console.time(timer);

  let accessibleRolls = 0;
  let totalAccessibleRolls = 0;

  do {
    accessibleRolls = 0;
    for (let i = 0; i < data.length; i++) {
      for (let k = 0; k < data[i].length; k++) {
        if (isRollAccessible(data, i, k)) {
          accessibleRolls++;
          data[i][k] = 'X';
        }
      }
    }
    totalAccessibleRolls += accessibleRolls;
    for (let i = 0; i < data.length; i++) {
      for (let k = 0; k < data[i].length; k++) {
        if (data[i][k] === 'X') {
          data[i][k] = '.';
        }
      }
    }
  } while (accessibleRolls > 0);

  const answer = totalAccessibleRolls;

  console.timeEnd(timer);
  return answer;
};

try {
  const inputData = getInputDataForDay(DAY_NUMBER);
  const testDataA = getTestADataForDay(DAY_NUMBER);
  const testDataB = getTestBDataForDay(DAY_NUMBER);
  const testAnswerPartA = taskA(testDataA, 'test');
  const answerPartA = taskA(inputData);
  const testAnswerPartB = taskB(testDataB ? testDataB : testDataA, 'test');
  const answerPartB = taskB(inputData);

  console.log(
    `Day ${DAY_NUMBER_FORMATTED}, Task A test: ${
      testAnswerPartA === TEST_ANSWER_A ? 'passed' : 'failed!'
    } (answer is ${testAnswerPartA})`
  );

  console.log(`Day ${DAY_NUMBER_FORMATTED}, Task A answer: ${answerPartA}`);

  console.log(
    `Day ${DAY_NUMBER_FORMATTED}, Task B test: ${
      testAnswerPartB === TEST_ANSWER_B ? 'passed' : 'failed! '
    } (answer is ${testAnswerPartB})`
  );

  console.log(`Day ${DAY_NUMBER_FORMATTED}, Task B answer: ${answerPartB}`);
} catch (error) {
  console.error('Error: ', (error as Error).message);
}
