$(".btns>li").click(function(){
    $(this).addClass("active");
    $(this).siblings().removeClass("active");
    /* 필터링 */
    let a=$(this).attr('data-filter'); // 속성 호출
    $(".wrap").isotope({filter:a})
});

function main(){
    const grid=$(".wrap").isotope({
        itemSelector: '.box',
        layoutMode: 'masonry',
        masonry: {
            columnWidth: ".box"
        }
    }) //grid end
} //main end

setTimeout(main);

$(".fancybox").fancybox();