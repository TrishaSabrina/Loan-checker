let minIncomeForDuplex = 60000;
let minCreditScoreForDuplex = 700;
let minIncomeForCondo = 45000;
let minCreditScoreForCondo = 680;
let minIncomeForCar = 30000;
let minCreditScoreForCar = 650;

function getLoanMessage(annualIncome, creditScore) {
  if (
    annualIncome >= minIncomeForDuplex &&
    creditScore >= minCreditScoreForDuplex
  ) {
    return "You qualify for a duplex, condo, and car loan.";
  }
  if (
    creditScore >= minCreditScoreForCondo &&
    annualIncome >= minIncomeForCondo
  ) {
    return "You qualify for a condo and car loan.";
  } else if (
    annualIncome >= minIncomeForCar &&
    creditScore >= minCreditScoreForCar
  ) {
    return "You qualify for a car loan.";
  } else {
    return "You don't qualify for any loans.";
  }
  console.log(duplexLoanMsg);
  console.log(condoLoanMsg);
  console.log(carLoanMsg);
  console.log(noLoanMsg);
}
