import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

vm.runInThisContext(
  fs.readFileSync(path.join(process.cwd(), 'js/features/calorie-equations.js'), 'utf8'),
  { filename: 'js/features/calorie-equations.js' }
);
const equations = globalThis.ValhanCalorieEquations;

function closeTo(actual, expected, tolerance = 0.05) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `Expected ${actual} to be within ${tolerance} of ${expected}`
  );
}

test('Mifflin–St Jeor calculates accurate BMR for male and female', () => {
  const male = equations.calcMifflinStJeor({ sex: 'male', weightKg: 80, heightCm: 180, age: 25 });
  // 800 + 1125 - 125 + 5 = 1805
  closeTo(male, 1805);

  const female = equations.calcMifflinStJeor({ sex: 'female', weightKg: 60, heightCm: 165, age: 25 });
  // 600 + 1031.25 - 125 - 161 = 1345.25
  closeTo(female, 1345.25);
});

test('Revised Harris–Benedict (1984 Roza & Shizgal) calculates accurate BMR for male and female', () => {
  const male = equations.calcRevisedHarrisBenedict({ sex: 'male', weightKg: 80, heightCm: 180, age: 25 });
  // 88.362 + 1071.76 + 863.82 - 141.925 = 1882.017
  closeTo(male, 1882.017);

  const female = equations.calcRevisedHarrisBenedict({ sex: 'female', weightKg: 60, heightCm: 165, age: 25 });
  // 447.593 + 554.82 + 511.17 - 108.25 = 1405.333
  closeTo(female, 1405.333);
});

test('Katch–McArdle computes Lean Body Mass and BMR accurately', () => {
  const res = equations.calcKatchMcArdle({ weightKg: 80, bodyFatPct: 15 });
  // LBM = 80 * 0.85 = 68; BMR = 370 + 21.6 * 68 = 1838.8
  closeTo(res.leanBodyMassKg, 68);
  closeTo(res.bmr, 1838.8);
});

test('Katch–McArdle requires Body Fat % (3-70%) without blocking Mifflin or Harris when blank', () => {
  const mifflinOk = equations.calculateEnergyEstimate({
    equation: 'mifflin',
    sex: 'male',
    age: 25,
    weightKg: 80,
    heightCm: 180,
    activityFactor: 1.55,
    bodyFatPct: ''
  });
  assert.equal(mifflinOk.ok, true);
  assert.equal(mifflinOk.equation, 'mifflin');
  assert.equal(mifflinOk.bmrRounded, 1805);

  const harrisOk = equations.calculateEnergyEstimate({
    equation: 'harris',
    sex: 'male',
    age: 25,
    weightKg: 80,
    heightCm: 180,
    activityFactor: 1.55,
    bodyFatPct: ''
  });
  assert.equal(harrisOk.ok, true);
  assert.equal(harrisOk.equation, 'harris');
  assert.equal(harrisOk.bmrRounded, 1882);

  const katchMissing = equations.calculateEnergyEstimate({
    equation: 'katch',
    sex: 'male',
    age: 25,
    weightKg: 80,
    heightCm: 180,
    activityFactor: 1.55,
    bodyFatPct: ''
  });
  assert.equal(katchMissing.ok, false);
  assert.equal(katchMissing.status, 'missing_body_fat');

  const katchTooLow = equations.calculateEnergyEstimate({
    equation: 'katch',
    sex: 'male',
    age: 25,
    weightKg: 80,
    heightCm: 180,
    activityFactor: 1.55,
    bodyFatPct: 2
  });
  assert.equal(katchTooLow.ok, false);
  assert.equal(katchTooLow.status, 'invalid_body_fat');

  const katchTooHigh = equations.calculateEnergyEstimate({
    equation: 'katch',
    sex: 'male',
    age: 25,
    weightKg: 80,
    heightCm: 180,
    activityFactor: 1.55,
    bodyFatPct: 75
  });
  assert.equal(katchTooHigh.ok, false);
  assert.equal(katchTooHigh.status, 'invalid_body_fat');

  const katchValid = equations.calculateEnergyEstimate({
    equation: 'katch',
    sex: 'female',
    age: 25,
    weightKg: 80,
    heightCm: 170,
    activityFactor: 1.55,
    bodyFatPct: 15
  });
  assert.equal(katchValid.ok, true);
  assert.equal(katchValid.bmrRounded, 1839);
  assert.equal(katchValid.tdeeRounded, Math.round(1838.8 * 1.55));
  closeTo(katchValid.leanBodyMassKg, 68);
});

test('Age 14+ gate and 14-17 youth growth-safe stage apply across all 3 equations', () => {
  for (const equation of ['mifflin', 'harris', 'katch']) {
    const under14 = equations.calculateEnergyEstimate({
      equation,
      sex: 'male',
      age: 13,
      weightKg: 50,
      heightCm: 155,
      activityFactor: 1.4,
      bodyFatPct: 15
    });
    assert.equal(under14.ok, false);
    assert.equal(under14.status, 'under14');

    const youth = equations.calculateEnergyEstimate({
      equation,
      sex: 'male',
      age: 16,
      weightKg: 65,
      heightCm: 172,
      activityFactor: 1.55,
      bodyFatPct: 14
    });
    assert.equal(youth.ok, true);
    assert.equal(youth.status, 'youth');
    assert.equal(youth.stage, 'youth');

    const adult = equations.calculateEnergyEstimate({
      equation,
      sex: 'female',
      age: 24,
      weightKg: 62,
      heightCm: 166,
      activityFactor: 1.55,
      bodyFatPct: 22
    });
    assert.equal(adult.ok, true);
    assert.equal(adult.status, 'adult');
    assert.equal(adult.stage, 'adult');
  }
});

test('Preferred equation persists and validates cleanly via localStorage', () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: key => (store.has(key) ? store.get(key) : null),
    setItem: (key, val) => store.set(key, String(val))
  };

  assert.equal(equations.loadPreferredEquation(), 'mifflin');
  assert.equal(equations.savePreferredEquation('katch'), 'katch');
  assert.equal(equations.loadPreferredEquation(), 'katch');
  assert.equal(equations.savePreferredEquation('unknown-formula'), 'mifflin');
  assert.equal(equations.loadPreferredEquation(), 'mifflin');
});
