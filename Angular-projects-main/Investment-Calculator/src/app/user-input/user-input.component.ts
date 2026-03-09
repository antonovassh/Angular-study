import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InvestmentResult, InvestmentType } from '../investment.model';
import { InvestmentResultComponent } from '../investment-result/investment-result.component';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule, CommonModule, InvestmentResultComponent],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  investment: InvestmentType = {
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 5,
    duration: 10,
  };

  results: InvestmentResult[] = [];

  onCalculate() {
    const annualData: InvestmentResult[] = [];
    let investmentValue = this.investment.initialInvestment;

    for (let i = 0; i < this.investment.duration; i++) {
      const year = i + 1;
      const interestEarnedInYear =
        investmentValue * (this.investment.expectedReturn / 100);
      investmentValue +=
        interestEarnedInYear + this.investment.annualInvestment;
      const totalInterest =
        investmentValue -
        this.investment.annualInvestment * year -
        this.investment.initialInvestment;

      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: this.investment.annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested:
          this.investment.initialInvestment +
          this.investment.annualInvestment * year,
      });
    }

    this.results = annualData;
  }
}
