'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getAppReviews: { path: "/rest/app_reviews", method: "POST" },
};

/** 앱 리뷰 조회 */
function getAppReviews(input, options) {
	return request(OPS.getAppReviews, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getAppReviews: bind(getAppReviews),
	};
}

module.exports = getAppReviews;
module.exports.default = getAppReviews;
Object.assign(module.exports, { getAppReviews, createClient, ApickError });
