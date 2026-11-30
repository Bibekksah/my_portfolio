module.exports = [
"[project]/src/components/ContactComposer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ContactComposer",
    ()=>ContactComposer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/profile.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function ContactComposer() {
    const [opened, setOpened] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    function submitMessage(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get("name") ?? "").trim();
        const email = String(form.get("email") ?? "").trim();
        const message = String(form.get("message") ?? "").trim();
        const subject = `Portfolio message from ${name}`;
        const body = `${message}\n\n— ${name}\n${email}`;
        window.location.href = `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setOpened(true);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "contact-form-wrap",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            className: "contact-form",
            onSubmit: submitMessage,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "contact-form-heading",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "OR SEND A NOTE"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 25,
                            columnNumber: 47
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "The message opens in your email app so you can review it before sending."
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 25,
                            columnNumber: 74
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Your name"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            name: "name",
                            autoComplete: "name",
                            required: true,
                            maxLength: 80
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Your email"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            name: "email",
                            type: "email",
                            autoComplete: "email",
                            required: true,
                            maxLength: 160
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "message-field",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "Message"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                            name: "message",
                            rows: 4,
                            required: true,
                            maxLength: 2000
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "contact-form-actions",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "button button-primary",
                            type: "submit",
                            children: [
                                "Prepare email ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    size: 15,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ContactComposer.tsx",
                                    lineNumber: 39,
                                    columnNumber: 81
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].links.email}`,
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["profile"].links.email
                        }, void 0, false, {
                            fileName: "[project]/src/components/ContactComposer.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                opened ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "form-status",
                    role: "status",
                    children: "Your email app should open with the message ready to send. If it didn’t, email me directly or connect on LinkedIn."
                }, void 0, false, {
                    fileName: "[project]/src/components/ContactComposer.tsx",
                    lineNumber: 42,
                    columnNumber: 19
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ContactComposer.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ContactComposer.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/data/profile.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "profile",
    ()=>profile
]);
const profile = {
    name: "Bibek Kumar Sah",
    title: "AI/ML Engineer · Computer Science & Engineering student",
    education: "B.Tech in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning",
    expectedGraduation: "2027",
    positioning: "Building intelligent systems. Learning through experimentation. Connecting through technology.",
    introduction: "I’m a computer science student focused on AI and machine learning. I learn by turning ideas into working software, then testing and improving what I build.",
    about: "I’m studying Computer Science and Engineering with a focus on Artificial Intelligence and Machine Learning. I’m drawn to the point where software and intelligent systems meet: taking an idea, making it run, and learning from what happens. My current academic work explores how OCR and machine learning can help interpret handwritten medicine names. It has made the hard parts of applied AI tangible: messy inputs, limited data, uncertain predictions, and the need to validate every step.",
    philosophy: "I don’t expect to know everything. I stay curious, experiment, and improve through practical implementation. I care about the engineering around a model as much as the model itself: how data moves, where errors appear, and what a system still needs before it can be trusted.",
    links: {
        email: "bibek98sah@gmail.com",
        github: "https://github.com/Bibekksah",
        linkedin: "https://www.linkedin.com/in/bibekkumarsah/",
        x: "https://x.com/Bibek_Kumar_Sah"
    },
    project: {
        slug: "prescription-ai",
        title: "Handwritten Prescription Recognition",
        eyebrow: "Ongoing academic project",
        repository: "https://github.com/Bibekksah/Doctor-s_Handwritten_Prescription",
        experimentLog: "https://github.com/Bibekksah/Doctor-s_Handwritten_Prescription/blob/main/docs/EXPERIMENT_LOG.md",
        summary: "An experimental system exploring how image processing, OCR, and machine learning could identify medicine names in handwritten prescriptions and surface candidate matches for verification.",
        objective: "Explore a workflow that turns a handwritten prescription image into readable text candidates and supporting medicine information, while making uncertainty and validation needs visible.",
        contribution: "My work has covered dataset preparation and analysis, image preprocessing, data loading, model training and evaluation, OCR integration, medicine-name prediction, and backend API development.",
        stack: [
            "Python",
            "PyTorch",
            "PaddleOCR",
            "ONNX Runtime",
            "FastAPI",
            "SQLAlchemy"
        ],
        evaluation: {
            model: "ML-003 · ResNet-18 transfer learning",
            accuracy: "89.10%",
            weightedF1: "88.65%",
            samples: "780 held-out images",
            classes: "78 medicine classes",
            caveat: "Dataset-specific word-image classification. This is not a measure of real-world or clinical reliability.",
            previousBaselines: "22.69% test accuracy for the baseline CNN and 19.23% for the improved CNN."
        },
        integration: {
            regions: 36,
            medicine: 0,
            review: 27,
            nonMedicine: 9,
            note: "A logged integration run processed one full prescription image. The repository explicitly says this is not a whole-prescription accuracy benchmark."
        },
        datasetSources: [
            "Doctor’s Handwritten Prescription BD",
            "Mendeley prescription dataset"
        ],
        dataset: {
            images: "4,680 handwritten word images",
            training: "3,120",
            validation: "780",
            testing: "780",
            classes: "78 medicine names"
        },
        workflow: [
            {
                label: "Prepare",
                detail: "Inspect prescription images and prepare inputs for analysis."
            },
            {
                label: "Recognize",
                detail: "Explore preprocessing and OCR for difficult handwriting."
            },
            {
                label: "Predict",
                detail: "Generate medicine-name candidates with ML components."
            },
            {
                label: "Verify",
                detail: "Connect candidate names to medicine information for review."
            }
        ],
        challenges: [
            "Handwriting varies from person to person.",
            "OCR errors can change a medicine name.",
            "Available training data is limited.",
            "Similar names make candidate matching difficult."
        ]
    },
    experiments: [
        {
            title: "SCADA Factory Monitoring",
            type: "Systems engineering · C++ / Qt6",
            description: "A desktop monitoring project for simulated factory machines, with live charts, alarm states, and SQLite-backed operator access.",
            stack: [
                "C++",
                "Qt6",
                "Qt Charts",
                "SQLite",
                "CMake"
            ],
            url: "https://github.com/Bibekksah/SCADA_System"
        },
        {
            title: "AI Citation Verification",
            type: "NLP · FastAPI prototype",
            description: "A modular prototype that checks citation links and surfaces evidence signals for claims in AI-generated text.",
            stack: [
                "Python",
                "FastAPI",
                "NLP",
                "REST APIs"
            ],
            url: "https://github.com/Bibekksah"
        },
        {
            title: "Spam Email Classifier",
            type: "NLP · Learning project",
            description: "A text-classification experiment using tokenization, stop-word removal, stemming, and TF-IDF, with comparisons across four scikit-learn classifiers and a command-line prediction flow.",
            stack: [
                "Python",
                "scikit-learn",
                "NLTK",
                "TF-IDF"
            ],
            url: "https://github.com/Bibekksah/Spam_email_find"
        },
        {
            title: "House Price Regression",
            type: "Machine learning · Learning project",
            description: "A linear-regression exercise using generated house-price data, preprocessing and feature scaling, train/test evaluation, and visualization of predictions and errors.",
            stack: [
                "Python",
                "scikit-learn",
                "Pandas",
                "Matplotlib"
            ],
            url: "https://github.com/Bibekksah/Liner_Regression_model"
        }
    ],
    skills: [
        {
            title: "Used in project work",
            note: "Tools and components explored in my prescription-recognition project.",
            items: [
                "Python",
                "PyTorch",
                "PaddleOCR",
                "ONNX",
                "FastAPI",
                "Image preprocessing"
            ]
        },
        {
            title: "Areas I’m exploring",
            note: "Topics that shape my learning and the work I want to build next.",
            items: [
                "Machine learning",
                "Deep learning",
                "Computer vision",
                "OCR",
                "NLP",
                "Generative AI",
                "LLM applications",
                "Backend development"
            ]
        },
        {
            title: "Programming practice",
            note: "Languages referenced in my coursework and public code.",
            items: [
                "Python",
                "C",
                "C++",
                "Java",
                "JavaScript",
                "TypeScript",
                "SQL"
            ]
        }
    ],
    focus: [
        "Strengthen my foundations in machine learning and deep learning.",
        "Explore computer vision, OCR, and evaluation on real-world inputs.",
        "Learn how to build reliable AI applications and backend services.",
        "Work toward useful LLM applications and open-source contributions."
    ]
};
}),
];

//# sourceMappingURL=src_1vo97lg4g8oe6._.js.map