// ===========================
// Application Data
// ===========================

const APP_DATA = {
    // Subject Notes Data
    notes: [
        {
            id: 1,
            title: 'Physics Notes',
            subject: 'Physics',
            icon: '⚛️',
            files: [
                'Chapter 1-5: Mechanics & Kinematics',
                'Chapter 6-10: Thermodynamics & Waves',
                'Chapter 11-15: Electricity & Magnetism',
                'Chapter 16-20: Modern Physics',
                'Formula Sheet & Quick Revision'
            ]
        },
        {
            id: 2,
            title: 'Chemistry Notes',
            subject: 'Chemistry',
            icon: '🧪',
            files: [
                'Organic Chemistry Complete Notes',
                'Inorganic Chemistry Complete Notes',
                'Physical Chemistry Complete Notes',
                'Analytical Chemistry Notes',
                'Reaction Mechanisms & Practice'
            ]
        },
        {
            id: 3,
            title: 'Biology Notes',
            subject: 'Biology',
            icon: '🧬',
            files: [
                'Botany Complete Notes',
                'Zoology Complete Notes',
                'Cell Biology & Genetics',
                'Human Physiology',
                'Evolution & Ecology'
            ]
        },
        {
            id: 4,
            title: 'Mathematics Notes',
            subject: 'Mathematics',
            icon: '📐',
            files: [
                'Calculus & Differentiation',
                'Integration & Applications',
                'Algebra & Matrices',
                'Trigonometry Complete',
                'Geometry & Coordinate Geometry'
            ]
        },
        {
            id: 5,
            title: 'English Notes',
            subject: 'English',
            icon: '📚',
            files: [
                'Grammar Rules & Usage',
                'Vocabulary Building',
                'Comprehension Strategies',
                'Essay Writing Guide',
                'Common Errors & Corrections'
            ]
        }
    ],

    // Board Books Data
    boardBooks: {
        sindh: [
            'Physics Book - Class 11 & 12',
            'Chemistry Book - Class 11 & 12',
            'Biology Book - Class 11 & 12',
            'Mathematics Book - Class 11 & 12',
            'English Book - Class 11 & 12'
        ],
        punjab: [
            'Physics Book - Class 11 & 12',
            'Chemistry Book - Class 11 & 12',
            'Biology Book - Class 11 & 12',
            'Mathematics Book - Class 11 & 12',
            'English Book - Class 11 & 12'
        ],
        kpk: [
            'Physics Book - Class 11 & 12',
            'Chemistry Book - Class 11 & 12',
            'Biology Book - Class 11 & 12',
            'Mathematics Book - Class 11 & 12',
            'English Book - Class 11 & 12'
        ]
    },

    // Mobile Apps Data
    apps: [
        {
            name: 'MDCAT MCQs Master',
            description: 'Complete MCQs bank for MDCAT preparation with explanations',
            icon: '📱'
        },
        {
            name: 'Entry Test Solutions',
            description: 'Solved past papers with detailed step-by-step solutions',
            icon: '💡'
        },
        {
            name: 'Formula Master Pro',
            description: 'All physics, chemistry & math formulas in one place',
            icon: '📊'
        },
        {
            name: 'Quick Revision App',
            description: 'Short notes and quick revision material for last-minute prep',
            icon: '⚡'
        }
    ],

    // Video Lectures Data
    videos: [
        {
            title: 'Physics Complete Lectures',
            channel: 'Science Academy Pakistan',
            icon: '🎥',
            playlist: 'Physics-Playlist-Link'
        },
        {
            title: 'Chemistry Concepts Explained',
            channel: 'Chemistry Master',
            icon: '🎥',
            playlist: 'Chemistry-Playlist-Link'
        },
        {
            title: 'Biology Full Course',
            channel: 'Bio Tutorials',
            icon: '🎥',
            playlist: 'Biology-Playlist-Link'
        },
        {
            title: 'Mathematics Problem Solving',
            channel: 'Math Genius',
            icon: '🎥',
            playlist: 'Math-Playlist-Link'
        }
    ],

    // Quiz Questions Data
    quizQuestions: {
        physics: [
            {
                question: "What is the SI unit of force?",
                options: ["Joule", "Newton", "Watt", "Pascal"],
                correct: 1
            },
            {
                question: "The speed of light in vacuum is approximately:",
                options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10⁵ m/s", "3 × 10⁷ m/s"],
                correct: 0
            },
            {
                question: "Which law states that force equals mass times acceleration?",
                options: ["First law of motion", "Second law of motion", "Third law of motion", "Law of gravitation"],
                correct: 1
            },
            {
                question: "The unit of electric current is:",
                options: ["Volt", "Ohm", "Ampere", "Coulomb"],
                correct: 2
            },
            {
                question: "Which of the following is a vector quantity?",
                options: ["Speed", "Distance", "Velocity", "Time"],
                correct: 2
            },
            {
                question: "What is the acceleration due to gravity on Earth?",
                options: ["9.8 m/s²", "10 m/s²", "8.9 m/s²", "11 m/s²"],
                correct: 0
            },
            {
                question: "The first law of thermodynamics is related to:",
                options: ["Conservation of energy", "Entropy", "Temperature", "Pressure"],
                correct: 0
            },
            {
                question: "The frequency of a wave is measured in:",
                options: ["Meters", "Hertz", "Seconds", "Watts"],
                correct: 1
            }
        ],
        chemistry: [
            {
                question: "What is the chemical symbol for Gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "The pH value of pure water is:",
                options: ["7", "0", "14", "1"],
                correct: 0
            },
            {
                question: "Which gas is most abundant in Earth's atmosphere?",
                options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
                correct: 1
            },
            {
                question: "The molecular formula of glucose is:",
                options: ["C₆H₁₂O₆", "C₂H₅OH", "CH₄", "H₂O"],
                correct: 0
            },
            {
                question: "What type of bond is formed by sharing electrons?",
                options: ["Ionic", "Covalent", "Metallic", "Hydrogen"],
                correct: 1
            },
            {
                question: "The atomic number represents the number of:",
                options: ["Neutrons", "Protons", "Electrons", "Nucleons"],
                correct: 1
            },
            {
                question: "Which element has the highest electronegativity?",
                options: ["Oxygen", "Fluorine", "Chlorine", "Nitrogen"],
                correct: 1
            },
            {
                question: "The process of converting solid to gas is called:",
                options: ["Evaporation", "Condensation", "Sublimation", "Deposition"],
                correct: 2
            }
        ],
        biology: [
            {
                question: "What is the powerhouse of the cell?",
                options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
                correct: 2
            },
            {
                question: "DNA stands for:",
                options: ["Deoxyribonucleic Acid", "Dinitrogen Oxide", "Dioxin Nucleic Acid", "Deoxy Nitrogen Acid"],
                correct: 0
            },
            {
                question: "Which blood type is considered the universal donor?",
                options: ["A+", "B+", "AB+", "O-"],
                correct: 3
            },
            {
                question: "Photosynthesis occurs in:",
                options: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"],
                correct: 1
            },
            {
                question: "The normal human body temperature is:",
                options: ["37°C", "35°C", "39°C", "40°C"],
                correct: 0
            },
            {
                question: "How many chromosomes do humans have?",
                options: ["23", "46", "48", "24"],
                correct: 1
            },
            {
                question: "The process of cell division is called:",
                options: ["Meiosis", "Mitosis", "Both A and B", "None"],
                correct: 2
            },
            {
                question: "Which organ produces insulin?",
                options: ["Liver", "Kidney", "Pancreas", "Stomach"],
                correct: 2
            }
        ],
        mathematics: [
            {
                question: "What is the value of π (pi) approximately?",
                options: ["3.14", "2.71", "1.41", "1.73"],
                correct: 0
            },
            {
                question: "The square root of 144 is:",
                options: ["10", "12", "14", "16"],
                correct: 1
            },
            {
                question: "If 2x + 5 = 15, what is x?",
                options: ["5", "10", "7.5", "3"],
                correct: 0
            },
            {
                question: "The sum of angles in a triangle is:",
                options: ["90°", "180°", "270°", "360°"],
                correct: 1
            },
            {
                question: "What is 15% of 200?",
                options: ["30", "25", "35", "20"],
                correct: 0
            },
            {
                question: "The derivative of x² is:",
                options: ["x", "2x", "x²", "2"],
                correct: 1
            },
            {
                question: "In a right triangle, sin(90°) equals:",
                options: ["0", "1", "0.5", "∞"],
                correct: 1
            },
            {
                question: "The area of a circle with radius 7 is (use π = 22/7):",
                options: ["154", "144", "164", "174"],
                correct: 0
            }
        ]
    },

    // Past Papers Data
    pastPapers: [
        {
            year: 2024,
            exam: 'MDCAT',
            subjects: ['Physics', 'Chemistry', 'Biology', 'English', 'Logical Reasoning']
        },
        {
            year: 2023,
            exam: 'MDCAT',
            subjects: ['Physics', 'Chemistry', 'Biology', 'English', 'Logical Reasoning']
        },
        {
            year: 2022,
            exam: 'MDCAT',
            subjects: ['Physics', 'Chemistry', 'Biology', 'English']
        },
        {
            year: 2024,
            exam: 'ECAT',
            subjects: ['Physics', 'Chemistry', 'Mathematics', 'English']
        },
        {
            year: 2023,
            exam: 'ECAT',
            subjects: ['Physics', 'Chemistry', 'Mathematics', 'English']
        },
        {
            year: 2024,
            exam: 'NTS',
            subjects: ['Analytical Reasoning', 'Quantitative', 'Verbal']
        },
        {
            year: 2023,
            exam: 'NTS',
            subjects: ['Analytical Reasoning', 'Quantitative', 'Verbal']
        }
    ]
};