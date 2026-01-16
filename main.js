// Apply strict JavaScript rules
'use strict';

// Toast module base URL
// Toast.config.moduleBaseUrl = './'
// Toast data base URL
// Toast.config.dataBaseUrl = './'

// require configuration
require.config({
  // Module paths
  paths: {
    text: Toast.config.moduleBaseUrl + 'thirdparty/text',
    i18n: Toast.config.moduleBaseUrl + 'thirdparty/i18n',
    toast: Toast.config.moduleBaseUrl + 'toast/toast'
  },
  
  // XMLHttpRequest usage flag
  useXhr: false,

  // Script loading timeout setting
  waitSeconds: 30
});

 // Load Toast module
define(['toast'], function (Toast) {
  // Start Toast
  Toast.start();
});
