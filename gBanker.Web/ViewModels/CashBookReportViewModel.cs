using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace gBanker.Web.ViewModels
{
    public class CashBookReportViewModel
    {
        public CashBookHeaderViewModel Header { get; set; }
        public List<CashBookRowViewModel> Rows { get; set; }

        public decimal OpeningCash { get; set; }
        public decimal OpeningBank { get; set; }

        public decimal TotalCashReceipt { get; set; }
        public decimal TotalCashPayment { get; set; }

        public decimal TotalBankReceipt { get; set; }
        public decimal TotalBankPayment { get; set; }
        public decimal ClosingCash { get; set; }
        public decimal ClosingBank { get; set; }

    }

}