
var isCalculateTotal = true;
var totalCount = 0;

var olrsReportManager = {
    init: function () {
        this.initDate();
        if ($('#gridUl').length > 0) {
            olrsReportManager.initDistrictChoosen();
            olrsReportManager.initThanaChoosen();
            this.GetEmploymentInfoData();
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
    GetEmploymentInfoData: function () {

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
                            url: '/OLRSReport/GetEmploymentINFO?jtStartIndex=' + jtParams.jtStartIndex + '&jtPageSize=' + jtParams.jtPageSize + '&jtSorting=' + jtParams.jtSorting + `&isCalculateTotal=${isCalculateTotal}&totalCount=${totalCount}`,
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
         
        olrsReportManager.GetEmploymentInfoData();
    })

    $('#btnRefreshUl').on('click', () => {
        isCalculateTotal = true;
        olrsReportManager.refreshUlSearchTerm();
    })

});
