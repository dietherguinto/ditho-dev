jQuery(document).ready(function($) {


	//JQUERY
	$(window).scroll(function(){
		if($(this).scrollTop() >= 100){
			$('header').addClass('fixed');
		}else{
			$('header').removeClass('fixed');
		}
	});

	// Bind click handler to menu items
	// so we can get a fancy scroll animation

	// Bind to scroll
	$(".showmenu").click(function() {
		$("nav").fadeIn();
		$(this).next(".hidemenu").show();
		$('body').addClass('disablescroll');
	});                               
	$(".hidemenu").click(function() {
		$("nav").fadeOut();
		$(this).hide();
		$(this).prev(".showmenu").show();
		$('body').removeClass('disablescroll');
	});
	var viewportWidth = $(window).width();
    if (viewportWidth < 1200) {
    	$("nav a").click(function() {
			$(this).parents("nav").fadeOut();
			$(".hidemenu").hide();
			$('body').removeClass('disablescroll');
		});
    }
});