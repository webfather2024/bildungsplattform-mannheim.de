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
nav:true,
navText:['<','>'],
});


/* Accordion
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
  */
if ( $('.akkordion').length ) {
	$('.akkordion > div').hide();
	$('.akkordion h3').click(function(e) {
		//Close all <div> but the <div> right after the clicked <a>
//$(this).next('div').siblings('div').slideUp();
		//Toggle open/close on the <div> after the <a>, opening it if not open.
		$(this).next('div').slideToggle();
		$(this).toggleClass('ui-state-active');
});
}

/* 
$('.ansichten a').click( function() {
	var thisClass = $(this).attr('class');
	
	$('.ansichten a').removeClass('active');
	$(this).addClass('active');

	if ( thisClass=='liste' ) {
		$('#termine').toggleClass(thisClass);
	} else {
		$('#termine').removeClass('liste');
	}
	//$('#termine').addClass(thisClass);
} 
);
*/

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

})

$('.mob-navi-btn').on('click', function() {
	
	$(this).toggleClass('active');
	$('html').toggleClass('mmopen');

})





$('.radio label').each(function(){
	//var thisHasTT = $(this).find('.tooltip');
	if ( $(this).find('.tooltip').length ) {
		$(this).addClass('hasTT');
	}
})







Isotope.Item.prototype._create = function() {
  // assign id, used for original-order sorting
  this.id = this.layout.itemGUID++;
  // transition objects
  this._transn = {
    ingProperties: {},
    clean: {},
    onEnd: {}
  };
  this.sortData = {};
};

Isotope.Item.prototype.layoutPosition = function() {
  this.emitEvent( 'layout', [ this ] );
};

Isotope.prototype.arrange = function( opts ) {
  // set any options pass
  this.option( opts );
  this._getIsInstant();
  // just filter
  this.filteredItems = this._filter( this.items );
  // flag for initalized
  this._isLayoutInited = true;
};

// layout mode that does not position items
Isotope.LayoutMode.create('none');




//VERSION 1
// store filter for each group
/* 
// init Isotope
var $grid = $('#termine').isotope({
	itemSelector: '.termine',
	layoutMode: 'none'
});

var filters = [];

// change is-checked class on buttons
$('.filter-by input').on( 'change', function( event ) {
  var $target = $( event.currentTarget );
  $target.toggleClass('is-checked');
  var isChecked = $target.hasClass('is-checked');
	//var filter = $target.attr('data-filter');
	var filter = $target.val();
  if ( isChecked ) {
    addFilter( filter );
  } else {
    removeFilter( filter );
  }
  // filter isotope
  // group filters together, inclusive
  $grid.isotope({ filter: filters.join(',') });
});
  
function addFilter( filter ) {
  if ( filters.indexOf( filter ) == -1 ) {
    filters.push( filter );
  }
}

function removeFilter( filter ) {
  var index = filters.indexOf( filter);
  if ( index != -1 ) {
    filters.splice( index, 1 );
  }
}
 */






// init Isotope
var $grid = $('#termine').isotope({
	itemSelector: '.termine',
	layoutMode: 'none'
});


function isotopeFilterGrid() {

	// filter with selects and checkboxes
	var $checkboxes = $('.filter-by input');

	$checkboxes.change( function() {
		// map input values to an array
		var inclusives = [];
		// inclusive filters from checkboxes
		$checkboxes.each( function( i, elem ) {
			// if checkbox, use value if checked
			if ( elem.checked ) {
				var dataFilterValue = $(this).val()
				//$( this ).attr('data-filter');
				inclusives.push( dataFilterValue );
				
			}
		});

		// combine inclusive filters
		var filterValue = inclusives.length ? inclusives.join(', ') : '*';
		//console.log(filterValue);
		$('#filtercat').val( filterValue );
		$grid.isotope({ filter: filterValue });
	});

}; // END isotopeFilterGrid

// Initialize Isotope
isotopeFilterGrid();

var filterCat = $('#filtercat').attr('value');
if (filterCat) {
	//console.log(filterCat);
	$grid.isotope({ filter: filterCat });
} else {
	$grid.isotope({ filter: '*' });
}

/*
// VERSION 2
// filter with selects and checkboxes
var $selects = $('.filter-group select');
var $checkboxes = $('.filter-group input');

$selects.add( $checkboxes ).change( function() {
  // map input values to an array
  var exclusives = [];
  var inclusives = [];
  // exclusive filters from selects
  $selects.each( function( i, elem ) {
    if ( elem.value ) {
      exclusives.push( elem.value );
    }
  });
  // inclusive filters from checkboxes
  $checkboxes.each( function( i, elem ) {
    // if checkbox, use value if checked
    if ( elem.checked ) {
      inclusives.push( elem.value );
    }
  });

  // combine exclusive and inclusive filters

  // first combine exclusives
  exclusives = exclusives.join('');

  var filterValue;
  if ( inclusives.length ) {
    // map inclusives with exclusives for
    filterValue = $.map( inclusives, function( value ) {
      return value + exclusives;
    });
    filterValue = filterValue.join(', ');
  } else {
    filterValue = exclusives;
  }

  //$output.text( filterValue );
  $grid.isotope({ filter: filterValue })
});
*/



/* termine-uebersicht FILTER */	
if ( $('#filter-form').length ) {
		
	$( "#filter-form" ).submit(function() {
		//var datas = $(this).serialize()
		var _currentURL = window.location; // Current URL Path
		//alert(_currentURL);

		$(".loading").hide();
		$('.triggerButton').removeClass('first');
		
		$.ajax({
			url: _currentURL+'?type=6500',
			type:'GET',
			data: $(this).serialize(),
			beforeSend: function () {
				$('.loading').last().show();  // <----show before sending
			},
			success: function(data) {
				//alert(data);
				$newList = $(data).find('#news-list-article');
				$newList.find('.triggerButton').removeClass('first');
				
				$("#news-list-article").html($newList.html());
				triggerButton();

				var $grid = $('#termine').isotope({
					itemSelector: '.termine',
					layoutMode: 'none'
				});
				$grid.isotope('reloadItems');

				// Initialize Isotope Visibility Filter
				isotopeFilterGrid();
				
				var filterCat = $('#filtercat').attr('value');
				if (filterCat) {
					//console.log(filterCat);
					$grid.isotope({ filter: filterCat });
				} else {
					$grid.isotope({ filter: '*' });
				}

			},
			error: function(XMLHttpRequest, textStatus, errorThrown) {
				alert('Loading error')
			},
			complete: function () {
				$(".loading").hide(); // on complete of ajax hide it.

				//console.log('complete of ajaxcall type=6500');

				

/* 
				// get Isotope instance - 
        // if it is running then update the filter Var
				var iso = $('#termine').data('isotope')
				if ( iso ) {
					console.log('is iso');

					//$('#termine').isotope('layout');

					var filterCat = $('#filtercat').attr('value');
					if (filterCat) {
						console.log(filterCat);
						$('#termine').isotope({ filter: filterCat });
					} else {
						$('#termine').isotope({ filter: '*' });
					}
					
					//var filterCat = $.param('filtercat');
					//console.log('filterCat: ' + filterCat.toString());
					//alert(filterCat.toString());
					//- Update Isotope Filter Var
					//$checkboxes.change();

					//- Refresh the layout
					
				} 
*/

			}
		});
		
		return false;
	});
}	


////////////////////////////
// Termine Filter ARCHIV
////////////////////////////
if ( $('#filterList .termine-uebersicht').length ) {
	
	$("#from").bind("focus", function(){
		$(this).blur();
	});
	
	$("#to").bind("focus", function(){
		$(this).blur();
	});
	
	//alert('filterList')
	
	var myDate = $("#datepicker").data("date");
	
	//$( ".testdate" ).datepicker();
	//$("#from").blur();
	//$("#to").blur();

	$( "#from" ).datepicker({
		dateFormat: "dd.mm.yy",
		showButtonPanel: true,
		monthNames: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
		monthNamesShort: ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'],
		dayNames: ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],
		dayNamesShort: ['So','Mo','Di','Mi','Do','Fr','Sa'],
		dayNamesMin: ['So','Mo','Di','Mi','Do','Fr','Sa'],
		firstDay: 1,
		currentText: 'heute', currentStatus: '',
		todayText: 'heute', todayStatus: '',
		clearText: '-', clearStatus: '',
		closeText: 'schließen', closeStatus: '',
		//minDate: 0,
		//onClose: function( selectedDate ) {
		//	$( "#to" ).datepicker( "option", "minDate", selectedDate );
		//}
	}).datepicker("setDate", "0");
	
	/*$( "#to" ).datepicker({
		dateFormat: "dd.mm.yy",
		onClose: function( selectedDate ) {
			$( "#from" ).datepicker( "option", "maxDate", selectedDate );
		}
	}).datepicker("setDate", "+3M");*/
	
	$( "#to" ).datepicker({
		beforeShow: function( input ) {
        setTimeout(function() {
			var clearButton = $(input )
				.datepicker( "widget" )
				.find( ".ui-datepicker-close" );
			clearButton.unbind("click").bind("click",function(){$.datepicker._clearDate( input );});
			}, 1 );
   		},
		dateFormat: "dd.mm.yy",
		showButtonPanel: true,
		monthNames: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
		monthNamesShort: ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'],
		dayNames: ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],
		dayNamesShort: ['So','Mo','Di','Mi','Do','Fr','Sa'],
		dayNamesMin: ['So','Mo','Di','Mi','Do','Fr','Sa'],
		firstDay: 1,
		currentText: 'heute', currentStatus: '',
		todayText: 'heute', todayStatus: '',
		clearText: '-', clearStatus: '',
		closeText: 'löschen', closeStatus: '',
	//}).datepicker("setDate", "0");
	});
}



if ( $('#news-list-article').length ) {
	triggerButton();
}	

/* 
function closer_fkt() {
	$('a.close').click(function(e) {
		e.preventDefault();
		$(this).fadeOut(function() {
			$(this).parent().slideUp(function(){
				$(this).parent().parent().find('a.more').fadeIn();
			});
		});
	});
} */	


function triggerButton() {
	
	var typeNumber = '';

	$(".loading").hide();
	
	/* termine */
	if ( ($('.triggerButton.first').length) && ($('.termine-uebersicht').length) ) {
		var typeNumber = '&type=6000';
	}
	
	/* ajax load */
	$('.triggerButton a').bind('click', function(event) {

		if( $(this).attr('href').indexOf('type') != -1 ) {
			//alert(typeNumber)
			typeNumber = '';
			//alert(typeNumber)
		}
		
		//alert(typeNumber);
		
		$('.triggerButton').removeClass('first');
		
		event.preventDefault();
		//var _currentURL = window.location; // Current URL Path
		var _currentURL = $(this).attr('href'); // Current URL Path
		
		var parentKlick = $(this).parent();
		var parentKlickHolder = '#'+$(parentKlick).parent().attr("id");;
		
		parentKlick.hide();
		
		$.ajax({
			url: _currentURL+typeNumber,
			type:'GET',
			//beforeSend: function () {
			//	$(parentKlickHolder+' .loading').last().show();  // <----show before sending
			//},
			beforeSend: function () {
				$('.loading').last().show();  // <----show before sending
			},
			success: function(data) {
				$newList = $(data).find('#news-list-article');
				//alert( $(data) );
				//console.log($(data));
				//alert($newList.html());
				$("#news-list-article").append($newList.html());
				triggerButton(); 

				var $grid = $('#termine').isotope({
					itemSelector: '.termine',
					layoutMode: 'none'
				});
				$grid.isotope('reloadItems');

				// Initialize Isotope Visibility Filter
				isotopeFilterGrid();
				
				var filterCat = $('#filtercat').attr('value');
				if (filterCat) {
					//console.log(filterCat);
					$grid.isotope({ filter: filterCat });
				} else {
					$grid.isotope({ filter: '*' });
				}

			},
			error: function(XMLHttpRequest, textStatus, errorThrown) {
				alert('Loading error')
			},
			complete: function () {
				$(".loading").hide(); // on complete of ajax hide it.
				//$grid.isotope('reloadItems');
				//console.log('complete of ajaxcall type=6000');
			}
		});

	});

}


$('.filter-holder').hide();
$('.showSuche').on('click', function(){
	$('.filter-holder').slideToggle();
	$(this).toggleClass('active');
	$(this).parent().toggleClass('active');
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
