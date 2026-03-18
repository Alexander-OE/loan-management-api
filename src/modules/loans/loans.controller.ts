import {
  Controller,
  Get,
  Query,
  Request,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { LoansService } from './loans.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { AuthGuard } from 'src/common/guards/auth.gaurd';
import { RolesGuard } from 'src/common/guards/roles.guard';

@UseGuards(AuthGuard, RolesGuard)
@Controller()
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get('loans')
  getLoans(@Request() req, @Query('status') status?: string) {
    const userRole = req.user.role;

    let loans = this.loansService.findAll(status);

    if (userRole === 'staff') {
      loans = loans.map((loan) => {
        const maskedLoan = JSON.parse(JSON.stringify(loan));
        delete maskedLoan.applicant.totalLoan;
        return maskedLoan;
      });
    }

    return { data: loans };
  }

  @Get('loans/expired')
  getExpiredLoans() {
    return { data: this.loansService.findExpired() };
  }

  @Get('loans/:userEmail/get')
  getLoansByUser(@Param('userEmail') userEmail: string) {
    const loans = this.loansService.findByUserEmail(userEmail);
    return { loans };
  }

  @Roles('superAdmin')
  @Delete('loan/:loanId/delete')
  deleteLoan(@Param('loanId') loanId: string) {
    return this.loansService.delete(loanId);
  }
}
