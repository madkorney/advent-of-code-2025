import { getInputDataForDay, getTestADataForDay, getTestBDataForDay } from '../util/index.js';

const DAY_NUMBER = 2;
const DAY_NUMBER_FORMATTED = DAY_NUMBER.toString(10).padStart(2, '0');
const TEST_ANSWER_A = 1227775554;
const TEST_ANSWER_B = 4174379265;

// ======= Day 02 ======

const transformInputData = (inputData: string[]) => {
  const output = inputData[0].split(',').map((range) => range.split('-').map(Number));
  // console.log(output);
  return output;
};

const taskA = (inputData: string[], option?: string): number => {
  const data = transformInputData(inputData);
  const timer = option ? `TaskA ${option}` : 'TaskA';
  console.time(timer);
  const ids: number[] = [];
  let summOfIds = 0;

  for (let i = 0; i < data.length; i++) {
    for (let k = data[i][0]; k <= data[i][1]; k++) {
      const s = `${k}`;
      const l = s.length;
      if (l % 2 === 0) {
        const h1 = s.slice(0, l / 2);
        const h2 = s.slice(l / 2);
        if (h1 === h2) {
          ids.push(k);
          summOfIds += k;
          // option && console.log(k);
        }
      }
    }
  }
  // option && console.log(summOfIds);

  const answer = summOfIds; // your solution here
  console.timeEnd(timer);
  return answer;
};

const taskB = (inputData: string[], option?: string): number => {
  const data = transformInputData(inputData);
  const timer = option ? `TaskB ${option}` : 'TaskB';
  console.time(timer);

  const ids: number[] = [];
  let summOfIds = 0;

  for (let i = 0; i < data.length; i++) {
    for (let k = data[i][0]; k <= data[i][1]; k++) {
      const s = `${k}`;
      const l = s.length;
      for (let j = 1; j <= l / 2; j++) {
        const regex = new RegExp(`^(?:${s.slice(0, j)})+$`);
        // option && console.log(s, s.slice(0, j), regex.test(s));
        if (regex.test(s)) {
          ids.push(k);
          summOfIds += k;
          break;
        }
      }
    }
  }
  option && console.log(ids);

  const answer = summOfIds; // your solution here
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
