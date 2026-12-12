module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/contact/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/profile.ts [app-route] (ecmascript)");
;
const MAX_BODY_BYTES = 8_192;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
function errorResponse(error, status) {
    return Response.json({
        error
    }, {
        status
    });
}
async function POST(request) {
    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
        return errorResponse("Submit the contact form using JSON.", 415);
    }
    const contentLength = Number(request.headers.get("content-length"));
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return errorResponse("The submitted message is too large.", 413);
    }
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
        return errorResponse("The submitted message is too large.", 413);
    }
    let payload;
    try {
        payload = JSON.parse(rawBody);
    } catch  {
        return errorResponse("The submitted message is not valid JSON.", 400);
    }
    if (!isRecord(payload)) {
        return errorResponse("Complete the contact form and try again.", 400);
    }
    if (typeof payload.website === "string" && payload.website.trim()) {
        return errorResponse("Unable to send this submission.", 400);
    }
    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    const email = typeof payload.email === "string" ? payload.email.trim() : "";
    const message = typeof payload.message === "string" ? payload.message.trim() : "";
    if (!name || name.length > 80) {
        return errorResponse("Enter a name of 1–80 characters.", 400);
    }
    if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
        return errorResponse("Enter a valid email address.", 400);
    }
    if (!message || message.length > 2_000) {
        return errorResponse("Enter a message of 1–2,000 characters.", 400);
    }
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !from) {
        return errorResponse("Contact delivery is not configured yet. Please email me directly.", 503);
    }
    let providerResponse;
    try {
        providerResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from,
                to: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$profile$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["profile"].links.email
                ],
                reply_to: email,
                subject: "New message from your portfolio",
                text: `Name: ${name}\nEmail: ${email}\n\n${message}`
            }),
            cache: "no-store"
        });
    } catch  {
        console.error("Could not reach Resend while delivering a portfolio contact message.");
        return errorResponse("Your message could not be delivered. Please try again or email me directly.", 502);
    }
    if (!providerResponse.ok) {
        console.error("Resend rejected a portfolio contact message.", {
            status: providerResponse.status
        });
        return errorResponse("Your message could not be delivered. Please try again or email me directly.", 502);
    }
    return Response.json({
        message: "Message sent."
    });
}
}),
"[project]/src/data/profile.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
    college: "Sri Venkateswara College of Engineering and Technology (Autonomous), Chittoor",
    xHandle: "@Bibek_Kumar_Sah",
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
            caveat: "These figures describe word-image classification on this dataset. Real-world and clinical reliability require separate validation.",
            previousBaselines: "22.69% test accuracy for the baseline CNN and 19.23% for the improved CNN."
        },
        integration: {
            regions: 36,
            medicine: 0,
            review: 27,
            nonMedicine: 9,
            note: "The experiment log describes one full-prescription integration run. The counts describe routing decisions on that image."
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
            slug: "scada-factory-monitoring",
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
            slug: "ai-citation-verification",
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
            slug: "spam-email-classifier",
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
            slug: "house-price-regression",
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

//# sourceMappingURL=%5Broot-of-the-server%5D__17ifahlsb5bf_._.js.map