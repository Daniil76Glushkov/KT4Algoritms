const { performance } = require("perf_hooks");

// сортировка пузырем
function bubbleSort(array) {
  const arr = [...array];

  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;

    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        swapped = true;
      }
    }

    // если обменов не было, массив уже отсортирован
    if (!swapped) {
      break;
    }
  }

  return arr;
}

// быстрая сортировка
function quickSort(array) {
  const arr = [...array];

  function sort(left, right) {
    if (left >= right) {
      return;
    }

    const pivot = arr[left];
    let i = left + 1;
    let j = right;

    while (i <= j) {
      while (i <= right && arr[i] <= pivot) {
        i++;
      }

      while (arr[j] > pivot) {
        j--;
      }

      if (i < j) {
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }

    arr[left] = arr[j];
    arr[j] = pivot;

    sort(left, j - 1);
    sort(j + 1, right);
  }

  sort(0, arr.length - 1);
  return arr;
}

// проверка отсортирован ли массив
function isSorted(array) {
  for (let i = 1; i < array.length; i++) {
    if (array[i - 1] > array[i]) {
      return false;
    }
  }

  return true;
}

// генерация массивов
function generateSortedArray(size) {
  return Array.from({ length: size }, (_, i) => i);
}

function generateReversedArray(size) {
  return Array.from({ length: size }, (_, i) => size - i);
}

function generateRandomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * size));
}

// генерация лучшего случая для быстрой сортировки
function generateQuickSortBestCase(size) {
  const numbers = Array.from({ length: size }, (_, i) => i);

  function buildBestCase(arr) {
    if (arr.length === 0) {
      return [];
    }

    const middle = Math.floor(arr.length / 2);
    const pivot = arr[middle];

    const left = buildBestCase(arr.slice(0, middle));
    const right = buildBestCase(arr.slice(middle + 1));

    return [pivot, ...left, ...right];
  }

  return buildBestCase(numbers);
}

// замер времени
function measureTime(sortFunction, array, repeats) {
  let totalTime = 0;

  for (let i = 0; i < repeats; i++) {
    const start = performance.now();

    const sortedArray = sortFunction(array);

    const end = performance.now();

    if (!isSorted(sortedArray)) {
      throw new Error("Ошибка: массив не отсортирован!");
    }

    totalTime += end - start;
  }

  return totalTime / repeats;
}

// запуск исследования
const sizes = [100, 1000, 3000, 5000];

const tests = [
  {
    algorithm: "Bubble Sort",
    sortFunction: bubbleSort,
    cases: [
      {
        name: "Лучший случай",
        generator: generateSortedArray,
      },
      {
        name: "Средний случай",
        generator: generateRandomArray,
      },
      {
        name: "Худший случай",
        generator: generateReversedArray,
      },
    ],
  },
  {
    algorithm: "Quick Sort",
    sortFunction: quickSort,
    cases: [
      {
        name: "Лучший случай",
        generator: generateQuickSortBestCase,
      },
      {
        name: "Средний случай",
        generator: generateRandomArray,
      },
      {
        name: "Худший случай",
        generator: generateSortedArray,
      },
    ],
  },
];

console.log("Алгоритм;Случай;Размер массива;Среднее время, мс");

for (const test of tests) {
  for (const testCase of test.cases) {
    for (const size of sizes) {
      const array = testCase.generator(size);

      let repeats = 5;

      
      if (test.algorithm === "Bubble Sort" && size >= 3000) {
        repeats = 1;
      }

      const time = measureTime(test.sortFunction, array, repeats);

      console.log(
        `${test.algorithm};${testCase.name};${size};${time.toFixed(4)}`
      );
    }
  }
}
