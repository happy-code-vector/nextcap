define(function (require, exports, module) {

    "use strict";

    var _$tbar;
    
    // --------------------------------------------------------------------//
    // --------------------------- Events ---------------------------------//
    // --------------------------------------------------------------------//
    // ----------------------------------------------------------------------
    // When page is loaded ...
    // ----------------------------------------------------------------------
    Toast.on(Toast.Events.PAGE_DID_LOAD, function(page) {});

    // ----------------------------------------------------------------------
    // When page is unloaded ...
    // ----------------------------------------------------------------------
    Toast.on(Toast.Events.PAGE_DID_UNLOAD, function(page) {});

    // ----------------------------------------------------------------------
    // When page is about to change ...
    // ----------------------------------------------------------------------
    Toast.on(Toast.Events.WILL_MOVE_PAGE, function(page, totalPage) {});
    
    // ----------------------------------------------------------------------
    // When page has changed ...
    // ----------------------------------------------------------------------
    Toast.on(Toast.Events.PAGE_DID_CHANGE, function(page, totalPage) {});

    // ----------------------------------------------------------------------
    // When bookmark status has changed ...
    // ----------------------------------------------------------------------
    Toast.on(Toast.Events.BOOKMARK_DID_CHANGE, function(bookmarks) {});
    
    // ----------------------------------------------------------------------
    // When zoom in/out status has changed ...
    // ----------------------------------------------------------------------
    Toast.on(Toast.Events.ZOOM_MODE_DID_CHANGE, function(isOn) {});

    // ----------------------------------------------------------------------
    // When device orientation has changed...
    // ----------------------------------------------------------------------
    Toast.on(Toast.Events.ORIENTATION_DID_CHANGE, function(orientation) {});
   
    // --------------------------------------------------------------------//
    // ----------------------------- Theme API ----------------------------//
    // --------------------------------------------------------------------//
    // ----------------------------------------------------------------------
    // Theme load/unload
    // ----------------------------------------------------------------------
    
    exports.load = function(baseUrl) {
        _$tbar = Toast.$navbar.find('.btn-toolbar').not('.btn-small-toolbar');
        _$tbar.css('width', $('.book').width() + 'px');
        $(window).on('resize', _onWindowResize);
    }
    exports.unload = function() {}
    exports.hasMobileStyleSheet = function() { return true; }

    // ----------------------------------------------------------------------
    // Private functions
    // ----------------------------------------------------------------------
    function _setTopButtonBalance() {

        var $leftBtnGroup = _$tbar.find('.left-btn-group');
        var $rightBtnGroup = _$tbar.find('.right-btn-group');
        var leftBtnCount = $leftBtnGroup.children('.btn:visible').length;
        var rightBtnCount = $rightBtnGroup.children('.btn:visible').length;
        var $noEventBtn = $('<button />', { 'class': 'btn btn-balance no-events', 'command': '__' });

        if (leftBtnCount>rightBtnCount)  {
            for (var i = 0; i < leftBtnCount - rightBtnCount; i++) {
                $rightBtnGroup.append($noEventBtn.clone());
            }
        } else {
            for (var i = 0; i < rightBtnCount - leftBtnCount; i++) {
                $leftBtnGroup.prepend($noEventBtn.clone());
            }
        }
    }

    function _viewLayout() {
        var $book = $('.book');
        if(!Toast.isMobileDevice) {
            var w = $book.width();
            _$tbar.css('width', w + 'px');
        } else {
            _$tbar.css('width', '100%');
        }
    }

    function _onWindowResize(event) {
        Toast.lazy(function(){
            _viewLayout();
        }, 5);
    }

    // ----------------------------------------------------------------------
    // Toast is ready ...
    // ----------------------------------------------------------------------
    Toast.ready(function() {

        _setTopButtonBalance();
        _viewLayout();
    });
});