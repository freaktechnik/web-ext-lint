var arrayLikeToArray = require("./arrayLikeToArray.js");
var iterableToArray = require("./iterableToArray.js");
var unsupportedIterableToArray = require("./unsupportedIterableToArray.js");
var nonIterableSpread = require("./nonIterableSpread.js");
function _toConsumableArray(t) {
  var m = iterableToArray(t);
  return m === t ? arrayLikeToArray(t) : m || unsupportedIterableToArray(t) || nonIterableSpread();
}
module.exports = _toConsumableArray, module.exports.__esModule = true, module.exports["default"] = module.exports;