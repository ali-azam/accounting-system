namespace gBanker.Data.CodeFirstMigration.Db
{
    using System;
    using System.Data.Entity;
    using System.ComponentModel.DataAnnotations.Schema;
    using System.Linq;
    using System.Data.Entity.Core.Objects;
    using System.Data.Entity.Infrastructure;
    using gBankerCodeFirstMigration.Db;


    public partial class gBankerDbContext : DbContext
    {
        public gBankerDbContext()
            : base("name=gBankerDbContext")
        {
        }
        //public virtual DbSet<ReconPurpose> ReconPurposes { get; set; }
        public virtual DbSet<AccReconcile> AccReconciles { get; set; }
        public virtual DbSet<AccCategory> AccCategories { get; set; }
        public virtual DbSet<AccChart> AccCharts { get; set; }
        public virtual DbSet<AccLastVoucher> AccLastVouchers { get; set; }
        public virtual DbSet<AccNote> AccNotes { get; set; }
        public virtual DbSet<AccTrxDetail> AccTrxDetails { get; set; }
        public virtual DbSet<AccTrxMaster> AccTrxMasters { get; set; }
        public virtual DbSet<ApplicationSetting> ApplicationSettings { get; set; }
        public virtual DbSet<AspNetRoleModule> AspNetRoleModules { get; set; }
        public virtual DbSet<AspNetRole> AspNetRoles { get; set; }
        public virtual DbSet<AspNetSecurityLevel> AspNetSecurityLevels { get; set; }
        public virtual DbSet<AspNetSecurityModule> AspNetSecurityModules { get; set; }
        public virtual DbSet<AspNetUserClaim> AspNetUserClaims { get; set; }
        public virtual DbSet<AspNetUserLogin> AspNetUserLogins { get; set; }
        public virtual DbSet<AspNetUser> AspNetUsers { get; set; }
        public virtual DbSet<Budget> Budgets { get; set; }
        public virtual DbSet<Office> Offices { get; set; }
        public virtual DbSet<Organization> Organizations { get; set; }
        public virtual DbSet<AspNetOrgModule> AspNetOrgModules { get; set; }
        public virtual DbSet<BatchPostingProcess> BatchPostingProcesss { get; set; }
        public virtual DbSet<AccMappingForFundTransfer> AccMappingForFundTransfers { get; set; }
        public virtual int delWriteOffList(Nullable<long> office, Nullable<long> memberID, Nullable<int> centerID, Nullable<int> productID, Nullable<int> loanTerm, Nullable<System.DateTime> trandate, Nullable<decimal> writeOffLOan, Nullable<decimal> writeOffInterest)
        {
            var officeParameter = office.HasValue ?
                new ObjectParameter("Office", office) :
                new ObjectParameter("Office", typeof(long));

            var memberIDParameter = memberID.HasValue ?
                new ObjectParameter("MemberID", memberID) :
                new ObjectParameter("MemberID", typeof(long));

            var centerIDParameter = centerID.HasValue ?
                new ObjectParameter("centerID", centerID) :
                new ObjectParameter("centerID", typeof(int));

            var productIDParameter = productID.HasValue ?
                new ObjectParameter("productID", productID) :
                new ObjectParameter("productID", typeof(int));

            var loanTermParameter = loanTerm.HasValue ?
                new ObjectParameter("LoanTerm", loanTerm) :
                new ObjectParameter("LoanTerm", typeof(int));

            var trandateParameter = trandate.HasValue ?
                new ObjectParameter("Trandate", trandate) :
                new ObjectParameter("Trandate", typeof(System.DateTime));

            var writeOffLOanParameter = writeOffLOan.HasValue ?
                new ObjectParameter("writeOffLOan", writeOffLOan) :
                new ObjectParameter("writeOffLOan", typeof(decimal));

            var writeOffInterestParameter = writeOffInterest.HasValue ?
                new ObjectParameter("writeOffInterest", writeOffInterest) :
                new ObjectParameter("writeOffInterest", typeof(decimal));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("delWriteOffList", officeParameter, memberIDParameter, centerIDParameter, productIDParameter, loanTermParameter, trandateParameter, writeOffLOanParameter, writeOffInterestParameter);
        }
        public virtual int setWriteOffList(Nullable<long> office, Nullable<long> memberID, Nullable<int> centerID, Nullable<int> productID, Nullable<int> loanTerm, Nullable<System.DateTime> trandate, Nullable<decimal> writeOffLOan, Nullable<decimal> writeOffInterest)
        {
            var officeParameter = office.HasValue ?
                new ObjectParameter("Office", office) :
                new ObjectParameter("Office", typeof(long));

            var memberIDParameter = memberID.HasValue ?
                new ObjectParameter("MemberID", memberID) :
                new ObjectParameter("MemberID", typeof(long));

            var centerIDParameter = centerID.HasValue ?
                new ObjectParameter("centerID", centerID) :
                new ObjectParameter("centerID", typeof(int));

            var productIDParameter = productID.HasValue ?
                new ObjectParameter("productID", productID) :
                new ObjectParameter("productID", typeof(int));

            var loanTermParameter = loanTerm.HasValue ?
                new ObjectParameter("LoanTerm", loanTerm) :
                new ObjectParameter("LoanTerm", typeof(int));

            var trandateParameter = trandate.HasValue ?
                new ObjectParameter("Trandate", trandate) :
                new ObjectParameter("Trandate", typeof(System.DateTime));

            var writeOffLOanParameter = writeOffLOan.HasValue ?
                new ObjectParameter("writeOffLOan", writeOffLOan) :
                new ObjectParameter("writeOffLOan", typeof(decimal));

            var writeOffInterestParameter = writeOffInterest.HasValue ?
                new ObjectParameter("writeOffInterest", writeOffInterest) :
                new ObjectParameter("writeOffInterest", typeof(decimal));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("setWriteOffList", officeParameter, memberIDParameter, centerIDParameter, productIDParameter, loanTermParameter, trandateParameter, writeOffLOanParameter, writeOffInterestParameter);
        }
        public virtual int Proc_Set_RepaymentSchedule(Nullable<long> loanSummaryID, Nullable<int> officeID, Nullable<long> memberID, Nullable<short> productID, Nullable<int> centerID, Nullable<byte> memberCategoryID, Nullable<int> loanTerm, Nullable<int> duration, Nullable<System.DateTime> installmentStartDate, string createUser, Nullable<System.DateTime> createDate)
        {
            var loanSummaryIDParameter = loanSummaryID.HasValue ?
                new ObjectParameter("LoanSummaryID", loanSummaryID) :
                new ObjectParameter("LoanSummaryID", typeof(long));

            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var memberIDParameter = memberID.HasValue ?
                new ObjectParameter("MemberID", memberID) :
                new ObjectParameter("MemberID", typeof(long));

            var productIDParameter = productID.HasValue ?
                new ObjectParameter("ProductID", productID) :
                new ObjectParameter("ProductID", typeof(short));

            var centerIDParameter = centerID.HasValue ?
                new ObjectParameter("CenterID", centerID) :
                new ObjectParameter("CenterID", typeof(int));

            var memberCategoryIDParameter = memberCategoryID.HasValue ?
                new ObjectParameter("MemberCategoryID", memberCategoryID) :
                new ObjectParameter("MemberCategoryID", typeof(byte));

            var loanTermParameter = loanTerm.HasValue ?
                new ObjectParameter("LoanTerm", loanTerm) :
                new ObjectParameter("LoanTerm", typeof(int));

            var durationParameter = duration.HasValue ?
                new ObjectParameter("Duration", duration) :
                new ObjectParameter("Duration", typeof(int));

            var installmentStartDateParameter = installmentStartDate.HasValue ?
                new ObjectParameter("InstallmentStartDate", installmentStartDate) :
                new ObjectParameter("InstallmentStartDate", typeof(System.DateTime));

            var createUserParameter = createUser != null ?
                new ObjectParameter("CreateUser", createUser) :
                new ObjectParameter("CreateUser", typeof(string));

            var createDateParameter = createDate.HasValue ?
                new ObjectParameter("CreateDate", createDate) :
                new ObjectParameter("CreateDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("Proc_Set_RepaymentSchedule", loanSummaryIDParameter, officeIDParameter, memberIDParameter, productIDParameter, centerIDParameter, memberCategoryIDParameter, loanTermParameter, durationParameter, installmentStartDateParameter, createUserParameter, createDateParameter);
        }
        public virtual int Prcs_DayInitial(Nullable<int> officeId, Nullable<System.DateTime> businessDate)
        {
            var officeIdParameter = officeId.HasValue ?
                new ObjectParameter("OfficeId", officeId) :
                new ObjectParameter("OfficeId", typeof(int));

            var businessDateParameter = businessDate.HasValue ?
                new ObjectParameter("BusinessDate", businessDate) :
                new ObjectParameter("BusinessDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("Prcs_DayInitial", officeIdParameter, businessDateParameter);
        }
        public virtual int Prcs_DayEnd(Nullable<int> officeId, Nullable<System.DateTime> businessDate)
        {
            var officeIdParameter = officeId.HasValue ?
                new ObjectParameter("OfficeId", officeId) :
                new ObjectParameter("OfficeId", typeof(int));

            var businessDateParameter = businessDate.HasValue ?
                new ObjectParameter("BusinessDate", businessDate) :
                new ObjectParameter("BusinessDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("Prcs_DayEnd", officeIdParameter, businessDateParameter);
        }
        public virtual int AccountClose(Nullable<int> officeID, Nullable<int> centerID, Nullable<long> memberID, Nullable<int> productID, Nullable<int> noAccount, Nullable<System.DateTime> tranDate)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var centerIDParameter = centerID.HasValue ?
                new ObjectParameter("CenterID", centerID) :
                new ObjectParameter("CenterID", typeof(int));

            var memberIDParameter = memberID.HasValue ?
                new ObjectParameter("MemberID", memberID) :
                new ObjectParameter("MemberID", typeof(long));

            var productIDParameter = productID.HasValue ?
                new ObjectParameter("ProductID", productID) :
                new ObjectParameter("ProductID", typeof(int));

            var noAccountParameter = noAccount.HasValue ?
                new ObjectParameter("NoAccount", noAccount) :
                new ObjectParameter("NoAccount", typeof(int));

            var tranDateParameter = tranDate.HasValue ?
                new ObjectParameter("TranDate", tranDate) :
                new ObjectParameter("TranDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("AccountClose", officeIDParameter, centerIDParameter, memberIDParameter, productIDParameter, noAccountParameter, tranDateParameter);
        }
        public virtual int monthlyProcess(Nullable<int> officeID, Nullable<System.DateTime> monthEndDate)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var monthEndDateParameter = monthEndDate.HasValue ?
                new ObjectParameter("MonthEndDate", monthEndDate) :
                new ObjectParameter("MonthEndDate", typeof(System.DateTime));



            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("monthlyProcess", officeIDParameter, monthEndDateParameter);
        }
        public virtual int monthlyProcessAverageMethod(Nullable<int> officeID, Nullable<System.DateTime> processDate)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("officeID", officeID) :
                new ObjectParameter("officeID", typeof(int));

            var processDateParameter = processDate.HasValue ?
                new ObjectParameter("ProcessDate", processDate) :
                new ObjectParameter("ProcessDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("monthlyProcessAverageMethod", officeIDParameter, processDateParameter);
        }
        public virtual ObjectResult<string> validateDayIntial(Nullable<int> officeId)
        {
            var officeIdParameter = officeId.HasValue ?
                new ObjectParameter("OfficeId", officeId) :
                new ObjectParameter("OfficeId", typeof(int));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction<string>("validateDayIntial", officeIdParameter);
        }
        public virtual int AccAutoVoucherCollection(Nullable<int> officeID, Nullable<System.DateTime> businessDate)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var businessDateParameter = businessDate.HasValue ?
                new ObjectParameter("BusinessDate", businessDate) :
                new ObjectParameter("BusinessDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("AccAutoVoucherCollection", officeIDParameter, businessDateParameter);
        }
        public virtual int Proc_Set_OpeningLoanEntry(Nullable<int> officeID, Nullable<System.DateTime> businessDate)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var businessDateParameter = businessDate.HasValue ?
                new ObjectParameter("BusinessDate", businessDate) :
                new ObjectParameter("BusinessDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("Proc_Set_OpeningLoanEntry", officeIDParameter, businessDateParameter);
        }
        public virtual int Proc_set_OpeningSaving(Nullable<int> officeID, Nullable<System.DateTime> businessDate)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var businessDateParameter = businessDate.HasValue ?
                new ObjectParameter("BusinessDate", businessDate) :
                new ObjectParameter("BusinessDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("Proc_set_OpeningSaving", officeIDParameter, businessDateParameter);
        }
        public virtual int SpecialCollection(Nullable<int> officeID, Nullable<int> centerID, Nullable<int> productID, Nullable<int> memberID, Nullable<int> loanTerm, string collectionDay, Nullable<System.DateTime> collectionDate, Nullable<int> qType, Nullable<int> transType, Nullable<decimal> loanPaid, Nullable<decimal> intPaid)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var centerIDParameter = centerID.HasValue ?
                new ObjectParameter("CenterID", centerID) :
                new ObjectParameter("CenterID", typeof(int));

            var productIDParameter = productID.HasValue ?
                new ObjectParameter("ProductID", productID) :
                new ObjectParameter("ProductID", typeof(int));

            var memberIDParameter = memberID.HasValue ?
                new ObjectParameter("MemberID", memberID) :
                new ObjectParameter("MemberID", typeof(int));

            var loanTermParameter = loanTerm.HasValue ?
                new ObjectParameter("LoanTerm", loanTerm) :
                new ObjectParameter("LoanTerm", typeof(int));

            var collectionDayParameter = collectionDay != null ?
                new ObjectParameter("CollectionDay", collectionDay) :
                new ObjectParameter("CollectionDay", typeof(string));

            var collectionDateParameter = collectionDate.HasValue ?
                new ObjectParameter("CollectionDate", collectionDate) :
                new ObjectParameter("CollectionDate", typeof(System.DateTime));

            var qTypeParameter = qType.HasValue ?
                new ObjectParameter("qType", qType) :
                new ObjectParameter("qType", typeof(int));

            var transTypeParameter = transType.HasValue ?
                new ObjectParameter("TransType", transType) :
                new ObjectParameter("TransType", typeof(int));

            var loanPaidParameter = loanPaid.HasValue ?
                new ObjectParameter("LoanPaid", loanPaid) :
                new ObjectParameter("LoanPaid", typeof(decimal));

            var intPaidParameter = intPaid.HasValue ?
                new ObjectParameter("intPaid", intPaid) :
                new ObjectParameter("intPaid", typeof(decimal));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("SpecialCollection", officeIDParameter, centerIDParameter, productIDParameter, memberIDParameter, loanTermParameter, collectionDayParameter, collectionDateParameter, qTypeParameter, transTypeParameter, loanPaidParameter, intPaidParameter);
        }
        public virtual int updateDisburseCharge(Nullable<long> loanSummaryID, Nullable<int> officeID, Nullable<int> centerID, Nullable<int> memberId, Nullable<int> productID, Nullable<int> loanterm, Nullable<decimal> principal, Nullable<System.DateTime> installmentStartDate, Nullable<System.DateTime> disburseDate)
        {
            var loanSummaryIDParameter = loanSummaryID.HasValue ?
                new ObjectParameter("LoanSummaryID", loanSummaryID) :
                new ObjectParameter("LoanSummaryID", typeof(long));

            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var centerIDParameter = centerID.HasValue ?
                new ObjectParameter("CenterID", centerID) :
                new ObjectParameter("CenterID", typeof(int));

            var memberIdParameter = memberId.HasValue ?
                new ObjectParameter("MemberId", memberId) :
                new ObjectParameter("MemberId", typeof(int));

            var productIDParameter = productID.HasValue ?
                new ObjectParameter("ProductID", productID) :
                new ObjectParameter("ProductID", typeof(int));

            var loantermParameter = loanterm.HasValue ?
                new ObjectParameter("Loanterm", loanterm) :
                new ObjectParameter("Loanterm", typeof(int));

            var principalParameter = principal.HasValue ?
                new ObjectParameter("Principal", principal) :
                new ObjectParameter("Principal", typeof(decimal));

            var installmentStartDateParameter = installmentStartDate.HasValue ?
                new ObjectParameter("InstallmentStartDate", installmentStartDate) :
                new ObjectParameter("InstallmentStartDate", typeof(System.DateTime));

            var disburseDateParameter = disburseDate.HasValue ?
                new ObjectParameter("DisburseDate", disburseDate) :
                new ObjectParameter("DisburseDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("updateDisburseCharge", loanSummaryIDParameter, officeIDParameter, centerIDParameter, memberIdParameter, productIDParameter, loantermParameter, principalParameter, installmentStartDateParameter, disburseDateParameter);
        }
        public virtual int delVoucher(Nullable<int> officeID, Nullable<System.DateTime> businessDate)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var businessDateParameter = businessDate.HasValue ?
                new ObjectParameter("BusinessDate", businessDate) :
                new ObjectParameter("BusinessDate", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("delVoucher", officeIDParameter, businessDateParameter);
        }
        public virtual int CateGoryTransfer(Nullable<int> officeID, Nullable<int> centerID, Nullable<int> memberID, Nullable<int> memberCategoryID, Nullable<int> productID, Nullable<decimal> savBalance, Nullable<int> newMemberCategoryID, Nullable<System.DateTime> transdate, Nullable<int> newProductID)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("OfficeID", officeID) :
                new ObjectParameter("OfficeID", typeof(int));

            var centerIDParameter = centerID.HasValue ?
                new ObjectParameter("CenterID", centerID) :
                new ObjectParameter("CenterID", typeof(int));

            var memberIDParameter = memberID.HasValue ?
                new ObjectParameter("MemberID", memberID) :
                new ObjectParameter("MemberID", typeof(int));

            var memberCategoryIDParameter = memberCategoryID.HasValue ?
                new ObjectParameter("MemberCategoryID", memberCategoryID) :
                new ObjectParameter("MemberCategoryID", typeof(int));

            var productIDParameter = productID.HasValue ?
                new ObjectParameter("ProductID", productID) :
                new ObjectParameter("ProductID", typeof(int));

            var savBalanceParameter = savBalance.HasValue ?
                new ObjectParameter("SavBalance", savBalance) :
                new ObjectParameter("SavBalance", typeof(decimal));

            var newMemberCategoryIDParameter = newMemberCategoryID.HasValue ?
                new ObjectParameter("NewMemberCategoryID", newMemberCategoryID) :
                new ObjectParameter("NewMemberCategoryID", typeof(int));

            var transdateParameter = transdate.HasValue ?
                new ObjectParameter("Transdate", transdate) :
                new ObjectParameter("Transdate", typeof(System.DateTime));

            var newProductIDParameter = newProductID.HasValue ?
                new ObjectParameter("NewProductID", newProductID) :
                new ObjectParameter("NewProductID", typeof(int));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("CateGoryTransfer", officeIDParameter, centerIDParameter, memberIDParameter, memberCategoryIDParameter, productIDParameter, savBalanceParameter, newMemberCategoryIDParameter, transdateParameter, newProductIDParameter);
        }
        public virtual int usp_rpt_credit_score(Nullable<long> officeID, Nullable<System.DateTime> start_date, Nullable<System.DateTime> end_date)
        {
            var officeIDParameter = officeID.HasValue ?
                new ObjectParameter("officeID", officeID) :
                new ObjectParameter("officeID", typeof(long));

            var start_dateParameter = start_date.HasValue ?
                new ObjectParameter("start_date", start_date) :
                new ObjectParameter("start_date", typeof(System.DateTime));

            var end_dateParameter = end_date.HasValue ?
                new ObjectParameter("end_date", end_date) :
                new ObjectParameter("end_date", typeof(System.DateTime));

            return ((IObjectContextAdapter)this).ObjectContext.ExecuteFunction("usp_rpt_credit_score", officeIDParameter, start_dateParameter, end_dateParameter);
        }
        protected override void OnModelCreating(DbModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Organization>()
              .Property(e => e.OrganizationCode)
              .IsUnicode(false);

            modelBuilder.Entity<Organization>()
                .Property(e => e.OrganizationName)
                .IsUnicode(false);

            modelBuilder.Entity<Organization>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

            modelBuilder.Entity<Organization>()
               .Property(e => e.OrgAddress)
               .IsUnicode(false);

            modelBuilder.Entity<Organization>()
             .Property(e => e.MemberAge);

            modelBuilder.Entity<SavingCorrection>()
                .Property(e => e.Deposit)
                .HasPrecision(9, 2);

            modelBuilder.Entity<SavingCorrection>()
                .Property(e => e.Withdrawal)
                .HasPrecision(9, 2);

            modelBuilder.Entity<SavingCorrection>()
                .Property(e => e.Balance)
                .HasPrecision(9, 2);

            modelBuilder.Entity<SavingCorrection>()
                .Property(e => e.Penalty)
                .HasPrecision(9, 2);

            modelBuilder.Entity<SavingCorrection>()
                .Property(e => e.MonthlyInterest)
                .HasPrecision(9, 2);

            modelBuilder.Entity<SavingCorrection>()
                .Property(e => e.TransferDeposit)
                .HasPrecision(9, 2);

            modelBuilder.Entity<SavingCorrection>()
                .Property(e => e.TransferWithdrawal)
                .HasPrecision(9, 2);

            modelBuilder.Entity<SavingCorrection>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

            modelBuilder.Entity<AccCategory>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
         .Property(e => e.AccCode)
         .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
                .Property(e => e.AccName)
                .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
                .Property(e => e.Nature)
                .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
                .Property(e => e.FirstLevel)
                .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
                .Property(e => e.SecondLevel)
                .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
                .Property(e => e.ThirdLevel)
                .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
                .Property(e => e.FourthLevel)
                .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
                .Property(e => e.FifthLevel)
                .IsUnicode(false);

            modelBuilder.Entity<AccChart>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

            modelBuilder.Entity<AccLastVoucher>()
                .Property(e => e.VoucherNo)
                .IsUnicode(false);

            modelBuilder.Entity<AccNote>()
               .Property(e => e.CreateUser)
               .IsUnicode(false);

            modelBuilder.Entity<AccTrxDetail>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

            modelBuilder.Entity<AccTrxMaster>()
                .Property(e => e.VoucherNo)
                .IsUnicode(false);

            modelBuilder.Entity<AccTrxMaster>()
                .Property(e => e.VoucherDesc)
                .IsUnicode(false);

            modelBuilder.Entity<AccTrxMaster>()
                .Property(e => e.VoucherType)
                .IsUnicode(false);

            modelBuilder.Entity<AccTrxMaster>()
                .Property(e => e.Reference)
                .IsUnicode(false);

            modelBuilder.Entity<AccTrxMaster>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

            modelBuilder.Entity<AccTrxMaster>()
                .HasMany(e => e.AccTrxDetails)
                .WithRequired(e => e.AccTrxMaster)
                //  .HasForeignKey(e => e.TrxMasterID)
                .WillCascadeOnDelete(false);

            modelBuilder.Entity<ApplicationSetting>()
                .Property(e => e.PLAccount)
                .IsUnicode(false);

            modelBuilder.Entity<ApplicationSetting>()
                .Property(e => e.BankAccount)
                .IsUnicode(false);

            modelBuilder.Entity<ApplicationSetting>()
                .Property(e => e.OrganizationAddress)
                .IsUnicode(false);

            modelBuilder.Entity<ApplicationSetting>()
                .Property(e => e.PhoneNo)
                .IsUnicode(false);

            modelBuilder.Entity<ApplicationSetting>()
                .Property(e => e.CellNo)
                .IsUnicode(false);

            modelBuilder.Entity<ApplicationSetting>()
                .Property(e => e.Email)
                .IsUnicode(false);

            modelBuilder.Entity<ApplicationSetting>()
                .Property(e => e.LicenseNo)
                .IsUnicode(false);

            modelBuilder.Entity<ApplicationSetting>()
               .Property(e => e.ProcessType)
               .IsUnicode(false);

            modelBuilder.Entity<ApplicationSetting>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

            modelBuilder.Entity<AspNetRole>()
              .Property(e => e.DefaultLinkURL)
              .IsUnicode(false);

            modelBuilder.Entity<AspNetRole>()
                .HasMany(e => e.AspNetRoleModules)
                .WithRequired(e => e.AspNetRole)
                .HasForeignKey(e => e.RoleId)
                .WillCascadeOnDelete(false);

            modelBuilder.Entity<AspNetRole>()
                .HasMany(e => e.AspNetUsers)
                .WithMany(e => e.AspNetRoles)
                .Map(m => m.ToTable("AspNetUserRoles").MapLeftKey("RoleId").MapRightKey("UserId"));

            modelBuilder.Entity<AspNetSecurityLevel>()
                .Property(e => e.SecurityLevelCode)
                .IsUnicode(false);

            modelBuilder.Entity<AspNetSecurityLevel>()
                .Property(e => e.SecurityLevelName)
                .IsUnicode(false);

            modelBuilder.Entity<AspNetSecurityLevel>()
                .HasMany(e => e.AspNetRoleModules)
                .WithRequired(e => e.AspNetSecurityLevel)
                .HasForeignKey(e => e.SecurityLevelId)
                .WillCascadeOnDelete(false);

            modelBuilder.Entity<AspNetSecurityModule>()
                .Property(e => e.SecurityModuleCode)
                .IsUnicode(false);

            modelBuilder.Entity<AspNetSecurityModule>()
                .Property(e => e.LinkText)
                .IsUnicode(false);

            modelBuilder.Entity<AspNetSecurityModule>()
                .Property(e => e.ControllerName)
                .IsUnicode(false);

            modelBuilder.Entity<AspNetSecurityModule>()
                .Property(e => e.ActionName)
                .IsUnicode(false);

            modelBuilder.Entity<AspNetSecurityModule>()
                .HasMany(e => e.AspNetRoleModules)
                .WithRequired(e => e.AspNetSecurityModule)
                .HasForeignKey(e => e.ModuleId)
                .WillCascadeOnDelete(false);

            modelBuilder.Entity<AspNetUser>()
                .HasMany(e => e.AspNetUserClaims)
                .WithRequired(e => e.AspNetUser)
                .HasForeignKey(e => e.UserId);

            modelBuilder.Entity<AspNetUser>()
                .HasMany(e => e.AspNetUserLogins)
                .WithRequired(e => e.AspNetUser)
                .HasForeignKey(e => e.UserId);
            
            modelBuilder.Entity<Budget>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.OfficeCode)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.FirstLevel)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.SecondLevel)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.ThirdLevel)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.FourthLevel)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.OfficeAddress)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.PostCode)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.Email)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.Phone)
                .IsUnicode(false);

            modelBuilder.Entity<Office>()
                .Property(e => e.CreateUser)
                .IsUnicode(false);

        }
    }
}
