
var isCalculateTotal = true;
var totalCount = 0;

var olrsReportManager = {
    init: function () {
        this.initDate();
        if ($('#gridUl').length > 0) {
            olrsReportManager.initDistrictChoosen();
            olrsReportManager.initThanaChoosen();
            this.GetUpazillaLoanData();
        }
    },
    initDistrictChoosen: function () {
        if ($(".chosen-district").length > 0) {
            $(".chosen-district").val('').trigger("liszt:updated");
            jQuery(".chosen-district").chosen();
        }
    },
    initThanaChoosen: function () {
        if ($(".chosen-thana").length > 0) {
            $(".chosen-thana").trigger("liszt:updated");
            jQuery(".chosen-thana").chosen();
        }
    },
    initDate: function () {
        $("#MNYR").datepicker({
            dateFormat: "mm/yy",
            showAnim: "scale",
            changeMonth: true,
            changeYear: true,
            yearRange: "1920:2100"

        });
    },
    getGenderFlag: function (flag) {
        let flagName = '';
        switch (flag) {
            case MFFlagConstants.Male:
                flagName = `<span class='label label-primary'>Male</span>`;
                break;

            case MFFlagConstants.Female:
                flagName = `<span class='label label-info'>Female</span>`;
                break;

            case MFFlagConstants.Neutral:
                flagName = `<span class='label label-success'>Neutral</span>`;
                break;
        }

        return flagName;
    },
    GetUpazillaLoanData: function () {
        $('#gridUl').jtable({
            paging: true,
            pageSize: 50,
            sorting: true,
            defaultSorting: 'Name ASC',
            actions: {
                listAction: function (postData, jtParams) {
                    return $.Deferred(function ($dfd) {
                        var mnyr = $("#MNYR").val();
                        var mfi_District_Code = $("#MFI_District_Code").val();
                        var mfi_Thana_Code = $("#MFI_Thana_Code").val();
                        var syncedStatus = $("#SYNCED_STATUS").val();
                        $.ajax({
                            url: '/OLRSReport/GetUpazillaLoanNW?jtStartIndex=' + jtParams.jtStartIndex + '&jtPageSize=' + jtParams.jtPageSize + '&jtSorting=' + jtParams.jtSorting + `&isCalculateTotal=${isCalculateTotal}&totalCount=${totalCount}`,
                            type: 'POST',
                            dataType: 'json',
                            data: { mnyr: mnyr, mfi_District_Code, mfi_Thana_Code, syncedStatus: syncedStatus },
                            success: function (data) {
                                $dfd.resolve(data);
                                isCalculateTotal = false;
                                totalCount = data.TotalRecordCount;
                            },
                            error: function () {
                                $dfd.reject();
                            }
                        });
                    });
                },
            },
            fields: {
                MNYR: {
                    title: 'Month/Year'
                },
                MFI_DISTRICT_NAME: {
                    title: 'District'
                },
                MFI_THANA_NAME: {
                    title: 'Thana'
                },
                LOAN_CODE: {
                    title: 'Loan Code'
                },
                MEMBER_M: {
                    title: 'MEMBER_M'
                },
                MEMBER_F: {
                    title: 'MEMBER_F'
                },
                BORROWER_M: {
                    title: 'BORROWER_M'
                },
                BORROWER_F: {
                    title: 'BORROWER_F'
                },
                BORROWER_THIS_MON_M: {
                    title: 'BORROWER_THIS_MON_M'
                },
                BORROWER_THIS_MON_F: {
                    title: 'BORROWER_THIS_MON_F'
                },
                MON_LOAN_DISB_M: {
                    title: 'MON_LOAN_DISB_M'
                },
                MON_LOAN_DISB_F: {
                    title: 'MON_LOAN_DISB_F'
                },
                MON_LOAN_RECOV_M: {
                    title: 'MON_LOAN_RECOV_M'
                },
                MON_LOAN_RECOV_F: {
                    title: 'MON_LOAN_RECOV_F'
                },
                LOAN_OUTS_M: {
                    title: 'LOAN_OUTS_M'
                },
                LOAN_OUTS_F: {
                    title: 'LOAN_OUTS_F'
                },
                LOAN_OVERDUE_M: {
                    title: 'LOAN_OVERDUE_M'
                },
                LOAN_OVERDUE_F: {
                    title: 'LOAN_OVERDUE_F'
                },
                SAVINGS_BAL_M: {
                    title: 'SAVINGS_BAL_M'
                },
                SAVINGS_BAL_F: {
                    title: 'SAVINGS_BAL_F'
                },
                CUM_LOAN_DISB_M: {
                    title: 'CUM_LOAN_DISB_M'
                },
                CUM_LOAN_DISB_F: {
                    title: 'CUM_LOAN_DISB_F'
                },
                CUM_LOAN_DISB_INIT_M: {
                    title: 'CUM_LOAN_DISB_INIT_M'
                },
                CUM_LOAN_DISB_INIT_F: {
                    title: 'CUM_LOAN_DISB_INIT_F'
                },
                CUM_LOAN_RECOV_M: {
                    title: 'CUM_LOAN_RECOV_M'
                },
                CUM_LOAN_RECOV_F: {
                    title: 'CUM_LOAN_RECOV_F'
                },
                CURR_MON_NO_LOAN_M: {
                    title: 'CURR_MON_NO_LOAN_M'
                },
                CURR_MON_NO_LOAN_F: {
                    title: 'CURR_MON_NO_LOAN_F'
                },
                CUM_NO_LOAN_M: {
                    title: 'CUM_NO_LOAN_M'
                },
                CUM_NO_LOAN_F: {
                    title: 'CUM_NO_LOAN_F'
                },
                NO_BRANCH: {
                    title: 'NO_BRANCH'
                },
                NO_SAMITY: {
                    title: 'NO_SAMITY'
                },
                SYNCED_STATUS: {
                    title: 'Synced Status',
                    display: function (data) {
                        var syncedStatus = data.record.SYNCED_STATUS == SyncedStatusConstants.SYNCED ? `<span class='label label-success'>${SyncedStatusConstants.SYNCED}</span>` : `<span class='label label-warning'>${SyncedStatusConstants.NOT_SYNCED}</span>`;
                        return syncedStatus;
                    }
                },
                EditLink: {
                    title: "Edit",
                    display: function (data) {

                        var syncedStatusOption = data.record.SYNCED_STATUS == SyncedStatusConstants.SYNCED ? '' : '<div class="text-center"><a href="#" OnClick="popupDiv(' + "'" + data.record.PO_CODE + "'" + ',' + "'" + data.record.MNYR + "'" + ',' + data.record.DISTRICT_CODE + ',' + data.record.UPAZILA_CODE + ',' + "'" + data.record.LOAN_CODE + "'" + ',' + data.record.MEMBER_M + ',' + data.record.MEMBER_F +
                            ',' + data.record.BORROWER_M + ',' + data.record.BORROWER_F + ',' + data.record.BORROWER_THIS_MON_M + ',' + data.record.BORROWER_THIS_MON_F + ',' + data.record.MON_LOAN_DISB_M + ',' + data.record.MON_LOAN_DISB_F + ',' + data.record.MON_LOAN_RECOV_M + ',' + data.record.MON_LOAN_RECOV_F + ',' + data.record.LOAN_OUTS_M + ',' + data.record.LOAN_OUTS_F + ',' + data.record.LOAN_OVERDUE_M + ',' + data.record.LOAN_OVERDUE_F +
                            ',' + data.record.SAVINGS_BAL_M + ',' + data.record.SAVINGS_BAL_F + ',' + data.record.CUM_LOAN_DISB_M + ',' + data.record.CUM_LOAN_DISB_F +
                            ',' + data.record.CUM_LOAN_DISB_INIT_M + ',' + data.record.CUM_LOAN_DISB_INIT_F + ',' + data.record.CUM_LOAN_RECOV_M + ',' + data.record.CUM_LOAN_RECOV_F +
                            ',' + data.record.CURR_MON_NO_LOAN_M + ',' + data.record.CURR_MON_NO_LOAN_F + ',' + data.record.CUM_NO_LOAN_M + ',' + data.record.CUM_NO_LOAN_F +
                            ',' + data.record.NO_BRANCH + ',' + data.record.NO_SAMITY + ');"><i class="fa fa-pencil-square-o"></i></a></div>';
                        return syncedStatusOption;

                        // return '<div class="text-center"><a href="#" OnClick="popupDiv(' + data.record.PO_CODE + ','+ "'" + data.record.MNYR + "'" + ',' + data.record.CUM_DISB + ',' + data.record.MEMBER + ',' + data.record.BORROWER + ',' + data.record.LOAN_FY + ',' + data.record.CUM_BORR + ');"><i class="fa fa-pencil-square-o"></i></a></div>';

                    }
                }
            }
        });
        $('#gridUl').jtable('load');
    },
    refreshUlSearchTerm: () => {
        $("#MNYR").val('');
        $("#MFI_District_Code").val('');
        $("#MFI_Thana_Code").val('');
        $("#SYNCED_STATUS").val('');
        olrsReportManager.reloadUlGrid();
    },
    reloadUlGrid: function () {
        var mnyr = $("#MNYR").val();
        var mfi_District_Code = $("#MFI_District_Code").val();
        var mfi_Thana_Code = $("#MFI_Thana_Code").val();
        var syncedStatus = $("#SYNCED_STATUS").val();
        $('#gridUl').jtable('load', { mnyr: mnyr, mfi_District_Code, mfi_Thana_Code, syncedStatus: syncedStatus });
    },
    populateThanaByDistrict: function () {
        var districtCode = $("#MFI_District_Code").val();
        var ddlThana = $("#MFI_Thana_Code");

        ddlThana.html('').append($('<option></option>').val('').html("Select One"));

        if (!districtCode || districtCode.length <= 0) {
            olrsReportManager.initThanaChoosen();
            return;
        }
        $.ajax({
            type: 'GET',
            contentType: "application/json; charset=utf-8",
            url: '/OlrsDistrictThanaMap/GetThanaByDistrict',
            data: { districtCode: districtCode },
            dataType: 'json',
            async: true,
            success: function (result) {

                ddlThana.html('');
                $.each(result, function (id, option) {
                    ddlThana.append($('<option></option>').val(option.Value).html(option.Text));
                });

                olrsReportManager.initThanaChoosen();

            },
            error: function (request, status, error) {
                alert(request.statusText + "/" + request.statusText + "/" + error);
            }
        });
    }
}



function popupDiv(PO_CODE, MNYR, DISTRICT_CODE, UPAZILA_CODE, LOAN_CODE, MEMBER_M, MEMBER_F, BORROWER_M, BORROWER_F, BORROWER_THIS_MON_M, BORROWER_THIS_MON_F, MON_LOAN_DISB_M, MON_LOAN_DISB_F, MON_LOAN_RECOV_M, MON_LOAN_RECOV_F, LOAN_OUTS_M, LOAN_OUTS_F, LOAN_OVERDUE_M, LOAN_OVERDUE_F, SAVINGS_BAL_M, SAVINGS_BAL_F, CUM_LOAN_DISB_M, CUM_LOAN_DISB_F, CUM_LOAN_DISB_INIT_M,
    CUM_LOAN_DISB_INIT_F,
    CUM_LOAN_RECOV_M,
    CUM_LOAN_RECOV_F,
    CURR_MON_NO_LOAN_M,
    CURR_MON_NO_LOAN_F,
    CUM_NO_LOAN_M,
    CUM_NO_LOAN_F,
    NO_BRANCH,
    NO_SAMITY         

) {


    
    // alert(CUM_BORR);

    $("#hdnPO_CODE").val(PO_CODE);
    $("#hdnMNYR").val(MNYR);
     
    $("#hdnUPAZILA_CODE").val(UPAZILA_CODE);
    $("#hdnLOAN_CODE").val(LOAN_CODE);
    $("#hdnDISTRICT_CODE").val(DISTRICT_CODE);
    
    $("#MEMBER_M").val(MEMBER_M);
    $("#MEMBER_F").val(MEMBER_F);
    $("#BORROWER_M").val(BORROWER_M);
    $("#BORROWER_F").val(BORROWER_F);
    $("#BORROWER_THIS_MON_M").val(BORROWER_THIS_MON_M);
    $("#BORROWER_THIS_MON_F").val(BORROWER_THIS_MON_F);
    $("#MON_LOAN_DISB_M").val(MON_LOAN_DISB_M);
    $("#MON_LOAN_DISB_F").val(MON_LOAN_DISB_F);
    $("#MON_LOAN_RECOV_M").val(MON_LOAN_RECOV_M);
    $("#MON_LOAN_RECOV_F").val(MON_LOAN_RECOV_F);
    $("#LOAN_OUTS_M").val(LOAN_OUTS_M);
    $("#LOAN_OUTS_F").val(LOAN_OUTS_F);
    $("#LOAN_OVERDUE_M").val(LOAN_OVERDUE_M);
    $("#LOAN_OVERDUE_F").val(LOAN_OVERDUE_F);
    $("#SAVINGS_BAL_M").val(SAVINGS_BAL_M);
    $("#SAVINGS_BAL_F").val(SAVINGS_BAL_F);
    $("#CUM_LOAN_DISB_M").val(CUM_LOAN_DISB_M);
    $("#CUM_LOAN_DISB_F").val(CUM_LOAN_DISB_F);


    $("#CUM_LOAN_DISB_INIT_M").val(CUM_LOAN_DISB_INIT_M);
    $("#CUM_LOAN_DISB_INIT_F").val(CUM_LOAN_DISB_INIT_F);
    $("#CUM_LOAN_RECOV_M").val(CUM_LOAN_RECOV_M);
    $("#CUM_LOAN_RECOV_F").val(CUM_LOAN_RECOV_F);
    $("#CURR_MON_NO_LOAN_M").val(CURR_MON_NO_LOAN_M);
    $("#CURR_MON_NO_LOAN_F").val(CURR_MON_NO_LOAN_F);
    $("#CURR_MON_NO_LOAN_F").val(CURR_MON_NO_LOAN_F);
    $("#CUM_NO_LOAN_M").val(CUM_NO_LOAN_M);
    $("#CUM_NO_LOAN_F").val(CUM_NO_LOAN_F);
    $("#NO_BRANCH").val(NO_BRANCH);
    $("#NO_SAMITY").val(NO_SAMITY);

     


    $("#MEMBER_M_HDN").val(MEMBER_M);
    $("#MEMBER_F_HDN").val(MEMBER_F);
    $("#BORROWER_M_HDN").val(BORROWER_M);
    $("#BORROWER_F_HDN").val(BORROWER_F);
    $("#BORROWER_THIS_MON_M_HDN").val(BORROWER_THIS_MON_M);
    $("#BORROWER_THIS_MON_F_HDN").val(BORROWER_THIS_MON_F);
    $("#MON_LOAN_DISB_M_HDN").val(MON_LOAN_DISB_M);
    $("#MON_LOAN_DISB_F_HDN").val(MON_LOAN_DISB_F);
    $("#MON_LOAN_RECOV_M_HDN").val(MON_LOAN_RECOV_M);
    $("#MON_LOAN_RECOV_F_HDN").val(MON_LOAN_RECOV_F);
    $("#LOAN_OUTS_M_HDN").val(LOAN_OUTS_M);
    $("#LOAN_OUTS_F_HDN").val(LOAN_OUTS_F);
    $("#LOAN_OVERDUE_M_HDN").val(LOAN_OVERDUE_M);
    $("#LOAN_OVERDUE_F_HDN").val(LOAN_OVERDUE_F);
    $("#SAVINGS_BAL_M_HDN").val(SAVINGS_BAL_M);
    $("#SAVINGS_BAL_F_HDN").val(SAVINGS_BAL_F);
    $("#CUM_LOAN_DISB_M_HDN").val(CUM_LOAN_DISB_M);
    $("#CUM_LOAN_DISB_F_HDN").val(CUM_LOAN_DISB_F);

    $("#CUM_LOAN_DISB_INIT_M_HDN").val(CUM_LOAN_DISB_INIT_M);
    $("#CUM_LOAN_DISB_INIT_F_HDN").val(CUM_LOAN_DISB_INIT_F);
    $("#CUM_LOAN_RECOV_M_HDN").val(CUM_LOAN_RECOV_M);
    $("#CUM_LOAN_RECOV_F_HDN").val(CUM_LOAN_RECOV_F);
    $("#CURR_MON_NO_LOAN_M_HDN").val(CURR_MON_NO_LOAN_M);
    $("#CURR_MON_NO_LOAN_F_HDN").val(CURR_MON_NO_LOAN_F);
    $("#CURR_MON_NO_LOAN_F_HDN").val(CURR_MON_NO_LOAN_F);
    $("#CUM_NO_LOAN_M_HDN").val(CUM_NO_LOAN_M);
    $("#CUM_NO_LOAN_F_HDN").val(CUM_NO_LOAN_F);
    $("#NO_BRANCH_HDN").val(NO_BRANCH);
    $("#NO_SAMITY_HDN").val(NO_SAMITY);

  

    $('html, body').animate({ scrollTop: $('#PopupDiv').offset().top }, 'slow');
    $("#PopupDiv").dialog({
        autoOpen: false,
        height: 460,
        width: 390,
        modal: true,
        buttons: {
            "Save": function () {

                var po_code = $("#hdnPO_CODE").val();
                var mnyr = $("#hdnMNYR").val();
                var upazila_code = $("#hdnUPAZILA_CODE").val();
                var loan_code = $("#hdnLOAN_CODE").val();
                var district_code = $("#hdnDISTRICT_CODE").val();

                 
                var member_m = $("#MEMBER_M").val();
                var member_f = $("#MEMBER_F").val();
                var borrower_m = $("#BORROWER_M").val();
                var borrower_f = $("#BORROWER_F").val();
                var borrower_this_mon_m = $("#BORROWER_THIS_MON_M").val();
                var borrower_this_mon_f = $("#BORROWER_THIS_MON_F").val();
                var mon_loan_disb_m = $("#MON_LOAN_DISB_M").val();
                var mon_loan_disb_f = $("#MON_LOAN_DISB_F").val();
                var mon_loan_recov_m = $("#MON_LOAN_RECOV_M").val();
                var mon_loan_recov_f = $("#MON_LOAN_RECOV_F").val();
                var loan_outs_m = $("#LOAN_OUTS_M").val();
                var loan_outs_f = $("#LOAN_OUTS_F").val();
                var loan_overdue_m = $("#LOAN_OVERDUE_M").val();
                var loan_overdue_f = $("#LOAN_OVERDUE_F").val();
                var savings_bal_m = $("#SAVINGS_BAL_M").val();
                var savings_bal_f = $("#SAVINGS_BAL_F").val();
                var cum_loan_disb_m = $("#CUM_LOAN_DISB_M").val();
                var cum_loan_disb_f = $("#CUM_LOAN_DISB_F").val();

                var cum_loan_disb_init_m = $("#CUM_LOAN_DISB_INIT_M").val();
                var cum_loan_disb_init_f = $("#CUM_LOAN_DISB_INIT_F").val();
                var cum_loan_recov_m = $("#CUM_LOAN_RECOV_M").val();
                var cum_loan_recov_f = $("#CUM_LOAN_RECOV_F").val();
                var curr_mon_no_loan_m = $("#CURR_MON_NO_LOAN_M").val();
                var curr_mon_no_loan_f = $("#CURR_MON_NO_LOAN_F").val();
                var curr_mon_no_loan_f = $("#CURR_MON_NO_LOAN_F").val();
                var cum_no_loan_m = $("#CUM_NO_LOAN_M").val();
                var cum_no_loan_f = $("#CUM_NO_LOAN_F").val();
                var no_branch = $("#NO_BRANCH").val();
                var no_samity = $("#NO_SAMITY").val();










                 


                var member_m_hdn = $("#MEMBER_M_HDN").val();
                var member_f_hdn = $("#MEMBER_F_HDN").val();
                var borrower_m_hdn = $("#BORROWER_M_HDN").val();
                var borrower_f_hdn = $("#BORROWER_F_HDN").val();
                var borrower_this_mon_m_hdn = $("#BORROWER_THIS_MON_M_HDN").val();
                var borrower_this_mon_f_hdn = $("#BORROWER_THIS_MON_F_HDN").val();
                var mon_loan_disb_m_hdn = $("#MON_LOAN_DISB_M_HDN").val();
                var mon_loan_disb_f_hdn = $("#MON_LOAN_DISB_F_HDN").val();
                var mon_loan_recov_m_hdn = $("#MON_LOAN_RECOV_M_HDN").val();
                var mon_loan_recov_f_hdn = $("#MON_LOAN_RECOV_F_HDN").val();
                var loan_outs_m_hdn = $("#LOAN_OUTS_M_HDN").val();
                var loan_outs_f_hdn = $("#LOAN_OUTS_F_HDN").val();
                var loan_overdue_m_hdn = $("#LOAN_OVERDUE_M_HDN").val();
                var loan_overdue_f_hdn = $("#LOAN_OVERDUE_F_HDN").val();
                var savings_bal_m_hdn = $("#SAVINGS_BAL_M_HDN").val();
                var savings_bal_f_hdn = $("#SAVINGS_BAL_F_HDN").val();
                var cum_loan_disb_m_hdn = $("#CUM_LOAN_DISB_M_HDN").val();
                var cum_loan_disb_f_hdn = $("#CUM_LOAN_DISB_F_HDN").val();

                var cum_loan_disb_init_m_hdn = $("#CUM_LOAN_DISB_INIT_M_HDN").val();
                var cum_loan_disb_init_f_hdn = $("#CUM_LOAN_DISB_INIT_F_HDN").val();
                var cum_loan_recov_m_hdn = $("#CUM_LOAN_RECOV_M_HDN").val();
                var cum_loan_recov_f_hdn = $("#CUM_LOAN_RECOV_F_HDN").val();
                var curr_mon_no_loan_m_hdn = $("#CURR_MON_NO_LOAN_M_HDN").val();
                var curr_mon_no_loan_f_hdn = $("#CURR_MON_NO_LOAN_F_HDN").val();
                var curr_mon_no_loan_f_hdn = $("#CURR_MON_NO_LOAN_F_HDN").val();
                var cum_no_loan_m_hdn = $("#CUM_NO_LOAN_M_HDN").val();
                var cum_no_loan_f_hdn = $("#CUM_NO_LOAN_F_HDN").val();
                var no_branch_hdn = $("#NO_BRANCH_HDN").val();
                var no_samity_hdn = $("#NO_SAMITY_HDN").val();
                 

                $.ajax({
                    url: '/OLRSReport/UpdateUpazillaLoanNW',
                    type: 'POST',
                    dataType: 'json',
                    data: {
                        po_code: po_code, mnyr: mnyr, DISTRICT_CODE: district_code, UPAZILA_CODE: upazila_code,
                        LOAN_CODE: loan_code, MEMBER_M: member_m, MEMBER_F: member_f, BORROWER_M: borrower_m, BORROWER_F: borrower_f,
                        BORROWER_F_hdn: borrower_f_hdn, BORROWER_THIS_MON_M: borrower_this_mon_m, BORROWER_THIS_MON_M_hdn: borrower_this_mon_m_hdn,
                        BORROWER_THIS_MON_F: borrower_this_mon_f, BORROWER_THIS_MON_F_hdn: borrower_this_mon_f_hdn, MON_LOAN_DISB_M: mon_loan_disb_m,
                        MON_LOAN_DISB_M_hdn: mon_loan_disb_m_hdn, MON_LOAN_DISB_F: mon_loan_disb_f, MON_LOAN_DISB_F_hdn: mon_loan_disb_f_hdn,
                        MON_LOAN_RECOV_M: mon_loan_recov_m, MON_LOAN_RECOV_M_hdn: mon_loan_recov_m_hdn, MON_LOAN_RECOV_F: mon_loan_recov_f, 
                        MON_LOAN_RECOV_F_hdn: mon_loan_recov_f_hdn, LOAN_OUTS_M: loan_outs_m, LOAN_OUTS_M_hdn: loan_outs_m_hdn, LOAN_OUTS_F: loan_outs_f,
                        LOAN_OUTS_F_hdn: loan_outs_f_hdn, LOAN_OVERDUE_M: loan_overdue_m, LOAN_OVERDUE_M_hdn: loan_overdue_m_hdn,
                        LOAN_OVERDUE_F: loan_overdue_f, LOAN_OVERDUE_F_hdn: loan_overdue_f_hdn, SAVINGS_BAL_M: savings_bal_m, SAVINGS_BAL_M_hdn: savings_bal_m_hdn, 
                        SAVINGS_BAL_F: savings_bal_f, SAVINGS_BAL_F_hdn: savings_bal_f_hdn, CUM_LOAN_DISB_M: cum_loan_disb_m, CUM_LOAN_DISB_M_hdn: cum_loan_disb_m_hdn,
                        CUM_LOAN_DISB_F: cum_loan_disb_f, CUM_LOAN_DISB_F_hdn: cum_loan_disb_f_hdn,

                         CUM_LOAN_DISB_INIT_M : cum_loan_disb_init_m       , CUM_LOAN_DISB_INIT_M_hdn 	: cum_loan_disb_init_m_hdn			,
                         CUM_LOAN_DISB_INIT_F : cum_loan_disb_init_f       , CUM_LOAN_DISB_INIT_F_hdn 	: cum_loan_disb_init_f_hdn			,
                         CUM_LOAN_RECOV_M     : cum_loan_recov_m           , CUM_LOAN_RECOV_M_hdn		: cum_loan_recov_m_hdn				,
                         CUM_LOAN_RECOV_F     : cum_loan_recov_f           , CUM_LOAN_RECOV_F_hdn		: cum_loan_recov_f_hdn				,
                         CURR_MON_NO_LOAN_M   : curr_mon_no_loan_m         , CURR_MON_NO_LOAN_M_hdn		: curr_mon_no_loan_m_hdn			,
                         CURR_MON_NO_LOAN_F   : curr_mon_no_loan_f         , CURR_MON_NO_LOAN_F_hdn		: curr_mon_no_loan_f_hdn			,
                         CUM_NO_LOAN_M        : cum_no_loan_m              , CUM_NO_LOAN_M_hdn			: cum_no_loan_m_hdn					,
                         CUM_NO_LOAN_F        : cum_no_loan_f              , CUM_NO_LOAN_F_hdn			: cum_no_loan_f_hdn					,
                         NO_BRANCH            : no_branch                  , NO_BRANCH_hdn				: no_branch_hdn						,
                         NO_SAMITY            : no_samity                  , NO_SAMITY_hdn              : no_samity_hdn 

                    },
                    success: function (data) {
                        olrsReportManager.GetUpazillaLoanData();
                        alert(data.Result);
                        $(this).dialog("close");

                    },
                    error: function () {

                    }
                });

            },
            "Close": function () {

                $(this).dialog("close");
            }
        }
    });

    var showPopup = "True";
    if (showPopup == "True") {
        $("#PopupDiv").dialog('open');
    }

}//End of Show Popup		

$(function () {
    olrsReportManager.init();

    $(document).on('keypress', function (e) {
        if (e.which == 13) {
            if ($('#btnSearchPd').length > 0) {
                $('#btnSearchPd').trigger('click');
            }
            if ($('#btnRefreshFd').length > 0) {
                $('#btnRefreshFd').trigger('click');
            }
            if ($('#btnSearchBd').length > 0) {
                $('#btnSearchBd').trigger('click');
            }
            if ($('#btnSearchTopSheet').length > 0) {
                $('#btnSearchTopSheet').trigger('click');
            }
        }
    });

    $('#MFI_District_Code').on('change', function () {
        olrsReportManager.populateThanaByDistrict();
    })


    $('#btnSearchUl').on('click', () => {
        isCalculateTotal = true;
         
        olrsReportManager.GetUpazillaLoanData();
    })

    $('#btnRefreshUl').on('click', () => {
        isCalculateTotal = true;
        olrsReportManager.refreshUlSearchTerm();
    })

});
