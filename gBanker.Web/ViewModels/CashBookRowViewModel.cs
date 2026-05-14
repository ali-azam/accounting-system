using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace gBanker.Web.ViewModels
{
    public class CashBookRowViewModel
    {
        public string VoucherNo { get; set; }
        public string AccountName { get; set; }
        public string AccountCode { get; set; }
        public string Description { get; set; }
        public decimal CashReceipt { get; set; }   // Debit
        public decimal CashPayment { get; set; }   // Credit
        public decimal BankReceipt { get; set; }   // BankDr
        public decimal BankPayment { get; set; }   // BankCr
        public string IsPosted { get; set; }
    }

}