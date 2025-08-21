$(function () {
    //스크롤 이벤트
    $(window).scroll(function () {
        // 스크롤 시 서브메뉴 top 위치 변화
        if ($(window).scrollTop() >= 1) {
            $('nav>ul ul').addClass('top')
        } else (
            $('nav>ul ul').removeClass('top')
        )
        // 스크롤 시 텍스트 이벤트
        var 높이 = $(window).scrollTop();
        console.log(높이);        
        var y = -1 / 300 * 높이 + 110 / 100;
        $('.scroll-effect').eq(0).css('opacity', y);
        // gotop 버튼 fadeinout
        if ($(window).scrollTop() >= 400) {
            $('.gotop').fadeIn()
        } else (
            $('.gotop').fadeOut()
        )
    });

    $(document).ready(function () {
        //우상단 메뉴
        $('.menubtn').click(function () {
            $('.hiddenmenu').addClass('slide')
            $('body').addClass('hidden')
        })
        $('.xbtn').click(function () {
            $('.hiddenmenu').removeClass('slide')
            $('body').removeClass('hidden')
        })
        // gotop 버튼 작동
        $('.gotop').click(function (e) {
            e.preventDefault()
            $('html,body').stop().animate({
                scrollTop: 0
            })
        })
        //푸터 패밀리사이트
        $('.fs').click(function () {
            $('.fmenu').toggle()
            $('.plus').toggle()
        })
        $('.fmenuli1').click(function () {
            $('.fsubmenu1').toggle()
        })
        $('.fmenuli2').click(function () {
            $('.fsubmenu2').toggle()
        })
        $('.fmenuli3').click(function () {
            $('.fsubmenu3').toggle()
        })
        $('.fmenuli4').click(function () {
            $('.fsubmenu4').toggle()
        })
        $('.fmenuli5').click(function () {
            $('.fsubmenu5').toggle()
        })
        $('.fmenuli6').click(function () {
            $('.fsubmenu6').toggle()
        })
    })
})