import { Injectable, NotFoundException } from '@nestjs/common';
import * as loansData from '../../data/loans.json';

@Injectable()
export class LoansService {
  private loans: any[] = [...loansData];

  findAll(status?: string) {
    if (status && ['pending', 'active'].includes(status)) {
      return this.loans.filter((loan) => loan.status === status);
    }
    return this.loans;
  }

  findByUserEmail(email: string) {
    return this.loans.filter((loan) => loan.applicant.email === email);
  }

  findExpired() {
    const now = new Date();
    return this.loans.filter((loan) => {
      const maturityDate = new Date(loan.maturityDate);
      return maturityDate < now;
    });
  }

  delete(loanId: string) {
    const loanIndex = this.loans.findIndex((loan) => loan.id === loanId);
    if (loanIndex === -1) {
      throw new NotFoundException(`Loan with ID ${loanId} not found`);
    }
    this.loans.splice(loanIndex, 1);
    return { message: `Loan ${loanId} successfully deleted` };
  }
}
