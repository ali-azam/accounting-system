
var isCalculateTotal = true;
var totalCount = 0;

var olrsReportManager = {
    init: function () {
        this.initDate();
        if ($('#gridUl').length > 0) {
            this.GetEmploymentTOTLoanData();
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
     
    GetEmploymentTOTLoanData: function () {
        $('#gridUl').jtable({
            paging: true,
            pageSize: 50,
            sorting: true,
            defaultSorting: 'Name ASC',
            actions: {
                listAction: function (postData, jtParams) {
                    return $.Deferred(function ($dfd) {
                        var mnyr = $("#MNYR").val(); 
                        var syncedStatus = $("#SYNCED_STATUS").val();
                        $.ajax({
                            url: '/OLRSReport/GetEmploymentINFO_TOT?jtStartIndex=' + jtParams.jtStartIndex + '&jtPageSize=' + jtParams.jtPageSize + '&jtSorting=' + jtParams.jtSorting + `&isCalculateTotal=${isCalculateTotal}&totalCount=${totalCount}`,
                            type: 'POST',
                            dataType: 'json',
                            data: { mnyr: mnyr, syncedStatus: syncedStatus },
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
                BRNCH_M: {
                    title: 'BRNCH_M'
                },
                BRNCH_F: {
                    title: 'BRNCH_F'
                },
                SUPRV_M: {
                    title: 'SUPRV_M'
                },
                SUPRV_F: {
                    title: 'SUPRV_F'
                },

                ACC_OFF_M: {
                    title: 'ACC_OFF_M'
                },
                ACC_OFF_F: {
                    title: 'ACC_OFF_F'
                },
                MIS_OFF_M: {
                    title: 'MIS_OFF_M'
                },
                MIS_OFF_F: {
                    title: 'MIS_OFF_F'
                },
                CREDIT_OFF_M: {
                    title: 'CREDIT_OFF_M'
                },
                CREDIT_OFF_F: {
                    title: 'CREDIT_OFF_F'
                },
                SPRT_STAFF_M: {
                    title: 'SPRT_STAFF_M'
                },
                SPRT_STAFF_F: {
                    title: 'SPRT_STAFF_F'
                },
                TOTAL_STAFF_M: {
                    title: 'TOTAL_STAFF_M'
                },
                TOTAL_STAFF_F: {
                    title: 'TOTAL_STAFF_F'
                },
               
                SYNCED_STATUS: {
                    title: 'Synced Status',
                    display: function (data) {
                        var syncedStatus = data.record.SYNCED_STATUS == SyncedStatusConstants.SYNCED ? `<span class='label label-success'>${SyncedStatusConstants.SYNCED}</span>` : `<span class='label label-warning'>${SyncedStatusConstants.NOT_SYNCED}</span>`;
                        return syncedStatus;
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
        var syncedStatus = $("#SYNCED_STATUS").val();
        $('#gridUl').jtable('load', { mnyr: mnyr, syncedStatus: syncedStatus });
    } 
     
}

 	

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
 
    $('#btnSearchUl').on('click', () => {
        isCalculateTotal = true;
        olrsReportManager.GetEmploymentTOTLoanData();
    })

    $('#btnRefreshUl').on('click', () => {
        isCalculateTotal = true;
        olrsReportManager.refreshUlSearchTerm();
    })

});
