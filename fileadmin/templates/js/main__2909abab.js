/* Author: Ajay Pulickal */
jQuery(function($){


//var images = ['MA_bildung_webverzeichnis_visual_01.jpg', 'MA_bildung_webverzeichnis_visual_02.jpg', 'MA_bildung_webverzeichnis_visual_03.jpg'];
var images = ['MA_bildung_webverzeichnis_visual_01.jpg', 'MA_bildung_webverzeichnis_visual_02.jpg', 'MA_bildung_webverzeichnis_visual_03.jpg'];
$( "#banner-load" ).attr( 'src', 'fileadmin/templates/img/' + images[Math.floor(Math.random() * images.length)] );


/*
OWL v1
$("#owl-news").owlCarousel({
autoPlay: true,
navigation: false, // Show next and prev buttons
slideSpeed: 300,
paginationSpeed: 400,
rewindSpeed: 800,
singleItem: true,
autoHeight: true,
stopOnHover: true,
});
*/

$("#owl-news").owlCarousel({
loop: true,
items: 1,
center: true,
autoplay: true, 
autoplayTimeout: 3000,
autoplayHoverPause: true,
autoplaySpeed: 600,
smartSpeed: 300,
autoHeight: true, 

});


/* Accordion  */
if ( $('.akkordion').length ) {
	$( ".akkordion" ).accordion({
		header: 'h3',
		active : false,
		collapsible: true,
		heightStyle: "content",
		activate: function( event, ui ) {
        var title = $(this).find("h3").html(); 
			setTimeout(function(){
				if(titleClicked == title){
					$(".akkordion").each(function(){
						if ($(this).find("h3").html() != title){                       
							$(this).accordion("option", "active", false);
						}
					});
			   }
			}, 100);
    }
	});

}



	


$('#kesearch_filters .head').click( function() {

	geoffnet = 0;
	if ( $( this ).hasClass( "openFilter" ) ) {
		geoffnet = 1;
	}
	
	$( "#kesearch_filters .head:eq( 0 )" ).removeClass( "openFilter" );
	$( "#kesearch_filters .head:eq( 1 )" ).removeClass( "openFilter" );
	$( "#kesearch_filters .head:eq( 2 )" ).removeClass( "openFilter" );
	$( "#kesearch_filters .head:eq( 3 )" ).removeClass( "openFilter" );
	
	$( "#options_filter_1" ).slideUp();
	$( "#options_filter_2" ).slideUp();
	$( "#options_filter_3" ).slideUp();
	$( "#options_filter_5" ).slideUp();
	
	if ( geoffnet != 1 ) {
		$(this).toggleClass('openFilter');
		$(this).parent().find('.checkboxList').slideToggle();
	}
	
		
});

var inputs = $('.optionCheckBox input').each(function() {
	$(this).prettyCheckable({
		labelPosition: 'right'
	});
});


if ( $('.col-33 > img').length ) {
	//$('.col-33').append('<div class="imageborder"></div>');
	
}


$('.mob-suche-btn').click( function() {
	
	if ( $(this).hasClass('active') ) {
		$('#col-suche').animate({left: '-225px'}, 'fast');
	} else {
		$('#col-suche').animate({left: '20px'}, 'fast');
	}
	
	
	$(this).toggleClass('active');
	//
})


	
});//End jQuery


jQuery(document).ready(function(){
  //$.creaseFont();
    $.creaseFont({
                 content:'#content, #header',
                 unit:'px',
                 defaultSize:12,
                 maxSize:14,
                 minSize:10,
                 stepSize:1
                 });
				 
});

$(window).keydown(function(e) {
switch (e.keyCode) {
	case 107:
		$('#fontLarge').click();
		return false;
	case 111:
		$('#fontDefault').click();
		return false;
	case 109:
		$('#fontSmall').click();
		return false;
}
return;
});
