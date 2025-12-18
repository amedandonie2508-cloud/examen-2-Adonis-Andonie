
var $$ = Dom7;


var app = new Framework7({
  	id: 'com.app',
  	root: '#app',
	theme: 'md',
	view: {
        pushState: true
    },
	cache:false,
	cacheDuration: 0,
	modalTitle: 'Order',
	panel: {
		swipe: true,
	},
  	routes: [
		{
		path: '/',
    	url: 'categories.html',
    	name: 'categories',
  		},
		{
		path: '/home/',
    	url: 'index.html',
    	name: 'home',
  		},
		{
		path: '/categories/',
    	url: 'categories.html',
    	name: 'categories',
  		},
		{
		path: '/menu/',
    	url: 'categories.html',
    	name: 'categories',
  		}
		
	],
	popup: {
		closeOnEscape: true,
		backdrop : false
	},
	sheet: {
		closeOnEscape: true,
	},
	popover: {
		closeOnEscape: true,
	},
	actions: {
		closeOnEscape: true,
	}
});
