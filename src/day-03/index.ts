import { getInputDataForDay, getTestADataForDay, getTestBDataForDay } from '../util/index.js';

const DAY_NUMBER = 3;
const DAY_NUMBER_FORMATTED = DAY_NUMBER.toString(10).padStart(2, '0');
const TEST_ANSWER_A = 357;
const TEST_ANSWER_B = 3121910778619;

// ======= Day 03 ======

const transformInputData = (inputData: string[]) => {
  const output = inputData.map((line) => line.split('').map(Number));
  return output;
};

const taskA = (inputData: string[], option?: string): number => {
  const data = transformInputData(inputData);
  const timer = option ? `TaskA ${option}` : 'TaskA';
  console.time(timer);
  let totalJoltage = 0;

  for (let i = 0; i < data.length; i++) {
    const l = data[i].length;
    const arrBegin = data[i].slice(0, l - 1);
    const firstBatt = Math.max(...arrBegin);
    const index = arrBegin.findIndex((d) => d === firstBatt);
    const arrEnd = data[i].slice(index + 1);
    const secondBatt = Math.max(...arrEnd);
    const joltage = Number(`${firstBatt}${secondBatt}`);
    totalJoltage += joltage;
    option && console.log(i, firstBatt, secondBatt, joltage);
  }
  const answer = totalJoltage;
  console.timeEnd(timer);
  return answer;
};

const taskB = (inputData: string[], option?: string): number => {
  const data = transformInputData(inputData);
  const timer = option ? `TaskB ${option}` : 'TaskB';
  console.time(timer);
  let totalJoltage = 0;
  const NDigits = 12; // if =2 -> solution for day3.1

  for (let i = 0; i < data.length; i++) {
    const joltageDigits: number[] = [];
    const l = data[i].length;
    let index = -1;
    for (let k = 0; k < NDigits; k++) {
      const arr = data[i].slice(index + 1, l - NDigits + 1 + k);
      const batt = Math.max(...arr);
      index = index + 1 + arr.findIndex((d) => d === batt);
      joltageDigits.push(batt);
    }
    const joltage = Number(joltageDigits.join(''));
    totalJoltage += joltage;
  }

  const answer = totalJoltage;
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
