using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Web.Mvc;

namespace gBanker.Web.ViewModels
{
    public class BankReconciliationViewModel
    {
        [Required]
        [Display(Name = "Account Code")]
        public int AccID { get; set; }

        [Required]
        [Display(Name = "Transaction Date")]
        public DateTime TrxDate { get; set; }

        [Required]
        [Display(Name = "Amount")]
        public decimal Amount { get; set; }

        public int? OfficeLevel { get; set; }
        public int OfficeID { get; set; }
        public IEnumerable<SelectListItem> AccChartList { get; set; }

        public string AccCode { get; set; }
        public string AccName { get; set; }
        public int ID { get; set; }
    }


}