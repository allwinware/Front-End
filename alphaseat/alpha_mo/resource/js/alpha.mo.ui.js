/*HTML Include*/
function includeHTML(callback) {
    var z, i, elmnt, file, xhr;
    /*loop through a collection of all HTML elements:*/
    z = document.getElementsByTagName("*");
    for (i = 0; i < z.length; i++) {
        elmnt = z[i];
        /*search for elements with a certain atrribute:*/
        file = elmnt.getAttribute("include-html");
        if (file) {
            /*make an HTTP request using the attribute value as the file name:*/
            xhr = new XMLHttpRequest();
            xhr.onreadystatechange = function () {
                if (this.readyState == 4) {
                    if (this.status == 200) {
                        elmnt.innerHTML = this.responseText;
                    }
                    if (this.status == 404) {
                        elmnt.innerHTML = "Page not found.";
                    }
                    /*remove the attribute, and call this function once more:*/
                    elmnt.removeAttribute("include-html");
                    includeHTML(callback);
                }
            };
            xhr.open("GET", file, true);
            xhr.send();
            /*exit the function:*/
            return;
        }
    }
    setTimeout(function () {
        callback();
    }, 0);
}

// 레이어팝업
function layerPop(id) {
	var $el = $('#' + id);

	if ($el.hasClass('alert') || $el.hasClass('sns') || $el.hasClass('keypad') || $el.hasClass('tooltip') || $el.hasClass('menuAll')) {
		// dimmed 개수 확인 후 추가
		if ($el.find('> .dimmed').length == 0) {
			// alert, bottom 팝업일 경우 dimmed 추가
			$el.prepend('<div class="dimmed" />');
		}
	}

	// PIST2.0 추가 - 21.04.23
	if ($el.hasClass('pist20')) {
		layerPop20(id);
		return false;
	}

	// wrapper 스크롤 hidden 처리
	$('#wrapper').css('overflow-y', 'hidden');

	// 팝업 표시
	$el.fadeIn();

	if ($el.hasClass('menuAll')) {
		$('.menuAll').find('.wrapper_popup').stop(true, true).animate({
			right: '0'
		}, 400);
	}

	// 닫기버튼 클릭시 레이어 닫힘
	$el.find('.btn_close_popup,.btn_close_popup_x, .wrapper_popup .pop_close, .btn_close_tooltip').off('click').on('click', function () {
		closeLayerPop();
	});

	if ($el.hasClass('sns') || $el.hasClass('tooltip') || $el.hasClass('clickable_dim') || $el.hasClass('menuAll')) {
		// 딤드 배경 클릭시 레이어 닫힘
		$el.find('.dimmed').click(function () {
			closeLayerPop();
		});
	}

	function closeLayerPop() {
		if ($el.hasClass('menuAll')) {
			$el.find('.wrapper_popup').animate({
				right: -$('.menuAll').width()
			}, 400, function () {
				$el.find('.dimmed').remove();
				$el.fadeOut();
			});
		} else {
			$el.fadeOut(300, function () {
				// dimmed 삭제
				if ($el.hasClass('sns') || $el.hasClass('keypad') || $el.hasClass('tooltip') || $el.hasClass('clickable_dim')) {
					$el.find('.dimmed').remove();
				}

			});
		}
		// wrapper 스크롤 hidden 처리 해제
		$('#wrapper').css('overflow-y', 'auto');
		return false;
	}

	// 탭이 있을 경우 탭 상단좌표 가져오기
	$el.find('.grp_tab.st_01').each(function () {
		var tabTopPopup = $(this).position().top - 52;
		initTab(tabTopPopup);
	});
}

var seatCtl	= {
	setScrollEvent	: function() {

		var itryNo	= 0;

		if($("#ags-wrap").css("display") == "block") {
			itryNo	= 1;
		} else {
			itryNo	= 2;
		}		
		if($('.scale_type_'+itryNo).eq(0).hasClass("scale") == true) {
			$('.contents').removeClass("ovrFlw");
		} else {
			$('.contents').addClass("ovrFlw");
		}
	}
};

/*상단 셀렉트 그룹*/
$(document).ready(function () {

	var height_ac1 = $('.seat_sheet_bg.ac1').css("height");
	var height_ac2 = $('.seat_sheet_bg.ac2').css("height");

	/*가는편 오는편*/
	$(document).on("click", "#ags-wrap", function () {
		$("#con_slider").addClass("active");
		$('.select_back').removeClass("active");
		$('.select_come').addClass("active");
		$(".travel_a").css("display", "none");
		$(".travel_b").css("display", "block");

		$('.select_backbtn').removeClass("active");
		$('.select_comebtn').addClass("active");

		//$("#ags-wrap").css("display", "none");
		//$("#ags-wrap-back").css("display", "block");
		seatCtl.setScrollEvent();

		var height_click1 = $('.seat_sheet_bg.ac1').css("height");
		var height_click2 = $('.seat_sheet_bg.ac2').css("height");

		//alert("height_click1-"+height_click1 +", height_click2-"+height_click2);
		//alert("height_ac1-"+height_ac1+", height_ac2-"+height_ac2);

		
	});

	$(document).on("click", "#ags-wrap-back", function () {
		$("#con_slider").removeClass("active");
		$('.select_come').removeClass("active");
		$('.select_back').addClass("active");
		
		$(".travel_b").css("display", "none");
		$(".travel_a").css("display", "block");

		$('.select_backbtn').addClass("active");
		$('.select_comebtn').removeClass("active");
		

		//$("#ags-wrap-back").css("display", "none");
		//$("#ags-wrap").css("display", "block");
		seatCtl.setScrollEvent();

		var height_click1 = $('.seat_sheet_bg.ac1').css("height");
		var height_click2 = $('.seat_sheet_bg.ac2').css("height");
			
		//alert("height_click1-"+height_click1 +", height_click2-"+height_click2);
		//alert("height_ac1-"+height_ac1+", height_ac2-"+height_ac2);



	});


	/*부가서비스 가는편 오는편--------------------------------*/
	$(document).on("click", "#service-come", function () {
		$("#sor_slider").removeClass("active");
		$(".service-come_btn").css("color","#222");
		$(".service-come_btn").css("border-bottom","1px solid #222");
		$(".service-back_btn").css("border-bottom","none");
		$(".service-back_btn").css("color","#aaa");		
		
		seatCtl.setScrollEvent();
		
	});

	$(document).on("click", "#service-back", function () {
		$("#sor_slider").addClass("active");				
		$(".service-come_btn").css("color","#aaa");
		$(".service-back_btn").css("color","#222");
		$(".service-come_btn").css("border-bottom","none");
		$(".service-back_btn").css("border-bottom","1px solid #222");

		seatCtl.setScrollEvent();

	});


	/*블락싯 탭탭*/
	$(document).on("click", ".block_tab_num", function () {
		$(this).addClass("block_num_active");
	});

	$(document).on("click", ".block_num_active", function () {
		$(this).removeClass("block_num_active");
	});


	/*블락싯 슬라이드 go*/
	$(document).on("click", ".block_btn_go", function () {
		$(this).addClass("block_active");
	});

	$(document).on("click", ".block_active", function () {
		$(this).removeClass("block_active");
	});


	/*좌석선택 오렌지*/

	$(document).on("click", ".seat_btn", function () {
		var isActive	= $(this).hasClass("seat_active");
		if (isActive) {
			$(this).removeClass("seat_active").find("span").show();
		} else {
			$(this).addClass("seat_active").find("span").hide();;
		}
	});

	/*좌석선택 블루*/

	$(document).on("click", ".seat_btn_blue", function () {
		var isActive	= $(this).hasClass("seat_active_blue");
		if (isActive) {
			$(this).removeClass("seat_active_blue").find("span").show();
		} else {
			$(this).addClass("seat_active_blue").find("span").hide();;
		}
	});

	/*좌석선택 핑크*/

	$(document).on("click", ".seat_btn_pink", function () {
		var isActive	= $(this).hasClass("seat_active_pink");
		if (isActive) {
			$(this).removeClass("seat_active_pink").find("span").show();
		} else {
			$(this).addClass("seat_active_pink").find("span").hide();;
		}
	});

	/*gnb 팝업 정의*/
	$(document).on("click", "#btn_gnb", function () {
		$("#gnb-2dp").addClass("active");
		$("html, body").css("overflow", "hidden");
		$(".ags-summary").css("display", "none");
		$(".ags-summary-group").css("display", "none");
		$(".ags-foods-group").css("display", "none");
	});

	$(document).on("click", "#btn_gnb-close", function () {
		$("#gnb-2dp").removeClass("active");
		$("html, body").css("overflow", "");
		$(".ags-summary").css("display", "block");
		$(".ags-summary-group").css("display", "block");
		$(".ags-foods-group").css("display", "block");
	});

	/*첫번째팝업 테스트
	$(document).on("click", ".btn_group_open", function () {
		$(".ags-summary-first").addClass("active");				
		$(".dimmed_bg").css("display", "block");
		$("body").css("overflow", "hidden");
		$("html").css("overflow", "hidden");
		
	});
	*/
	
	/*첫번째 팝업 바로띄우기*/
	$(document).ready(function(){			
		$(".dimmed_bg").css("display", "none");
	});

	$(document).on("click", ".btn_group_close,.btn_group_close_x", function () {
		$(".ags-summary-first").removeClass("active");
		$(".dimmed_bg").css("display", "none");
		$("body").css("overflow", "");
		$("html").css("overflow", "");
	});

	/*기내식예약 팝업*/
	$(document).on("click", ".btn_foods_open", function () {
		$(".ags-foods-group").addClass("active");

	});
	$(document).on("click", ".btn_foods_close", function () {
		$(".ags-foods-group").removeClass("active");
	});

	var radios = document.querySelectorAll('input[type=radio][name="foods"]');
    radios.forEach(radio => radio.addEventListener('change', () => $(".foods").css("padding-bottom", "300px")));


	/*푸터 그룹 팝업*/
	$(document).on("click", ".btn_group_open", function () {
		$(".ags-summary-group").addClass("active");				
		$(".dimmed_bg, .dimmed_bgs").css("display", "block");
		$("body").css("overflow", "hidden");
		$("html").css("overflow", "hidden");
		
	});
	$(document).on("click", ".btn_group_close", function () {
		$(".ags-summary-group").removeClass("active");
		$(".dimmed_bg, .dimmed_bgs").css("display", "none");
		$("body").css("overflow", "");
		$("html").css("overflow", "");
	});

	/*푸터 슬라이드 팝업*/
	$(document).on("click", ".btn_footer_open", function (e) {
		$(".ags-summary").addClass("active");
		$(".dimmed_bg, .dimmed_bgs").css("display", "block");
		$("body").css("overflow", "hidden");
		$("html").css("overflow", "hidden");
	});
	$(document).on("click", ".btn_footer_close", function () {
		$(".ags-summary").removeClass("active");
		$(".dimmed_bg, .dimmed_bgs").css("display", "none");
		$("body").css("overflow", "");
		$("html").css("overflow", "");
	});

	$(document).on("click", ".btn_slide_open_ins", function (e) {
		e.preventDefault();
		var targetId = $(this).data("sheet");
		$("#" + targetId).addClass("is-open");
		$(".dimmed_bg, .dimmed_bgs").css("display", "block");
		bodyLock();
	});
	$(document).on("click", ".btn_slide_close_ins", function () {
		$(".slide-sheet_ins.is-open").removeClass("is-open");
		$(".dimmed_bg, .dimmed_bgs").css("display", "none");
		bodyUnlock();
	});

	/*============================================
	  여행보험 팝업 통합 관리
	============================================*/

	/* ── 공통 유틸 ── */
	function popOpen(el)  { if(el) el.classList.add('show_heart');    bodyLock();   }
	function popClose(el) { if(el) el.classList.remove('show_heart'); bodyUnlock(); }
	function impOpen(el)  { if(el) el.classList.add('show_imp');      bodyLock();   }
	function impClose(el) { if(el) el.classList.remove('show_imp');   bodyUnlock(); }

	var _lockScrollY = 0;
	function bodyLock() {
		_lockScrollY = window.scrollY;
		$('body').css({ position:'fixed', top: -_lockScrollY+'px', width:'100%', overflow:'hidden' });
	}
	function bodyUnlock() {
		$('body').css({ position:'', top:'', width:'', overflow:'' });
		window.scrollTo(0, _lockScrollY);
	}

	/* ── 안심지수 ⓘ ── */
	$(document).on('click', '#infoBtn_heart', function(e) {
		e.stopPropagation();
		popOpen(document.getElementById('infoOverlay_heart'));
	});
	$(document).on('click', '#infoCloseBtn', function() {
		popClose(document.getElementById('infoOverlay_heart'));
	});
	$(document).on('click', '#infoOverlay_heart', function(e) {
		if(e.target === this) popClose(this);
	});

	/* ── 여행기간 ⓘ ── */
	$(document).on('click', '#tripDateInfoBtn, #onewayDateInfoBtn', function(e) {
		e.stopPropagation();
		popOpen(document.getElementById('tripDateInfoOverlay'));
	});
	$(document).on('click', '#tripDateInfoClose', function() {
		popClose(document.getElementById('tripDateInfoOverlay'));
	});

	/* ── 약관 팝업 ── */
	$(document).on('click', '.term-detail-btn', function(e) {
		e.stopPropagation();
		var ov = document.getElementById('termOverlay_' + this.dataset.popup);
		impOpen(ov);
	});
	$(document).on('click', '.term-popup-close', function() {
		impClose(document.getElementById(this.dataset.overlay));
	});
	$(document).on('click', '.term-popup-confirm', function() {
		var chks = document.querySelectorAll('.aip-tc');
		var idx  = parseInt(this.dataset.tc);
		if(chks[idx]) chks[idx].classList.add('on');
		var allOn = Array.from(chks).every(function(c){ return c.classList.contains('on'); });
		var allChk = document.getElementById('aipChkAll');
		if(allChk){ allOn ? allChk.classList.add('on') : allChk.classList.remove('on'); }
		impClose(document.getElementById(this.dataset.overlay));
	});
	$(document).on('click', '[id^="termOverlay_"]', function(e) {
		if(e.target === this) impClose(this);
	});

	/* ── 중요안내 팝업 ── */
	$(document).on('click', '#importantBtn', function() {
		impOpen(document.getElementById('importantOverlay'));
	});
	$(document).on('click', '#importantClose, #importantConfirm', function() {
		impClose(document.getElementById('importantOverlay'));
	});

	/* ── 알림 팝업 ── */
	$(document).on('click', '#onewayAlertConfirm', function() {
		impClose(document.getElementById('onewayAlertOverlay'));
	});

	/* ── 남/여 토글 ── */
	$(document).on('click', '.myinfo-gender', function() {
		$(this).addClass('active').siblings('.myinfo-gender').removeClass('active');
	});

	/* ── 내정보 슬라이드 ── */
	$(document).on('click', '#myInfoBtn', function() {
		$('#myInfoOverlay').addClass('show');
		$('body').css('overflow', 'hidden');
		$('html').css('overflow', 'hidden');
		requestAnimationFrame(function(){ requestAnimationFrame(function(){
			$('#myInfoPanel').addClass('active');
		}); });
	});
	function closeMyInfoPanel() {
		$('#myInfoPanel').removeClass('active');
		$('#myInfoOverlay').removeClass('show');
		$('body').css('overflow', '');
		$('html').css('overflow', '');
	}
	$(document).on('click', '#myInfoHandle, #myInfoClose', closeMyInfoPanel);
	$(document).on('click', '.myinfo-confirm-btn:not(#onewayConfirmBtn)', function() {
    closeMyInfoPanel();
    setTimeout(function() {
        if (typeof window.openAip === 'function') window.openAip();
    }, 100);  // myInfoPanel 닫힘 애니메이션 0.1s 대기
})

	/* ── AI버튼 클릭 → onewayPanel(여행기간) 먼저 → 입력완료 → openAip ── */
	$(document).on('click', '.btf_bbtn_oneway button', function(e) {
		e.stopPropagation();
		$('#onewayOverlay').addClass('show');
		$('body').css('overflow', 'hidden');
		$('html').css('overflow', 'hidden');
		requestAnimationFrame(function(){ requestAnimationFrame(function(){
			$('#onewayPanel').addClass('active');
		}); });
	});
	function closeOnewayPanel() {
		$('#onewayPanel').removeClass('active');
		$('#onewayOverlay').removeClass('show');
		$('body').css('overflow', '');
		$('html').css('overflow', '');
	}
	$(document).on('click', '#onewayHandle', closeOnewayPanel);
	$(document).on('click', '#onewayConfirmBtn', function() {
		var startTxt = document.getElementById('onewayStartTxt');
		var endTxt   = document.getElementById('onewayEndTxt');
		var alertOv  = document.getElementById('onewayAlertOverlay');
		var alertMsg = document.getElementById('onewayAlertMsg');
		function showAlert(msg){ alertMsg.textContent=msg; alertOv.classList.add('show_imp'); }
		if(!startTxt.classList.contains('selected')){ showAlert('출발일을 입력해 주세요.'); return; }
		if(!endTxt.classList.contains('selected'))  { showAlert('귀국일을 입력해 주세요.'); return; }
		closeOnewayPanel();
		setTimeout(function(){
			if(typeof window.openAip === 'function') window.openAip();
		}, 400);
	});
	
	/*푸터 전체 슬라이드 팝업*/
	$(document).on("click", ".blank_btn", function () {
		$(".ags-summary").addClass("active");				
		$(".dimmed_bg").css("display", "block");
		$("body").css("overflow", "hidden");
	});

	/*푸터 슬라이드 팝업 01*/
	$(document).on("click", ".slider_btn_01", function () {
		$(".ags-summary").addClass("active");				
		$(".dimmed_bg").css("display", "block");
		$("body").css("overflow", "hidden");
	});

	$(document).on("click", ".slider_btn_01_close", function () {
		$(".ags-summary").removeClass("active");
		$(".dimmed_bg").css("display", "none");
		$("body").css("overflow", "");
	});
	
	
	/*상단 내려오는 슬라이드*/
	$('.select_group_btn').click(function () {
		if ($('.passenger').css("height") == "59px") {
			$('.passenger').animate({
				height: '0px'
			});
		} else {
			$('.passenger').animate({
				height: '59px'
			});
		}
	});

	/*스케일*/
	$(document).on("click",".trigger_1_1", function () {
		console.log("trigger_1_1");
		$('.scale').removeClass('scale');
		$('.scale_type_1').css('top', '-529px');
		$('.A320-174Y .scale_type_1').css('top', ''); /*320-174Y: CSS 기본 top(-468px)으로 복귀*/
		/*320-174Y: 확대 시 넣은 높이/여백/스크롤 inline style 제거 → 스크롤 길이 원복*/
		/*  같은 .contents 안의 다른 슬라이드(ac1) 좌석표도 확대 시 height:100%가 들어가므로 함께 제거 */
		var $a320Contents = $('.seat_sheet_bg.ac1.A320-174Y').closest('.contents');
		$a320Contents.find('.seat_sheet_bg.ac1').css({'height': '', 'margin-bottom': ''});
		$a320Contents.css('overflow-y', '');

		$('.ags-summary-group').css('display', 'block');
		$('.ags-summary').css('display', 'none');

		setTimeout(function(){
			$('.trigger_1_1').fadeOut();
			$('.ags-summary-group').fadeIn();
			$('.ags-summary').fadeOut();
		},100);

		/*추가 20240415*/
		$('.btn_group_open').hide();
		

		setTimeout(function(){
			/*추가 20240508*/
		$('.slider1 .seat_sheet_price_txt').fadeIn();		
		$('.slider1 .seat_sheet_touch_newtxt').fadeIn();
		/*추가 20240415*/
		$('.travelandtime').fadeIn();
		/*--------------------------------------------*/
		$('.slider1 .seat_sheet_number').fadeIn();
		$('.slider1 .seat_sheet_abcdef').fadeIn();
		$('.slider1 .seat_sheet_A333').fadeIn();
		$('.slider1 .airplane_bg_front_jeju').fadeIn();
		$('.slider1 .airplane_bg_end_jeju').fadeIn();
		$('.slider1 .airplane_bg_front_busan').fadeIn();
		$('.slider1 .airplane_bg_end_busan').fadeIn();

		$('.slider1 .airplane_bg_front_tway').fadeIn();
		$('.slider1 .airplane_bg_end_tway').fadeIn();

		$('.slider1 .airplane_bg_front_yp_HL838').fadeIn();
		$('.slider1 .airplane_bg_end_yp_HL838').fadeIn();

		$('.slider1 .airplane_bg_front_yp_HL851').fadeIn();
		$('.slider1 .airplane_bg_end_yp_HL851').fadeIn();
		
		$('.slider1 .airplane_bg_front').fadeIn();
		$('.slider1 .airplane_bg_end').fadeIn();

		$('.slider1 .airplane_bg_front_jinair').fadeIn();
		$('.slider1 .airplane_bg_end_jinair').fadeIn();
		
		$('.slider1 .airplane_bg_front_parata').fadeIn();
		$('.slider1 .airplane_bg_end_parata').fadeIn();

		$('.slider1 .airplane_bg_end').fadeIn();
		$('.slider1 .airplane_bg').fadeIn();
		$('.slider1 .popup_infor').fadeIn();
		
		$('.slider1 .seat_sheet_price_box').fadeIn();
		$('.slider1 .seat_sheet_recom_box').fadeIn();
		$('.travel_logo').fadeIn();
		$('.air_time').fadeIn();

		$('.slider1 .seat_sheet_touch_v1').fadeIn();
		$('.slider1 .digital_loading').fadeIn();

		$('.seat_sheet_touch_v0').fadeIn();
		$('.seat_sheet_touch_v00').fadeIn();
		
		$('.trigger_1').fadeIn();
							
				
		},1800);

		
		
		seatCtl.setScrollEvent();
		return false;
	});


	$(document).on("click",".trigger_1", function () {
		console.log("trigger_1");

		/*추가 20240415*/
		$('.travelandtime').fadeOut();

		/*추가 20240508*/
		$('.slider1 .seat_sheet_price_txt').hide();
		$('.slider1 .seat_sheet_touch_newtxt').hide();
		$('.slider1 .finger_mov').hide();
		
		/*--------------------------------------------*/

		$('.scale_type_1').toggleClass('scale');
		$('.scale_type_1').css('top', '0px');
		$('.contents').css('overflow-y', 'scroll');
		$('.seat_sheet_bg.ac1').css('height', '100%');
		$('.seat_sheet_bg.ac1').css('margin-bottom', '100px');
		
		setTimeout(function(){
			$('.ags-summary-group').fadeOut();
			$('.ags-summary').fadeIn();
		},500);
		
		$('.slider1 .seat_sheet_number').hide();
		$('.slider1 .seat_sheet_abcdef').hide();
		$('.slider1 .seat_sheet_A333').hide();
		$('.slider1 .airplane_bg_front_jeju').hide();
		$('.slider1 .airplane_bg_end_jeju').hide();
		$('.slider1 .airplane_bg_front_busan').hide();
		$('.slider1 .airplane_bg_end_busan').hide();

		$('.slider1 .airplane_bg_front_tway').hide();
		$('.slider1 .airplane_bg_end_tway').hide();

		$('.slider1 .airplane_bg_front_yp_HL838').hide();
		$('.slider1 .airplane_bg_end_yp_HL838').hide();

		$('.slider1 .airplane_bg_front_yp_HL851').hide();
		$('.slider1 .airplane_bg_end_yp_HL851').hide();
		
		$('.slider1 .airplane_bg_front').hide();
		$('.slider1 .airplane_bg_end').hide();

		$('.slider1 .airplane_bg_front_jinair').hide();
		$('.slider1 .airplane_bg_end_jinair').hide();
		
		$('.slider1 .airplane_bg_front_parata').hide();
		$('.slider1 .airplane_bg_end_parata').hide();

		$('.slider1 .airplane_bg_end').hide();
		$('.slider1 .airplane_bg').hide();
		$('.slider1 .popup_infor').hide();
		
		$('.slider1 .seat_sheet_price_box').hide();
		$('.slider1 .seat_sheet_recom_box').hide();
		$('.slider1 .seat_sheet_loading').hide();
		$('.travel_logo').hide();
		$('.air_time').hide();

		$('.slider1 .seat_sheet_touch_v1').hide();
		$('.slider1 .seat_sheet_touch_v2').hide();
		$('.slider1 .seat_sheet_touch_v3').hide();
		$('.slider1 .digital_loading').hide();

		$('.seat_sheet_touch_v0').hide();
		$('.seat_sheet_touch_v00').hide();		
		
		$('.trigger_1').hide();
		$('.trigger_1_1').fadeIn();

		seatCtl.setScrollEvent();
		return false;
	});
	$(document).on("click",".trigger_2", function () {
		console.log("trigger_2");
		$('.scale_type_2').toggleClass('scale');
		$('.scale_type_2').css('top', '0px');
		$('.contents').css('overflow-y', 'scroll');
		$('.seat_sheet_bg.ac2').css('height', '100%');
		
		$('.slider2 .seat_sheet_number').remove();
		$('.slider2 .seat_sheet_abcdef').remove();
		$('.slider2 .airplane_bg').remove();		
		
		
		$('.slider2 .airplane_bg_front_jeju').remove();
		$('.slider2 .airplane_bg_end_jeju').remove();
		$('.slider2 .airplane_bg_front_busan').remove();
		$('.slider2 .airplane_bg_end_busan').remove();

		$('.slider2 .airplane_bg_end').remove();
		$('.slider2 .seat_sheet_price_box').remove();
		$('.slider2 .seat_sheet_recom_box').remove();
		$('.slider2 .seat_sheet_loading').remove();
		$('.slider2 .popup_infor').remove(); 
		$('.air_logo').remove();
		$('.air_time').remove();

		$('.slider2 .seat_sheet_touch_v1').remove();		
		$('.slider1 .seat_sheet_touch_v2').remove();
		$('.slider1 .seat_sheet_touch_v3').remove();
		$('.slider2 .digital_loading').remove();
		
		$('.seat_sheet_touch_v0').remove();
		$('.seat_sheet_touch_v00').remove();
		
		$(this).remove();

		seatCtl.setScrollEvent();
		return false;
	});


	
	$('#down_btn').click(function () {
		var offset = $('#section4').offset(); //선택한 태그의 위치를 반환

		//animate()메서드를 이용해서 선택한 태그의 스크롤 위치를 지정해서 0.4초 동안 부드럽게 해당 위치로 이동함

		$('html').animate({
			scrollTop: offset.top
		}, 400);
	});
	$('#up_btn').click(function () {
		var offset = $('#section1').offset(); //선택한 태그의 위치를 반환

		//animate()메서드를 이용해서 선택한 태그의 스크롤 위치를 지정해서 0.4초 동안 부드럽게 해당 위치로 이동함

		$('html').animate({
			scrollTop: offset.top
		}, 400);
	});
	/*약관동의*/
	$(".credit_box_btn").click(function () {
		var _self	= this;
		var $targetWarp = $(_self).closest('.card_warp');
		var isOpening = false;
		var hadOpenBefore = false;

		$("div [agrLt]").each(function(idx, obj) {
			if( _self == $("div [agrBtn]").get(idx) && $(obj).hasClass("on") == false) {
				isOpening = true;
				$('.credit_box_btn').eq(idx).addClass('on');
				$(obj).addClass("on").slideDown(300);
			} else {
				if ($(obj).hasClass("on")) hadOpenBefore = true;
				$('.credit_box_btn').eq(idx).removeClass('on');
				$(obj).removeClass("on").slideUp(300);
			}
		});

		if (isOpening && hadOpenBefore) {
			setTimeout(function () {
				$('html, body').animate({
					scrollTop: $targetWarp.offset().top - 50
				}, 300);
			}, 320);
		}
	});

	$(".block_group_btn").click(function () {
		var _self	= this;
//alert(		$(_self).attr("agrBtn")	);
		$("div [agrLt]").each(function(idx, obj) {
			if( _self == $("div [agrBtn]").get(idx) && $(obj).hasClass("on") == false) {
				$('.block_group_btn').eq(idx).addClass('on');
				$(obj).addClass("on").slideDown(300);
			} else {
				$('.block_group_btn').eq(idx).removeClass('on');			
				$(obj).removeClass("on").slideUp(300);				

			}

		});
	});
});

/*숫자 버튼 증가감소

$(document).ready(function() {
    function updateCounter($counter, $gab) {
        var currentNumber = parseInt($counter.find('.number_box').text(), 10);
        if (currentNumber === 0) {
            $counter.find('.decrease_btn').addClass('active');
        } else {
            $counter.find('.decrease_btn').removeClass('active');
        }
        if (currentNumber === 25) {
            $counter.find('.increase_btn').addClass('active');
        } else {
            $counter.find('.increase_btn').removeClass('active');
        }

        // Update price based on currentNumber
        var price = 0;
        if (currentNumber >= 0 && currentNumber < 25) {
            price = currentNumber * 1000; // $1000 for each unit
        } else if (currentNumber >= 25) {
            price = 25000 + (currentNumber - 25) * 2000; // $2000 for each unit after 25
        }

        // Add comma to price
        var formattedPrice = price.toLocaleString();

        $gab.text(formattedPrice);
    }

    function setupCounter($counter, $gab) {
        updateCounter($counter, $gab);

        $counter.find('.decrease_btn').click(function() {
            var currentNumber = parseInt($counter.find('.number_box').text(), 10);
            if (currentNumber > 0) {
                currentNumber = currentNumber - 5;
                $counter.find('.number_box').text(currentNumber);
                updateCounter($counter, $gab);
            }
        });

        $counter.find('.increase_btn').click(function() {
            var currentNumber = parseInt($counter.find('.number_box').text(), 10);
            if (currentNumber < 25) {
                currentNumber = currentNumber + 5;
                $counter.find('.number_box').text(currentNumber);
                updateCounter($counter, $gab);
            }
        });
    }

    $('.baggagep_btn_chk').each(function(index) {
        var $counter = $(this);
        var $gab = $('.gab' + (index + 1)); // Assuming gab classes are named as gab1, gab2, gab3, ...

        setupCounter($counter, $gab);
    });
});
*/

/* 전체 선택 Checkbox */

function selectAll(selectAll)  {
	const checkboxes 
	   = document.querySelectorAll('input[type="checkbox"]');
/*
	   = document.getElementsByName('check_group9');
	*/
	checkboxes.forEach((checkbox) => {
	  checkbox.checked = selectAll.checked
	})
  }

$(function () {
    $("input[data-checked='all']").each(function () {
        var $trigger = $(this),
            $family = $("input[type='checkbox'][name='" + $(this).attr("name") + "']").not($(this)).not(":disabled");
        $trigger.on("change", function () {
            if ($(this).is(":checked")) {
                $family.prop("checked", true);
            } else {
                $family.prop("checked", false);
            }
        });
        $family.on("change", function () {
            var checkedFamily = $("input[type='checkbox'][name='" + $(this).attr("name") + "']:checked").not($trigger);
            if ($family.length === checkedFamily.length) {
                $trigger.prop("checked", true);
            } else {
                $trigger.prop("checked", false);
            }
        });
    });
});

// 스크롤 왔다갔다 안하게
function toggleScrollBasedOnDisplay() {
    const playLoad = $('.play_load');
    if (playLoad.css('display') === 'block') {
        $('html').addClass('scrollDisable').on('scroll touchmove mousewheel', function(e) {
            e.preventDefault();
        });
    } else {
        $('html').removeClass('scrollDisable').off('scroll touchmove mousewheel');
    }
}

$(document).ready(function() {
    toggleScrollBasedOnDisplay();
});

//버튼 눌렀을때 display block

function showPlayLoad() {
    const playLoadDiv = document.querySelector('.play_load');
    if (playLoadDiv) {
        playLoadDiv.style.display = 'block';
    }
}


//cs_center 왔다갔다

  $(document).ready(function() {
    
    // cs_center div 안의 링크 요소를 선택
    const links = $(".cs_center a");
    $(".m_csmsg1").css("display", "block");
    $(".m_csmsg2").css("display", "none");
    $(".m_csmsg3").css("display", "none");
    // 각 링크에 클릭 이벤트 핸들러 추가
    links.on("click", function(event) {
        event.preventDefault(); // 기본 링크 동작 방지

        // 모든 버튼의 active 클래스 제거
        removeActiveClass();

        // 클릭한 링크에 active 클래스 추가
        $(this).addClass("active");

        // 메시지 업데이트
        const index = $(".cs_center a").index(this);
        displayMessage('.m_csmsg' + (index + 1));
    });

    function removeActiveClass() {
        // 모든 링크에서 active 클래스 제거
        links.removeClass("active");
    }

    function displayMessage(messageClass) {
        // 모든 메시지 숨김
        $(".csmessage").css("display", "none");

        // 특정 메시지를 보이도록 설정
        $(messageClass).css("display", "block");
    }

});

//마이페이지 왔다갔다

$(document).ready(function() {
    // 초기 상태 설정
    $(".m_csmsga1").css("display", "block");
    $(".m_csmsga2, .m_csmsga3, .m_csmsga4").css("display", "none");

    // 공통 함수: active 클래스 제거
    function removeActiveClass(links) {
        links.removeClass("active");
    }

    // 공통 함수: 메시지 표시
    function displayMessage(messageClass) {
        $(".mypagecsmg").css("display", "none");
        $(messageClass).css("display", "block");
    }

    // mypagecs_center 링크 이벤트
    const mypageLinks = $(".mypagecs_center a");
    mypageLinks.on("click", function(event) {
        event.preventDefault();
        removeActiveClass(mypageLinks);
        $(this).addClass("active");
        const index = mypageLinks.index(this);
        displayMessage('.m_csmsga' + (index + 1));
    });
/*
    // ags-header 링크 이벤트
    const agsLinks = $(".ags-header a");
    agsLinks.on("click", function(event) {
        event.preventDefault();
        removeActiveClass(agsLinks);
        // 추가: mypagecs_center의 active 클래스도 제거
        removeActiveClass(mypageLinks);
        $(this).addClass("active");
        const index = agsLinks.index(this);
        displayMessage('.m_csmsga' + (index + 1));
    });
*/

});

function toggleVisibility(div) {
	var $folderContent = $(div).next('.folder-content');
	var isActive = $folderContent.hasClass('folder-open');

	// Close all folders
	$('.folder-content').slideUp(200).removeClass('folder-open');

	// Remove "active" class from all qna-boxes
	$('.qna-box').removeClass('active');

	// Toggle the clicked folder's state
	if (!isActive) {
		$folderContent.slideDown(200).addClass('folder-open');
		$(div).parent('.qna-box').addClass('active');
	}
}

/*우선수하물 - 새로 만들시 지워도 됨. */
$(document).on("click", ".bag_slider_name_box .demos_boxs", function () {
    // 클릭된 버튼
    var $clicked = $(this);

    // 같은 li 안의 demos_boxs 전체에서 active 제거
    var $parentLi = $clicked.closest(".bag_slider_name_box");
    $parentLi.find(".demos_boxs").removeClass("active");

    // 클릭한 항목만 active 추가
    $clicked.addClass("active");

    // 선택된 개수 텍스트 갱신 (예: "합 1개")
    var qty = $clicked.attr("qty");
    $parentLi.find(".bag_slider_name_box_left_b").text("합 " + qty + "개");
});

/*골프 */
$(document).ready(function() {
    // 체크박스 변경 이벤트 (라벨 클릭 시 자동으로 발생)
    $('.checkbox-spd').on('change', function() {
        var $checkbox = $(this);
        var $label = $checkbox.next('.checkbox-label-spd');
        
        if ($checkbox.is(':checked')) {
            // 다른 모든 체크박스 해제
            $('.checkbox-spd').not($checkbox).each(function() {
                $(this).prop('checked', false);
                $(this).next('.checkbox-label-spd').removeClass('active');
            });
            
            // 현재 체크박스 활성화
            $label.addClass('active');
        } else {
            $label.removeClass('active');
        }
    });

    // 토글 버튼 클릭 이벤트
    $('.toggle-btn-spd').click(function(e) {
        e.stopPropagation(); // 이벤트 버블링 방지
        
        var $btn = $(this);
        var $currentItem = $btn.closest('.item-spd');
        var $currentDetail = $currentItem.find('.detail-spd');
        var $ico = $btn.find('.ico');
        
        if ($currentDetail.is(':visible')) {
            // 현재 열린 항목 닫기
            $currentDetail.slideUp(250);
            $btn.removeClass('active');
            $ico.removeClass('icoup').addClass('icodown');
        } else {
            // 다른 모든 항목 닫기
            $('.item-spd').each(function() {
                if (this !== $currentItem[0]) { // 현재 항목 제외
                    var $otherDetail = $(this).find('.detail-spd');
                    var $otherBtn = $(this).find('.toggle-btn-spd');
                    var $otherIco = $otherBtn.find('.ico');
                    
                    if ($otherDetail.is(':visible')) {
                        $otherDetail.slideUp(250);
                        $otherBtn.removeClass('active');
                        $otherIco.removeClass('icoup').addClass('icodown');
                    }
                }
            });
            
            // 현재 항목 열기
            $currentDetail.slideDown(250);
            $btn.addClass('active');
            $ico.removeClass('icodown').addClass('icoup');
        }
    });

    // 체크박스 라벨 클릭 시 이벤트 버블링 방지
    $('.checkbox-label-spd').click(function(e) {
        e.stopPropagation();
    });

    // 초기화: 모든 detail을 닫힌 상태로 설정
    $('.detail-spd').hide();
    $('.toggle-btn-spd').removeClass('active');
    $('.toggle-btn-spd .ico').removeClass('icoup').addClass('icodown');
    
    // 골프백 관련 스타일 처리
    if ($('.baggagep_golf').css('display') === 'block') {
        $('.baggagep_advimg').css('border-bottom', 'unset');
    }
});

	

/* ======================================================================
   [추가] btn_footer_open 슬라이드 팝업(.footer_contents) — 손잡이 잡고
   아래로 끌어서 닫기. 기존 열기/닫기 클릭 로직(위쪽 .btn_footer_open /
   .btn_footer_close 핸들러)은 그대로 두고, 터치 드래그 기능만 새로 추가.
   ====================================================================== */
$(document).ready(function () {
	var DRAG_ZONE_PX      = 40;   // 상단 이 영역(px)에서 터치가 시작돼야 드래그로 인정 (본문 스크롤 방해 안 하려고)
	var DRAG_CLOSE_MIN_PX = 80;   // 최소 이만큼(px)은 내려야 닫힘 후보
	var DRAG_CLOSE_RATIO  = 0.28; // 시트 높이의 28% 이상 내리면 닫힘

	document.querySelectorAll('.footer_contents').forEach(function (sheet) {
		var startY      = 0;
		var currentY    = 0;
		var dragging    = false;
		var sheetHeight = 0;
		var startTopPx  = 0;

		function isOpen() {
			var summary = sheet.closest('.ags-summary');
			return !!(summary && summary.classList.contains('active'));
		}

		function onStart(e) {
			if (!isOpen()) return;
			var touchY = e.touches[0].clientY;
			var rect   = sheet.getBoundingClientRect();
			if (touchY - rect.top > DRAG_ZONE_PX) return; // 손잡이 영역 아니면 무시 → 본문 스크롤 그대로 동작

			dragging    = true;
			currentY    = 0;
			sheetHeight = sheet.offsetHeight;
			startY      = touchY;
			startTopPx  = rect.top; // top이 %라서, 지금 실제 화면상 px 위치를 기준으로 계산
			sheet.style.transition = 'none'; // 손가락 따라 1:1로 움직이게, 애니메이션 끔
		}

		function onMove(e) {
			if (!dragging) return;
			var delta = e.touches[0].clientY - startY;
			if (delta < 0) delta = 0; // 위로는 못 끌리게 (아래로만 드래그 허용)
			currentY = delta;
			sheet.style.top = (startTopPx + delta) + 'px';
		}

		function onEnd() {
			if (!dragging) return;
			dragging = false;

			var shouldClose = currentY > DRAG_CLOSE_MIN_PX &&
				currentY > sheetHeight * DRAG_CLOSE_RATIO;

			sheet.style.transition = '';   // 원래 CSS 트랜지션(600ms) 복구
			void sheet.offsetHeight;        // 강제 리플로우: 복구된 트랜지션을 확실히 적용시킴
			sheet.style.top = '';            // 인라인 top 제거 → active 클래스 값(11%)으로

			if (shouldClose) {
				var closeBtn = sheet.querySelector('.btn_footer_close');
				if (closeBtn) closeBtn.click(); // 기존 닫기 로직 그대로 재사용 (딤드/스크롤 잠금 해제 포함)
			}
			currentY = 0;
		}

		sheet.addEventListener('touchstart', onStart, { passive: true });
		sheet.addEventListener('touchmove', onMove, { passive: true });
		sheet.addEventListener('touchend', onEnd);
		sheet.addEventListener('touchcancel', onEnd);
	});
});