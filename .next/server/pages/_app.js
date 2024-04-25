/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./src/Api/services.ts":
/*!*****************************!*\
  !*** ./src/Api/services.ts ***!
  \*****************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Auth: () => (/* binding */ Auth),\n/* harmony export */   Billing: () => (/* binding */ Billing),\n/* harmony export */   useGetUserDetailsQuery: () => (/* binding */ useGetUserDetailsQuery),\n/* harmony export */   usePlansQuery: () => (/* binding */ usePlansQuery)\n/* harmony export */ });\n/* harmony import */ var _reduxjs_toolkit_query_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @reduxjs/toolkit/query/react */ \"@reduxjs/toolkit/query/react\");\n/* harmony import */ var dotenv__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! dotenv */ \"dotenv\");\n/* harmony import */ var dotenv__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(dotenv__WEBPACK_IMPORTED_MODULE_1__);\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_reduxjs_toolkit_query_react__WEBPACK_IMPORTED_MODULE_0__]);\n_reduxjs_toolkit_query_react__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\ndotenv__WEBPACK_IMPORTED_MODULE_1___default().config();\nconst baseUrl = process.env.NEXT_PUBLIC_BACKEND_URI;\nconst Auth = (0,_reduxjs_toolkit_query_react__WEBPACK_IMPORTED_MODULE_0__.createApi)({\n    reducerPath: \"Auth\",\n    baseQuery: (0,_reduxjs_toolkit_query_react__WEBPACK_IMPORTED_MODULE_0__.fetchBaseQuery)({\n        baseUrl\n    }),\n    endpoints: (builder)=>({\n            getUserDetails: builder.query({\n                query: (token)=>({\n                        url: `user/current`,\n                        method: \"GET\",\n                        headers: {\n                            Authorization: `Bearer ${token}`\n                        }\n                    })\n            })\n        })\n});\nconst { useGetUserDetailsQuery } = Auth;\nconst Billing = (0,_reduxjs_toolkit_query_react__WEBPACK_IMPORTED_MODULE_0__.createApi)({\n    reducerPath: \"Billing\",\n    baseQuery: (0,_reduxjs_toolkit_query_react__WEBPACK_IMPORTED_MODULE_0__.fetchBaseQuery)({\n        baseUrl\n    }),\n    endpoints: (builder)=>({\n            plans: builder.query({\n                query: ()=>\"/plans\"\n            })\n        })\n});\nconst { usePlansQuery } = Billing;\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvQXBpL3NlcnZpY2VzLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7QUFBeUU7QUFDN0M7QUFDNUJFLG9EQUFhO0FBRWIsTUFBTUUsVUFBVUMsUUFBUUMsR0FBRyxDQUFDQyx1QkFBdUI7QUFDNUMsTUFBTUMsT0FBT1IsdUVBQVNBLENBQUM7SUFDNUJTLGFBQWE7SUFDYkMsV0FBV1QsNEVBQWNBLENBQUM7UUFBRUc7SUFBUTtJQUNwQ08sV0FBVyxDQUFDQyxVQUFhO1lBQ3ZCQyxnQkFBZ0JELFFBQVFFLEtBQUssQ0FBQztnQkFDNUJBLE9BQU8sQ0FBQ0MsUUFBbUI7d0JBQ3pCQyxLQUFLLENBQUMsWUFBWSxDQUFDO3dCQUNuQkMsUUFBUTt3QkFDUkMsU0FBUzs0QkFDUEMsZUFBZSxDQUFDLE9BQU8sRUFBRUosTUFBTSxDQUFDO3dCQUNsQztvQkFDRjtZQUNGO1FBQ0Y7QUFDRixHQUFHO0FBQ0ksTUFBTSxFQUFFSyxzQkFBc0IsRUFBRSxHQUFRWixLQUFLO0FBRTdDLE1BQU1hLFVBQVVyQix1RUFBU0EsQ0FBQztJQUMvQlMsYUFBYTtJQUNiQyxXQUFXVCw0RUFBY0EsQ0FBQztRQUFFRztJQUFRO0lBQ3BDTyxXQUFXLENBQUNDLFVBQWE7WUFDdkJVLE9BQU9WLFFBQVFFLEtBQUssQ0FBQztnQkFDbkJBLE9BQU8sSUFBTTtZQUNmO1FBQ0Y7QUFDRixHQUFHO0FBRUksTUFBTSxFQUNYUyxhQUFhLEVBQ2QsR0FBUUYsUUFBUSIsInNvdXJjZXMiOlsid2VicGFjazovL2RvbGxhcm1hcmtldHMvLi9zcmMvQXBpL3NlcnZpY2VzLnRzP2EwNzIiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY3JlYXRlQXBpLCBmZXRjaEJhc2VRdWVyeSB9IGZyb20gXCJAcmVkdXhqcy90b29sa2l0L3F1ZXJ5L3JlYWN0XCI7XG5pbXBvcnQgZG90ZW52IGZyb20gXCJkb3RlbnZcIjtcbmRvdGVudi5jb25maWcoKTtcblxuY29uc3QgYmFzZVVybCA9IHByb2Nlc3MuZW52Lk5FWFRfUFVCTElDX0JBQ0tFTkRfVVJJO1xuZXhwb3J0IGNvbnN0IEF1dGggPSBjcmVhdGVBcGkoe1xuICByZWR1Y2VyUGF0aDogXCJBdXRoXCIsXG4gIGJhc2VRdWVyeTogZmV0Y2hCYXNlUXVlcnkoeyBiYXNlVXJsIH0pLFxuICBlbmRwb2ludHM6IChidWlsZGVyKSA9PiAoe1xuICAgIGdldFVzZXJEZXRhaWxzOiBidWlsZGVyLnF1ZXJ5KHtcbiAgICAgIHF1ZXJ5OiAodG9rZW46IHN0cmluZykgPT4gKHtcbiAgICAgICAgdXJsOiBgdXNlci9jdXJyZW50YCxcbiAgICAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3Rva2VufWAsXG4gICAgICAgIH0sXG4gICAgICB9KSxcbiAgICB9KSxcbiAgfSksXG59KTtcbmV4cG9ydCBjb25zdCB7IHVzZUdldFVzZXJEZXRhaWxzUXVlcnkgfTogYW55ID0gQXV0aDtcblxuZXhwb3J0IGNvbnN0IEJpbGxpbmcgPSBjcmVhdGVBcGkoe1xuICByZWR1Y2VyUGF0aDogXCJCaWxsaW5nXCIsXG4gIGJhc2VRdWVyeTogZmV0Y2hCYXNlUXVlcnkoeyBiYXNlVXJsIH0pLFxuICBlbmRwb2ludHM6IChidWlsZGVyKSA9PiAoe1xuICAgIHBsYW5zOiBidWlsZGVyLnF1ZXJ5KHtcbiAgICAgIHF1ZXJ5OiAoKSA9PiBcIi9wbGFuc1wiLFxuICAgIH0pXG4gIH0pLFxufSk7XG5cbmV4cG9ydCBjb25zdCB7XG4gIHVzZVBsYW5zUXVlcnksXG59OiBhbnkgPSBCaWxsaW5nO1xuIl0sIm5hbWVzIjpbImNyZWF0ZUFwaSIsImZldGNoQmFzZVF1ZXJ5IiwiZG90ZW52IiwiY29uZmlnIiwiYmFzZVVybCIsInByb2Nlc3MiLCJlbnYiLCJORVhUX1BVQkxJQ19CQUNLRU5EX1VSSSIsIkF1dGgiLCJyZWR1Y2VyUGF0aCIsImJhc2VRdWVyeSIsImVuZHBvaW50cyIsImJ1aWxkZXIiLCJnZXRVc2VyRGV0YWlscyIsInF1ZXJ5IiwidG9rZW4iLCJ1cmwiLCJtZXRob2QiLCJoZWFkZXJzIiwiQXV0aG9yaXphdGlvbiIsInVzZUdldFVzZXJEZXRhaWxzUXVlcnkiLCJCaWxsaW5nIiwicGxhbnMiLCJ1c2VQbGFuc1F1ZXJ5Il0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/Api/services.ts\n");

/***/ }),

/***/ "./src/Api/store.ts":
/*!**************************!*\
  !*** ./src/Api/store.ts ***!
  \**************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   store: () => (/* binding */ store)\n/* harmony export */ });\n/* harmony import */ var _reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @reduxjs/toolkit */ \"@reduxjs/toolkit\");\n/* harmony import */ var _reduxjs_toolkit_query__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @reduxjs/toolkit/query */ \"@reduxjs/toolkit/query\");\n/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./services */ \"./src/Api/services.ts\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_0__, _reduxjs_toolkit_query__WEBPACK_IMPORTED_MODULE_1__, _services__WEBPACK_IMPORTED_MODULE_2__]);\n([_reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_0__, _reduxjs_toolkit_query__WEBPACK_IMPORTED_MODULE_1__, _services__WEBPACK_IMPORTED_MODULE_2__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);\n\n\n\nconst store = (0,_reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_0__.configureStore)({\n    reducer: {\n        // Add the generated reducer as a specific top-level slice\n        [_services__WEBPACK_IMPORTED_MODULE_2__.Auth.reducerPath]: _services__WEBPACK_IMPORTED_MODULE_2__.Auth.reducer,\n        [_services__WEBPACK_IMPORTED_MODULE_2__.Billing.reducerPath]: _services__WEBPACK_IMPORTED_MODULE_2__.Billing.reducer\n    },\n    // Adding the api middleware enables caching, invalidation, polling,\n    // and other useful features of `rtk-query`.\n    middleware: (getDefaultMiddleware)=>getDefaultMiddleware().concat(_services__WEBPACK_IMPORTED_MODULE_2__.Auth.middleware, _services__WEBPACK_IMPORTED_MODULE_2__.Billing.middleware)\n});\n// optional, but required for refetchOnFocus/refetchOnReconnect behaviors\n// see `setupListeners` docs - takes an optional callback as the 2nd arg for customization\n(0,_reduxjs_toolkit_query__WEBPACK_IMPORTED_MODULE_1__.setupListeners)(store.dispatch);\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvQXBpL3N0b3JlLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBa0Q7QUFDTTtBQUViO0FBRXBDLE1BQU1JLFFBQVFKLGdFQUFjQSxDQUFDO0lBQ2xDSyxTQUFTO1FBQ1AsMERBQTBEO1FBQzFELENBQUNILDJDQUFJQSxDQUFDSSxXQUFXLENBQUMsRUFBRUosMkNBQUlBLENBQUNHLE9BQU87UUFFaEMsQ0FBQ0YsOENBQU9BLENBQUNHLFdBQVcsQ0FBQyxFQUFFSCw4Q0FBT0EsQ0FBQ0UsT0FBTztJQUN4QztJQUNBLG9FQUFvRTtJQUNwRSw0Q0FBNEM7SUFDNUNFLFlBQVksQ0FBQ0MsdUJBQ1hBLHVCQUF1QkMsTUFBTSxDQUFDUCwyQ0FBSUEsQ0FBQ0ssVUFBVSxFQUFFSiw4Q0FBT0EsQ0FBQ0ksVUFBVTtBQUNyRSxHQUFHO0FBRUgseUVBQXlFO0FBQ3pFLDBGQUEwRjtBQUMxRk4sc0VBQWNBLENBQUNHLE1BQU1NLFFBQVEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9kb2xsYXJtYXJrZXRzLy4vc3JjL0FwaS9zdG9yZS50cz9iNzBkIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGNvbmZpZ3VyZVN0b3JlIH0gZnJvbSBcIkByZWR1eGpzL3Rvb2xraXRcIjtcbmltcG9ydCB7IHNldHVwTGlzdGVuZXJzIH0gZnJvbSBcIkByZWR1eGpzL3Rvb2xraXQvcXVlcnlcIjtcblxuaW1wb3J0IHsgQXV0aCwgQmlsbGluZyB9IGZyb20gXCIuL3NlcnZpY2VzXCI7XG5cbmV4cG9ydCBjb25zdCBzdG9yZSA9IGNvbmZpZ3VyZVN0b3JlKHtcbiAgcmVkdWNlcjoge1xuICAgIC8vIEFkZCB0aGUgZ2VuZXJhdGVkIHJlZHVjZXIgYXMgYSBzcGVjaWZpYyB0b3AtbGV2ZWwgc2xpY2VcbiAgICBbQXV0aC5yZWR1Y2VyUGF0aF06IEF1dGgucmVkdWNlcixcblxuICAgIFtCaWxsaW5nLnJlZHVjZXJQYXRoXTogQmlsbGluZy5yZWR1Y2VyLFxuICB9LFxuICAvLyBBZGRpbmcgdGhlIGFwaSBtaWRkbGV3YXJlIGVuYWJsZXMgY2FjaGluZywgaW52YWxpZGF0aW9uLCBwb2xsaW5nLFxuICAvLyBhbmQgb3RoZXIgdXNlZnVsIGZlYXR1cmVzIG9mIGBydGstcXVlcnlgLlxuICBtaWRkbGV3YXJlOiAoZ2V0RGVmYXVsdE1pZGRsZXdhcmUpID0+XG4gICAgZ2V0RGVmYXVsdE1pZGRsZXdhcmUoKS5jb25jYXQoQXV0aC5taWRkbGV3YXJlLCBCaWxsaW5nLm1pZGRsZXdhcmUpLFxufSk7XG5cbi8vIG9wdGlvbmFsLCBidXQgcmVxdWlyZWQgZm9yIHJlZmV0Y2hPbkZvY3VzL3JlZmV0Y2hPblJlY29ubmVjdCBiZWhhdmlvcnNcbi8vIHNlZSBgc2V0dXBMaXN0ZW5lcnNgIGRvY3MgLSB0YWtlcyBhbiBvcHRpb25hbCBjYWxsYmFjayBhcyB0aGUgMm5kIGFyZyBmb3IgY3VzdG9taXphdGlvblxuc2V0dXBMaXN0ZW5lcnMoc3RvcmUuZGlzcGF0Y2gpO1xuIl0sIm5hbWVzIjpbImNvbmZpZ3VyZVN0b3JlIiwic2V0dXBMaXN0ZW5lcnMiLCJBdXRoIiwiQmlsbGluZyIsInN0b3JlIiwicmVkdWNlciIsInJlZHVjZXJQYXRoIiwibWlkZGxld2FyZSIsImdldERlZmF1bHRNaWRkbGV3YXJlIiwiY29uY2F0IiwiZGlzcGF0Y2giXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/Api/store.ts\n");

/***/ }),

/***/ "./src/pages/_app.tsx":
/*!****************************!*\
  !*** ./src/pages/_app.tsx ***!
  \****************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ App)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/styles/globals.css */ \"./src/styles/globals.css\");\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var react_no_ssr__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-no-ssr */ \"react-no-ssr\");\n/* harmony import */ var react_no_ssr__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_no_ssr__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _Api_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/Api/store */ \"./src/Api/store.ts\");\n/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-redux */ \"react-redux\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_Api_store__WEBPACK_IMPORTED_MODULE_3__, react_redux__WEBPACK_IMPORTED_MODULE_4__]);\n([_Api_store__WEBPACK_IMPORTED_MODULE_3__, react_redux__WEBPACK_IMPORTED_MODULE_4__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);\n\n\n\n\n\nfunction App({ Component, pageProps }) {\n    const getLayout = Component.getLayout ?? ((page)=>page);\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(react_redux__WEBPACK_IMPORTED_MODULE_4__.Provider, {\n            store: _Api_store__WEBPACK_IMPORTED_MODULE_3__.store,\n            children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)((react_no_ssr__WEBPACK_IMPORTED_MODULE_2___default()), {\n                children: getLayout(/*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n                    ...pageProps\n                }, void 0, false, {\n                    fileName: \"/home/samu/Desktop/Projects/webfrontend-dollar-markets/src/pages/_app.tsx\",\n                    lineNumber: 22,\n                    columnNumber: 27\n                }, this))\n            }, void 0, false, {\n                fileName: \"/home/samu/Desktop/Projects/webfrontend-dollar-markets/src/pages/_app.tsx\",\n                lineNumber: 22,\n                columnNumber: 9\n            }, this)\n        }, void 0, false, {\n            fileName: \"/home/samu/Desktop/Projects/webfrontend-dollar-markets/src/pages/_app.tsx\",\n            lineNumber: 21,\n            columnNumber: 7\n        }, this)\n    }, void 0, false);\n}\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcGFnZXMvX2FwcC50c3giLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUE4QjtBQUVHO0FBQ0c7QUFDRztBQVl4QixTQUFTRyxJQUFJLEVBQUVDLFNBQVMsRUFBRUMsU0FBUyxFQUFzQjtJQUN0RSxNQUFNQyxZQUFZRixVQUFVRSxTQUFTLElBQUssRUFBQ0MsT0FBU0EsSUFBRztJQUN2RCxxQkFDRTtrQkFDRSw0RUFBQ0wsaURBQVFBO1lBQUNELE9BQU9BLDZDQUFLQTtzQkFDcEIsNEVBQUNELHFEQUFLQTswQkFBRU0sd0JBQVUsOERBQUNGO29CQUFXLEdBQUdDLFNBQVM7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBSWxEIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZG9sbGFybWFya2V0cy8uL3NyYy9wYWdlcy9fYXBwLnRzeD9mOWQ2Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBcIkAvc3R5bGVzL2dsb2JhbHMuY3NzXCI7XG5pbXBvcnQgdHlwZSB7IEFwcFByb3BzIH0gZnJvbSBcIm5leHQvYXBwXCI7XG5pbXBvcnQgTm9TU1IgZnJvbSBcInJlYWN0LW5vLXNzclwiO1xuaW1wb3J0IHsgc3RvcmUgfSBmcm9tIFwiQC9BcGkvc3RvcmVcIjtcbmltcG9ydCB7IFByb3ZpZGVyIH0gZnJvbSBcInJlYWN0LXJlZHV4XCI7XG5pbXBvcnQgeyBSZWFjdEVsZW1lbnQsIFJlYWN0Tm9kZSB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHsgTmV4dFBhZ2UgfSBmcm9tIFwibmV4dFwiO1xuXG5leHBvcnQgdHlwZSBOZXh0UGFnZVdpdGhMYXlvdXQ8UCA9IHt9LCBJUCA9IFA+ID0gTmV4dFBhZ2U8UCwgSVA+ICYge1xuICBnZXRMYXlvdXQ/OiAocGFnZTogUmVhY3RFbGVtZW50KSA9PiBSZWFjdE5vZGU7XG59O1xuXG50eXBlIEFwcFByb3BzV2l0aExheW91dCA9IEFwcFByb3BzICYge1xuICBDb21wb25lbnQ6IE5leHRQYWdlV2l0aExheW91dDtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEFwcCh7IENvbXBvbmVudCwgcGFnZVByb3BzIH06IEFwcFByb3BzV2l0aExheW91dCkge1xuICBjb25zdCBnZXRMYXlvdXQgPSBDb21wb25lbnQuZ2V0TGF5b3V0ID8/ICgocGFnZSkgPT4gcGFnZSk7XG4gIHJldHVybiAoXG4gICAgPD5cbiAgICAgIDxQcm92aWRlciBzdG9yZT17c3RvcmV9PlxuICAgICAgICA8Tm9TU1I+e2dldExheW91dCg8Q29tcG9uZW50IHsuLi5wYWdlUHJvcHN9IC8+KX08L05vU1NSPlxuICAgICAgPC9Qcm92aWRlcj5cbiAgICA8Lz5cbiAgKTtcbn1cbiJdLCJuYW1lcyI6WyJOb1NTUiIsInN0b3JlIiwiUHJvdmlkZXIiLCJBcHAiLCJDb21wb25lbnQiLCJwYWdlUHJvcHMiLCJnZXRMYXlvdXQiLCJwYWdlIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/pages/_app.tsx\n");

/***/ }),

/***/ "./src/styles/globals.css":
/*!********************************!*\
  !*** ./src/styles/globals.css ***!
  \********************************/
/***/ (() => {



/***/ }),

/***/ "dotenv":
/*!*************************!*\
  !*** external "dotenv" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("dotenv");

/***/ }),

/***/ "react-no-ssr":
/*!*******************************!*\
  !*** external "react-no-ssr" ***!
  \*******************************/
/***/ ((module) => {

"use strict";
module.exports = require("react-no-ssr");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ }),

/***/ "@reduxjs/toolkit":
/*!***********************************!*\
  !*** external "@reduxjs/toolkit" ***!
  \***********************************/
/***/ ((module) => {

"use strict";
module.exports = import("@reduxjs/toolkit");;

/***/ }),

/***/ "@reduxjs/toolkit/query":
/*!*****************************************!*\
  !*** external "@reduxjs/toolkit/query" ***!
  \*****************************************/
/***/ ((module) => {

"use strict";
module.exports = import("@reduxjs/toolkit/query");;

/***/ }),

/***/ "@reduxjs/toolkit/query/react":
/*!***********************************************!*\
  !*** external "@reduxjs/toolkit/query/react" ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = import("@reduxjs/toolkit/query/react");;

/***/ }),

/***/ "react-redux":
/*!******************************!*\
  !*** external "react-redux" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = import("react-redux");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("./src/pages/_app.tsx"));
module.exports = __webpack_exports__;

})();