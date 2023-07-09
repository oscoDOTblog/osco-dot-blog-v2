exports.id = 677;
exports.ids = [677];
exports.modules = {

/***/ 277:
/***/ ((module) => {

// Exports
module.exports = {
	"bgWrap": "bg_bgWrap__LrIQT"
};


/***/ }),

/***/ 1816:
/***/ ((module) => {

// Exports
module.exports = {
	"container": "layout_container__ha58j",
	"header": "layout_header__QDitc",
	"backToHome": "layout_backToHome__BLnVB"
};


/***/ }),

/***/ 2270:
/***/ ((module) => {

// Exports
module.exports = {
	"heading2Xl": "utils_heading2Xl__I4imu",
	"headingXl": "utils_headingXl__Lj33n",
	"headingLg": "utils_headingLg__kWQrI",
	"headingMd": "utils_headingMd__XfiuC",
	"borderCircle": "utils_borderCircle__Sg_L7",
	"colorInherit": "utils_colorInherit__BYQ7W",
	"padding1px": "utils_padding1px___ZgVg",
	"list": "utils_list__GLciC",
	"listItem": "utils_listItem__91Hos",
	"lightText": "utils_lightText__Un0eT"
};


/***/ }),

/***/ 2677:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (/* binding */ Layout),
/* harmony export */   "y": () => (/* binding */ siteTitle)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(968);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5675);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_image__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _styles_layout_module_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(1816);
/* harmony import */ var _styles_layout_module_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_styles_layout_module_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _styles_utils_module_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(2270);
/* harmony import */ var _styles_utils_module_css__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_styles_utils_module_css__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1664);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _lib_config__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2553);
/* harmony import */ var _styles_bg_module_css__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(277);
/* harmony import */ var _styles_bg_module_css__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_styles_bg_module_css__WEBPACK_IMPORTED_MODULE_5__);








const name = _lib_config__WEBPACK_IMPORTED_MODULE_4__/* .SITE_NAME */ .px;
const siteTitle = _lib_config__WEBPACK_IMPORTED_MODULE_4__/* .SITE_TITLE */ .jG;
function Layout({ children , home  }) {
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: _styles_bg_module_css__WEBPACK_IMPORTED_MODULE_5__.bgWrap,
                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_2___default()), {
                    alt: "bg",
                    src: "/bg/parasol.jpg",
                    layout: "fill",
                    objectFit: "cover",
                    quality: 100
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: (_styles_layout_module_css__WEBPACK_IMPORTED_MODULE_6___default().container),
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)((next_head__WEBPACK_IMPORTED_MODULE_1___default()), {
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("link", {
                                rel: "icon",
                                href: "/favicon.ico"
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                                name: "description",
                                content: "Learn how to build a personal website using Next.js"
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                                property: "og:image",
                                content: `https://og-image.vercel.app/${encodeURI(siteTitle)}.png?theme=light&md=0&fontSize=75px&images=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Ffront%2Fassets%2Fdesign%2Fnextjs-black-logo.svg`
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                                name: "og:title",
                                content: siteTitle
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                                name: "twitter:card",
                                content: "summary_large_image"
                            })
                        ]
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("header", {
                        className: (_styles_layout_module_css__WEBPACK_IMPORTED_MODULE_6___default().header),
                        children: home ? /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_2___default()), {
                                    priority: true,
                                    src: "/images/profile.jpg",
                                    className: (_styles_utils_module_css__WEBPACK_IMPORTED_MODULE_7___default().borderCircle),
                                    height: 144,
                                    width: 144,
                                    alt: ""
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h1", {
                                    className: (_styles_utils_module_css__WEBPACK_IMPORTED_MODULE_7___default().heading2Xl),
                                    children: name
                                })
                            ]
                        }) : /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_3___default()), {
                                    href: "/",
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_2___default()), {
                                        priority: true,
                                        src: "/images/profile.jpg",
                                        className: (_styles_utils_module_css__WEBPACK_IMPORTED_MODULE_7___default().borderCircle),
                                        height: 108,
                                        width: 108,
                                        alt: ""
                                    })
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h2", {
                                    className: (_styles_utils_module_css__WEBPACK_IMPORTED_MODULE_7___default().headingLg),
                                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_3___default()), {
                                        href: "/",
                                        className: (_styles_utils_module_css__WEBPACK_IMPORTED_MODULE_7___default().colorInherit),
                                        children: name
                                    })
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("main", {
                        children: children
                    }),
                    !home && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                        className: (_styles_layout_module_css__WEBPACK_IMPORTED_MODULE_6___default().backToHome),
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_3___default()), {
                            href: "/",
                            children: "← Back to home"
                        })
                    })
                ]
            })
        ]
    });
}


/***/ }),

/***/ 2553:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FV": () => (/* binding */ TEAM),
/* harmony export */   "GT": () => (/* binding */ SOCIALS),
/* harmony export */   "R4": () => (/* binding */ TEAM_IMAGES),
/* harmony export */   "Z5": () => (/* binding */ SITE_ABOUT),
/* harmony export */   "jG": () => (/* binding */ SITE_TITLE),
/* harmony export */   "px": () => (/* binding */ SITE_NAME),
/* harmony export */   "q5": () => (/* binding */ PAGES)
/* harmony export */ });
const PAGES = [
    {
        "name": "Contact",
        "desc": "For business inquiries or general questions",
        "link": "/contact"
    },
    {
        "name": "Lore",
        "desc": "Publishing site for creative writing works",
        "link": "https://lore.atemosta.com/"
    },
    {
        "name": "Immria",
        "desc": "Create, customize, and hangout in virtual reality worlds within your web browser",
        "link": "https://www.immria.com/"
    },
    {
        "name": "Myujen",
        "desc": "Visual novel builder for WebVR, coming soon...",
        "link": "/"
    },
    {
        "name": "PP_ESports",
        "desc": "Adult E-Sports Leagues for your local community",
        "link": "https://ppesports.pro/"
    },
    {
        "name": "Socials",
        "desc": "Our rendezvous across the metaverse",
        "link": "/socials"
    },
    {
        "name": "Subscribe",
        "desc": "Support our work and get exclusive rewards!",
        "link": "/subscribe"
    },
    {
        "name": "Team",
        "desc": "Who we are",
        "link": "/team"
    }
];
const SITE_ABOUT = "We are a startup studio creating virtual reality experiences.";
const SITE_NAME = "Atemosta";
const SITE_TITLE = "Atemosta";
const SOCIALS = [
    {
        "name": "Mastodon",
        "desc": "Open-source microblogging platform (Twitter alternative)",
        "link": "https://mastodon.social/@Atemostaody"
    },
    {
        "name": "Odysee",
        "desc": "Open-source video platform (YouTube alternative)",
        "link": "https://odysee.com/@Atemosta"
    },
    {
        "name": "Revolt",
        "desc": "Open-source messaging platform (Discord alternative)",
        "link": "https://app.revolt.chat/invite/S2H3wGSq"
    }
];
const TEAM = [
    {
        "name": "Oscar Kevin",
        "desc": "Software Developer and Virtual Reality Architect",
        "link": "https://www.linkedin.com/in/oscarkevin",
        "role": "Founder/CTO"
    },
    {
        "name": "Ousikai",
        "desc": "Author and curator for Atemosta's creative works",
        "link": "https://mastodon.social/@Ousikai",
        "role": "Founder/Creative Director"
    }
];
const TEAM_IMAGES = {
    "Oscar Kevin": "/images/atos-osco.png",
    "Ousikai": "/images/atos-ousi.png"
};



/***/ })

};
;