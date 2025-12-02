import { getInputDataForDay, getTestADataForDay, getTestBDataForDay } from '../util/index.js';

const DAY_NUMBER = 1;
const DAY_NUMBER_FORMATTED = DAY_NUMBER.toString(10).padStart(2, '0');
const TEST_ANSWER_A = 3;
const TEST_ANSWER_B = 6;

// ======= Day 01 ======
const START_POS = 50;

const transformInputData = (inputData: string[]) => {
  let fullCircleClicks = 0;
  const output = inputData.map((command) => {
    const sign = command.slice(0, 1) === 'L' ? -1 : 1;
    const value = Number(command.slice(1));
    fullCircleClicks = fullCircleClicks + Math.trunc(value / 100);
    return (value % 100) * sign;
  });

  return { output, fullCircleClicks };
};

const taskA = (inputData: string[], option?: string): number => {
  const { output: data } = transformInputData(inputData);
  const timer = option ? `TaskA ${option}` : 'TaskA';
  console.time(timer);
  let zeroCount = 0;
  let pos = START_POS;

  for (let i = 0; i < data.length; i += 1) {
    if (pos + data[i] > 99) {
      pos = pos + data[i] - 100;
    } else if (pos + data[i] < 0) {
      pos = pos + data[i] + 100;
    } else {
      pos = pos + data[i];
    }
    if (pos === 0) zeroCount += 1;
  }
  console.timeEnd(timer);
  const answer = zeroCount;

  return answer;
};

const taskB = (inputData: string[], option?: string): number => {
  const { output: data, fullCircleClicks } = transformInputData(inputData);
  const timer = option ? `TaskB ${option}` : 'TaskB';
  console.time(timer);
  let zeroCount = fullCircleClicks;
  let pos = START_POS;

  for (let i = 0; i < data.length; i += 1) {
    if (pos + data[i] > 99) {
      if (pos !== 0) zeroCount += 1;
      pos = pos + data[i] - 100;
    } else if (pos + data[i] < 0) {
      if (pos !== 0) zeroCount += 1;
      pos = pos + data[i] + 100;
    } else {
      pos = pos + data[i];
      if (pos === 0) zeroCount += 1;
    }
  }
  console.timeEnd(timer);
  const answer = zeroCount;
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
