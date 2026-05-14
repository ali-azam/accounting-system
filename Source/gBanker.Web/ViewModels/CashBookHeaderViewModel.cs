using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace gBanker.Web.ViewModels
{
    public class CashBookHeaderViewModel
    {
        public string OrganizationName { get; set; }
        public string OfficeName { get; set; }
        public string OfficeCode { get; set; }
        public string DateRange { get; set; }
        public decimal CashInHand { get; set; }
    }

}